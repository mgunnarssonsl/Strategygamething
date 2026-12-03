// Thornwild regrowth: its units and buildings heal on their own once they
// have gone a few seconds without being hurt (units: nor fighting). Units
// regrow a flat amount plus a share of their health, so pulling a wounded
// army back for half a minute matters; inside a fight it does nothing.
// Counterplay: keep the pressure on, chase, or finish what you start.
// Applied once a second.

import { CONFIG, TICK_RATE } from './config';
import { regenRate } from './factions';
import type { Game } from './game';
import { researched } from './tech';

export function updateRegrowth(game: Game): void {
  const tick = game.state.tick;
  if (tick % TICK_RATE !== 0) return;
  const quiet = tick - CONFIG.wild.regenDelay * TICK_RATE;
  const boost = (owner: number) => {
    const p = game.state.players[owner];
    return p && p.faction === 'wild' && researched(game, owner, 'deeproots') ? CONFIG.wild.deepRootsFactor : 1;
  };
  for (const u of game.units()) {
    // Under a Wild Howl the wait is shorter (it is still a wait: never while hurt or fighting).
    const q = u.buffs.some((b) => b.kind === 'howl') ? tick - CONFIG.wild.howlRegenDelay * TICK_RATE : quiet;
    if (u.hp >= u.maxHp || u.hurt > q || u.fought > q || u.hidden) continue;
    const r = regenRate('unit', u.type);
    if (r <= 0) continue;
    const W = CONFIG.wild;
    const out = (tick - Math.max(u.hurt, u.fought)) / TICK_RATE - W.regenDelay; // seconds past the wait
    const share = Math.min(W.unitRegenShareMax, W.unitRegenShare + W.unitRegenRamp * Math.max(0, out));
    u.hp = Math.min(u.maxHp, u.hp + (r + share * u.maxHp) * boost(u.owner));
  }
  for (const b of game.buildings()) {
    if (b.hp >= b.maxHp || b.hurt > quiet) continue;
    const r = regenRate('building', b.type);
    // A growing building's health is its growth; regrowth only mends damage beyond that.
    if (r > 0 && b.progress >= 1) b.hp = Math.min(b.maxHp, b.hp + r * boost(b.owner));
  }
}
