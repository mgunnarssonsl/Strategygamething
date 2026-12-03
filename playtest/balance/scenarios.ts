// Controlled combat scenarios for the three faction identities. No economy and no AI decisions:
// armies are placed and given explicit orders. Each scenario runs over several jittered seeds,
// and with mirrored sides where a side could matter. Where a mechanic is claimed to cause an
// effect, the scenario is also run with that mechanic switched off (an ablation).
//
//   npx vite-node playtest/balance/scenarios.ts            # all, Markdown to stdout
//   ONLY=burst,gore npx vite-node playtest/balance/scenarios.ts
//
// Value: armies are compared by the share of their own starting cost still standing (health-
// weighted), so no exchange rate between gold and wood is needed inside a scenario. Equal-cost
// match-ups need one; they are run at two wood prices (0.5 and 1.0 gold) and both are shown.
import { CONFIG, type UnitType } from '../../src/sim/config';
import { FACTION, type FactionId } from '../../src/sim/factions';
import type { Game } from '../../src/sim/game';
import type { Unit } from '../../src/sim/types';
import { emptyGame } from '../../tests/helpers';
import { castProblem, initHero } from '../../src/sim/hero';
import type { AbilityId } from '../../src/sim/config';

const SEEDS = (process.env.SEEDS || '1,2,3,4,5,6').split(',').map(Number);
const ONLY = process.env.ONLY ? process.env.ONLY.split(',') : null;
const U = CONFIG.units as Record<string, { cost: { gold: number; wood: number }; pop: number }>;

const want = (k: string) => !ONLY || ONLY.includes(k);
const avg = (xs: number[]) => (xs.length ? xs.reduce((s, x) => s + x, 0) / xs.length : NaN);
const pct = (x: number) => `${(100 * x).toFixed(0)}%`;
const f1 = (x: number) => x.toFixed(1);

function arena(a: FactionId, b: FactionId, w = 56, h = 36) {
  const g = emptyGame(w, h);
  g.player(0).faction = a;
  g.player(1).faction = b;
  return g;
}
function place(g: Game, owner: number, list: UnitType[], x: number, y: number, cols: number, seed: number, mirror = false): Unit[] {
  return list.map((t, i) => {
    const dx = (i % cols) * 1.0 + ((seed * 7 + i) % 3) * 0.08;
    return g.addUnit(t, owner, mirror ? x - dx : x + dx, y + Math.floor(i / cols) * 1.0 + ((seed + i) % 2) * 0.05);
  });
}
const alive = (g: Game, us: Unit[]) => us.filter((u) => g.state.entities[u.id]);
const ids = (us: Unit[]) => us.map((u) => u.id);
function run(g: Game, ticks: number, stop?: () => boolean): number {
  for (let i = 0; i < ticks; i++) {
    g.step();
    if (stop && i % 10 === 0 && stop()) return i;
  }
  return ticks;
}
const gone = (g: Game, a: Unit[], b: Unit[]) => () => !alive(g, a).length || !alive(g, b).length;
/** Health-weighted share of the group's starting cost still standing (wood priced at `wood`). */
function left(g: Game, us: Unit[], wood = 1): number {
  const c = (u: Unit) => U[u.type].cost.gold + wood * U[u.type].cost.wood;
  const total = us.reduce((s, u) => s + c(u), 0);
  return alive(g, us).reduce((s, u) => s + c(u) * (u.hp / u.maxHp), 0) / total;
}
/** Temporarily change CONFIG values (for ablations), restoring them afterwards. */
function withConfig<T>(changes: Array<[any, string, any]>, fn: () => T): T {
  const old = changes.map(([o, k]) => o[k]);
  for (const [o, k, v] of changes) o[k] = v;
  try {
    return fn();
  } finally {
    changes.forEach(([o, k], i) => (o[k] = old[i]));
  }
}
const out: string[] = [];
const say = (s = '') => out.push(s);

// ---------------------------------------------------------------------------------------------
// Burst profile: share of an army's damage dealt in the first 6 seconds of contact against the
// same neutral target line (Crown Guards on hold). Explosive armies front-load their damage;
// steady ones spread it evenly. Equal cost (wood at 0.7), mixed line infantry + ranged + cavalry.
function burst(f: FactionId, seed: number, gore = true) {
  const roles = ['melee', 'melee', 'cavalry', 'ranged', 'melee', 'ranged', 'cavalry'];
  const list: UnitType[] = [];
  let spent = 0;
  for (let i = 0; spent < 1500 && i < 40; i++) {
    const t = (FACTION[f].units as Record<string, string>)[roles[i % roles.length]] as UnitType;
    list.push(t);
    spent += U[t].cost.gold + 0.7 * U[t].cost.wood;
  }
  return withConfig([[CONFIG.myr.gore, 'units', gore ? ['boarrider'] : []]], () => {
    const g = arena(f, 'crown');
    const army = place(g, 0, list, 12, 12, 3, seed);
    const wall = place(g, 1, Array(12).fill('guard'), 36, 10, 3, seed);
    for (const u of wall) {
      u.hp = u.maxHp = 5000; // a target that does not die, so the profile is not cut short
      g.issue({ type: 'hold', player: 1, units: [u.id] });
    }
    g.issue({ type: 'attackMove', player: 0, units: ids(army), x: 40, y: 13 });
    const dmg: number[] = [];
    let contact = -1;
    for (let t = 0; t < 20 * 60; t++) {
      g.step();
      for (const e of g.drainEvents()) {
        if (e.type !== 'hit' || e.attackerOwner !== 0) continue;
        if (contact < 0) contact = t;
        const s = Math.floor((t - contact) / 20);
        dmg[s] = (dmg[s] ?? 0) + e.damage;
      }
      if (contact >= 0 && t - contact > 20 * 30) break;
    }
    const total = dmg.reduce((s, d) => s + (d ?? 0), 0);
    const first6 = dmg.slice(0, 6).reduce((s, d) => s + (d ?? 0), 0);
    return { first6: first6 / total, perSec: total / 30 };
  });
}
if (want('burst')) {
  say('## Burst profile (who front-loads damage)\n');
  say('Equal-cost mixed army (about 1500, wood at 0.7) attacking an unkillable Guard line for 30 s after first contact. Share of the 30 s damage dealt in the first 6 s: an even profile is 20%.\n');
  say('| army | first 6 s share | damage / s over 30 s |');
  say('|---|---|---|');
  for (const f of ['crown', 'myr', 'wild'] as FactionId[]) {
    const rs = SEEDS.map((s) => burst(f, s));
    say(`| ${f} | ${pct(avg(rs.map((r) => r.first6)))} | ${f1(avg(rs.map((r) => r.perSec)))} |`);
  }
  const off = SEEDS.map((s) => burst('myr', s, false));
  say(`| myr, Gore switched off | ${pct(avg(off.map((r) => r.first6)))} | ${f1(avg(off.map((r) => r.perSec)))} |`);
  say('');
}

// ---------------------------------------------------------------------------------------------
// Early clash: the tier-I armies that decide short games (line infantry, ranged, the frontline
// hero at level 2), equal cost, head on. Each hero uses its rallying cry once, at first contact,
// as a player would when committing. Measures the outcome, how front-loaded each side's damage
// is, and (Crown only) a counterattack timed for after the Myrclan cry.
// Each hero's fighting kit: its rallying cry (Thornwild's Wild Howl is for breaking off, so it
// has none in a stand-up fight) and its first ability, used whenever ready.
const HERO: Record<FactionId, { type: UnitType; cry: AbilityId | null; q: AbilityId }> = {
  crown: { type: 'hero', cry: 'cry', q: 'hammer' },
  myr: { type: 'chieftain', cry: 'warcry', q: 'gorecharge' },
  wild: { type: 'warden', cry: null, q: 'entangle' },
};
function heroFor(g: Game, owner: number, f: FactionId, x: number, y: number, level: number): Unit {
  const h = g.addUnit(HERO[f].type, owner, x, y);
  initHero(g, h, level, CONFIG.hero.xpForLevel[level - 1], []);
  return h;
}
function clash(a: FactionId, b: FactionId, seed: number, mirror: boolean, noCry = '', punish = '') {
  const g = arena(mirror ? b : a, mirror ? a : b, 56, 36);
  const L = mirror ? b : a, R = mirror ? a : b;
  const roles = ['melee', 'ranged', 'melee', 'ranged', 'melee', 'melee', 'ranged', 'ranged', 'melee'];
  const tier1 = (f: FactionId) => roles.map((r) => (FACTION[f].units as Record<string, string>)[r] as UnitType);
  const hl = heroFor(g, 0, L, 15, 14, 2), hr = heroFor(g, 1, R, 40, 14, 2);
  const pl = [...place(g, 0, tier1(L), 14, 10, 3, seed), hl];
  const pr = [...place(g, 1, tier1(R), 42, 10, 3, seed, true), hr];
  g.drainEvents();
  g.issue({ type: 'attackMove', player: 0, units: ids(pl), x: 50, y: 13 });
  g.issue({ type: 'attackMove', player: 1, units: ids(pr), x: 6, y: 13 });
  const dmg: number[][] = [[], []];
  let contact = -1;
  const cried = [false, false];
  let frenzied = 0;
  for (let t = 0; t < 20 * 120; t++) {
    g.step();
    for (const e of g.drainEvents()) {
      if (e.type !== 'hit' || e.attackerOwner > 1) continue;
      if (contact < 0) contact = t;
      const s = Math.floor((t - contact) / 20);
      dmg[e.attackerOwner][s] = (dmg[e.attackerOwner][s] ?? 0) + e.damage;
    }
    if (contact >= 0)
      for (const [p, h] of [[0, hl], [1, hr]] as Array<[number, Unit]>) {
        const f = p === 0 ? L : R;
        const mine = alive(g, p === 0 ? pl : pr), theirs = alive(g, p === 0 ? pr : pl);
        const engaged = mine.filter((u) => !u.hero && theirs.some((e) => Math.hypot(e.x - u.x, e.y - u.y) < 2)).length;
        if (!cried[p] && (noCry === f || !HERO[f].cry)) cried[p] = true;
        // The first ability whenever it is ready: at the sturdiest enemy (or where they bunch).
        if (t % 10 === 0 && g.state.entities[h.id] && h.order?.type !== 'cast' && theirs.length) {
          const q = HERO[f].q;
          const def = CONFIG.hero.abilities[q];
          const tgt = theirs.filter((e) => Math.hypot(e.x - h.x, e.y - h.y) <= def.range + 1).sort((a, b) => b.hp - a.hp)[0];
          if (tgt && !castProblem(g, h, q, def.target === 'enemy' ? tgt.id : -1, tgt.x, tgt.y))
            g.issue({ type: 'cast', player: p, units: [h.id], ability: q, targetId: def.target === 'enemy' ? tgt.id : -1, x: tgt.x, y: tgt.y });
        }
        // Slingers lay Briar Patches by the computer's rule: on two or more melee enemies close by.
        if (t % 10 === 0)
          for (const sl of mine.filter((u) => u.type === 'slinger' && (u.ready.briarpatch ?? 0) <= g.state.tick && u.order?.type !== 'skill')) {
            const ch = theirs.filter((e) => CONFIG.units[e.type].attack.range < 1.5 && Math.hypot(e.x - sl.x, e.y - sl.y) < CONFIG.ai.briarRange);
            if (ch.length < 2) continue;
            const cx = ch.reduce((a, e) => a + e.x, 0) / ch.length, cy = ch.reduce((a, e) => a + e.y, 0) / ch.length;
            if (g.state.zones.some((z) => z.kind === 'briar' && z.owner === p && Math.hypot(z.x - cx, z.y - cy) < z.radius)) continue;
            g.issue({ type: 'skill', player: p, units: [sl.id], skill: 'briarpatch', targetId: -1, x: cx, y: cy });
            g.issue({ type: 'attackMove', player: p, units: [sl.id], x: p === 0 ? 50 : 6, y: 13, queued: true });
          }
        // Crown waiting out the Warcry: its own cry once Myrclan's warriors are winded.
        const waitFor = punish === f && !theirs.some((e) => e.buffs.some((b) => b.kind === 'winded'));
        if (!cried[p] && engaged >= 3 && !waitFor && g.state.entities[h.id]) {
          g.issue({ type: 'cast', player: p, units: [h.id], ability: HERO[f].cry!, targetId: -1 });
          cried[p] = true;
        }
      }
    frenzied = Math.max(frenzied, g.units().filter((u) => u.buffs.some((b) => b.kind === 'frenzy')).length);
    if (gone(g, pl, pr)()) break;
  }
  const [ua, ub] = mirror ? [pr, pl] : [pl, pr];
  const [da, db] = mirror ? [dmg[1], dmg[0]] : [dmg[0], dmg[1]];
  // Peak: the side's best 5-second window against its average 5 seconds while it was fighting.
  const share = (d: number[]) => {
    const sec = Array.from({ length: d.length }, (_, i) => d[i] ?? 0);
    const active = sec.length;
    if (active < 5) return 1;
    let best = 0;
    for (let i = 0; i + 5 <= active; i++) best = Math.max(best, sec.slice(i, i + 5).reduce((s, x) => s + x, 0));
    const mean = (sec.reduce((s, x) => s + x, 0) / active) * 5;
    return mean ? best / mean : 1;
  };
  if (process.env.DEBUG) console.log('cried', cried, 'frenzied max', frenzied);
  return { a: left(g, ua, 0.7), b: left(g, ub, 0.7), burstA: share(da), burstB: share(db) };
}
if (want('clash')) {
  say('## Early clash: tier-I armies with their level-2 hero\n');
  say('5 line infantry + 4 ranged + the frontline hero (level 2) per side, head on; each hero uses its rallying cry once three of its soldiers are in melee contact (Thornwild\'s Wild Howl is for breaking off: not used) and its first ability whenever ready; Slingers lay Briar Patches by the computer\'s rule. Sides mirrored. Value left at wood 0.7. Peak = a side\'s best 5-second window of damage divided by its average 5 seconds of the fight (1.0 = perfectly even; higher = burstier).\n');
  say('| match-up | first wins | value left (first / second) | damage peak (first / second) |');
  say('|---|---|---|---|');
  for (const [a, b] of [['crown', 'myr'], ['crown', 'wild'], ['myr', 'wild']] as Array<[FactionId, FactionId]>) {
    const rs = SEEDS.flatMap((sd) => [clash(a, b, sd, false), clash(a, b, sd, true)]);
    say(`| ${a} vs ${b}, cries at contact | ${rs.filter((r) => r.a > r.b).length}/${rs.length} | ${pct(avg(rs.map((r) => r.a)))} / ${pct(avg(rs.map((r) => r.b)))} | ${avg(rs.map((r) => r.burstA)).toFixed(2)} / ${avg(rs.map((r) => r.burstB)).toFixed(2)} |`);
  }
  for (const [lab, a, b, noCry, punish] of [
    ['crown vs myr, Myrclan never cries', 'crown', 'myr', 'myr', ''],
    ['crown vs myr, Crown saves its cry for the winded window', 'crown', 'myr', '', 'crown'],
    ['myr vs wild, Myrclan never cries', 'myr', 'wild', 'myr', ''],
  ] as Array<[string, FactionId, FactionId, string, string]>) {
    const rs = SEEDS.flatMap((sd) => [clash(a, b, sd, false, noCry, punish), clash(a, b, sd, true, noCry, punish)]);
    say(`| ${lab} | ${rs.filter((r) => r.a > r.b).length}/${rs.length} | ${pct(avg(rs.map((r) => r.a)))} / ${pct(avg(rs.map((r) => r.b)))} | ${avg(rs.map((r) => r.burstA)).toFixed(2)} / ${avg(rs.map((r) => r.burstB)).toFixed(2)} |`);
  }
  say('');
}

// ---------------------------------------------------------------------------------------------
// Thornwild's rhythm with full kits: 5 line + 4 ranged + a level-3 hero per side, heroes using their
// first ability whenever ready and their cry at contact. Thornwild either stands and fights, or
// fights until it has lost a third of its health, then breaks off (Wild Howl, Slingers seed Briar
// Patches across the chase), regrows for 35 s at home and comes back; up to four rounds. The enemy
// either holds the field between rounds or chases the withdrawal.
function kit(g: Game, p: number, f: FactionId, h: Unit, mine: Unit[], theirs: Unit[], tick: number, cry: boolean) {
  if (tick % 10 !== 0 || !theirs.length) return;
  if (g.state.entities[h.id] && h.order?.type !== 'cast') {
    const q = HERO[f].q, def = CONFIG.hero.abilities[q];
    const tgt = theirs.filter((e) => Math.hypot(e.x - h.x, e.y - h.y) <= def.range + 1).sort((a, b) => b.hp - a.hp)[0];
    if (tgt && !castProblem(g, h, q, def.target === 'enemy' ? tgt.id : -1, tgt.x, tgt.y))
      g.issue({ type: 'cast', player: p, units: [h.id], ability: q, targetId: def.target === 'enemy' ? tgt.id : -1, x: tgt.x, y: tgt.y });
    const engaged = mine.filter((u) => !u.hero && theirs.some((e) => Math.hypot(e.x - u.x, e.y - u.y) < 2)).length;
    if (cry && HERO[f].cry && engaged >= 3 && !castProblem(g, h, HERO[f].cry!, -1)) g.issue({ type: 'cast', player: p, units: [h.id], ability: HERO[f].cry!, targetId: -1 });
  }
}
function seedBriar(g: Game, p: number, sl: Unit, theirs: Unit[], home: number, min = 2) {
  if ((sl.ready.briarpatch ?? 0) > g.state.tick || sl.order?.type === 'skill') return false;
  const ch = theirs.filter((e) => CONFIG.units[e.type].attack.range < 1.5 && Math.hypot(e.x - sl.x, e.y - sl.y) < 6);
  if (ch.length < min) return false;
  const cx = ch.reduce((a, e) => a + e.x, 0) / ch.length, cy = ch.reduce((a, e) => a + e.y, 0) / ch.length;
  if (g.state.zones.some((z) => z.kind === 'briar' && z.owner === p && Math.hypot(z.x - cx, z.y - cy) < z.radius)) return false;
  g.issue({ type: 'skill', player: p, units: [sl.id], skill: 'briarpatch', targetId: -1, x: cx, y: cy });
  g.issue({ type: 'move', player: p, units: [sl.id], x: home, y: 14, queued: true });
  return true;
}
function campaign(enemy: FactionId, mode: 'stand' | 'rhythm', chase: boolean, seed: number, regrow = true) {
  return withConfig(
    [
      [CONFIG.wild, 'unitRegen', regrow ? CONFIG.wild.unitRegen : 0],
      [CONFIG.wild, 'unitRegenShare', regrow ? CONFIG.wild.unitRegenShare : 0],
    ],
    () => {
      const g = arena('wild', enemy, 64, 30);
      const roles = ['melee', 'ranged', 'melee', 'ranged', 'melee', 'melee', 'ranged', 'ranged', 'melee'];
      const units = (f: FactionId) => roles.map((r) => (FACTION[f].units as Record<string, string>)[r] as UnitType);
      const hw = heroFor(g, 0, 'wild', 8, 14, 3), he = heroFor(g, 1, enemy, 56, 14, 3);
      const w = [...place(g, 0, units('wild'), 6, 10, 3, seed), hw];
      const e = [...place(g, 1, units(enemy), 58, 10, 3, seed, true), he];
      const hp0 = w.reduce((a, u) => a + u.maxHp, 0);
      const go = () => g.issue({ type: 'attackMove', player: 0, units: ids(alive(g, w)), x: 60, y: 14 });
      go();
      g.issue({ type: 'attackMove', player: 1, units: ids(e), x: 32, y: 14 });
      let phase: 'fight' | 'away' = 'fight', since = 0, rounds = 1, fightHp = hp0;
      for (let t = 0; t < 20 * 300 && !gone(g, w, e)(); t++) {
        g.step();
        const W = alive(g, w), E = alive(g, e);
        kit(g, 1, enemy, he, E, W, t, true);
        if (phase === 'fight') {
          kit(g, 0, 'wild', hw, W, E, t, false);
          const hp = W.reduce((a, u) => a + u.hp, 0);
          const contact = W.some((u) => E.some((x) => Math.hypot(x.x - u.x, x.y - u.y) < 6));
          if (mode === 'rhythm' && rounds < 4 && contact && hp < fightHp * 0.67) {
            phase = 'away';
            since = t;
            const howled = g.state.entities[hw.id] && !castProblem(g, hw, 'howl', -1);
            if (howled) g.issue({ type: 'cast', player: 0, units: [hw.id], ability: 'howl', targetId: -1 });
            for (const u of W) {
              if (u.type === 'slinger' && seedBriar(g, 0, u, E, 2)) continue;
              g.issue({ type: 'move', player: 0, units: [u.id], x: 2, y: 14, queued: !!howled && u.id === hw.id });
            }
            if (chase) g.issue({ type: 'attackMove', player: 1, units: ids(E), x: 2, y: 14 });
            else g.issue({ type: 'move', player: 1, units: ids(E), x: 40, y: 14 });
          }
        } else if (t - since >= 20 * 35) {
          phase = 'fight';
          rounds++;
          fightHp = W.reduce((a, u) => a + u.hp, 0);
          go();
          if (!chase) g.issue({ type: 'attackMove', player: 1, units: ids(E), x: 20, y: 14 });
        } else if (chase && t % 10 === 0) for (const u of W) if (u.type === 'slinger') seedBriar(g, 0, u, E, 2);
      }
      return { w: left(g, w, 0.7), e: left(g, e, 0.7), rounds };
    },
  );
}
if (want('campaign')) {
  say('## Thornwild rhythm with full kits\n');
  say('5 line + 4 ranged + level-3 hero per side, heroes use their first ability whenever ready (and Crown/Myrclan their cry at contact). Rhythm: Thornwild breaks off after losing a third of its health in a round (Wild Howl, Briar Patches across the chase), regrows 35 s, returns; up to 4 rounds. Value left at wood 0.7; sides not mirrored (Thornwild starts west).\n');
  say('| enemy | Thornwild plays | enemy between rounds | regrowth | Thornwild wins | value left wild / enemy | rounds |');
  say('|---|---|---|---|---|---|---|');
  for (const enemy of ['crown', 'myr'] as FactionId[])
    for (const [mode, chase, regrow] of [['stand', false, true], ['rhythm', false, true], ['rhythm', false, false], ['rhythm', true, true]] as Array<['stand' | 'rhythm', boolean, boolean]>) {
      const rs = SEEDS.map((sd) => campaign(enemy, mode, chase, sd, regrow));
      say(`| ${enemy} | ${mode === 'stand' ? 'stands and fights' : 'breaks off and returns'} | ${mode === 'stand' ? '-' : chase ? 'chases' : 'holds the field'} | ${regrow ? 'on' : 'off'} | ${rs.filter((r) => r.w > r.e).length}/${rs.length} | ${pct(avg(rs.map((r) => r.w)))} / ${pct(avg(rs.map((r) => r.e)))} | ${f1(avg(rs.map((r) => r.rounds)))} |`);
    }
  say('');
}

// ---------------------------------------------------------------------------------------------
// Frontline: equal-cost line infantry against each other, head on (both sides attack-move).
function frontline(a: FactionId, b: FactionId, seed: number, mirror: boolean, wood: number) {
  const line = (f: FactionId) => (FACTION[f].units as Record<string, string>).melee as UnitType;
  const n = (f: FactionId) => Math.round(1400 / (U[line(f)].cost.gold + wood * U[line(f)].cost.wood));
  const g = arena(a, b);
  const [L, R] = mirror ? [b, a] : [a, b];
  const pl = place(g, mirror ? 1 : 0, Array(n(L)).fill(line(L)), 14, 10, 2, seed);
  const pr = place(g, mirror ? 0 : 1, Array(n(R)).fill(line(R)), 40, 10, 2, seed, true);
  const [ua, ub] = mirror ? [pr, pl] : [pl, pr];
  g.issue({ type: 'attackMove', player: ua[0].owner, units: ids(ua), x: mirror ? 6 : 50, y: 13 });
  g.issue({ type: 'attackMove', player: ub[0].owner, units: ids(ub), x: mirror ? 50 : 6, y: 13 });
  const t = run(g, 20 * 120, gone(g, ua, ub));
  return { a: left(g, ua, wood), b: left(g, ub, wood), secs: t / 20 };
}
if (want('frontline')) {
  say('## Frontline: equal-cost line infantry head-on\n');
  say('Guard (Crown), Boar Guard (Myrclan), Thornguard (Thornwild); about 1400 per side; sides mirrored. Value left = health-weighted share of own cost.\n');
  say('| match-up | wood price | first wins | value left (first / second) | fight length s |');
  say('|---|---|---|---|---|');
  for (const [a, b] of [['crown', 'myr'], ['crown', 'wild'], ['myr', 'wild']] as Array<[FactionId, FactionId]>)
    for (const wood of [0.5, 1]) {
      const rs = SEEDS.flatMap((s) => [frontline(a, b, s, false, wood), frontline(a, b, s, true, wood)]);
      say(`| ${a} vs ${b} | ${wood} | ${rs.filter((r) => r.a > r.b).length}/${rs.length} | ${pct(avg(rs.map((r) => r.a)))} / ${pct(avg(rs.map((r) => r.b)))} | ${f1(avg(rs.map((r) => r.secs)))} |`);
    }
  say('');
}

// ---------------------------------------------------------------------------------------------
// Crown protects its ranged: Boar Riders run at 4 Archers, exposed or behind 3 Guards.
function protect(guards: boolean, seed: number, gore = true) {
  return withConfig([[CONFIG.myr.gore, 'units', gore ? ['boarrider'] : []]], () => {
    const g = arena('myr', 'crown');
    const archers = place(g, 1, Array(4).fill('archer'), 40, 15, 2, seed);
    const front = guards ? place(g, 1, Array(3).fill('guard'), 37, 14.5, 1, seed) : [];
    const riders = place(g, 0, Array(3).fill('boarrider'), 18, 15, 1, seed);
    for (const u of [...archers, ...front]) g.issue({ type: 'hold', player: 1, units: [u.id] });
    g.issue({ type: 'attackMove', player: 0, units: ids(riders), x: 44, y: 16 });
    const t = run(g, 20 * 60, gone(g, riders, [...archers, ...front]));
    return { archers: alive(g, archers).length, riders: alive(g, riders).length, crown: left(g, [...archers, ...front]), secs: t / 20 };
  });
}
if (want('gore')) {
  say('## Crown protects its ranged; Myrclan reaches soft targets\n');
  say('3 Boar Riders attack 4 Archers on hold, either exposed or with 3 Guards in front.\n');
  say('| setup | archers left of 4 | riders left of 3 | seconds |');
  say('|---|---|---|---|');
  for (const [lab, gd, gore] of [['exposed', false, true], ['behind Guards', true, true], ['exposed, Gore off', false, false]] as Array<[string, boolean, boolean]>) {
    const rs = SEEDS.map((s) => protect(gd, s, gore));
    say(`| ${lab} | ${f1(avg(rs.map((r) => r.archers)))} | ${f1(avg(rs.map((r) => r.riders)))} | ${f1(avg(rs.map((r) => r.secs)))} |`);
  }
  say('');
}

// ---------------------------------------------------------------------------------------------
// Myrclan commitment and recovery: 4 Boar Riders charge 3 Sentinels + 3 Archers. The Crown
// counterattacks (2 Lancers join) either during the winded window or after it has passed.
function recovery(braced: boolean, counterAt: 'winded' | 'late' | 'none', seed: number) {
  const g = arena('myr', 'crown');
  const sent = place(g, 1, Array(3).fill('sentinel'), 36, 13, 1, seed);
  const arch = place(g, 1, Array(3).fill('archer'), 38.5, 13, 1, seed);
  const lanc = counterAt !== 'none' ? place(g, 1, Array(2).fill('lancer'), 41, 13.5, 1, seed) : [];
  for (const s of sent) s.stance = braced;
  const riders = place(g, 0, Array(4).fill('boarrider'), 16, 13, 1, seed);
  for (const u of [...sent, ...arch, ...lanc]) g.issue({ type: 'hold', player: 1, units: [u.id] });
  g.issue({ type: 'attackMove', player: 0, units: ids(riders), x: 44, y: 14 });
  let gores = 0;
  run(g, 20 * 20, () => (gores += g.drainEvents().filter((e) => e.type === 'gore').length) > 0);
  // Myrclan stays committed (keeps fighting); the Crown counters at once, while the riders are
  // winded, or once the window has passed. Everything is measured 16 s after the first Gore.
  const crown = [...sent, ...arch, ...lanc];
  const delay = counterAt === 'late' ? CONFIG.myr.gore.windedSeconds + 0.5 : 0;
  run(g, 20 * delay);
  if (counterAt !== 'none') {
    for (const s of sent) s.stance = false;
    g.issue({ type: 'attackMove', player: 1, units: ids(alive(g, crown)), x: 10, y: 14 });
  }
  run(g, 20 * (16 - delay));
  return { riders: left(g, riders), crown: left(g, crown) };
}
if (want('recovery')) {
  say('## Myrclan: committed charge and punishable recovery\n');
  say('4 Boar Riders charge 3 Sentinels backed by 3 Archers and keep fighting; measured 16 s after the first Gore. The Crown (with 2 Lancers) counterattacks at once or after the winded window. Value left = share of own cost.\n');
  say('| Sentinels | Crown counterattack | rider value left | Crown value left |');
  say('|---|---|---|---|');
  for (const braced of [false, true])
    for (const c of ['none', 'winded', 'late'] as const) {
      const rs = SEEDS.map((s) => recovery(braced, c, s));
      say(`| ${braced ? 'braced (Shield Stance)' : 'not braced'} | ${c === 'none' ? 'none (holds)' : c === 'winded' ? 'at once, riders winded' : 'after the winded window'} | ${pct(avg(rs.map((r) => r.riders)))} | ${pct(avg(rs.map((r) => r.crown)))} |`);
    }
  say('');
}

// ---------------------------------------------------------------------------------------------
// Thornwild repeated engagements: fight 9 s, Thornwild withdraws for 35 s, fight again.
// 'chase': the enemy pursues at once instead of resting. Regrowth ablation: no regrowth at all.
function rhythm(enemy: FactionId, mode: 'continuous' | 'disengage' | 'chase', seed: number, regrow = true) {
  return withConfig(
    [
      [CONFIG.wild, 'unitRegen', regrow ? CONFIG.wild.unitRegen : 0],
      [CONFIG.wild, 'unitRegenShare', regrow ? CONFIG.wild.unitRegenShare : 0],
    ],
    () => {
      const g = arena('wild', enemy);
      const W: UnitType[] = ['thornguard', 'thornguard', 'thornguard', 'slinger', 'slinger', 'slinger', 'thornguard'];
      const E: UnitType[] = enemy === 'crown' ? ['guard', 'guard', 'guard', 'archer', 'archer', 'archer'] : ['boarguard', 'boarguard', 'boarguard', 'gnoll', 'gnoll', 'gnoll'];
      const w = place(g, 0, W, 14, 13, 3, seed), e = place(g, 1, E, 36, 13, 3, seed);
      g.issue({ type: 'attackMove', player: 0, units: ids(w), x: 44, y: 14 });
      g.issue({ type: 'attackMove', player: 1, units: ids(e), x: 6, y: 14 });
      let regrown = 0;
      if (mode !== 'continuous') {
        run(g, 20 * 6);
        run(g, 20 * 9, gone(g, w, e));
        g.issue({ type: 'move', player: 0, units: ids(alive(g, w)), x: 3, y: 14 });
        if (mode === 'chase') g.issue({ type: 'attackMove', player: 1, units: ids(alive(g, e)), x: 2, y: 14 });
        else g.issue({ type: 'move', player: 1, units: ids(alive(g, e)), x: 50, y: 14 });
        const hp0 = alive(g, w).reduce((s, u) => s + u.hp, 0);
        run(g, 20 * 35, gone(g, w, e));
        regrown = alive(g, w).reduce((s, u) => s + u.hp, 0) - hp0;
        g.issue({ type: 'attackMove', player: 0, units: ids(alive(g, w)), x: 50, y: 14 });
        g.issue({ type: 'attackMove', player: 1, units: ids(alive(g, e)), x: 3, y: 14 });
      }
      run(g, 20 * 150, gone(g, w, e));
      return { w: left(g, w, 0.7), e: left(g, e, 0.7), regrown };
    },
  );
}
if (want('rhythm')) {
  say('## Thornwild: disengage, regrow, return\n');
  say('7 Thornwild (4 Thornguard, 3 Slingers) against 6 enemy line + ranged. Disengage: 9 s fight, 35 s apart, fight to the end. Chase: the enemy pursues the withdrawal. Value left at wood 0.7.\n');
  say('| enemy | mode | regrowth | Thornwild wins | value left wild / enemy | health regrown while apart |');
  say('|---|---|---|---|---|---|');
  for (const enemy of ['crown', 'myr'] as FactionId[])
    for (const [mode, regrow] of [['continuous', true], ['disengage', true], ['disengage', false], ['chase', true]] as Array<['continuous' | 'disengage' | 'chase', boolean]>) {
      const rs = SEEDS.map((s) => rhythm(enemy, mode, s, regrow));
      say(`| ${enemy} | ${mode} | ${regrow ? 'on' : 'off'} | ${rs.filter((r) => r.w > r.e).length}/${rs.length} | ${pct(avg(rs.map((r) => r.w)))} / ${pct(avg(rs.map((r) => r.e)))} | ${f1(avg(rs.map((r) => r.regrown)))} |`);
    }
  say('');
}

// ---------------------------------------------------------------------------------------------
// Thornwild retreat under pursuit: the armies fight for 8 s, then Thornwild withdraws straight
// back while the enemy chases for 15 s. Without a patch, or with the Slingers laying Briar Patches
// across the chase as they turn (the skill's job). How much does Thornwild lose on the way out?
function retreat(enemy: FactionId, patch: boolean, seed: number) {
  const g = arena('wild', enemy, 140, 30);
  const W: UnitType[] = ['thornguard', 'thornguard', 'thornguard', 'slinger', 'slinger', 'slinger', 'thornguard'];
  const E: UnitType[] = enemy === 'crown' ? ['guard', 'guard', 'guard', 'archer', 'archer', 'archer'] : ['boarguard', 'boarguard', 'boarguard', 'gnoll', 'gnoll', 'gnoll'];
  const w = place(g, 0, W, 104, 13, 3, seed, true), e = place(g, 1, E, 92, 13, 3, seed);
  g.issue({ type: 'attackMove', player: 0, units: ids(w), x: 60, y: 14 });
  g.issue({ type: 'attackMove', player: 1, units: ids(e), x: 138, y: 14 });
  run(g, 20 * 3); // close in
  run(g, 20 * 8, gone(g, w, e));
  const before = left(g, w, 0.7), alive0 = alive(g, w).length;
  const foes = alive(g, e);
  const fx = foes.reduce((s, u) => s + u.x, 0) / Math.max(1, foes.length), fy = foes.reduce((s, u) => s + u.y, 0) / Math.max(1, foes.length);
  for (const u of alive(g, w)) {
    if (patch && u.type === 'slinger') {
      // Each Slinger seeds a patch just in front of the chasers, then runs.
      g.issue({ type: 'skill', player: 0, units: [u.id], skill: 'briarpatch', targetId: -1, x: fx + 1.5, y: fy + ((u.id % 3) - 1) * 1.5 });
      g.issue({ type: 'move', player: 0, units: [u.id], x: 138, y: 14, queued: true });
    } else g.issue({ type: 'move', player: 0, units: [u.id], x: 138, y: 14 });
  }
  g.issue({ type: 'attackMove', player: 1, units: ids(foes), x: 138, y: 14 });
  run(g, 20 * 15, () => !alive(g, w).length);
  return { lost: before - left(g, w, 0.7), unitsLost: alive0 - alive(g, w).length, zones: g.state.zones.length };
}
if (want('retreat')) {
  say('## Thornwild control: withdrawing under pursuit\n');
  say('7 Thornwild fight 6 enemy line + ranged for 8 s, then withdraw straight back for 15 s while the enemy chases; with or without the three Slingers laying Briar Patches across the chase as they turn. Value lost during the withdrawal (share of Thornwild cost, wood 0.7) and units lost on the way out.\n');
  say('| enemy | Briar Patches | value lost withdrawing | units lost withdrawing |');
  say('|---|---|---|---|');
  for (const enemy of ['crown', 'myr'] as FactionId[])
    for (const patch of [false, true]) {
      const rs = SEEDS.map((sd) => retreat(enemy, patch, sd));
      say(`| ${enemy} | ${patch ? 'laid' : 'none'} | ${pct(avg(rs.map((r) => r.lost)))} | ${f1(avg(rs.map((r) => r.unitsLost)))} |`);
    }
  say('');
}

// ---------------------------------------------------------------------------------------------
// Thornwild's control tools covering a withdrawal: the retreat above with a level-3 Warden, using
// one tool at a time (or all): Entangle on the lead chaser, Wild Howl, Briar Patches; and a
// specialist variant where a Bark Sentinel and a Shapeshifter (replacing two Thornguards) use
// Bark Shield on the most hurt ally and Rootbind on the lead chaser.
type Tool = 'none' | 'entangle' | 'howl' | 'patch' | 'all' | 'specialists';
function covered(enemy: FactionId, tool: Tool, seed: number) {
  const g = arena('wild', enemy, 140, 30);
  const spec = tool === 'specialists';
  const W: UnitType[] = spec ? ['barksentinel', 'shifter', 'thornguard', 'slinger', 'slinger', 'slinger', 'thornguard'] : ['thornguard', 'thornguard', 'thornguard', 'slinger', 'slinger', 'slinger', 'thornguard'];
  const E: UnitType[] = enemy === 'crown' ? ['guard', 'guard', 'guard', 'archer', 'archer', 'archer'] : ['boarguard', 'boarguard', 'boarguard', 'gnoll', 'gnoll', 'gnoll'];
  const w = [...place(g, 0, W, 104, 13, 3, seed, true), heroFor(g, 0, 'wild', 107, 14, 3)];
  const e = place(g, 1, E, 92, 13, 3, seed);
  const hw = w[w.length - 1];
  g.issue({ type: 'attackMove', player: 0, units: ids(w), x: 60, y: 14 });
  g.issue({ type: 'attackMove', player: 1, units: ids(e), x: 138, y: 14 });
  run(g, 20 * 3);
  run(g, 20 * 8, gone(g, w, e));
  const before = left(g, w, 0.7), alive0 = alive(g, w).length;
  const use = (t: Tool) => tool === t || tool === 'all';
  // Commands take effect on the next step: a unit given a cast or skill gets its retreat queued
  // behind it (seedBriar queues its own).
  const busy = new Set<number>();
  if (use('howl') && g.state.entities[hw.id]) {
    g.issue({ type: 'cast', player: 0, units: [hw.id], ability: 'howl', targetId: -1 });
    busy.add(hw.id);
  }
  for (const u of alive(g, w)) {
    if (use('patch') && u.type === 'slinger' && seedBriar(g, 0, u, alive(g, e), 138, 1)) continue;
    g.issue({ type: 'move', player: 0, units: [u.id], x: 138, y: 14, queued: busy.has(u.id) });
  }
  g.issue({ type: 'attackMove', player: 1, units: ids(alive(g, e)), x: 138, y: 14 });
  for (let t = 0; t < 20 * 15 && alive(g, w).length; t++) {
    g.step();
    if (t % 10) continue;
    const W2 = alive(g, w), E2 = alive(g, e);
    if (!E2.length) break;
    // The chaser nearest to the rearmost Thornwild unit leads the pursuit.
    const rear = W2.reduce((a, u) => (u.x < a.x ? u : a), W2[0]);
    const lead = E2.reduce((a, x) => (Math.hypot(x.x - rear.x, x.y - rear.y) < Math.hypot(a.x - rear.x, a.y - rear.y) ? x : a), E2[0]);
    if ((use('entangle')) && g.state.entities[hw.id] && !castProblem(g, hw, 'entangle', lead.id)) {
      g.issue({ type: 'cast', player: 0, units: [hw.id], ability: 'entangle', targetId: lead.id });
      g.issue({ type: 'move', player: 0, units: [hw.id], x: 138, y: 14, queued: true });
    }
    if (spec) {
      const sh = W2.find((u) => u.type === 'shifter' && (u.ready.root ?? 0) <= g.state.tick && u.order?.type !== 'skill');
      if (sh && Math.hypot(lead.x - sh.x, lead.y - sh.y) <= CONFIG.skills.root.range) {
        g.issue({ type: 'skill', player: 0, units: [sh.id], skill: 'root', targetId: lead.id });
        g.issue({ type: 'move', player: 0, units: [sh.id], x: 138, y: 14, queued: true });
      }
      const bs = W2.find((u) => u.type === 'barksentinel' && (u.ready.barkshield ?? 0) <= g.state.tick && u.order?.type !== 'skill');
      const hurt = W2.filter((u) => Math.hypot(u.x - (bs?.x ?? 0), u.y - (bs?.y ?? 0)) <= CONFIG.skills.barkshield.range).sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp)[0];
      if (bs && hurt) {
        g.issue({ type: 'skill', player: 0, units: [bs.id], skill: 'barkshield', targetId: hurt.id });
        g.issue({ type: 'move', player: 0, units: [bs.id], x: 138, y: 14, queued: true });
      }
    }
  }
  return { lost: before - left(g, w, 0.7), unitsLost: alive0 - alive(g, w).length };
}
if (want('tools')) {
  say('## Thornwild control tools covering a withdrawal\n');
  say('The withdrawal above, with a level-3 Warden; one tool at a time, or all of them. Specialists: a Bark Sentinel and a Shapeshifter replace two Thornguards and use Bark Shield (most hurt ally) and Rootbind (lead chaser). Value lost withdrawing (share of Thornwild cost, wood 0.7).\n');
  say('| enemy | tool | value lost withdrawing | units lost |');
  say('|---|---|---|---|');
  for (const enemy of ['crown', 'myr'] as FactionId[])
    for (const tool of ['none', 'entangle', 'howl', 'patch', 'all', 'specialists'] as Tool[]) {
      const rs = SEEDS.map((sd) => covered(enemy, tool, sd));
      say(`| ${enemy} | ${tool} | ${pct(avg(rs.map((r) => r.lost)))} | ${f1(avg(rs.map((r) => r.unitsLost)))} |`);
    }
  say('');
}

// ---------------------------------------------------------------------------------------------
// Equal-investment armies: both sides attack-move on open ground, mirrored, two wood prices.
const COMPS: Record<string, string[]> = {
  mixed: ['melee', 'melee', 'ranged', 'melee', 'ranged', 'cavalry', 'support', 'ranged', 'melee'],
  melee: ['melee'],
  ranged: ['ranged', 'ranged', 'melee'],
  cavalry: ['cavalry', 'cavalry', 'melee'],
  elite: ['melee', 'ranged', 'elite', 'support', 'melee', 'ranged'],
};
const ELITE: Record<FactionId, string> = { crown: 'musketeer', wild: 'shifter', myr: 'minotaur' };
function armyOf(f: FactionId, comp: string, budget: number, wood: number): UnitType[] {
  const outList: UnitType[] = [];
  let spent = 0;
  for (let i = 0; i < 200; i++) {
    const role = COMPS[comp][i % COMPS[comp].length];
    const t = (role === 'elite' ? ELITE[f] : (FACTION[f].units as Record<string, string>)[role]) as UnitType;
    const c = U[t].cost.gold + wood * U[t].cost.wood;
    if (spent + c > budget) break;
    outList.push(t);
    spent += c;
  }
  return outList;
}
function fight(a: FactionId, b: FactionId, comp: string, seed: number, mirror: boolean, wood: number, budget: number) {
  const g = arena(mirror ? b : a, mirror ? a : b, 48, 30);
  const L = mirror ? b : a, R = mirror ? a : b;
  const pl = place(g, 0, armyOf(L, comp, budget, wood), 10, 9, 3, seed);
  const pr = place(g, 1, armyOf(R, comp, budget, wood), 36, 9, 3, seed, true);
  g.issue({ type: 'attackMove', player: 0, units: ids(pl), x: 44, y: 13 });
  g.issue({ type: 'attackMove', player: 1, units: ids(pr), x: 4, y: 13 });
  run(g, 20 * 150, gone(g, pl, pr));
  const [ua, ub] = mirror ? [pr, pl] : [pl, pr];
  return { a: left(g, ua, wood), b: left(g, ub, wood) };
}
if (want('armies')) {
  say('## Equal-investment armies (open field, head-on)\n');
  say('Budget 2400 per side; wood priced at 0.5 and 1.0 gold. Wins for the first-named of 2 x seeds games (sides mirrored).\n');
  const comps = Object.keys(COMPS);
  say(`| match-up | wood | ${comps.join(' | ')} |`);
  say(`|---|---|${comps.map(() => '---').join('|')}|`);
  for (const [a, b] of [['crown', 'myr'], ['crown', 'wild'], ['myr', 'wild']] as Array<[FactionId, FactionId]>)
    for (const wood of [0.5, 1]) {
      const cells = comps.map((c) => {
        const rs = SEEDS.slice(0, 3).flatMap((s) => [fight(a, b, c, s, false, wood, 2400), fight(a, b, c, s, true, wood, 2400)]);
        return `${rs.filter((r) => r.a > r.b).length}/${rs.length}`;
      });
      say(`| ${a} vs ${b} | ${wood} | ${cells.join(' | ')} |`);
    }
  say('');
}

console.log(out.join('\n'));
