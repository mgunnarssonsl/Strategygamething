// What the unit panel offers a veteran (ui/specpanel.ts): cards, reasons, groups.
import { describe, expect, it } from 'vitest';
import { CONFIG, type UnitType } from '../src/sim/config';
import { specOptions } from '../src/sim/elite';
import { readyVeterans, specChoices, specJourney } from '../src/ui/specpanel';
import { emptyGame, run } from './helpers';

function arena(f: 'crown' | 'wild' | 'myr' = 'wild') {
  const g = emptyGame(40, 20);
  g.player(0).faction = f;
  return g;
}
const XP = CONFIG.veterancy.eligibleXp;

describe('specialization choice cards', () => {
  it('no cards below the threshold; two at it', () => {
    const g = arena();
    const u = g.addUnit('thornguard', 0, 10.5, 10.5);
    u.xp = XP - 1;
    expect(specChoices(g, 0, u)).toEqual([]);
    u.xp = XP;
    const c = specChoices(g, 0, u);
    expect(c.map((x) => x.spec)).toEqual(['barksentinel', 'wolfkeeper']);
    expect(c[0]).toMatchObject({ name: CONFIG.units.barksentinel.name, gold: 85, wood: 40, building: 'Barkweaver' });
    expect(c[0].role).toMatch(/Bark Shield/);
    expect(c[1].role).toMatch(/Nature Wolf/);
  });

  it('unavailable choices stay visible with the reason, then become available', () => {
    const g = arena();
    const u = g.addUnit('thornguard', 0, 10.5, 10.5);
    u.xp = XP;
    g.player(0).gold = g.player(0).wood = 0;
    let c = specChoices(g, 0, u);
    expect(c).toHaveLength(2);
    expect(c.every((x) => /Requires a completed Barkweaver/.test(x.problem ?? ''))).toBe(true);
    const b = g.addBuilding('barkweaver', 0, 14, 9);
    b.progress = 1;
    g.player(0).gold = 500;
    c = specChoices(g, 0, u);
    expect(c[0].problem).toMatch(/Not enough wood/);
    g.player(0).wood = 500;
    expect(specChoices(g, 0, u).map((x) => x.problem)).toEqual([null, null]);
  });

  it('an enemy veteran shows no cards; a walking veteran shows its journey instead', () => {
    const g = arena();
    g.player(1).faction = 'wild';
    const foe = g.addUnit('thornguard', 1, 20.5, 10.5);
    foe.xp = XP;
    expect(specChoices(g, 0, foe)).toEqual([]);
    const u = g.addUnit('thornguard', 0, 10.5, 10.5);
    u.xp = XP;
    g.player(0).gold = g.player(0).wood = 1000;
    g.addBuilding('barkweaver', 0, 30, 9).progress = 1;
    g.issue({ type: 'specialize', player: 0, units: [u.id], into: 'wolfkeeper' });
    run(g, 1);
    expect(specChoices(g, 0, u)).toEqual([]);
    expect(specJourney(g, u)).toMatch(/Walking to your Barkweaver to become a .*85 gold and 40 wood/);
  });

  it('every faction: each specializing troop gets two cards', () => {
    for (const f of ['crown', 'wild', 'myr'] as const) {
      const g = arena(f);
      const types = (Object.keys(CONFIG.units) as UnitType[]).filter((t) => specOptions(t).length);
      for (const t of types) {
        const u = g.addUnit(t, 0, 10.5, 10.5);
        u.xp = XP;
        const c = specChoices(g, 0, u);
        expect(c, t).toHaveLength(2);
        for (const x of c) expect(x.role && x.desc && x.building, x.spec).toBeTruthy();
      }
    }
  });
});

describe('ready veterans in a mixed group', () => {
  it('lists ready veterans among heroes, workers and green troops, most experienced first', () => {
    const g = arena();
    const worker = g.addUnit(FACTION_WORKER, 0, 5.5, 5.5);
    const green = g.addUnit('thornguard', 0, 6.5, 5.5);
    const a = g.addUnit('thornguard', 0, 7.5, 5.5);
    const b = g.addUnit('thornguard', 0, 8.5, 5.5);
    a.xp = XP;
    b.xp = XP + 50;
    const sel = [worker.id, green.id, a.id, b.id];
    expect(readyVeterans(g, 0, sel).map((u) => u.id)).toEqual([b.id, a.id]);
    expect(readyVeterans(g, 1, sel)).toEqual([]);
  });
});

const FACTION_WORKER: UnitType = 'tender';
