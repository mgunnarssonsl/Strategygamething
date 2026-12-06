// Core abilities of ordinary troops: one per unit type (tuning in CONFIG.skills).
//
// Three kinds:
// - Modes, toggled (Take Root, Longshot, Brace Frame, Shield Wall, Prowl). A mode has a
//   setup time before it works and a pack-up time before it ends; "planted" modes (Take
//   Root, Longshot, Brace Frame) hold the unit still the whole time. A Move or Attack-move
//   order packs a planted unit up first and then goes. A Shield Wall or a Prowl just walks
//   slowly. Changing type (specializing, mounting, shape-shifting) drops any mode.
// - Instant skills with no target (Thorn Volley, Life Link, Bellow).
// - Targeted skills: the unit walks into range, then acts (see elite.updateSkill, which
//   calls fireTroopSkill).
//
// Faction identities: Thornwild controls (roots, slows), spreads damage over groups
// (Thorn Volley), regrows (Take Root, Life Link) and coordinates (Hunt Mark, Grasping Roots
// setting up a Volley). The Crown holds and protects (Shield Wall, Longshot, Brace Frame,
// Rescue Prayer, Lance Charge, Spyglass). Myrclan breaks the line (Bellow, Barbed Javelin,
// Hurl Boulder, Bitter Tonic, Scent Trail).
//
// Deterministic: units in ascending id order, distances by dmath, ties by id.

import { CONFIG, secondsToTicks, TICK_RATE, type SkillId } from './config';
import { attackDef, canAttack, dealDamage, isEnemy, targetable } from './combat';
import type { Game } from './game';
import { isWorker } from './factions';
import { researched } from './tech';
import type { Buff, BuffKind, Projectile, Unit } from './types';
import { len } from './dmath';
import { creditHeal } from './elite';

const S = () => CONFIG.skills;

/** Toggled skills, and those that hold the unit still. */
const MODES = new Set<SkillId>(['takeroot', 'longshot', 'deploy', 'shieldwall', 'prowl']);
const PLANTED = new Set<SkillId>(['takeroot', 'longshot', 'deploy']);
/** Skills with no target that act at once. */
const INSTANT = new Set<SkillId>(['volley', 'lifelink', 'bellow']);
const WOLVES = new Set<string>(['naturewolf', 'wolfrider']);

export const isModeSkill = (s: SkillId) => MODES.has(s);
export const isInstantTroopSkill = (s: SkillId) => INSTANT.has(s);

/** In mode `skill`, fully set up. */
export function modeOn(u: Unit, skill: SkillId): boolean {
  return u.mode?.skill === skill && u.mode.phase === 'on';
}

/** Held still by a planted mode (setting up, set, or packing up). */
export function planted(u: Unit): boolean {
  return !!u.mode && PLANTED.has(u.mode.skill);
}

function setup(skill: SkillId): number {
  const d = S()[skill] as { setup?: number };
  return secondsToTicks(d.setup ?? 0);
}

function pack(skill: SkillId): number {
  const d = S()[skill] as { pack?: number };
  return secondsToTicks(d.pack ?? 0);
}

/** A buff of one kind at a time: a new one replaces the old (marks and links never stack). */
export function setBuff(u: Unit, kind: BuffKind, until: number, amount: number): void {
  u.buffs = u.buffs.filter((b) => b.kind !== kind);
  u.buffs.push({ kind, until, amount });
}

/** Like setBuff, but a stronger or longer effect already there is kept. */
function strongerBuff(u: Unit, kind: BuffKind, until: number, amount: number): void {
  const old = u.buffs.find((b) => b.kind === kind);
  if (old && old.amount >= amount && old.until >= until) return;
  if (old && old.amount > amount) {
    old.until = Math.max(old.until, until);
    return;
  }
  setBuff(u, kind, Math.max(until, old?.until ?? 0), amount);
}

function buff(u: Unit, kind: BuffKind): Buff | undefined {
  return u.buffs.find((b) => b.kind === kind);
}

/** A slow from a thorn or a javelin: the stronger one wins, never summed. */
export function applySlow(t: Unit, amount: number, until: number): void {
  strongerBuff(t, 'slow', until, amount);
}

// ---- modes ----------------------------------------------------------------------------

/** Toggle a mode: on (through setup), or off (through packing up). */
export function toggleMode(game: Game, u: Unit, skill: SkillId): void {
  const tick = game.state.tick;
  u.ready[skill] = tick + secondsToTicks(S()[skill].cooldown);
  const m = u.mode;
  if (m && m.skill === skill && m.phase !== 'packing') {
    endMode(game, u);
    return;
  }
  const s = setup(skill);
  u.mode = { skill, phase: s > 0 ? 'setup' : 'on', start: tick, until: tick + s };
  if (PLANTED.has(skill)) u.move = null;
  game.emit({ type: 'skill', player: u.owner, id: u.id, skill, phase: s > 0 ? 'start' : 'fire', targetId: -1, x: u.x, y: u.y });
}

/** Leave a mode: pack up if it takes time, else at once. */
export function endMode(game: Game, u: Unit): void {
  const m = u.mode;
  if (!m || m.phase === 'packing') return;
  const p = pack(m.skill);
  const tick = game.state.tick;
  if (p > 0 && PLANTED.has(m.skill)) u.mode = { skill: m.skill, phase: 'packing', start: tick, until: tick + p };
  else u.mode = null;
  game.emit({ type: 'skill', player: u.owner, id: u.id, skill: m.skill, phase: 'cancel', targetId: -1, x: u.x, y: u.y });
}

/** A Move or Attack-move order: a planted unit packs up first (and then walks). */
export function packForMove(game: Game, u: Unit): void {
  if (planted(u)) endMode(game, u);
}

/** Per tick: setups finish, pack-ups end, Prowls break, Take Root and Life Link heal. */
export function updateTroopSkills(game: Game, units: readonly Unit[]): void {
  const tick = game.state.tick;
  const second = tick % TICK_RATE === 0;
  for (const u of units) {
    const m = u.mode;
    if (m) {
      if (m.phase === 'setup' && tick >= m.until) {
        m.phase = 'on';
        m.start = tick;
        game.emit({ type: 'skill', player: u.owner, id: u.id, skill: m.skill, phase: 'fire', targetId: -1, x: u.x, y: u.y });
      } else if (m.phase === 'packing' && tick >= m.until) u.mode = null;
      // A prowling Fox gives itself away by fighting or being hurt.
      if (u.mode?.skill === 'prowl' && (u.fought > m.start || u.hurt > m.start)) endMode(game, u);
      if (second && modeOn(u, 'takeroot') && u.hp < u.maxHp) u.hp = Math.min(u.maxHp, u.hp + S().takeroot.regen * rootBoost(game, u.owner));
    }
    // A Bellow's taunt runs out: back to the attack-move it interrupted.
    const taunt = buff(u, 'taunted');
    if (taunt && taunt.until - tick <= 1) {
      const o = u.order;
      if (o?.type === 'attack' && !o.auto && o.targetId === taunt.amount) u.order = { type: 'attackMove', x: o.anchorX, y: o.anchorY, targetId: -1 };
      u.buffs = u.buffs.filter((b) => b !== taunt);
    }
    const link = buff(u, 'link');
    if (link && (link.until - tick) % TICK_RATE === 0 && link.until > tick) pulseLink(game, u, link, units);
  }
}

function rootBoost(game: Game, owner: number): number {
  return researched(game, owner, 'deeproots') ? CONFIG.wild.deepRootsFactor : 1;
}

/** Walking speed factor from modes and the hunt. */
export function modeSpeed(u: Unit): number {
  let f = 1;
  const m = u.mode;
  if (m) {
    if (PLANTED.has(m.skill)) return 0;
    if (m.skill === 'shieldwall') f *= S().shieldwall.speed;
    if (m.skill === 'prowl') f *= S().prowl.speed;
  }
  // Wolves on the hunt run faster while they chase their prey.
  if (WOLVES.has(u.type)) {
    const h = buff(u, 'hunting');
    const o = u.order as { type: string; targetId?: number } | null;
    if (h && o && (o.type === 'attack' || o.type === 'attackMove') && o.targetId === h.amount) f *= 1 + S().huntmark.speed;
  }
  return f;
}

export function modeRange(u: Unit): number {
  if (modeOn(u, 'longshot')) return S().longshot.bonus;
  if (modeOn(u, 'deploy')) return S().deploy.bonus;
  return 0;
}

export function modeAttackSlow(u: Unit): number {
  return modeOn(u, 'longshot') ? S().longshot.attackSlow : 0;
}

export function modeArmor(u: Unit): number {
  return modeOn(u, 'takeroot') ? S().takeroot.armor : 0;
}

/** Shove-proof: a rooted Thornguard, a planted archer or a staked frame cannot be pushed. */
export function unshovable(u: Unit): boolean {
  return planted(u);
}

/**
 * Shield Wall against arrows, shots, bolts and towers: the Guard itself takes less, and so
 * do allies beside it (the best cover counts once, never summed).
 */
export function rangedTakenFactor(game: Game, t: Unit, ranged: boolean): number {
  if (!ranged) return 1;
  const sw = S().shieldwall;
  if (modeOn(t, 'shieldwall')) return sw.selfRanged;
  for (const g of game.units()) {
    if (g.owner !== t.owner || g.id === t.id || !modeOn(g, 'shieldwall')) continue;
    if (len(g.x - t.x, g.y - t.y) - g.radius - t.radius <= sw.cover) return sw.coverRanged;
  }
  return 1;
}

// ---- Prowl and Scent Trail: who sees whom ---------------------------------------------

let detectTick = -1;
let detectGame: Game | null = null;
const detectCache = new Map<number, boolean>();

/**
 * A prowling Fox in plain sight is still seen only by a player with a unit or building
 * within `detect` tiles of it. Pure function of the state (cached per tick).
 */
export function prowlerDetected(game: Game, player: number, u: Unit): boolean {
  // Per game and tick: two games in one process (a replay check beside a match) never share it.
  if (game.state.tick !== detectTick || game !== detectGame) {
    detectTick = game.state.tick;
    detectGame = game;
    detectCache.clear();
  }
  const key = u.id * 64 + player;
  const hit = detectCache.get(key);
  if (hit !== undefined) return hit;
  const r = S().prowl.detect;
  let seen = false;
  for (const e of game.units()) {
    if (e.owner === player && !e.hidden && len(e.x - u.x, e.y - u.y) - e.radius <= r) {
      seen = true;
      break;
    }
  }
  if (!seen)
    for (const b of game.buildings()) {
      if (b.owner !== player) continue;
      const dx = Math.max(b.tx - u.x, 0, u.x - (b.tx + b.w));
      const dy = Math.max(b.ty - u.y, 0, u.y - (b.ty + b.h));
      if (len(dx, dy) <= r) {
        seen = true;
        break;
      }
    }
  detectCache.set(key, seen);
  return seen;
}

export const prowling = (u: Unit) => modeOn(u, 'prowl');

/** Scent Trail: `player` sees this unit wherever it is. */
export function scentedBy(u: Unit, player: number): boolean {
  const b = buff(u, 'scent');
  return !!b && b.amount === player;
}

// ---- volleys ----------------------------------------------------------------------------

/**
 * A Slinger with Thorn Volley loosing at `t`: up to `extra` other enemies near the target
 * get a thorn of their own for `share` of the damage. Distinct targets only (the nearest
 * to the target first, ties by id). Every thorn of the volley slows. Returns the extra
 * projectiles to launch; spends one throw.
 */
export function volleyThrow(game: Game, u: Unit, primary: Projectile): Projectile[] {
  const b = buff(u, 'volley');
  if (!b || b.amount <= 0) return [];
  const v = S().volley;
  const t = game.unit(primary.targetId);
  const slowTicks = secondsToTicks(v.slowSeconds);
  primary.slow = v.slow;
  primary.slowTicks = slowTicks;
  b.amount--;
  if (b.amount <= 0) u.buffs = u.buffs.filter((x) => x !== b);
  if (!t) return [];
  const near: Array<{ e: Unit; d: number }> = [];
  for (const e of game.units()) {
    if (e.id === t.id || !isEnemy(game, u.owner, e.owner) || !targetable(e) || !game.vision.canSee(u.owner, e)) continue;
    const d = len(e.x - t.x, e.y - t.y);
    if (d <= v.radius) near.push({ e, d });
  }
  near.sort((a, b2) => a.d - b2.d || a.e.id - b2.e.id);
  return near.slice(0, v.extra).map(({ e }) => ({
    ...primary,
    id: game.state.nextId++,
    targetId: e.id,
    damage: primary.damage * v.share,
    tx: e.x,
    ty: e.y,
  }));
}

// ---- Life Link ---------------------------------------------------------------------------

/** One pulse: a second's share of the budget, split between the linked allies that are hurt. */
function pulseLink(game: Game, mender: Unit, link: Buff, units: readonly Unit[]): void {
  const l = S().lifelink;
  let pot = Math.min(link.amount, l.budget / l.seconds);
  const linked = units.filter(
    (a) => game.state.entities[a.id] && a.hp < a.maxHp && a.buffs.some((b) => b.kind === 'linked' && b.amount === mender.id) && len(a.x - mender.x, a.y - mender.y) <= l.leash,
  );
  // Two passes: what the less hurt cannot take goes to the others.
  for (let pass = 0; pass < 2 && pot > 0.01; pass++) {
    const open = linked.filter((a) => a.hp < a.maxHp);
    if (!open.length) break;
    const each = pot / open.length;
    for (const a of open) {
      const amount = Math.min(each, a.maxHp - a.hp);
      if (amount <= 0) continue;
      a.hp += amount;
      pot -= amount;
      link.amount -= amount;
      creditHeal(game, mender, a, amount);
      game.emit({ type: 'heal', player: mender.owner, id: a.id, source: mender.id, amount: Math.round(amount), x: a.x, y: a.y });
    }
  }
  if (link.amount <= 0.01) mender.buffs = mender.buffs.filter((b) => b !== link);
}

/** The allies a Life Link would join: the most hurt (by share) within range, ties by id. */
export function linkCandidates(game: Game, mender: Unit): Unit[] {
  const l = S().lifelink;
  return game
    .units()
    .filter((a) => a.owner === mender.owner && a.id !== mender.id && !a.hidden && a.hp < a.maxHp && len(a.x - mender.x, a.y - mender.y) - a.radius <= l.range)
    .sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp || a.id - b.id)
    .slice(0, l.links);
}

// ---- problems and firing -------------------------------------------------------------------

/** Extra reasons a troop skill cannot be used now (beyond cooldown and target), or null. */
export function troopSkillProblem(game: Game, u: Unit, skill: SkillId): string | null {
  if (skill === 'lifelink' && !linkCandidates(game, u).length) return `No wounded allies within ${S().lifelink.range} tiles.`;
  if (skill === 'volley' && buff(u, 'volley')) return 'Thorn Volley is already readied.';
  if (MODES.has(skill) && u.mode && u.mode.skill !== skill) return `Busy with ${S()[u.mode.skill].name}.`;
  return null;
}

/** Skills with no target that act at once. */
export function instantTroopSkill(game: Game, u: Unit, skill: SkillId): void {
  const tick = game.state.tick;
  u.ready[skill] = tick + secondsToTicks(S()[skill].cooldown);
  if (skill === 'volley') {
    const v = S().volley;
    setBuff(u, 'volley', tick + secondsToTicks(v.seconds), v.shots);
  } else if (skill === 'lifelink') {
    const l = S().lifelink;
    const until = tick + secondsToTicks(l.seconds);
    for (const a of linkCandidates(game, u)) setBuff(a, 'linked', until, u.id);
    setBuff(u, 'link', until, l.budget);
  } else if (skill === 'bellow') {
    const b = S().bellow;
    strongerBuff(u, 'ward', tick + secondsToTicks(b.seconds), b.armor);
    for (const e of game.units()) {
      if (!isEnemy(game, u.owner, e.owner) || !targetable(e) || e.hero || isWorker(e.type) || !canAttack(e) || e.dash) continue;
      if (len(e.x - u.x, e.y - u.y) - e.radius > b.radius) continue;
      // A short taunt: when it ends the soldier attack-moves on to where it was heading
      // (kept in the anchor), or holds the ground it stood on.
      const was = e.order;
      const back = was?.type === 'attackMove' ? { x: was.x, y: was.y } : was?.type === 'attack' ? { x: was.anchorX, y: was.anchorY } : { x: e.x, y: e.y };
      e.order = { type: 'attack', targetId: u.id, auto: false, anchorX: back.x, anchorY: back.y, lastX: u.x, lastY: u.y };
      e.move = null;
      setBuff(e, 'taunted', tick + secondsToTicks(b.taunt), u.id);
    }
  }
  game.emit({ type: 'skill', player: u.owner, id: u.id, skill, phase: 'fire', targetId: -1, x: u.x, y: u.y });
}

/**
 * A targeted troop skill, in range: act. `t` is the unit targeted (enemy or ally), `at` the
 * spot. Returns false for skills it does not handle.
 */
export function fireTroopSkill(game: Game, u: Unit, skill: SkillId, t: Unit | null, at: { x: number; y: number }): boolean {
  const tick = game.state.tick;
  const ready = () => (u.ready[skill] = tick + secondsToTicks(S()[skill].cooldown));
  const fire = (x: number, y: number, targetId: number) => game.emit({ type: 'skill', player: u.owner, id: u.id, skill, phase: 'fire', targetId, x, y });
  switch (skill) {
    case 'graspingroots': {
      const g = S().graspingroots;
      ready();
      for (const e of game.units()) {
        if (!isEnemy(game, u.owner, e.owner) || !targetable(e) || len(e.x - at.x, e.y - at.y) - e.radius > g.radius) continue;
        setBuff(e, 'root', tick + secondsToTicks(e.hero ? g.heroSeconds : g.seconds), 1);
        e.move = null;
        e.dash = null; // a charge caught in the roots stops there
      }
      fire(at.x, at.y, -1);
      u.order = null;
      return true;
    }
    case 'huntmark': {
      const h = S().huntmark;
      ready();
      const until = tick + secondsToTicks(h.seconds);
      setBuff(t!, 'hunted', until, u.owner);
      dealDamage(game, u.id, u.owner, t!, h.damage, 'normal');
      fire(t!.x, t!.y, t!.id);
      if (!game.state.entities[t!.id]) {
        u.order = null;
        return true;
      }
      // The pack joins in: wolves near the biter run it down.
      for (const w of game.units()) {
        if (w.owner !== u.owner || !WOLVES.has(w.type) || len(w.x - u.x, w.y - u.y) > h.pack) continue;
        setBuff(w, 'hunting', until, t!.id);
        const o = w.order;
        if (w.id === u.id || o === null || (o.type === 'attack' && o.auto)) {
          w.order = { type: 'attack', targetId: t!.id, auto: false, anchorX: w.x, anchorY: w.y, lastX: t!.x, lastY: t!.y };
          w.move = null;
        }
      }
      return true;
    }
    case 'spyglass': {
      const s = S().spyglass;
      ready();
      game.state.reveals.push({ owner: u.owner, x: at.x, y: at.y, radius: s.radius, until: tick + secondsToTicks(s.seconds) });
      fire(at.x, at.y, -1);
      u.order = null;
      return true;
    }
    case 'rescue': {
      const r = S().rescue;
      ready();
      const amount = Math.min(r.heal, t!.maxHp - t!.hp);
      t!.hp += amount;
      creditHeal(game, u, t!, amount);
      strongerBuff(t!, 'ward', tick + secondsToTicks(r.seconds), r.ward);
      game.emit({ type: 'heal', player: u.owner, id: t!.id, source: u.id, amount, x: t!.x, y: t!.y });
      fire(t!.x, t!.y, t!.id);
      u.order = null;
      return true;
    }
    case 'tonic': {
      const r = S().tonic;
      ready();
      const amount = Math.min(r.heal, t!.maxHp - t!.hp);
      t!.hp += amount;
      creditHeal(game, u, t!, amount);
      t!.buffs = t!.buffs.filter((b) => b.kind !== 'root' && b.kind !== 'slow' && b.kind !== 'winded' && b.kind !== 'mark' && b.kind !== 'hunted');
      t!.stun = 0;
      game.emit({ type: 'heal', player: u.owner, id: t!.id, source: u.id, amount, x: t!.x, y: t!.y });
      fire(t!.x, t!.y, t!.id);
      u.order = null;
      return true;
    }
    case 'javelin': {
      const j = S().javelin;
      ready();
      const speed = Math.max(10, attackDef(u).projectileSpeed);
      game.state.projectiles.push({ id: game.state.nextId++, owner: u.owner, sourceId: u.id, targetId: t!.id, x: u.x, y: u.y, px: u.x, py: u.y, speed, damage: j.damage, kind: 'arrow', attackType: 'pierce', stun: 0, splash: 0, tx: t!.x, ty: t!.y, slow: j.slow, slowTicks: secondsToTicks(j.slowSeconds) });
      u.fought = tick;
      fire(t!.x, t!.y, t!.id);
      fightOn(game, u, t!.id);
      return true;
    }
    case 'scent': {
      const s = S().scent;
      ready();
      setBuff(t!, 'scent', tick + secondsToTicks(s.seconds), u.owner);
      fire(t!.x, t!.y, t!.id);
      u.order = null;
      return true;
    }
    case 'hurl': {
      const h = S().hurl;
      ready();
      game.state.projectiles.push({ id: game.state.nextId++, owner: u.owner, sourceId: u.id, targetId: -1, x: u.x, y: u.y, px: u.x, py: u.y, speed: h.speed, damage: h.damage, kind: 'boulder', attackType: 'siege', stun: secondsToTicks(h.stun), splash: h.splash, tx: at.x, ty: at.y });
      u.fought = tick;
      u.cooldown = Math.max(u.cooldown, secondsToTicks(attackDef(u).cooldown));
      fire(at.x, at.y, -1);
      u.order = null;
      return true;
    }
  }
  return false;
}

/** After a targeted skill, keep fighting that enemy. */
function fightOn(game: Game, u: Unit, targetId: number): void {
  const t = game.unit(targetId);
  u.order = t && isEnemy(game, u.owner, t.owner) ? { type: 'attack', targetId, auto: false, anchorX: u.x, anchorY: u.y, lastX: t.x, lastY: t.y } : null;
}
