// Who destroys Keeps before they finish? For every unfinished Keep lost, the owner of the last
// unit to damage it (enemy player or a neutral camp) and how far along it was.
//   MATCH=crown-wild MAPS=vales SEEDS=3,4 npx vite-node playtest/balance/keeploss.ts
import { ComputerPlayer } from '../../src/ai/computer';
import type { StyleId } from '../../src/ai/profile';
import { buildingRole, type FactionId } from '../../src/sim/factions';
import { Game } from '../../src/sim/game';

const env = process.env;
const [A, B] = (env.MATCH || 'crown-wild').split('-') as FactionId[];
const maps = (env.MAPS || 'vales').split(',');
const seeds = (env.SEEDS || '3,4').split(',').map(Number);
const styles = (env.STYLES || 'balanced,raider,expander,warden').split(',') as StyleId[];
const tally = new Map<string, number>();
for (const map of maps) for (const style of styles) for (const seed of seeds) for (const seat of [0, 1]) {
  const f: FactionId[] = seat === 0 ? [A, B] : [B, A];
  const g = Game.create(seed, map, f);
  const ais = [0, 1].map((p) => new ComputerPlayer(p, 'hard', style));
  const lastHit = new Map<number, number>();
  const progress = new Map<number, number>();
  for (let t = 0; t < 20 * 60 * 20 && !g.state.outcome; t++) {
    g.step();
    for (const a of ais) a.update(g);
    for (const b of g.buildings()) if (buildingRole(b.type) === 'hq' && b.progress < 1) progress.set(b.id, b.progress);
    for (const e of g.drainEvents()) {
      if (e.type === 'hit' && progress.has(e.id)) lastHit.set(e.id, e.attackerOwner);
      if (e.type === 'buildingDestroyed' && buildingRole(e.building) === 'hq') {
        const id = [...progress.keys()].find((k) => !g.building(k));
        if (id === undefined || !g.state.entities[id] === false) continue;
        const by = lastHit.get(id);
        const who = by === undefined ? 'unknown' : g.player(by).neutral ? 'neutral camp' : 'enemy';
        const k = `${map} ${f[e.player]} unfinished Keep lost to ${who}`;
        tally.set(k, (tally.get(k) ?? 0) + 1);
        console.log(`${map} ${style} s${seed} ${(t / 1200).toFixed(1)}m ${f[e.player]} lost a Keep at ${Math.round((progress.get(id) ?? 0) * 100)}% to ${who} (${Math.round(e.x)},${Math.round(e.y)})`);
        progress.delete(id);
      }
    }
    for (const id of [...progress.keys()]) if (g.building(id)?.progress === 1) progress.delete(id);
  }
}
console.log('\n' + [...tally.entries()].map(([k, v]) => `${k}: ${v}`).join('\n'));
