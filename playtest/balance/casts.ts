// How often and when AI heroes use each ability, and units each skill, in AI matches.
//   MATCH=crown-myr MAPS=vales,river SEEDS=3 npx vite-node playtest/balance/casts.ts
import { ComputerPlayer } from '../../src/ai/computer';
import type { StyleId } from '../../src/ai/profile';
import type { FactionId } from '../../src/sim/factions';
import { Game } from '../../src/sim/game';
const env = process.env;
const [A, B] = (env.MATCH || 'crown-myr').split('-') as FactionId[];
const maps = (env.MAPS || 'vales,river,highland').split(',');
const seeds = (env.SEEDS || '3').split(',').map(Number);
const styles = (env.STYLES || 'balanced,raider,expander,warden').split(',') as StyleId[];
const UNTIL = Number(env.UNTIL || 14);
const stats = new Map<string, { n: number; first: number[]; games: number }>();
let games = 0;
for (const map of maps) for (const style of styles) for (const seed of seeds) for (const seat of [0, 1]) {
  const f: FactionId[] = seat === 0 ? [A, B] : [B, A];
  const g = Game.create(seed, map, f);
  const ais = [0, 1].map((p) => new ComputerPlayer(p, 'hard', style));
  games++;
  const seen = new Set<string>();
  for (let t = 1; t <= 20 * 60 * UNTIL && !g.state.outcome; t++) {
    g.step();
    for (const a of ais) a.update(g);
    for (const e of g.drainEvents()) {
      if (e.type !== 'cast' && !(e.type === 'skill' && e.phase === 'fire')) continue;
      const k = e.type === 'cast' ? `${f[e.player]} ${e.ability}` : `${f[e.player]} skill:${e.skill}`;
      const s = stats.get(k) ?? { n: 0, first: [], games: 0 };
      s.n++;
      if (!seen.has(k)) {
        seen.add(k);
        s.first.push(t / 1200);
        s.games++;
      }
      stats.set(k, s);
    }
  }
}
console.log(`${games} games, first ${UNTIL} minutes`);
for (const [k, s] of [...stats.entries()].sort()) console.log(`${k.padEnd(24)} used in ${s.games}/${games} games, ${(s.n / games).toFixed(1)} casts/game, first at ${(s.first.reduce((a, b) => a + b, 0) / s.first.length).toFixed(1)} min`);
