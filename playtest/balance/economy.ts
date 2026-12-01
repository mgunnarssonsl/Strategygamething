// Economy viability per faction and map: one computer player builds up undisturbed (it never
// attacks or raids; the opponent stands idle), so the numbers show what the AI's economy can
// reach on each map without fights in the way. Means over styles and seeds, both starts.
//
//   npx vite-node playtest/balance/economy.ts                     # Markdown table to stdout
//   FACTIONS=wild MAPS=vales STYLES=balanced npx vite-node playtest/balance/economy.ts
import { ComputerPlayer } from '../../src/ai/computer';
import type { StyleId } from '../../src/ai/profile';
import { CONFIG } from '../../src/sim/config';
import { buildingRole, isWorker, type FactionId } from '../../src/sim/factions';
import { Game } from '../../src/sim/game';

const env = process.env;
const factions = (env.FACTIONS || 'crown,myr,wild').split(',') as FactionId[];
const maps = (env.MAPS || 'vales,river,highland').split(',');
const styles = (env.STYLES || 'balanced,expander,warden').split(',') as StyleId[];
const seeds = (env.SEEDS || '3,4').split(',').map(Number);
const MARKS = [6, 10, 15];
const UNTIL = Math.max(...MARKS);

type Row = { gold: number; wood: number; workers: number; mines: number; keeps: number; supply: number; armyGold: number; armyWood: number; bankGold: number; bankWood: number };
const results = new Map<string, Row[][]>();
const firstKeep = new Map<string, number[]>();
for (const f of factions)
  for (const map of maps)
    for (const style of styles)
      for (const seed of seeds)
        for (const seat of [0, 1]) {
          const fs: FactionId[] = seat === 0 ? [f, 'crown'] : ['crown', f];
          const g = Game.create(seed, map, fs);
          const ai = new ComputerPlayer(seat, 'hard', style, { firstAttackSeconds: 1e9, raids: false });
          const rows: Row[] = [];
          let keep = -1;
          for (let t = 1; t <= 20 * 60 * UNTIL && !g.state.outcome; t++) {
            g.step();
            ai.update(g);
            if (keep < 0 && t % 20 === 0 && g.buildings().filter((b) => b.owner === seat && buildingRole(b.type) === 'hq').length > 1) keep = t / 1200;
            if (t % 1200 === 0 && MARKS.includes(t / 1200)) {
              const us = g.units().filter((u) => u.owner === seat);
              const army = us.filter((u) => !isWorker(u.type));
              const p = g.player(seat);
              rows.push({
                gold: p.goldGathered,
                wood: p.woodGathered,
                workers: us.length - army.length,
                mines: new Set(us.filter((u) => u.order?.type === 'gather' && u.order.res === 'gold').map((u) => (u.order as { nodeId: number }).nodeId)).size,
                keeps: g.buildings().filter((b) => b.owner === seat && buildingRole(b.type) === 'hq' && b.progress >= 1).length,
                supply: army.reduce((s, u) => s + CONFIG.units[u.type].pop, 0),
                armyGold: army.reduce((s, u) => s + CONFIG.units[u.type].cost.gold, 0),
                armyWood: army.reduce((s, u) => s + CONFIG.units[u.type].cost.wood, 0),
                bankGold: p.gold,
                bankWood: p.wood,
              });
            }
          }
          const k = `${map}|${f}`;
          if (!results.has(k)) results.set(k, []);
          results.get(k)!.push(rows);
          if (!firstKeep.has(k)) firstKeep.set(k, []);
          firstKeep.get(k)!.push(keep);
        }

const mean = (xs: number[]) => xs.reduce((s, x) => s + x, 0) / xs.length;
console.log(`Undisturbed economy (hard AI, styles ${styles.join('/')}, seeds ${seeds.join('/')}, both starts; ${styles.length * seeds.length * 2} runs per cell).\n`);
console.log('| map | faction | 2nd Keep at (min) | gold @6 / @10 / @15 | wood @6 / @10 / @15 | workers @10 / @15 | mines worked @10 / @15 | supply @10 / @15 | army gold / wood @15 | bank gold / wood @15 |');
console.log('|---|---|---|---|---|---|---|---|---|---|');
for (const map of maps)
  for (const f of factions) {
    const runs = results.get(`${map}|${f}`)!;
    const m = (i: number, k: keyof Row) => mean(runs.map((r) => r[i]?.[k] ?? NaN).filter((x) => !Number.isNaN(x))).toFixed(0);
    const m1 = (i: number, k: keyof Row) => mean(runs.map((r) => r[i]?.[k] ?? NaN).filter((x) => !Number.isNaN(x))).toFixed(1);
    const ks = firstKeep.get(`${map}|${f}`)!.filter((x) => x > 0);
    console.log(`| ${map} | ${f} | ${ks.length ? mean(ks).toFixed(1) : '-'} (${ks.length}/${runs.length}) | ${m(0, 'gold')} / ${m(1, 'gold')} / ${m(2, 'gold')} | ${m(0, 'wood')} / ${m(1, 'wood')} / ${m(2, 'wood')} | ${m1(1, 'workers')} / ${m1(2, 'workers')} | ${m1(1, 'mines')} / ${m1(2, 'mines')} | ${m1(1, 'supply')} / ${m1(2, 'supply')} | ${m(2, 'armyGold')} / ${m(2, 'armyWood')} | ${m(2, 'bankGold')} / ${m(2, 'bankWood')} |`);
  }
