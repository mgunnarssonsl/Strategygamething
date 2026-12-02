// Army composition by minute in AI matches: what each faction actually fields when fights happen.
//   MATCH=crown-myr MAPS=vales,river,highland SEEDS=3 npx vite-node playtest/balance/armymix.ts
import { ComputerPlayer } from '../../src/ai/computer';
import type { StyleId } from '../../src/ai/profile';
import { CONFIG } from '../../src/sim/config';
import { isWorker, type FactionId } from '../../src/sim/factions';
import { Game } from '../../src/sim/game';

const env = process.env;
const [A, B] = (env.MATCH || 'crown-myr').split('-') as FactionId[];
const maps = (env.MAPS || 'vales,river,highland').split(',');
const seeds = (env.SEEDS || '3').split(',').map(Number);
const styles = (env.STYLES || 'balanced,raider,expander,warden').split(',') as StyleId[];
const MARKS = (env.MARKS || '6,8,10,12').split(',').map(Number);
const mix = new Map<string, Map<string, number>>();
const n = new Map<string, number>();
for (const map of maps) for (const style of styles) for (const seed of seeds) for (const seat of [0, 1]) {
  const f: FactionId[] = seat === 0 ? [A, B] : [B, A];
  const g = Game.create(seed, map, f);
  const ais = [0, 1].map((p) => new ComputerPlayer(p, 'hard', style));
  for (let t = 1; t <= 20 * 60 * Math.max(...MARKS) && !g.state.outcome; t++) {
    g.step();
    for (const a of ais) a.update(g);
    if (t % 1200 || !MARKS.includes(t / 1200)) continue;
    for (const p of [0, 1]) {
      const k = `${f[p]} @${t / 1200}`;
      n.set(k, (n.get(k) ?? 0) + 1);
      const m = mix.get(k) ?? new Map<string, number>();
      for (const u of g.units()) if (u.owner === p && !isWorker(u.type)) m.set(u.type, (m.get(u.type) ?? 0) + CONFIG.units[u.type].pop);
      mix.set(k, m);
    }
  }
}
for (const [k, m] of [...mix.entries()].sort()) {
  const runs = n.get(k)!;
  const total = [...m.values()].reduce((s, x) => s + x, 0) / runs;
  console.log(`${k.padEnd(10)} supply ${total.toFixed(1)} (${runs} games): ` + [...m.entries()].sort((a, b) => b[1] - a[1]).map(([t, v]) => `${t} ${(v / runs).toFixed(1)}`).join(', '));
}
