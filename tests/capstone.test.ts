// Capstone units: the Paladin and the Elder Treant, one per faction at tier III.

import { describe, expect, it } from 'vitest';
import { CONFIG } from '../src/sim/config';
import { trainProblem } from '../src/sim/production';
import { armorValue } from '../src/sim/tech';
import { FACTION, unitFaction } from '../src/sim/factions';
import { ComputerPlayer } from '../src/ai/computer';
import { emptyGame, run } from './helpers';

describe('capstone units', () => {
  it('each faction has one, trained at tier III', () => {
    expect(FACTION.crown.units.capstone).toBe('paladin');
    expect(FACTION.wild.units.capstone).toBe('eldertreant');
    expect(unitFaction('paladin')).toBe('crown');
    expect(unitFaction('eldertreant')).toBe('wild');
    expect(CONFIG.units.paladin.tech).toBe('citadel');
    expect(CONFIG.units.eldertreant.tech).toBe('ancient');
  });

  it('needs tier III, and at most the limit, counting those in training', () => {
    const g = emptyGame(48, 24);
    g.player(0).gold = 10000;
    g.player(0).wood = 10000;
    g.addBuilding('hq', 0, 2, 2);
    const chapel = g.addBuilding('chapel', 0, 10, 2);
    expect(trainProblem(g, 0, chapel, 'paladin')).toMatch(/Citadel/);
    g.player(0).research.castle = true;
    g.player(0).research.citadel = true;
    expect(trainProblem(g, 0, chapel, 'paladin')).toBeNull();
    g.addUnit('paladin', 0, 20, 10);
    g.issue({ type: 'train', player: 0, buildingId: chapel.id, unit: 'paladin' });
    g.step();
    expect(chapel.queue.length).toBe(1);
    expect(trainProblem(g, 0, chapel, 'paladin')).toMatch(/At most 2 Paladins/);
  });

  it('Aura of Valor: allies near a Paladin gain armor, once however many Paladins there are', () => {
    const g = emptyGame(48, 24);
    const guard = g.addUnit('guard', 0, 10, 10);
    const far = g.addUnit('guard', 0, 40, 10);
    const enemy = g.addUnit('guard', 1, 12, 14);
    const base = armorValue(g, far);
    g.addUnit('paladin', 0, 12, 10);
    g.addUnit('paladin', 0, 13, 10);
    const bonus = CONFIG.capstone.paladin.armor;
    expect(armorValue(g, guard)).toBe(base + bonus);
    expect(armorValue(g, far)).toBe(base);
    expect(armorValue(g, enemy)).toBe(base);
  });

  it('Overgrowth: Thornwild units near an Elder Treant regrow even while being hit', () => {
    const g = emptyGame(48, 24);
    g.player(0).faction = 'wild';
    const near = g.addUnit('thornguard', 0, 10, 10);
    const alone = g.addUnit('thornguard', 0, 40, 10);
    g.addUnit('eldertreant', 0, 12, 10);
    for (const u of [near, alone]) u.hp = u.maxHp - 200;
    for (let s = 0; s < 10; s++) {
      near.hurt = alone.hurt = g.state.tick;
      run(g, 20);
    }
    expect(alone.hp).toBe(alone.maxHp - 200);
    expect(near.hp).toBeGreaterThan(near.maxHp - 200);
  });
});

describe('capstones and the computer', () => {
  for (const [faction, hall, at, tiers, type] of [
    ['crown', 'hq', 'chapel', ['castle', 'citadel'], 'paladin'],
    ['wild', 'heartwood', 'rootpit', ['deepwood', 'ancient'], 'eldertreant'],
  ] as const) {
    it(`a Hard computer at tier III trains its ${type}`, () => {
      const g = emptyGame(64, 40);
      g.player(0).faction = faction;
      g.player(0).gold = 5000;
      g.player(0).wood = 5000;
      for (const r of tiers) g.player(0).research[r] = true;
      g.addBuilding(hall, 0, 4, 4);
      const b = g.addBuilding(at, 0, 14, 4);
      const ai = new ComputerPlayer(0, 'hard');
      for (let t = 0; t < 40 && !b.queue.some((q) => q.unit === type); t++) {
        g.step();
        ai.update(g);
      }
      expect(b.queue.some((q) => q.unit === type)).toBe(true);
    });
  }
});
