// Myrclan mechanics: plunder, spears against riders, the Minotaur's cleave,
// the Tusk Sentinel's frontal Brace, the Lizard Rider's Tail Sweep, and the
// hero effects that need more than a buff (Charge impact, Piercing Javelin,
// Snare traps, and the Marsh Oracle's ground zones).
//
// Rules (numbers in CONFIG.myr, CONFIG.skills and CONFIG.hero.abilities;
// all provisional until playtested):
// - Plunder: when a Myrclan unit or building kills an enemy player's unit,
//   its owner gains a share of the victim's gold cost. Neutral camps pay none.
// - Boar Guards and Tusk Sentinels deal extra damage to riders and animals.
// - Cleave: a melee attack with splash > 0 also strikes up to cleaveCap other
//   enemy units within `splash` tiles of its target, at cleaveShare damage.
// - Brace (Tusk Sentinel): while braced, damage from attackers within `arc`
//   radians of its facing is cut to frontTaken; from the flanks and rear it is
//   full. It moves and strikes slowly. Its facing follows its target, so the
//   protected side is always toward the enemy it is fighting.
// - Zones and traps live in state.zones, last a fixed time, and never change
//   the terrain. Everything here runs in entity-id order (deterministic).

import { CONFIG, secondsToTicks, TICK_RATE, type AbilityId } from './config';
import { dealDamage, isEnemy, targetable } from './combat';
import { unitFaction, unitRole } from './factions';
import type { Game } from './game';
import { buffAmount } from './hero';
import type { Unit, Zone } from './types';
import { datan2, dcos, dsin, len } from './dmath';
import { interrupt, isAnimal, isMounted } from './elite';

// ---- plunder ----------------------------------------------------------------------

/** Gold the killer's side plunders from a slain enemy unit (Myrclan only). */
export function plunderFor(game: Game, killer: number, victim: Unit): number {
  const kp = game.state.players[killer];
  const vp = game.state.players[victim.owner];
  if (!kp || !vp || vp.neutral || kp.faction !== 'myr' || victim.owner === killer) return 0;
  return Math.floor(CONFIG.units[victim.type].cost.gold * CONFIG.myr.plunder);
}

// ---- spears against riders ----------------------------------------------------------

const SPEARS = new Set<string>(['boarguard', 'tusksentinel']);

/** Damage multiplier for an attacker against a target (spears versus riders and beasts). */
export function versusBonus(attacker: Unit, target: { kind: string; type: string }): number {
  if (target.kind !== 'unit' || !SPEARS.has(attacker.type)) return 1;
  const t = target.type as Unit['type'];
  const riding = isMounted(t) || isAnimal(t) || unitRole(t) === 'cavalry';
  return riding ? CONFIG.myr.spearVsMounted : 1;
}

// ---- cleave -------------------------------------------------------------------------

/** After a cleaving blow lands on `main`, strike the enemies crowded around it. */
export function cleave(game: Game, attacker: Unit, main: Unit, damage: number, type: Parameters<typeof dealDamage>[5], splash: number): void {
  const victims: Array<{ u: Unit; d: number }> = [];
  for (const e of game.units()) {
    if (e.id === main.id || !isEnemy(game, attacker.owner, e.owner) || !targetable(e)) continue;
    const d = len(e.x - main.x, e.y - main.y) - e.radius;
    if (d <= splash) victims.push({ u: e, d });
  }
  victims.sort((a, b) => a.d - b.d || a.u.id - b.u.id);
  for (const v of victims.slice(0, CONFIG.myr.cleaveCap)) {
    if (game.state.entities[v.u.id]) dealDamage(game, attacker.id, attacker.owner, v.u, damage * CONFIG.myr.cleaveShare, type);
  }
  if (victims.length) game.emit({ type: 'impact', x: main.x, y: main.y, radius: splash });
}

// ---- Brace ----------------------------------------------------------------------------

export const braces = (u: Unit) => u.stance && u.type === 'tusksentinel';

/** Damage share a braced Tusk Sentinel takes from an attacker at (x, y): reduced from the front only. */
export function braceFactor(t: Unit, from: { x: number; y: number } | null): number {
  if (!braces(t) || !from) return 1;
  const b = CONFIG.skills.brace;
  const toward = datan2(from.y - t.y, from.x - t.x);
  let d = toward - t.facing;
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d < -Math.PI) d += 2 * Math.PI;
  return Math.abs(d) <= b.arc ? b.frontTaken : 1;
}

// ---- Tail Sweep -------------------------------------------------------------------------

export function tailSweep(game: Game, u: Unit): void {
  const s = CONFIG.skills.tailsweep;
  for (const e of game.units()) {
    if (!isEnemy(game, u.owner, e.owner) || !targetable(e)) continue;
    const d = len(e.x - u.x, e.y - u.y);
    if (d - e.radius > s.radius) continue;
    const dir = d > 1e-6 ? datan2(e.y - u.y, e.x - u.x) : u.facing;
    for (const f of [1, 0.5]) {
      const nx = e.x + dcos(dir) * s.push * f;
      const ny = e.y + dsin(dir) * s.push * f;
      if (game.nav.canStand(nx, ny, e.radius)) {
        e.x = nx;
        e.y = ny;
        e.move = null;
        break;
      }
    }
    interrupt(game, e);
    if (game.state.entities[e.id]) dealDamage(game, u.id, u.owner, e, s.damage, 'normal');
  }
}

// ---- hero effects -----------------------------------------------------------------------

type AbilityDef = (typeof CONFIG.hero.abilities)[AbilityId];

/** Charge: the impact where the Chieftain stops. Up to `cap` nearest enemies hurt and dazed. */
export function chargeImpact(game: Game, u: Unit): void {
  const d = u.dash;
  if (!d || !d.power) return;
  const victims: Array<{ e: Unit; dist: number }> = [];
  for (const e of game.units()) {
    if (!isEnemy(game, u.owner, e.owner) || !targetable(e)) continue;
    const dist = len(e.x - u.x, e.y - u.y) - e.radius;
    if (dist <= (d.radius ?? 1)) victims.push({ e, dist });
  }
  victims.sort((a, b) => a.dist - b.dist || a.e.id - b.e.id);
  for (const { e } of victims.slice(0, d.cap ?? 1)) {
    interrupt(game, e);
    e.stun = Math.max(e.stun, d.stun ?? 0);
    if (game.state.entities[e.id]) dealDamage(game, u.id, u.owner, e, d.power, 'hero');
  }
  game.emit({ type: 'impact', x: u.x, y: u.y, radius: d.radius ?? 1 });
}

/** Piercing Javelin: a straight line from the hero; the first `cap` enemies along it are hit. */
export function piercingJavelin(game: Game, u: Unit, def: AbilityDef, r: number, x: number, y: number): void {
  const dir = datan2(y - u.y, x - u.x);
  const dx = dcos(dir);
  const dy = dsin(dir);
  const hits: Array<{ e: Unit; along: number }> = [];
  for (const e of game.units()) {
    if (!isEnemy(game, u.owner, e.owner) || !targetable(e)) continue;
    const ex = e.x - u.x;
    const ey = e.y - u.y;
    const along = ex * dx + ey * dy;
    if (along < 0 || along > def.range + 1) continue;
    const across = Math.abs(ex * dy - ey * dx);
    if (across <= def.radius + e.radius) hits.push({ e, along });
  }
  hits.sort((a, b) => a.along - b.along || a.e.id - b.e.id);
  const struck = hits.slice(0, def.bonus[r]);
  for (const { e } of struck) if (game.state.entities[e.id]) dealDamage(game, u.id, u.owner, e, def.damage[r], 'hero');
  const reach = struck.length === def.bonus[r] && struck.length ? struck[struck.length - 1].along : def.range + 1;
  game.emit({ type: 'javelin', player: u.owner, id: u.id, x: u.x, y: u.y, tx: u.x + dx * reach, ty: u.y + dy * reach });
}

/** Snare: set a trap, dropping the oldest of this hero's traps beyond the cap. */
export function setTrap(game: Game, u: Unit, def: AbilityDef, r: number, x: number, y: number): void {
  const mine = game.state.zones.filter((z) => z.kind === 'trap' && z.sourceId === u.id);
  if (mine.length >= CONFIG.hero.trapCap) {
    const oldest = mine[0];
    game.state.zones = game.state.zones.filter((z) => z !== oldest);
  }
  addZone(game, {
    kind: 'trap',
    owner: u.owner,
    sourceId: u.id,
    x,
    y,
    radius: def.radius,
    until: game.state.tick + secondsToTicks(def.duration[r]),
    power: def.damage[r],
    hold: secondsToTicks(def.stun[r]),
    slow: def.bonus[r],
    cap: 1,
  });
}

/** Healing Mist, Bog Field and Spirit Invocation: a timed zone at the spot. */
export function castZone(game: Game, u: Unit, kind: 'mist' | 'bog' | 'spirits', def: AbilityDef, r: number, x: number, y: number): void {
  addZone(game, {
    kind,
    owner: u.owner,
    sourceId: u.id,
    x,
    y,
    radius: def.radius,
    until: game.state.tick + secondsToTicks(def.duration[r]),
    power: kind === 'mist' ? def.heal[r] : kind === 'spirits' ? def.damage[r] : 0,
    hold: 0,
    slow: kind === 'bog' ? def.bonus[r] : 0,
    cap: kind === 'spirits' ? def.bonus[r] : 0,
  });
}

function addZone(game: Game, z: Omit<Zone, 'id' | 'start'>): void {
  game.state.zones.push({ ...z, id: game.state.nextId++, start: game.state.tick });
}

/** Per tick: zones pulse once a second (bog and briar slow continuously); traps wait for prey; expired ones go. */
export function updateZones(game: Game): void {
  const st = game.state;
  if (!st.zones.length) return;
  const tick = st.tick;
  const pulse = (z: Zone) => (tick - z.start) % 20 === 0;
  const fired: Zone[] = [];
  for (const z of st.zones) {
    if (z.kind === 'trap') {
      const prey = game.units().find((e) => isEnemy(game, z.owner, e.owner) && targetable(e) && len(e.x - z.x, e.y - z.y) - e.radius <= z.radius);
      if (!prey) continue;
      interrupt(game, prey);
      prey.move = null;
      prey.buffs = prey.buffs.filter((b) => b.kind !== 'root' && b.kind !== 'slow');
      prey.buffs.push({ kind: 'root', until: tick + z.hold, amount: 1 });
      prey.buffs.push({ kind: 'slow', until: tick + z.hold + secondsToTicks(CONFIG.hero.trapSlowSeconds), amount: z.slow });
      if (st.entities[prey.id]) dealDamage(game, z.sourceId, z.owner, prey, z.power, 'hero');
      game.emit({ type: 'trapSprung', player: z.owner, x: z.x, y: z.y, id: prey.id });
      fired.push(z);
      continue;
    }
    if (z.kind === 'bog' || z.kind === 'briar') {
      if ((tick - z.start) % 5 !== 0) continue;
      for (const e of game.units()) {
        if (!isEnemy(game, z.owner, e.owner) || !targetable(e) || len(e.x - z.x, e.y - z.y) > z.radius) continue;
        // Slowed while inside; the slow fades a moment after leaving. Never stacks above the bog's own.
        const cur = e.buffs.find((b) => b.kind === 'slow');
        if (cur && cur.amount > z.slow) continue;
        e.buffs = e.buffs.filter((b) => b.kind !== 'slow');
        e.buffs.push({ kind: 'slow', until: tick + 8, amount: z.slow });
      }
      continue;
    }
    if (!pulse(z)) continue;
    if (z.kind === 'mist') {
      for (const a of game.units()) {
        if (a.owner !== z.owner || a.hidden || a.hp >= a.maxHp || len(a.x - z.x, a.y - z.y) > z.radius) continue;
        a.hp = Math.min(a.maxHp, a.hp + z.power);
      }
    } else if (z.kind === 'spirits') {
      const near = game
        .units()
        .filter((e) => isEnemy(game, z.owner, e.owner) && targetable(e) && len(e.x - z.x, e.y - z.y) - e.radius <= z.radius)
        .sort((a, b) => len(a.x - z.x, a.y - z.y) - len(b.x - z.x, b.y - z.y) || a.id - b.id)
        .slice(0, z.cap);
      for (const e of near) if (st.entities[e.id]) dealDamage(game, z.sourceId, z.owner, e, z.power, 'hero');
      if (near.length) game.emit({ type: 'spirits', player: z.owner, x: z.x, y: z.y, targets: near.map((e) => e.id) });
    }
  }
  st.zones = st.zones.filter((z) => z.until > tick && !fired.includes(z));
}

/** Endurance: the share of damage still taken (never below 40%). */
export function endureFactor(t: Unit): number {
  return 1 - Math.min(0.6, buffAmount(t, 'endure'));
}

/** Whether a trap is visible to `viewer`: always to its side, to others only when one of their units is close. */
export function trapVisible(game: Game, z: Zone, viewer: number): boolean {
  if (!isEnemy(game, viewer, z.owner)) return true;
  for (const u of game.units()) if (u.owner === viewer && !u.hidden && len(u.x - z.x, u.y - z.y) <= CONFIG.hero.trapSpot) return true;
  return false;
}

export const isMyrUnit = (t: Unit['type']) => unitFaction(t) === 'myr';

// ---- Gore (Boar Rider) ------------------------------------------------------------------
//
// A run-up primes the rider; its next blow lands as a Gore (heavy damage and a daze) and
// leaves it winded for a few seconds: slower, weaker armor, slower to strike again. The
// opening is the counterplay: absorb the first blow (armor, Brace, Shield Stance, spears)
// and punish the winded rider, or deny the run-up by meeting it early. A raised shield
// turns the Gore aside: the rider is staggered instead of its target.

export const gores = (t: Unit['type']) => CONFIG.myr.gore.units.includes(t);
/** A raised shield facing the attacker: Shield Stance, or a Tusk Sentinel's Brace toward it. */
export const shieldBlocks = (t: Unit, from: { x: number; y: number }) => t.stance && (!braces(t) || braceFactor(t, from) < 1);
export const winded = (u: Unit) => u.buffs.some((b) => b.kind === 'winded');
export const primed = (u: Unit) => gores(u.type) && u.momentum >= CONFIG.myr.gore.runUp;

/** Per tick, after movement: run-up builds while moving, bleeds away standing still. */
export function updateMomentum(u: Unit): void {
  const g = CONFIG.myr.gore;
  if (winded(u) || u.dash) {
    u.momentum = 0;
    return;
  }
  const moved = len(u.x - u.px, u.y - u.py);
  u.momentum = moved > 0.02 ? Math.min(g.cap, u.momentum + moved) : Math.max(0, u.momentum - g.decay / TICK_RATE);
}

/** A primed blow landed on `t` (still alive): daze it, wind the rider, show the impact. */
export function goreImpact(game: Game, u: Unit, t: Unit | null, x: number, y: number): void {
  const g = CONFIG.myr.gore;
  // A raised shield (Shield Stance, or a Brace facing the rider) takes the blow: it lands as an
  // ordinary one (see combat), the rider is the one staggered, and the shield-bearer keeps its feet.
  const blocked = !!t && shieldBlocks(t, u);
  if (t && game.state.entities[t.id] && !blocked) {
    interrupt(game, t);
    t.stun = Math.max(t.stun, secondsToTicks(g.stun * (t.hero ? 0.5 : 1)));
    t.swing = 0;
  }
  if (blocked) {
    interrupt(game, u);
    u.stun = Math.max(u.stun, secondsToTicks(g.blockedStun));
    u.swing = 0;
  }
  u.buffs = u.buffs.filter((b) => b.kind !== 'winded');
  u.buffs.push({ kind: 'winded', until: game.state.tick + secondsToTicks(g.windedSeconds), amount: 1 });
  game.emit({ type: 'gore', x, y, id: u.id, targetId: t?.id ?? -1, blocked });
}
