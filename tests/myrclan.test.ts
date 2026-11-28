import { describe, expect, it } from 'vitest';
import { ComputerPlayer } from '../src/ai/computer';
import { CONFIG } from '../src/sim/config';
import { dealDamage } from '../src/sim/combat';
import { FACTION, buildableFor, isHall, isHealer, isWorker } from '../src/sim/factions';
import { Game } from '../src/sim/game';
import { stateHash } from '../src/sim/hash';
import { heroLimit, initHero } from '../src/sim/hero';
import { trainProblem } from '../src/sim/production';
import { parseSave, makeSave } from '../src/save/save';
import { TERRAIN, type GameEvent, type Unit } from '../src/sim/types';
import { emptyGame, rebuild, run, runUntil } from './helpers';

const V = CONFIG.veterancy;

function myr(g: Game, owner = 0): Game {
  g.player(owner).faction = 'myr';
  return g;
}

function events(g: Game, ticks: number): GameEvent[] {
  const out: GameEvent[] = [];
  for (let i = 0; i < ticks; i++) {
    g.step();
    out.push(...g.drainEvents());
  }
  return out;
}

function hero(g: Game, type: 'chieftain' | 'huntmaster' | 'oracle', level: number, x = 10, y = 10): Unit {
  const h = g.addUnit(type, 0, x, y);
  initHero(g, h, level, 0, []);
  h.hero!.mana = 999;
  h.hero!.maxMana = 999;
  return h;
}

describe('Myrclan faction', () => {
  it('fills every role with its own units, buildings, heroes, tiers and upgrades', () => {
    const f = FACTION.myr;
    expect(Object.values(f.units)).toEqual(['scavenger', 'boarguard', 'gnoll', 'marshscout', 'boarrider', 'toadshaman', 'ogre']);
    expect(f.heroes).toEqual(['chieftain', 'huntmaster', 'oracle']);
    expect(buildableFor('myr')).toHaveLength(9);
    expect(isWorker('scavenger') && isHall('clanhall') && isHealer('toadshaman')).toBe(true);
    for (const h of f.heroes) expect(CONFIG.units[h].trainedAt).toBe('shrine');
    for (const t of ['boarguard', 'gnoll', 'marshscout', 'boarrider', 'minotaur', 'armoredlizard'] as const) expect(CONFIG.units[t].trainedAt).toBe('warcamp');
  });

  it('starts a match with a Clan Hall and Scrap Scavengers that gather and build', () => {
    const g = Game.create(3, 'vales', ['myr', 'crown']);
    const hall = g.buildings().find((b) => b.owner === 0)!;
    expect(hall.type).toBe('clanhall');
    const scav = g.units().filter((u) => u.owner === 0);
    expect(scav.every((u) => u.type === 'scavenger')).toBe(true);
    const ai = new ComputerPlayer(0, 'normal');
    for (let t = 0; t < 20 * 60 * 3; t++) {
      g.step();
      ai.update(g);
    }
    expect(g.player(0).goldGathered).toBeGreaterThan(300);
    expect(g.buildings().filter((b) => b.owner === 0 && b.progress >= 1).length).toBeGreaterThan(2);
  });

  it('gates tier II units behind the Warlodge and the Scrap Forge', () => {
    const g = myr(emptyGame());
    const camp = g.addBuilding('warcamp', 0, 4, 4);
    g.player(0).gold = g.player(0).wood = 9999;
    expect(trainProblem(g, 0, camp, 'boarguard')).toBeNull();
    expect(trainProblem(g, 0, camp, 'minotaur')).not.toBeNull();
    expect(trainProblem(g, 0, camp, 'armoredlizard')).not.toBeNull();
    g.addBuilding('scrapforge', 0, 10, 4);
    g.player(0).research.warlodge = true;
    expect(trainProblem(g, 0, camp, 'minotaur')).toBeNull();
    expect(trainProblem(g, 0, camp, 'armoredlizard')).toBeNull();
    expect(trainProblem(g, 0, camp, 'boarrider')).toBeNull();
  });

  it('raises the Clan Hall in place to a Warlodge and a Great Stronghold, and allows a second hero', () => {
    const g = myr(emptyGame());
    const hall = g.addBuilding('clanhall', 0, 4, 4);
    g.player(0).gold = g.player(0).wood = 9999;
    expect(heroLimit(g, 0)).toBe(1);
    g.issue({ type: 'research', player: 0, buildingId: hall.id, research: 'warlodge' });
    runUntil(g, () => hall.tier === 2, 20 * 70);
    expect(heroLimit(g, 0)).toBe(2);
    expect(hall.type).toBe('clanhall');
    g.issue({ type: 'research', player: 0, buildingId: hall.id, research: 'stronghold' });
    runUntil(g, () => hall.tier === 3, 20 * 90);
    expect(hall.maxHp).toBe(CONFIG.buildings.clanhall.hp + 2 * CONFIG.tech.castleHp);
  });

  it('plunders gold for every enemy soldier slain, but not from neutral camps', () => {
    const g = myr(emptyGame());
    const a = g.addUnit('boarguard', 0, 10, 10);
    const e = g.addUnit('guard', 1, 11, 10);
    const gold = g.player(0).gold;
    dealDamage(g, a.id, 0, e, 1e6, 'normal');
    expect(g.player(0).gold - gold).toBe(Math.floor(CONFIG.units.guard.cost.gold * CONFIG.myr.plunder));
    g.state.players.push({ ...g.state.players[1], id: 2, neutral: true });
    const c = g.addUnit('brute', 2, 12, 12);
    const before = g.player(0).gold;
    dealDamage(g, a.id, 0, c, 1e6, 'normal');
    expect(g.player(0).gold).toBe(before + CONFIG.units.brute.bounty);
    // Other factions plunder nothing.
    const g2 = emptyGame();
    const b = g2.addUnit('guard', 0, 10, 10);
    const f = g2.addUnit('guard', 1, 11, 10);
    const g2gold = g2.player(0).gold;
    dealDamage(g2, b.id, 0, f, 1e6, 'normal');
    expect(g2.player(0).gold).toBe(g2gold);
  });

  it('Boar Guard spears bite harder into riders and beasts', () => {
    const g = myr(emptyGame());
    const a = g.addUnit('boarguard', 0, 10, 10);
    const foot = g.addUnit('guard', 1, 10.8, 10);
    const rider = g.addUnit('lancer', 1, 10, 10.8);
    a.order = { type: 'attack', targetId: foot.id, auto: false, anchorX: 10, anchorY: 10, lastX: foot.x, lastY: foot.y };
    runUntil(g, () => foot.hp < foot.maxHp, 100);
    const dFoot = foot.maxHp - foot.hp;
    a.order = { type: 'attack', targetId: rider.id, auto: false, anchorX: 10, anchorY: 10, lastX: rider.x, lastY: rider.y };
    a.cooldown = 0;
    runUntil(g, () => rider.hp < rider.maxHp, 100);
    const dRider = rider.maxHp - rider.hp;
    // Guards are heavy (normal x1), Lancers medium (normal x1.5); the spear adds x1.5 more on top.
    const armor = (n: number) => 1 / (1 + n * CONFIG.combat.armorFactor);
    const expected = (dFoot / armor(CONFIG.units.guard.armor)) * 1.5 * CONFIG.myr.spearVsMounted * armor(CONFIG.units.lancer.armor);
    expect(Math.abs(dRider - expected)).toBeLessThanOrEqual(1.5); // damage is whole points
  });

  it('the Minotaur cleaves up to three enemies around its target, at half damage', () => {
    const g = myr(emptyGame());
    const m = g.addUnit('minotaur', 0, 10, 10);
    const t = g.addUnit('guard', 1, 10.9, 10);
    const around = [g.addUnit('guard', 1, 11.4, 10.6), g.addUnit('guard', 1, 11.4, 9.4), g.addUnit('guard', 1, 11.8, 10), g.addUnit('guard', 1, 11.9, 10.9)];
    m.order = { type: 'attack', targetId: t.id, auto: false, anchorX: 10, anchorY: 10, lastX: t.x, lastY: t.y };
    runUntil(g, () => t.hp < t.maxHp, 100);
    const hit = around.filter((u) => u.hp < u.maxHp);
    expect(hit).toHaveLength(CONFIG.myr.cleaveCap);
    for (const u of hit) expect(Math.abs(u.maxHp - u.hp - (t.maxHp - t.hp) * CONFIG.myr.cleaveShare)).toBeLessThanOrEqual(1);
  });
});

describe('veteran Boar Guards', () => {
  it('specialize at the Scrap Forge into a Tusk Sentinel or a Lizard Keeper, for good', () => {
    const g = myr(emptyGame());
    g.addBuilding('scrapforge', 0, 4, 4);
    g.player(0).gold = g.player(0).wood = 999;
    const a = g.addUnit('boarguard', 0, 15, 12);
    const b = g.addUnit('boarguard', 0, 16, 14);
    a.xp = b.xp = V.eligibleXp;
    g.issue({ type: 'specialize', player: 0, units: [a.id], into: 'tusksentinel' });
    g.issue({ type: 'specialize', player: 0, units: [b.id], into: 'lizardkeeper' });
    runUntil(g, () => a.type === 'tusksentinel' && b.type === 'lizardkeeper', 20 * 20);
    expect(a.xp).toBe(V.eligibleXp);
    g.issue({ type: 'specialize', player: 0, units: [a.id], into: 'lizardkeeper' });
    run(g, 20);
    expect(a.type).toBe('tusksentinel');
  });

  it('Brace blunts blows from the front only: flanks and rear take full damage', () => {
    const g = myr(emptyGame());
    const s = g.addUnit('tusksentinel', 0, 10, 10);
    s.facing = 0; // facing +x
    const front = g.addUnit('guard', 1, 11, 10);
    const rear = g.addUnit('guard', 1, 9, 10);
    const side = g.addUnit('guard', 1, 10, 11);
    g.issue({ type: 'skill', player: 0, units: [s.id], skill: 'brace', targetId: -1, x: 0, y: 0 });
    run(g, 1);
    expect(s.stance).toBe(true);
    const take = (from: Unit) => {
      s.hp = s.maxHp;
      dealDamage(g, from.id, 1, s, 100, 'normal');
      return s.maxHp - s.hp;
    };
    const f = take(front);
    const r = take(rear);
    const sd = take(side);
    expect(f / r).toBeCloseTo(CONFIG.skills.brace.frontTaken, 2);
    expect(sd).toBeCloseTo(r, 5);
    // Braced: slow to move.
    expect(CONFIG.skills.brace.speed).toBeLessThan(1);
  });

  it('a Lizard Keeper mounts an Armored Lizard and dismounts into the same two units', () => {
    const g = myr(emptyGame());
    const keeper = g.addUnit('lizardkeeper', 0, 10, 10);
    keeper.xp = 333;
    const lizard = g.addUnit('armoredlizard', 0, 14, 10);
    const pop = g.popUsed(0);
    g.issue({ type: 'mount', player: 0, units: [keeper.id], targetId: lizard.id });
    runUntil(g, () => keeper.type === 'lizardrider', 20 * 10);
    expect(g.unit(lizard.id)).toBeUndefined();
    expect(keeper.maxHp).toBe(CONFIG.units.lizardkeeper.hp + CONFIG.units.armoredlizard.hp);
    expect(g.popUsed(0)).toBe(pop);
    expect(CONFIG.units.lizardrider.pop).toBe(CONFIG.units.lizardkeeper.pop + CONFIG.units.armoredlizard.pop);
    // Standard Boar Riders are a different unit: trained mounted, never dismount into a keeper.
    expect(CONFIG.mounts).not.toHaveProperty('boarrider');
    run(g, 20 * CONFIG.mounting.calmSeconds);
    g.issue({ type: 'dismount', player: 0, units: [keeper.id] });
    const d = events(g, 2).find((e) => e.type === 'dismounted') as Extract<GameEvent, { type: 'dismounted' }>;
    expect(keeper.type).toBe('lizardkeeper');
    expect(g.unit(d.animalId)!.type).toBe('armoredlizard');
    expect(keeper.xp).toBe(333);
  });

  it('Tail Sweep hurts and knocks back every enemy close by', () => {
    const g = myr(emptyGame());
    const r = g.addUnit('lizardrider', 0, 10, 10);
    const near = [g.addUnit('guard', 1, 11, 10), g.addUnit('guard', 1, 9, 10)];
    const far = g.addUnit('guard', 1, 14, 10);
    g.issue({ type: 'skill', player: 0, units: [r.id], skill: 'tailsweep', targetId: -1, x: 0, y: 0 });
    run(g, 2);
    for (const u of near) {
      expect(u.hp).toBeLessThan(u.maxHp);
      expect(Math.abs(u.x - 10)).toBeGreaterThan(1.4);
    }
    expect(far.hp).toBe(far.maxHp);
  });
});

describe('Myrclan heroes', () => {
  it('Charge dashes over open ground, stops at walls, and slams a limited number of enemies', () => {
    const g0 = myr(emptyGame(30, 20));
    for (let y = 0; y < 20; y++) g0.state.map.terrain[y * 30 + 9] = TERRAIN.rock;
    const g = rebuild(g0);
    const h = hero(g, 'chieftain', 5, 4, 10);
    const pack = [0, 1, 2, 3, 4, 5].map((i) => g.addUnit('guard', 1, 7.6 + (i % 2) * 0.6, 9.4 + Math.floor(i / 2) * 0.6));
    for (const u of pack) u.order = { type: 'hold', targetId: -1 };
    g.issue({ type: 'cast', player: 0, units: [h.id], ability: 'gorecharge', targetId: -1, x: 20, y: 10 });
    run(g, 20 * 2);
    expect(h.x).toBeLessThan(9); // the rock wall stopped it short of its 6-tile reach
    expect(h.x).toBeGreaterThan(7.5);
    const hurt = pack.filter((u) => u.hp < u.maxHp);
    expect(hurt.length).toBeGreaterThan(0);
    expect(hurt.length).toBeLessThanOrEqual(CONFIG.hero.abilities.gorecharge.bonus[2]);
    expect(CONFIG.hero.abilities.gorecharge.stun[2]).toBeLessThan(CONFIG.hero.abilities.gorecharge.cooldown); // no stun lock
  });

  it('Endurance cuts damage taken, never to nothing, and wears off', () => {
    const g = myr(emptyGame());
    const h = hero(g, 'chieftain', 5);
    const foe = g.addUnit('guard', 1, 20, 20);
    const take = () => {
      h.hp = h.maxHp;
      dealDamage(g, foe.id, 1, h, 100, 'normal');
      return h.maxHp - h.hp;
    };
    const plain = take();
    g.issue({ type: 'cast', player: 0, units: [h.id], ability: 'endurance', targetId: -1 });
    run(g, 2);
    const endured = take();
    expect(endured / plain).toBeCloseTo(1 - CONFIG.hero.abilities.endurance.bonus[2], 1);
    expect(endured).toBeGreaterThan(0);
    run(g, 20 * (CONFIG.hero.abilities.endurance.duration[2] + 1));
    expect(take()).toBeCloseTo(plain, 5);
  });

  it('Piercing Javelin goes through a limited line of enemies', () => {
    const g = myr(emptyGame(40, 20));
    const h = hero(g, 'huntmaster', 1, 5, 10);
    h.hero!.level = 3;
    const line = [7, 8, 9, 10, 11, 12].map((x) => g.addUnit('guard', 1, x, 10));
    const off = g.addUnit('guard', 1, 9, 13);
    for (const u of [...line, off]) u.order = { type: 'hold', targetId: -1 };
    g.issue({ type: 'cast', player: 0, units: [h.id], ability: 'javelin', targetId: -1, x: 13, y: 10 });
    run(g, 3);
    const cap = CONFIG.hero.abilities.javelin.bonus[1];
    expect(line.filter((u) => u.hp < u.maxHp).map((u) => u.x)).toEqual([7, 8, 9, 10].slice(0, cap));
    expect(off.hp).toBe(off.maxHp);
  });

  it('Snare sets a capped number of hidden traps that hold, then slow, the first enemy in', () => {
    const g = myr(emptyGame(40, 20));
    const h = hero(g, 'huntmaster', 5, 9, 8);
    for (const x of [8, 9, 10, 11]) {
      h.hero!.ready = {};
      g.issue({ type: 'cast', player: 0, units: [h.id], ability: 'snare2', targetId: -1, x, y: 4 });
      run(g, 2);
    }
    expect(g.state.zones.filter((z) => z.kind === 'trap')).toHaveLength(CONFIG.hero.trapCap);
    expect(g.state.zones.some((z) => z.x === 8)).toBe(false); // the oldest went
    const prey = g.addUnit('guard', 1, 11, 6);
    g.issue({ type: 'move', player: 1, units: [prey.id], x: 11, y: 1 });
    const ev = (() => {
      const out: GameEvent[] = [];
      runUntil(g, () => (out.push(...g.drainEvents()), out.some((e) => e.type === 'trapSprung')), 200);
      return out;
    })();
    expect(ev.some((e) => e.type === 'trapSprung')).toBe(true);
    expect(prey.buffs.some((b) => b.kind === 'root')).toBe(true);
    const y = prey.y;
    run(g, 10);
    expect(prey.y).toBeCloseTo(y, 5); // held fast
    expect(g.state.zones.filter((z) => z.kind === 'trap')).toHaveLength(CONFIG.hero.trapCap - 1);
  });

  it('Healing Mist heals allies in the area for a while; Bog Field slows enemies only while in it; both expire', () => {
    const g = myr(emptyGame(40, 20));
    const h = hero(g, 'oracle', 5, 5, 10);
    const ally = g.addUnit('boarguard', 0, 9, 10);
    ally.hp = 100;
    g.issue({ type: 'cast', player: 0, units: [h.id], ability: 'mist', targetId: -1, x: 9, y: 10 });
    run(g, 20 * 6 + 2);
    const healed = ally.hp - 100;
    const m = CONFIG.hero.abilities.mist;
    expect(healed).toBeGreaterThanOrEqual(m.heal[2] * m.duration[2] - m.heal[2]);
    expect(healed).toBeLessThanOrEqual(m.heal[2] * (m.duration[2] + 1));
    expect(g.state.zones).toHaveLength(0);
    h.hero!.ready = {};
    const foe = g.addUnit('guard', 1, 9, 6);
    foe.order = { type: 'hold', targetId: -1 };
    g.issue({ type: 'cast', player: 0, units: [h.id], ability: 'bog', targetId: -1, x: 9, y: 6 });
    run(g, 6);
    expect(foe.buffs.some((b) => b.kind === 'slow')).toBe(true);
    run(g, 20 * 11);
    expect(g.state.zones).toHaveLength(0);
    expect(foe.buffs.some((b) => b.kind === 'slow')).toBe(false);
  });

  it('Spirit Invocation strikes a capped number of enemies each second, for a fixed time', () => {
    const g = myr(emptyGame(40, 20));
    const h = hero(g, 'oracle', 5, 5, 10);
    const crowd = [0, 1, 2, 3, 4, 5, 6].map((i) => g.addUnit('guard', 1, 10 + (i % 3) * 0.7, 9 + Math.floor(i / 3) * 0.7));
    for (const u of crowd) u.order = { type: 'hold', targetId: -1 };
    g.issue({ type: 'cast', player: 0, units: [h.id], ability: 'spirits', targetId: -1, x: 10.7, y: 9.7 });
    const ev = events(g, 20 * 8);
    const strikes = ev.filter((e) => e.type === 'spirits') as Array<Extract<GameEvent, { type: 'spirits' }>>;
    const s = CONFIG.hero.abilities.spirits;
    expect(strikes.length).toBe(s.duration[2]);
    for (const st of strikes) expect(st.targets.length).toBeLessThanOrEqual(s.bonus[2]);
    expect(crowd.some((u) => u.hp < u.maxHp)).toBe(true);
    expect(g.state.zones).toHaveLength(0);
  });

  it('only one hero before the Warlodge; recruited and revived at the Ancestor Shrine', () => {
    const g = myr(emptyGame());
    const shrine = g.addBuilding('shrine', 0, 4, 4);
    g.addBuilding('clanhall', 0, 12, 4); // population
    g.player(0).gold = g.player(0).wood = 9999;
    expect(trainProblem(g, 0, shrine, 'chieftain')).toBeNull();
    g.issue({ type: 'train', player: 0, buildingId: shrine.id, unit: 'chieftain' });
    runUntil(g, () => g.units().some((u) => u.type === 'chieftain'), 20 * 40);
    expect(trainProblem(g, 0, shrine, 'oracle')).not.toBeNull();
    g.player(0).research.warlodge = true;
    expect(trainProblem(g, 0, shrine, 'oracle')).toBeNull();
  });
});

describe('Myrclan determinism and saves', () => {
  it('identical matches stay identical, and traps and zones survive a save', () => {
    const play = () => {
      const g = Game.create(5, 'vales', ['myr', 'wild']);
      const ais = [0, 1].map((p) => new ComputerPlayer(p, 'hard'));
      for (let t = 0; t < 20 * 60 * 4; t++) {
        g.step();
        for (const a of ais) a.update(g);
      }
      return g;
    };
    const a = play();
    const b = play();
    expect(stateHash(a)).toBe(stateHash(b));
    const h = hero(a, 'oracle', 3, 20, 20);
    a.issue({ type: 'cast', player: 0, units: [h.id], ability: 'bog', targetId: -1, x: 22, y: 20 });
    run(a, 3);
    expect(a.state.zones.length).toBe(1);
    const text = JSON.stringify(makeSave({ match: { seed: 5, difficulty: 'hard', mapId: 'vales', style: 'random', advantage: 'none', faction: 'myr', opponentFaction: 'wild' }, state: a.state, pending: [], visible: [], ai: [], view: { player: 0, camera: { x: 0, y: 0, distance: 20 }, groups: {} } }));
    const r = parseSave(text);
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.save.state.zones).toEqual(a.state.zones);
  });
});
