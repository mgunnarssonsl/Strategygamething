// Capstone units: one per faction at tier III, at most CONFIG.capstone.limit
// each. Their passives are auras computed on the spot from where the
// capstones stand, so they need no saved state.
//
//   Paladin (Crown)        - Aura of Valor: nearby allies gain armor.
//   Elder Treant (Thornwild) - Overgrowth: nearby allies keep regrowing in a fight.

import { CONFIG, type UnitType } from './config';
import type { Game } from './game';
import type { Unit } from './types';

export const CAPSTONES = new Set<UnitType>(['paladin', 'eldertreant']);

export const isCapstone = (t: UnitType) => CAPSTONES.has(t);

/** A living capstone of `type` owned by `owner` within `radius` of `u` (itself included). */
function near(game: Game, u: Unit, type: UnitType, radius: number): boolean {
  for (const e of game.units()) {
    if (e.type !== type || e.owner !== u.owner || e.hidden) continue;
    const dx = e.x - u.x;
    const dy = e.y - u.y;
    if (dx * dx + dy * dy <= radius * radius) return true;
  }
  return false;
}

/** Aura of Valor: armor a unit gains from a nearby Paladin (several do not stack). */
export function valorArmor(game: Game, u: Unit): number {
  const a = CONFIG.capstone.paladin;
  return near(game, u, 'paladin', a.radius) ? a.armor : 0;
}

/** Overgrowth: a unit near an Elder Treant regrows even right after a hit. */
export function overgrown(game: Game, u: Unit): boolean {
  return near(game, u, 'eldertreant', CONFIG.capstone.eldertreant.radius);
}

/** Capstones of `type` a player has, counting those in training. */
export function capstoneCount(game: Game, player: number, type: UnitType): number {
  let n = 0;
  for (const e of Object.values(game.state.entities)) {
    if (e.owner !== player) continue;
    if (e.kind === 'unit' && e.type === type) n++;
    else if (e.kind === 'building') for (const q of e.queue) if (q.unit === type) n++;
  }
  return n;
}
