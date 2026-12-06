// Core abilities of ordinary troops (sim/troopskills.ts): one per unit type.
import { describe, expect, it } from 'vitest';
import { CONFIG, secondsToTicks, type UnitType } from '../src/sim/config';
import { FACTION, FACTIONS } from '../src/sim/factions';
import { moveSpeed } from '../src/sim/movement';
import { armorValue, attackRange } from '../src/sim/tech';
import { skillsOf } from '../src/sim/elite';
import { linkCandidates } from '../src/sim/troopskills';
import { makeSave, parseSave } from '../src/save/save';
import { initHero } from '../src/sim/hero';
import { TERRAIN, type Unit } from '../src/sim/types';
import { Game } from '../src/sim/game';
import { emptyGame, rebuild, run, runUntil } from './helpers';

const S = CONFIG.skills;
const sec = secondsToTicks;

function arena(f0: 'crown' | 'wild' | 'myr' = 'wild', f1: 'crown' | 'wild' | 'myr' = 'crown', w = 40, h = 20) {
  const g = emptyGame(w, h);
  g.player(0).faction = f0;
  g.player(1).faction = f1;
  return g;
}
/** A target that does not die and does not fight back. */
function dummy(g: ReturnType<typeof emptyGame>, type: UnitType, owner: number, x: number, y: number): Unit {
  const u = g.addUnit(type, owner, x, y);
  u.hp = u.maxHp = 1e6;
  g.issue({ type: 'hold', player: owner, units: [u.id] });
  return u;
}

describe('every ordinary soldier has one core ability, on its role key', () => {
  const ROLE_KEY: Record<string, string> = { melee: 'Q', ranged: 'W', cavalry: 'E', support: 'R', siege: 'T', scout: 'F' };
  for (const f of FACTIONS)
    it(`${FACTION[f].name}: one ability per unit, distinct keys`, () => {
      const keys = new Set<string>();
      for (const [role, t] of Object.entries(FACTION[f].units)) {
        if (role === 'worker') continue;
        const own = skillsOf(t as UnitType);
        // The Boar Rider keeps its Gore (a passive run-up blow) instead of a button.
        if (t === 'boarrider') {
          expect(own).toEqual([]);
          continue;
        }
        expect(own, t).toHaveLength(1);
        expect(CONFIG.skills[own[0]].hotkey, t).toBe(ROLE_KEY[role]);
        keys.add(CONFIG.skills[own[0]].hotkey);
      }
      // Never on a basic command key, or on mount (D) and specialize (Z, X).
      for (const k of keys) expect(['M', 'S', 'A', 'H', 'D', 'Z', 'X']).not.toContain(k);
    });
  it('the three factions do not share abilities', () => {
    const per = FACTIONS.map((f) => new Set(Object.values(FACTION[f].units).flatMap((t) => skillsOf(t))));
    for (let a = 0; a < 3; a++) for (let b = a + 1; b < 3; b++) for (const s of per[a]) expect(per[b].has(s)).toBe(false);
  });
});

describe('Take Root (Thornguard)', () => {
  it('sets up, then holds still with more armor and regrowth in a fight; a Move packs up first', () => {
    const g = arena();
    const t = g.addUnit('thornguard', 0, 10.5, 10.5);
    const base = armorValue(g, t);
    g.issue({ type: 'skill', player: 0, units: [t.id], skill: 'takeroot', targetId: -1 });
    run(g, 2);
    expect(t.mode?.phase).toBe('setup');
    expect(armorValue(g, t)).toBe(base); // no bonus while the roots are still growing
    run(g, sec(S.takeroot.setup));
    expect(t.mode?.phase).toBe('on');
    expect(armorValue(g, t)).toBe(base + S.takeroot.armor);
    // Hurt and fighting: still regrows (ordinary regrowth would wait).
    t.hp = 100;
    t.hurt = t.fought = g.state.tick;
    run(g, 41);
    expect(t.hp).toBeGreaterThanOrEqual(100 + 2 * S.takeroot.regen);
    // Ordered away: it packs up (holding still) and only then walks.
    const x0 = t.x;
    g.issue({ type: 'move', player: 0, units: [t.id], x: 30.5, y: 10.5 });
    run(g, 2);
    expect(t.mode?.phase).toBe('packing');
    expect(moveSpeed(t)).toBe(0);
    expect(t.x).toBeCloseTo(x0, 5);
    run(g, sec(S.takeroot.pack) + 20);
    expect(t.mode).toBeNull();
    expect(t.x).toBeGreaterThan(x0 + 0.5);
  });

  it('a rooted Thornguard cannot be shoved aside by a charge (it is still hurt and dazed)', () => {
    const g = arena('crown', 'wild');
    const rooted = g.addUnit('thornguard', 1, 15.5, 10.5);
    g.issue({ type: 'skill', player: 1, units: [rooted.id], skill: 'takeroot', targetId: -1 });
    run(g, sec(S.takeroot.setup) + 2);
    const lancer = g.addUnit('stagrider', 0, 10.5, 10.5); // any Antler Charge will do: give it to player 0
    g.player(0).faction = 'wild';
    g.player(1).faction = 'crown';
    const y0 = rooted.y;
    const hp0 = rooted.hp;
    g.issue({ type: 'skill', player: 0, units: [lancer.id], skill: 'antlercharge', targetId: -1, x: 20.5, y: 10.5 });
    run(g, 30);
    expect(rooted.y).toBeCloseTo(y0, 5);
    expect(rooted.hp).toBeLessThan(hp0);
  });

  it('a new body drops the mode (specializing)', () => {
    const g = arena();
    g.player(0).gold = g.player(0).wood = 1000;
    const t = g.addUnit('thornguard', 0, 10.5, 10.5);
    g.issue({ type: 'skill', player: 0, units: [t.id], skill: 'takeroot', targetId: -1 });
    run(g, sec(1));
    expect(t.mode?.skill).toBe('takeroot');
    const site = g.addBuilding('barkweaver', 0, 12, 9);
    site.progress = 1;
    t.xp = CONFIG.veterancy.eligibleXp;
    g.issue({ type: 'specialize', player: 0, units: [t.id], into: 'barksentinel' });
    runUntil(g, () => t.type === 'barksentinel', sec(10));
    expect(t.mode).toBeNull();
  });
});

describe('Thorn Volley (Briar Slinger)', () => {
  function volleyField(extraFoes: number) {
    const g = arena();
    const s = g.addUnit('slinger', 0, 10.5, 10.5);
    const main = dummy(g, 'guard', 1, 15.5, 10.5);
    const others = Array.from({ length: extraFoes }, (_, i) => dummy(g, 'guard', 1, 15.5 + (i % 2 ? 0.9 : -0.2), 11.4 + i * 0.5));
    return { g, s, main, others };
  }

  it('three throws: each also hits up to two other enemies near the target for half damage; the target only once', () => {
    const { g, s, main, others } = volleyField(3);
    g.issue({ type: 'skill', player: 0, units: [s.id], skill: 'volley', targetId: -1 });
    g.issue({ type: 'attack', player: 0, units: [s.id], targetId: main.id, queued: true });
    const thrown: number[][] = [];
    const before = g.state.projectiles.length;
    expect(before).toBe(0);
    let slowed = false;
    for (let i = 0; i < sec(12); i++) {
      const known = new Set(g.state.projectiles.map((p) => p.id));
      g.step();
      slowed ||= main.buffs.some((b) => b.kind === 'slow' && b.amount === S.volley.slow);
      const fresh = g.state.projectiles.filter((p) => !known.has(p.id) && p.sourceId === s.id);
      if (fresh.length) thrown.push(fresh.map((p) => p.targetId));
    }
    // The first three throws carry thorns at 3 distinct enemies; later throws are single.
    for (const t of thrown.slice(0, 3)) {
      expect(t).toHaveLength(3);
      expect(new Set(t).size).toBe(3);
      expect(t.filter((id) => id === main.id)).toHaveLength(1);
    }
    for (const t of thrown.slice(3)) expect(t).toEqual([main.id]);
    expect(s.buffs.some((b) => b.kind === 'volley')).toBe(false);
    // The nearest two companions of the target were the ones struck.
    const hit = others.filter((o) => o.hp < o.maxHp);
    expect(hit.length).toBe(2);
    // The volley's thorns slowed what they hit (briefly).
    expect(slowed).toBe(true);
  });

  it('no extra damage against a lone target, and half damage on the companions', () => {
    const lone = volleyField(0);
    const plain = volleyField(0);
    for (const v of [lone]) v.g.issue({ type: 'skill', player: 0, units: [v.s.id], skill: 'volley', targetId: -1 });
    for (const v of [lone, plain]) v.g.issue({ type: 'attack', player: 0, units: [v.s.id], targetId: v.main.id, queued: v === lone });
    run(lone.g, sec(6));
    run(plain.g, sec(6));
    // Same damage to the single target with or without the volley.
    expect(lone.main.maxHp - lone.main.hp).toBe(plain.main.maxHp - plain.main.hp);
    const pair = volleyField(1);
    pair.g.issue({ type: 'skill', player: 0, units: [pair.s.id], skill: 'volley', targetId: -1 });
    pair.g.issue({ type: 'attack', player: 0, units: [pair.s.id], targetId: pair.main.id, queued: true });
    runUntil(pair.g, () => pair.others[0].hp < pair.others[0].maxHp, sec(5));
    run(pair.g, 2);
    const main1 = pair.main.maxHp - pair.main.hp;
    const side1 = pair.others[0].maxHp - pair.others[0].hp;
    expect(side1).toBeGreaterThan(0);
    expect(side1).toBeLessThan(main1);
  });

  it('the volley is ready once per cooldown', () => {
    const { g, s } = volleyField(0);
    g.issue({ type: 'skill', player: 0, units: [s.id], skill: 'volley', targetId: -1 });
    run(g, 2);
    expect(s.ready.volley).toBe(sec(S.volley.cooldown) + 0);
    const ev: string[] = [];
    g.issue({ type: 'skill', player: 0, units: [s.id], skill: 'volley', targetId: -1 });
    run(g, 1);
    for (const e of g.drainEvents()) if (e.type === 'cantOrder') ev.push(e.reason);
    expect(ev.join(' ')).toMatch(/not ready|already readied/);
  });
});

describe('Antler Charge (Stag Rider)', () => {
  it('shoves enemies in the line aside and dazes them, and stops at a wall', () => {
    const g0 = arena();
    for (let y = 0; y < 20; y++) g0.state.map.terrain[y * 40 + 20] = TERRAIN.rock;
    const g = rebuild(g0);
    const r = g.addUnit('stagrider', 0, 10.5, 10.5);
    const e = dummy(g, 'archer', 1, 14.5, 10.5);
    g.issue({ type: 'skill', player: 0, units: [r.id], skill: 'antlercharge', targetId: -1, x: 30.5, y: 10.5 });
    run(g, 2);
    expect(r.dash?.skill).toBe('antlercharge');
    runUntil(g, () => !r.dash, sec(3));
    expect(Math.abs(e.y - 10.5)).toBeGreaterThan(0.5); // pushed to the side
    expect(e.hp).toBeLessThan(e.maxHp);
    expect(r.x).toBeLessThan(20); // the rock wall at x = 20 stops it
    expect(r.x).toBeGreaterThan(10.5 + 3);
  });
});

describe('Life Link (Mender)', () => {
  it('links the three most hurt allies and never heals more than its budget in all', () => {
    const g = arena();
    const m = g.addUnit('mender', 0, 10.5, 10.5);
    m.mana = 0; // keep the ordinary prayers out of this count
    const allies = [0, 1, 2, 3].map((i) => g.addUnit('guard', 0, 11.5 + i * 0.6, 11.5)); // no regrowth to muddle the count
    allies.forEach((a, i) => (a.hp = 40 + i * 40));
    const before = allies.reduce((s, a) => s + a.hp, 0);
    expect(linkCandidates(g, m).map((a) => a.id)).toEqual(allies.slice(0, 3).map((a) => a.id));
    g.issue({ type: 'skill', player: 0, units: [m.id], skill: 'lifelink', targetId: -1 });
    run(g, sec(S.lifelink.seconds) + 20);
    const healed = allies.reduce((s, a) => s + a.hp, 0) - before;
    expect(healed).toBeGreaterThan(S.lifelink.budget * 0.9);
    expect(healed).toBeLessThanOrEqual(S.lifelink.budget + 1e-6);
    expect(allies[3].hp).toBe(160); // the fourth was not linked
  });

  it('a nearly whole ally takes only what it lacks; the rest goes to the others', () => {
    const g = arena();
    const m = g.addUnit('mender', 0, 10.5, 10.5);
    m.mana = 0;
    const a = g.addUnit('guard', 0, 11.5, 11.5);
    const b = g.addUnit('guard', 0, 12.5, 11.5);
    a.hp = a.maxHp - 5;
    b.hp = 30;
    g.issue({ type: 'skill', player: 0, units: [m.id], skill: 'lifelink', targetId: -1 });
    run(g, sec(S.lifelink.seconds) + 20);
    expect(a.hp).toBe(a.maxHp);
    expect(b.hp).toBeGreaterThan(30 + S.lifelink.budget - 5 - 1);
  });

  it('refused with nobody hurt; ends when the Mender falls', () => {
    const g = arena();
    const m = g.addUnit('mender', 0, 10.5, 10.5);
    m.mana = 0;
    g.addUnit('guard', 0, 11.5, 11.5);
    g.issue({ type: 'skill', player: 0, units: [m.id], skill: 'lifelink', targetId: -1 });
    run(g, 1);
    expect(g.drainEvents().some((e) => e.type === 'cantOrder' && /No wounded/.test(e.reason))).toBe(true);
    const a = g.units().find((u) => u.type === 'guard')!;
    a.hp = 50;
    g.issue({ type: 'skill', player: 0, units: [m.id], skill: 'lifelink', targetId: -1 });
    run(g, 2);
    const after = a.hp;
    g.removeEntity(m.id);
    run(g, sec(3));
    expect(a.hp).toBe(after);
  });
});

describe('Grasping Roots (Rootcrusher)', () => {
  it('roots enemies in the area (heroes for less), not outside; the rooted still fight', () => {
    const g = arena();
    const r = g.addUnit('rootcrusher', 0, 10.5, 10.5);
    const a = g.addUnit('guard', 1, 15.5, 10.5);
    const out = g.addUnit('guard', 1, 15.5, 14.5);
    const hero = g.addUnit('hero', 1, 15.9, 11.2);
    initHero(g, hero, 1, 0, []);
    const victim = dummy(g, 'thornguard', 0, 16.3, 10.5);
    g.issue({ type: 'attack', player: 1, units: [a.id], targetId: victim.id });
    g.issue({ type: 'skill', player: 0, units: [r.id], skill: 'graspingroots', targetId: -1, x: 15.5, y: 10.5 });
    runUntil(g, () => a.buffs.some((b) => b.kind === 'root'), sec(3));
    const root = (u: Unit) => u.buffs.find((b) => b.kind === 'root');
    expect(root(out)).toBeUndefined();
    expect(root(hero)!.until - g.state.tick).toBeLessThanOrEqual(sec(S.graspingroots.heroSeconds));
    expect(root(a)!.until - g.state.tick).toBeGreaterThan(sec(S.graspingroots.heroSeconds));
    expect(moveSpeed(a)).toBe(0);
    const x0 = a.x;
    run(g, sec(2));
    expect(Math.abs(a.x - x0)).toBeLessThan(0.25); // no walking (crowding may nudge it a little)
    expect(victim.hp).toBeLessThan(victim.maxHp); // rooted, but still striking what it can reach
  });
});

describe('Prowl (Fox Scout)', () => {
  it('seen by enemies only within its detection range, even in their sight; slow; attacking ends it', () => {
    const g = arena();
    const fox = g.addUnit('fox', 0, 10.5, 10.5);
    const watcher = g.addUnit('guard', 1, 16.5, 10.5); // 6 tiles: well inside a Guard's sight
    run(g, 6);
    expect(g.vision.canSee(1, fox)).toBe(true);
    g.issue({ type: 'skill', player: 0, units: [fox.id], skill: 'prowl', targetId: -1 });
    run(g, 6);
    expect(fox.mode?.phase).toBe('on');
    expect(g.vision.canSee(1, fox)).toBe(false);
    expect(moveSpeed(fox)).toBeCloseTo(CONFIG.units.fox.speed * S.prowl.speed, 5);
    // Creep to 2.5 tiles: seen.
    fox.x = watcher.x - 2.5;
    run(g, 6);
    expect(g.vision.canSee(1, fox)).toBe(true);
    // Not where they cannot see at all.
    fox.x = 2.5;
    run(g, 6);
    expect(g.vision.canSee(1, fox)).toBe(false);
    // Biting gives it away.
    fox.x = watcher.x - 0.9;
    g.issue({ type: 'attack', player: 0, units: [fox.id], targetId: watcher.id });
    runUntil(g, () => fox.mode === null, sec(5));
  });
});

describe('Hunt Mark (Nature Wolf)', () => {
  it('marks the prey (never stacked) and its wolves run faster chasing it', () => {
    const g = arena();
    const w1 = g.addUnit('naturewolf', 0, 10.5, 10.5);
    const w2 = g.addUnit('naturewolf', 0, 10.5, 12.5);
    const prey = g.addUnit('archer', 1, 11.5, 10.5);
    prey.hp = prey.maxHp = 1e6;
    g.issue({ type: 'skill', player: 0, units: [w1.id], skill: 'huntmark', targetId: prey.id });
    runUntil(g, () => prey.buffs.some((b) => b.kind === 'hunted'), sec(3));
    expect(prey.buffs.filter((b) => b.kind === 'hunted')).toHaveLength(1);
    for (const w of [w1, w2]) expect(w.buffs.find((b) => b.kind === 'hunting')?.amount).toBe(prey.id);
    // Both chase it, faster.
    expect(w2.order?.type).toBe('attack');
    expect(moveSpeed(w1)).toBeCloseTo(CONFIG.units.naturewolf.speed * (1 + S.huntmark.speed), 5);
    // A second mark later replaces, never adds.
    w1.ready.huntmark = 0;
    g.issue({ type: 'skill', player: 0, units: [w1.id], skill: 'huntmark', targetId: prey.id });
    run(g, sec(1));
    expect(prey.buffs.filter((b) => b.kind === 'hunted')).toHaveLength(1);
    expect(w1.buffs.filter((b) => b.kind === 'hunting')).toHaveLength(1);
    // Off the hunt (another target): normal speed.
    w1.order = null;
    expect(moveSpeed(w1)).toBeCloseTo(CONFIG.units.naturewolf.speed, 5);
  });
});

describe('Crown abilities', () => {
  it('Shield Wall: less ranged damage for the Guard and the archers beside it; slower', () => {
    const g = arena('crown', 'wild');
    const guard = dummy(g, 'guard', 0, 10.5, 10.5);
    const archer = dummy(g, 'archer', 0, 10.5, 11.5);
    const far = dummy(g, 'archer', 0, 10.5, 16.5);
    const shot = () => [guard, archer, far].map((u) => u.maxHp - u.hp);
    const slingers = [guard, archer, far].map((t, i) => {
      const s = g.addUnit('slinger', 1, 15.5, 10.5 + i * 3);
      g.issue({ type: 'attack', player: 1, units: [s.id], targetId: t.id });
      return s;
    });
    run(g, sec(6));
    const open = shot();
    for (const u of [guard, archer, far]) u.hp = u.maxHp;
    g.issue({ type: 'skill', player: 0, units: [guard.id], skill: 'shieldwall', targetId: -1 });
    run(g, sec(6));
    const walled = shot();
    expect(walled[0]).toBeLessThan(open[0] * (S.shieldwall.selfRanged + 0.1));
    expect(walled[1]).toBeLessThan(open[1]);
    expect(walled[2]).toBe(open[2]);
    expect(moveSpeed(guard)).toBeCloseTo(CONFIG.units.guard.speed * S.shieldwall.speed, 5);
    void slingers;
  });

  it('Longshot: +range after setup, cannot walk; Brace Frame the same for the Mangonel', () => {
    const g = arena('crown', 'wild');
    const a = g.addUnit('archer', 0, 10.5, 10.5);
    const m = g.addUnit('mangonel', 0, 10.5, 14.5);
    const base = [attackRange(g, a), attackRange(g, m)];
    g.issue({ type: 'skill', player: 0, units: [a.id], skill: 'longshot', targetId: -1 });
    g.issue({ type: 'skill', player: 0, units: [m.id], skill: 'deploy', targetId: -1 });
    run(g, sec(S.longshot.setup) + 2);
    expect(attackRange(g, a)).toBe(base[0] + S.longshot.bonus);
    expect(attackRange(g, m)).toBe(base[1]); // the frame takes longer
    run(g, sec(S.deploy.setup));
    expect(attackRange(g, m)).toBe(base[1] + S.deploy.bonus);
    expect(moveSpeed(a)).toBe(0);
    // A target just past the old range is hit from where it stands.
    const t = dummy(g, 'thornguard', 1, 10.5 + base[0] + 1.2, 10.5);
    g.issue({ type: 'attack', player: 0, units: [a.id], targetId: t.id });
    run(g, sec(3));
    expect(a.x).toBeCloseTo(10.5, 5);
    expect(t.hp).toBeLessThan(t.maxHp);
  });

  it('Lance Charge rides at an enemy, hits hard and dazes it', () => {
    const g = arena('crown', 'wild');
    const l = g.addUnit('lancer', 0, 10.5, 10.5);
    const t = dummy(g, 'slinger', 1, 15.5, 10.5);
    g.issue({ type: 'skill', player: 0, units: [l.id], skill: 'lancecharge', targetId: t.id });
    runUntil(g, () => t.hp < t.maxHp, sec(3));
    expect(t.stun).toBeGreaterThan(0);
  });

  it('Rescue Prayer heals at once and wards; Spyglass reveals a far spot', () => {
    const g = arena('crown', 'wild');
    const c = g.addUnit('cleric', 0, 10.5, 10.5);
    const a = g.addUnit('guard', 0, 12.5, 10.5);
    a.hp = 100;
    g.issue({ type: 'skill', player: 0, units: [c.id], skill: 'rescue', targetId: a.id });
    run(g, 3);
    expect(a.hp).toBeGreaterThanOrEqual(100 + S.rescue.heal);
    expect(a.buffs.find((b) => b.kind === 'ward')?.amount).toBe(S.rescue.ward);
    const o = g.addUnit('outrider', 0, 5.5, 5.5);
    g.issue({ type: 'skill', player: 0, units: [o.id], skill: 'spyglass', targetId: -1, x: 15.5, y: 12.5 });
    run(g, 2);
    expect(g.state.reveals.some((r) => r.owner === 0 && r.x === 15.5)).toBe(true);
  });
});

describe('Myrclan abilities', () => {
  it('Bellow turns nearby soldiers (not heroes) on the Boar Guard', () => {
    const g = arena('myr', 'crown');
    const b = g.addUnit('boarguard', 0, 10.5, 10.5);
    const other = dummy(g, 'gnoll', 0, 8.5, 10.5);
    const near = g.addUnit('guard', 1, 12.0, 10.5);
    const hero = g.addUnit('hero', 1, 11.5, 11.8);
    initHero(g, hero, 1, 0, []);
    for (const e of [near, hero]) g.issue({ type: 'attack', player: 1, units: [e.id], targetId: other.id });
    run(g, 2);
    g.issue({ type: 'skill', player: 0, units: [b.id], skill: 'bellow', targetId: -1 });
    run(g, 1);
    expect(near.order?.type === 'attack' && near.order.targetId).toBe(b.id);
    expect(hero.order?.type === 'attack' && hero.order.targetId).toBe(other.id);
    expect(b.buffs.find((x) => x.kind === 'ward')?.amount).toBe(S.bellow.armor);
  });

  it('the taunt is short: afterwards the soldier attack-moves on to where it was going', () => {
    const g = arena('myr', 'crown');
    const b = g.addUnit('boarguard', 0, 10.5, 10.5);
    b.hp = b.maxHp = 1e6;
    g.issue({ type: 'hold', player: 0, units: [b.id] });
    const e = g.addUnit('archer', 1, 12.5, 10.5);
    g.issue({ type: 'attackMove', player: 1, units: [e.id], x: 30.5, y: 10.5 });
    run(g, 2);
    g.issue({ type: 'skill', player: 0, units: [b.id], skill: 'bellow', targetId: -1 });
    run(g, 2);
    expect(e.order?.type === 'attack' && e.order.targetId).toBe(b.id);
    run(g, sec(S.bellow.taunt) + 2);
    expect(e.buffs.some((x) => x.kind === 'taunted')).toBe(false);
    expect(e.order?.type).toBe('attackMove');
    if (e.order?.type === 'attackMove') expect([e.order.x, e.order.y]).toEqual([30.5, 10.5]);
  });

  it('Barbed Javelin hurts and slows; Scent Trail shows the target through fog', () => {
    const g = arena('myr', 'crown', 60, 20);
    const n = g.addUnit('gnoll', 0, 10.5, 10.5);
    const t = dummy(g, 'guard', 1, 15.5, 10.5);
    g.issue({ type: 'skill', player: 0, units: [n.id], skill: 'javelin', targetId: t.id });
    runUntil(g, () => t.buffs.some((b) => b.kind === 'slow'), sec(3));
    expect(t.buffs.find((b) => b.kind === 'slow')!.amount).toBe(S.javelin.slow);
    const s = g.addUnit('marshscout', 0, 10.5, 12.5);
    g.issue({ type: 'skill', player: 0, units: [s.id], skill: 'scent', targetId: t.id });
    run(g, 4);
    t.x = 55.5; // far beyond anyone's sight
    run(g, 6);
    expect(g.vision.isVisible(0, 55, 10)).toBe(false);
    expect(g.vision.canSee(0, t)).toBe(true);
  });

  it('Bitter Tonic heals and purges; Hurl Boulder knocks down a crowd', () => {
    const g = arena('myr', 'crown');
    const sh = g.addUnit('toadshaman', 0, 10.5, 10.5);
    const a = g.addUnit('boarguard', 0, 12.5, 10.5);
    a.hp = 100;
    a.buffs.push({ kind: 'root', until: 1e9, amount: 1 }, { kind: 'slow', until: 1e9, amount: 0.5 });
    g.issue({ type: 'skill', player: 0, units: [sh.id], skill: 'tonic', targetId: a.id });
    run(g, 3);
    expect(a.hp).toBeGreaterThanOrEqual(100 + S.tonic.heal);
    expect(a.buffs).toHaveLength(0);
    const o = g.addUnit('ogre', 0, 5.5, 15.5);
    const crowd = [0, 1, 2].map((i) => dummy(g, 'guard', 1, 12.5 + i * 0.5, 15.5));
    g.issue({ type: 'skill', player: 0, units: [o.id], skill: 'hurl', targetId: -1, x: 13, y: 15.5 });
    runUntil(g, () => crowd.every((c) => c.hp < c.maxHp), sec(4));
    expect(crowd.every((c) => c.stun > 0)).toBe(true);
  });
});

describe('specialization picks one soldier', () => {
  it('a specialize order for a group sends only one veteran (the first able)', () => {
    const g = arena();
    g.player(0).gold = g.player(0).wood = 1000;
    const site = g.addBuilding('barkweaver', 0, 14, 9);
    site.progress = 1;
    const vets = [0, 1, 2].map((i) => {
      const u = g.addUnit('thornguard', 0, 10.5, 10.5 + i);
      u.xp = CONFIG.veterancy.eligibleXp;
      return u;
    });
    const green = g.addUnit('thornguard', 0, 9.5, 10.5);
    g.issue({ type: 'specialize', player: 0, units: [green.id, ...vets.map((v) => v.id)], into: 'wolfkeeper' });
    run(g, 1);
    expect([green, ...vets].filter((u) => u.order?.type === 'specialize').map((u) => u.id)).toEqual([vets[0].id]);
  });

  it('explains why not: building, gold, wood', () => {
    const g = arena();
    const u = g.addUnit('thornguard', 0, 10.5, 10.5);
    u.xp = CONFIG.veterancy.eligibleXp;
    const reasons = () => g.drainEvents().flatMap((e) => (e.type === 'cantOrder' ? [e.reason] : []));
    g.issue({ type: 'specialize', player: 0, units: [u.id], into: 'barksentinel' });
    run(g, 1);
    expect(reasons().join()).toMatch(/Requires a completed Barkweaver/);
    const b = g.addBuilding('barkweaver', 0, 14, 9);
    b.progress = 1;
    g.player(0).gold = 500;
    g.issue({ type: 'specialize', player: 0, units: [u.id], into: 'barksentinel' });
    run(g, 1);
    expect(reasons().join()).toMatch(/Not enough wood/);
  });
});

describe('saves and determinism', () => {
  const fullSave = (g: ReturnType<typeof emptyGame>) => {
    g.state.mapId = 'vales'; // any known map id: the test field itself is in the state
    return makeSave({
      match: { seed: 1, difficulty: 'hard', mapId: 'test', style: 'balanced', advantage: 'none', faction: 'wild', opponentFaction: 'crown' },
      state: g.state,
      pending: g.pendingCommands(),
      visible: g.vision.snapshot(),
      ai: [],
      view: { player: 0, camera: { x: 0, y: 0, distance: 21 }, groups: {} },
    } as never);
  };

  it('a mode half set up, a link and a volley survive a save and play on the same', () => {
    const g = arena();
    const t = g.addUnit('thornguard', 0, 10.5, 10.5);
    const s = g.addUnit('slinger', 0, 9.5, 12.5);
    const m = g.addUnit('mender', 0, 9.5, 9.5);
    t.hp = 60;
    g.addUnit('guard', 1, 16.5, 10.5);
    g.issue({ type: 'skill', player: 0, units: [t.id], skill: 'takeroot', targetId: -1 });
    g.issue({ type: 'skill', player: 0, units: [s.id], skill: 'volley', targetId: -1 });
    g.issue({ type: 'skill', player: 0, units: [m.id], skill: 'lifelink', targetId: -1 });
    run(g, 5);
    expect(t.mode?.phase).toBe('setup');
    const parsed = parseSave(JSON.stringify(fullSave(g)));
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    const copy = Game.restore(parsed.save.state, parsed.save.pending, parsed.save.visible);
    run(g, sec(8));
    run(copy, sec(8));
    expect(copy.toJSON()).toBe(g.toJSON());
  });

  it('a version 7 save with a Briar Patch order loads (the order is dropped)', () => {
    const g = arena();
    const s = g.addUnit('slinger', 0, 9.5, 12.5);
    const save = JSON.parse(JSON.stringify(fullSave(g)));
    save.version = 7;
    const e = save.state.entities[s.id];
    delete e.mode;
    e.order = { type: 'skill', skill: 'briarpatch', targetId: -1, x: 1, y: 1, phase: 'approach', start: 0, until: 0 };
    e.ready = { briarpatch: 99 };
    const r = parseSave(JSON.stringify(save));
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const u = r.save.state.entities[s.id] as Unit;
    expect(u.order).toBeNull();
    expect(u.mode).toBeNull();
    expect(u.ready).toEqual({});
    const loaded = Game.restore(r.save.state, r.save.pending, r.save.visible);
    run(loaded, 20);
  });
});
