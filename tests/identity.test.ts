// Faction combat identities: the mechanics added for them.
//
// - Myrclan breaks the line: a Boar Rider's run-up makes its next blow a Gore (heavy damage,
//   a daze), after which it is winded for a while (slower, softer, slower to strike). A raised
//   shield turns the Gore aside and staggers the rider instead.
// - Thornwild controls the rhythm: regrowth waits until a unit has neither been hurt nor fought
//   for a while, then mends a flat amount plus a share of its health; Briar Slinger thorns
//   briefly slow what they hit.
// - Crown holds the line: done with stats (heavier Guards, softer Archers), not a mechanic.
import { describe, expect, it } from 'vitest';
import { CONFIG, secondsToTicks } from '../src/sim/config';
import type { Game } from '../src/sim/game';
import { moveSpeed } from '../src/sim/movement';
import { primed, winded } from '../src/sim/myrclan';
import { armorValue, attackDamage } from '../src/sim/tech';
import { initHero } from '../src/sim/hero';
import type { GameEvent } from '../src/sim/types';
import { emptyGame, run, runUntil } from './helpers';

const G = CONFIG.myr.gore;
const W = CONFIG.wild;

function duel(defender: 'guard' | 'sentinel' | 'archer', runUp: number) {
  const g = emptyGame(40, 20);
  g.player(0).faction = 'myr';
  g.player(1).faction = 'crown';
  const t = g.addUnit(defender, 1, 30.5, 10.5);
  const r = g.addUnit('boarrider', 0, 30.5 - 0.95 - runUp, 10.5);
  return { g, t, r };
}
function collect(g: Game, ticks: number, pred: () => boolean) {
  const ev: GameEvent[] = [];
  runUntil(g, () => (ev.push(...g.drainEvents()), pred()), ticks);
  return ev;
}

describe('Gore (Boar Rider)', () => {
  it('after a run-up the first blow is a Gore: heavy damage and a daze; the rider is then winded', () => {
    const { g, t, r } = duel('archer', 10);
    g.issue({ type: 'attackMove', player: 0, units: [r.id], x: t.x + 3, y: t.y });
    runUntil(g, () => primed(r), 20 * 5);
    const ev = collect(g, 20 * 6, () => t.hp < t.maxHp);
    const hit = ev.find((e) => e.type === 'hit' && e.id === t.id) as Extract<GameEvent, { type: 'hit' }>;
    expect(ev.some((e) => e.type === 'gore' && !e.blocked)).toBe(true);
    expect(hit.damage).toBeCloseTo(CONFIG.units.boarrider.attack.damage * G.damage, 0);
    expect(t.stun).toBeGreaterThan(0);
    expect(winded(r)).toBe(true);
    expect(moveSpeed(r)).toBeCloseTo(CONFIG.units.boarrider.speed * G.windedSpeed, 5);
    expect(armorValue(g, r)).toBe(CONFIG.units.boarrider.armor + G.windedArmor);
    // The next blows are ordinary and come slower while winded.
    const before = t.hp;
    const ev2 = collect(g, 20 * 4, () => t.hp < before);
    const hit2 = ev2.find((e) => e.type === 'hit' && e.id === t.id) as Extract<GameEvent, { type: 'hit' }>;
    expect(hit2.damage).toBeCloseTo(CONFIG.units.boarrider.attack.damage, 0);
    expect(ev2.some((e) => e.type === 'gore')).toBe(false);
    run(g, secondsToTicks(G.windedSeconds));
    expect(winded(r)).toBe(false);
  });

  it('no run-up, no Gore: a rider that starts next to its target strikes normally', () => {
    const { g, t, r } = duel('archer', 0.5);
    g.issue({ type: 'attackMove', player: 0, units: [r.id], x: t.x + 3, y: t.y });
    const ev = collect(g, 20 * 4, () => t.hp < t.maxHp);
    expect(ev.some((e) => e.type === 'gore')).toBe(false);
    expect(winded(r)).toBe(false);
  });

  it('standing still bleeds the run-up away', () => {
    const { g, r } = duel('archer', 10);
    g.issue({ type: 'move', player: 0, units: [r.id], x: 25, y: 10.5 });
    runUntil(g, () => primed(r), 20 * 5);
    runUntil(g, () => r.order === null, 20 * 5);
    run(g, secondsToTicks(G.cap / G.decay) + 2);
    expect(r.momentum).toBe(0);
  });

  it('a raised shield turns the Gore aside: an ordinary blow, the rider is staggered, the Sentinel keeps its feet', () => {
    const blow = (stance: boolean) => {
      const { g, t, r } = duel('sentinel', 10);
      t.stance = stance;
      g.issue({ type: 'attackMove', player: 0, units: [r.id], x: t.x + 3, y: t.y });
      const ev = collect(g, 20 * 8, () => t.hp < t.maxHp);
      return { g, t, r, ev, dmg: (ev.find((e) => e.type === 'hit' && e.id === t.id) as Extract<GameEvent, { type: 'hit' }>).damage };
    };
    const open = blow(false);
    const { t, r, ev, dmg } = blow(true);
    expect(ev.some((e) => e.type === 'gore' && e.blocked)).toBe(true);
    expect(open.ev.some((e) => e.type === 'gore' && !e.blocked)).toBe(true);
    expect(dmg).toBeLessThan(open.dmg / 2); // no Gore multiplier, and Shield Stance armor on top
    expect(t.stun).toBe(0);
    expect(r.stun).toBeGreaterThan(secondsToTicks(G.blockedStun) - 3);
  });
});

describe('Thornwild rhythm', () => {
  it('regrowth waits while a unit keeps fighting, even unhurt, and mends a share of health once it stops', () => {
    const g = emptyGame(40, 20);
    g.player(0).faction = 'wild';
    g.player(1).faction = 'crown';
    const s = g.addUnit('slinger', 0, 10.5, 10.5);
    const dummy = g.addUnit('rootcrusher', 1, 15.5, 10.5); // in range, cannot strike back at 5 tiles
    dummy.hp = dummy.maxHp = 1e6;
    g.issue({ type: 'hold', player: 1, units: [dummy.id] });
    s.hp = 100;
    s.hurt = g.state.tick;
    g.issue({ type: 'hold', player: 0, units: [s.id] });
    run(g, secondsToTicks(W.regenDelay + 6));
    expect(s.hp).toBe(100); // shooting all along: no regrowth
    g.issue({ type: 'move', player: 0, units: [s.id], x: 2, y: 10.5 });
    run(g, secondsToTicks(W.regenDelay + 10));
    expect(s.hp).toBeGreaterThan(100 + (W.unitRegen + W.unitRegenShare * s.maxHp) * 8);
  });

  it('a Briar Patch slows enemies inside it (moving and striking), not outside, and withers away', () => {
    const g = emptyGame(40, 20);
    g.player(0).faction = 'wild';
    g.player(1).faction = 'crown';
    const s = g.addUnit('slinger', 0, 10.5, 10.5);
    const inside = g.addUnit('guard', 1, 14.5, 10.5);
    const outside = g.addUnit('guard', 1, 14.5, 16.5);
    for (const u of [inside, outside]) g.issue({ type: 'hold', player: 1, units: [u.id] });
    const B = CONFIG.skills.briarpatch;
    g.issue({ type: 'skill', player: 0, units: [s.id], skill: 'briarpatch', targetId: -1, x: 14.5, y: 10.5 });
    run(g, 10);
    expect(g.state.zones.some((z) => z.kind === 'briar')).toBe(true);
    expect(inside.buffs.find((b) => b.kind === 'slow')?.amount).toBe(B.slow);
    expect(moveSpeed(inside)).toBeCloseTo(CONFIG.units.guard.speed * (1 - B.slow), 5);
    expect(outside.buffs.some((b) => b.kind === 'slow')).toBe(false);
    // On cooldown: a second patch is refused.
    g.issue({ type: 'skill', player: 0, units: [s.id], skill: 'briarpatch', targetId: -1, x: 14.5, y: 16.5 });
    run(g, 2);
    expect(g.state.zones.filter((z) => z.kind === 'briar')).toHaveLength(1);
    run(g, secondsToTicks(B.seconds) + 20);
    expect(g.state.zones.some((z) => z.kind === 'briar')).toBe(false);
    expect(inside.buffs.some((b) => b.kind === 'slow')).toBe(false);
  });
});

describe('Warcry (Myrclan commit)', () => {
  const W = CONFIG.hero.abilities.warcry;
  it('a short, strong surge for nearby allies, then they are winded; the Crown\'s Battle Cry stays the long, steady one', () => {
    const g = emptyGame(40, 20);
    g.player(0).faction = 'myr';
    const h = g.addUnit('chieftain', 0, 10.5, 10.5);
    initHero(g, h, 2, CONFIG.hero.xpForLevel[1], []);
    const ally = g.addUnit('boarguard', 0, 12.5, 10.5);
    const far = g.addUnit('boarguard', 0, 30.5, 10.5);
    const base = attackDamage(g, ally);
    g.issue({ type: 'cast', player: 0, units: [h.id], ability: 'warcry', targetId: -1 });
    run(g, 2);
    expect(attackDamage(g, ally)).toBe(Math.round(CONFIG.units.boarguard.attack.damage * (1 + W.bonus[0])));
    expect(far.buffs).toHaveLength(0);
    run(g, secondsToTicks(W.duration[0]));
    expect(attackDamage(g, ally)).toBe(base);
    expect(winded(ally)).toBe(true);
    run(g, secondsToTicks(CONFIG.myr.frenzyWinded) + 2);
    expect(winded(ally)).toBe(false);
    const cry = CONFIG.hero.abilities.cry;
    expect(W.duration[0]).toBeLessThan(cry.duration[0]);
    expect(W.bonus[0]).toBeGreaterThan(cry.bonus[0]);
  });
});

describe('Wild Howl (Thornwild rhythm)', () => {
  it('nearby allies run faster and start regrowing sooner once out of the fight; it adds no damage', () => {
    const g = emptyGame(40, 20);
    g.player(0).faction = 'wild';
    const h = g.addUnit('warden', 0, 10.5, 10.5);
    initHero(g, h, 3, CONFIG.hero.xpForLevel[2], []);
    const ally = g.addUnit('thornguard', 0, 12.5, 10.5);
    const dmg = attackDamage(g, ally);
    ally.hp = 100;
    ally.hurt = g.state.tick;
    g.issue({ type: 'cast', player: 0, units: [h.id], ability: 'howl', targetId: -1 });
    run(g, 2);
    const H = CONFIG.hero.abilities.howl;
    expect(moveSpeed(ally)).toBeCloseTo(CONFIG.units.thornguard.speed * (1 + H.bonus[1]), 5);
    expect(attackDamage(g, ally)).toBe(dmg);
    // Regrowing after the short wait, well before the usual one.
    run(g, secondsToTicks(CONFIG.wild.howlRegenDelay + 1.5));
    expect(ally.hp).toBeGreaterThan(100);
    expect(CONFIG.wild.howlRegenDelay).toBeLessThan(CONFIG.wild.regenDelay);
  });
});
