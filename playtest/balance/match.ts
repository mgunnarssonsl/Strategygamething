// Balance harness: AI-vs-AI matches for one matchup, every map x style x seed, both starting
// seats. Identical difficulty for both sides, no income bonuses. One JSON line per game, with
// per-minute economy curves, so results can be summarised and compared between commits.
//
//   MATCH=crown-wild OUT=playtest/balance/results/<tag>/crown-wild.jsonl npx vite-node playtest/balance/match.ts
//
// Environment:
//   MATCH       faction pair, e.g. crown-wild (required)
//   MAPS        comma list (default vales,river,highland)
//   STYLES      comma list of AI styles (default balanced,raider,expander,warden)
//   SEEDS       comma list (default 3,4,5)
//   DIFFICULTY  AI difficulty for both sides (default hard)
//   MAX         minutes before a game counts as a timeout (default 35)
//   CURVE       last minute of the per-minute curve (default 16)
//   PATCH       JSON deep-merged into CONFIG, for ablations only (recorded in the output)
//   MAPPATCH    JSON {mapId: [MineSpot...]} added to maps, for experiments only (recorded)
//   COMMIT      tested commit, recorded in every line (run.sh fills it in)
import { ComputerPlayer } from '../../src/ai/computer';
import type { Difficulty, StyleId } from '../../src/ai/profile';
import { CONFIG } from '../../src/sim/config';
import { buildingRole, isWorker, type FactionId } from '../../src/sim/factions';
import { Game } from '../../src/sim/game';
import { MAPS } from '../../src/sim/maps';
import { appendFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const env = process.env;
const [A, B] = (env.MATCH || 'crown-wild').split('-') as FactionId[];
const maps = (env.MAPS || 'vales,river,highland').split(',');
const styles = (env.STYLES || 'balanced,raider,expander,warden').split(',') as StyleId[];
const seeds = (env.SEEDS || '3,4,5').split(',').map(Number);
const difficulty = (env.DIFFICULTY || 'hard') as Difficulty;
const MAX = Number(env.MAX || 35);
const CURVE = Number(env.CURVE || 16);
const OUT = env.OUT || '';

const merge = (t: any, p: any) => {
  for (const k of Object.keys(p)) {
    if (p[k] && typeof p[k] === 'object' && !Array.isArray(p[k])) merge(t[k], p[k]);
    else t[k] = p[k];
  }
};
if (env.PATCH) merge(CONFIG, JSON.parse(env.PATCH));
if (env.MAPPATCH) for (const [id, mines] of Object.entries(JSON.parse(env.MAPPATCH) as Record<string, any[]>)) MAPS.find((m) => m.id === id)!.mines.push(...mines);

if (OUT) {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, '');
}
const emit = (o: unknown) => (OUT ? appendFileSync(OUT, JSON.stringify(o) + '\n') : console.log(JSON.stringify(o)));

for (const map of maps)
  for (const style of styles)
    for (const seed of seeds)
      for (const seat of [0, 1]) {
        const f: FactionId[] = seat === 0 ? [A, B] : [B, A];
        const g = Game.create(seed, map, f);
        const ais = [0, 1].map((p) => new ComputerPlayer(p, difficulty, style));
        const home = [0, 1].map((p) => g.buildings().find((b) => b.owner === p && buildingRole(b.type) === 'hq')!);
        const keeps = new Map<number, { p: number; t0: number; done: number; died: number; dHome: number }>();
        const curve: any[][] = [[], []];
        const peak = [0, 0];
        for (let t = 1; t <= 20 * 60 * MAX && !g.state.outcome; t++) {
          g.step();
          for (const a of ais) a.update(g);
          if (t % 20 === 0) {
            const alive = new Set<number>();
            for (const b of g.buildings()) {
              if (buildingRole(b.type) !== 'hq' || b.id === home[b.owner]?.id) continue;
              alive.add(b.id);
              let k = keeps.get(b.id);
              if (!k) keeps.set(b.id, (k = { p: b.owner, t0: t / 1200, done: -1, died: -1, dHome: Math.round(Math.hypot(b.x - home[b.owner].x, b.y - home[b.owner].y)) }));
              if (b.progress >= 1 && k.done < 0) k.done = t / 1200;
            }
            for (const [id, k] of keeps) if (!alive.has(id) && k.died < 0) k.died = t / 1200;
          }
          if (t % 200 === 0) for (const p of [0, 1]) peak[p] = Math.max(peak[p], g.units().filter((u) => u.owner === p && !isWorker(u.type)).reduce((s, u) => s + CONFIG.units[u.type].pop, 0));
          if (t % 1200 === 0 && t / 1200 <= CURVE)
            for (const p of [0, 1]) {
              const us = g.units().filter((u) => u.owner === p);
              const ws = us.filter((u) => isWorker(u.type));
              const army = us.filter((u) => !isWorker(u.type));
              const mines = new Set(ws.filter((w) => w.order?.type === 'gather' && w.order.res === 'gold').map((w) => (w.order as { nodeId: number }).nodeId));
              const pl = g.player(p);
              curve[p].push({
                m: t / 1200,
                gold: pl.goldGathered,
                wood: pl.woodGathered,
                bankGold: pl.gold,
                bankWood: pl.wood,
                workers: ws.length,
                goldWorkers: ws.filter((w) => w.order?.type === 'gather' && w.order.res === 'gold').length,
                woodWorkers: ws.filter((w) => w.order?.type === 'gather' && w.order.res === 'wood').length,
                minesWorked: mines.size,
                supply: army.reduce((s, u) => s + CONFIG.units[u.type].pop, 0),
                armyGold: army.reduce((s, u) => s + CONFIG.units[u.type].cost.gold, 0),
                armyWood: army.reduce((s, u) => s + CONFIG.units[u.type].cost.wood, 0),
                lost: pl.stats.unitsLost,
              });
            }
        }
        const w = g.state.outcome?.winner;
        emit({
          commit: env.COMMIT || 'unknown',
          difficulty,
          style,
          map,
          seed,
          seat,
          f,
          winner: w == null ? null : f[w],
          result: w == null ? 'timeout' : 'win',
          min: +(g.state.tick / 1200).toFixed(2),
          patch: env.PATCH || null,
          mappatch: env.MAPPATCH || null,
          players: [0, 1].map((p) => {
            const pl = g.player(p);
            const ks = [...keeps.values()].filter((k) => k.p === p).sort((a, b) => a.t0 - b.t0);
            return {
              faction: f[p],
              gold: pl.goldGathered,
              wood: pl.woodGathered,
              lost: pl.stats.unitsLost,
              kills: pl.stats.kills,
              peakSupply: peak[p],
              keeps: ks.map((k) => ({ t0: +k.t0.toFixed(2), done: +k.done.toFixed(2), died: +k.died.toFixed(2), dHome: k.dHome })),
              curve: curve[p],
            };
          }),
        });
      }
