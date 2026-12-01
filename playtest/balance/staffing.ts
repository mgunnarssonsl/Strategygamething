// Which gold mines each AI works, minute by minute: per mine its size, distance from the
// player's start and how many workers are on it. Answers "is a free mine left unworked?"
//   MATCH=crown-wild MAPS=vales,river SEEDS=3 STYLES=balanced npx vite-node playtest/balance/staffing.ts
import { ComputerPlayer } from '../../src/ai/computer';
import type { StyleId } from '../../src/ai/profile';
import { isWorker, type FactionId } from '../../src/sim/factions';
import { Game } from '../../src/sim/game';

const env = process.env;
const [A, B] = (env.MATCH || 'crown-wild').split('-') as FactionId[];
const maps = (env.MAPS || 'vales,river,highland').split(',');
const seeds = (env.SEEDS || '3').split(',').map(Number);
const styles = (env.STYLES || 'balanced').split(',') as StyleId[];
const UNTIL = Number(env.UNTIL || 10);
for (const map of maps) for (const style of styles) for (const seed of seeds) for (const seat of [0, 1]) {
  const f: FactionId[] = seat === 0 ? [A, B] : [B, A];
  const g = Game.create(seed, map, f);
  const ais = [0, 1].map((p) => new ComputerPlayer(p, 'hard', style));
  console.log(`\n## ${map} ${style} seed ${seed}: p0 ${f[0]}, p1 ${f[1]}`);
  for (let t = 1; t <= 20 * 60 * UNTIL && !g.state.outcome; t++) {
    g.step();
    for (const a of ais) a.update(g);
    if (t % 1200 !== 0) continue;
    for (const p of [0, 1]) {
      const s = g.state.starts[p];
      const ws = g.units().filter((u) => u.owner === p && isWorker(u.type));
      const on = new Map<number, number>();
      for (const w of ws) if (w.order?.type === 'gather' && w.order.res === 'gold') on.set(w.order.nodeId, (on.get(w.order.nodeId) ?? 0) + 1);
      const near = g.resources().filter((r) => r.type === 'goldmine' && Math.hypot(r.x - s.x, r.y - s.y) < 30).sort((a, b) => Math.hypot(a.x - s.x, a.y - s.y) - Math.hypot(b.x - s.x, b.y - s.y));
      const wood = ws.filter((w) => w.order?.type === 'gather' && w.order.res === 'wood').length;
      const pl = g.player(p);
      console.log(`${String(t / 1200).padStart(2)}m p${p} ${f[p].padEnd(5)} workers ${ws.length} wood ${wood} bank ${pl.gold}g/${pl.wood}w | ` + near.map((m) => `${Math.round(Math.hypot(m.x - s.x, m.y - s.y))}t:${m.amount}:${on.get(m.id) ?? 0}`).join('  '));
    }
  }
}
