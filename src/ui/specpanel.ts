// What the unit panel shows about specialization, as plain data (the HUD draws it; tests read
// it). The same for every faction: each veteran's options come from CONFIG.specialize.
//
// - A single selected veteran that has reached the threshold gets one choice card per option:
//   name, role, what it does, price, where it is taught, and whether it can be chosen now
//   (if not, exactly why). Unavailable choices stay on show.
// - A veteran already walking off to specialize shows where it is going instead.
// - In a group (with heroes or workers too), ready veterans are listed with a shortcut that
//   selects just that one soldier: a choice always names the soldier it applies to.

import { CONFIG, type BuildingType, type SpecId } from '../sim/config';
import { specializeProblem, specOptions } from '../sim/elite';
import type { Game } from '../sim/game';
import type { Unit } from '../sim/types';

export interface SpecChoice {
  spec: SpecId;
  name: string;
  role: string;
  desc: string;
  gold: number;
  wood: number;
  /** The building where it is taught (the soldier walks there and pays on arrival). */
  building: string;
  hotkey: string;
  /** Why it cannot be chosen now, or null when it can. */
  problem: string | null;
}

/** Has this soldier earned a specialization (whatever it costs)? */
export function readyToSpecialize(u: Unit): boolean {
  return specOptions(u.type).length > 0 && u.xp >= CONFIG.veterancy.eligibleXp;
}

/** The choice cards for one of the viewer's own units, or [] when it has none to make. */
export function specChoices(game: Game, viewer: number, u: Unit): SpecChoice[] {
  if (u.owner !== viewer || !readyToSpecialize(u) || u.order?.type === 'specialize') return [];
  return specOptions(u.type).map((spec) => {
    const d = CONFIG.specialize[spec];
    return {
      spec,
      name: CONFIG.units[spec].name,
      role: d.role,
      desc: d.desc,
      gold: d.cost.gold,
      wood: d.cost.wood,
      building: CONFIG.buildings[d.at as BuildingType].name,
      hotkey: d.hotkey,
      problem: specializeProblem(game, u, spec),
    };
  });
}

/** A veteran on its way to specialize: what it will become and where. */
export function specJourney(game: Game, u: Unit): string | null {
  const o = u.order;
  if (o?.type !== 'specialize') return null;
  const b = game.building(o.buildingId);
  const at = b ? CONFIG.buildings[b.type].name : CONFIG.buildings[CONFIG.specialize[o.into].at as BuildingType].name;
  const c = CONFIG.specialize[o.into].cost;
  return `Walking to your ${at} to become a ${CONFIG.units[o.into].name}: pays ${c.gold} gold and ${c.wood} wood on arrival. Stop (S) cancels.`;
}

/** Ready veterans among a mixed selection (heroes, workers, other troops), most experienced first. */
export function readyVeterans(game: Game, viewer: number, selected: readonly number[]): Unit[] {
  return selected
    .map((id) => game.unit(id))
    .filter((u): u is Unit => !!u && u.owner === viewer && readyToSpecialize(u) && u.order?.type !== 'specialize')
    .sort((a, b) => b.xp - a.xp || a.id - b.id);
}
