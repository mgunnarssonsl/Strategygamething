// Bug hunt: AI matches on every map and matchup (and the three-player map), checking the
// simulation's invariants every second. Prints each kind of violation once per match, with the
// tick and the entity, and a tally at the end.
//   npx vite-node playtest/balance/invariants.ts            (MAX minutes per match, default 25)
import { ComputerPlayer } from '../../src/ai/computer';
import type { StyleId } from '../../src/ai/profile';
import { CONFIG } from '../../src/sim/config';
import { buildingRole, isWorker, type FactionId } from '../../src/sim/factions';
import { Game } from '../../src/sim/game';

const MAX = Number(process.env.MAX || 25);
const seeds = (process.env.SEEDS || '3').split(',').map(Number);
const styles = (process.env.STYLES || 'balanced,raider').split(',') as StyleId[];
type Setup = { map: string; f: FactionId[] };
const setups: Setup[] = [];
for (const map of ['vales', 'river', 'highland'])
  for (const f of [['crown', 'wild'], ['crown', 'myr'], ['wild', 'myr'], ['myr', 'crown']] as FactionId[][]) setups.push({ map, f });
setups.push({ map: 'trivale', f: ['crown', 'wild', 'myr'] }, { map: 'trivale', f: ['myr', 'crown', 'wild'] });
if (process.env.ONLY_MAP) setups.splice(0, setups.length, ...setups.filter((x) => x.map === process.env.ONLY_MAP));

const tally = new Map<string, number>();
for (const s of setups)
  for (const seed of seeds)
    for (const style of styles) {
      const g = Game.create(seed, s.map, s.f);
      const ais = s.f.map((_, p) => new ComputerPlayer(p, 'hard', style));
      const seen = new Set<string>();
      const idleSince = new Map<number, number>();
      const missing = new Map<string, number>();
      const report = (kind: string, detail: string) => {
        tally.set(kind, (tally.get(kind) ?? 0) + 1);
        if (seen.has(kind)) return;
        seen.add(kind);
        console.log(`[${s.map} ${s.f.join('-')} ${style} s${seed} ${(g.state.tick / 1200).toFixed(1)}m] ${kind}: ${detail}`);
      };
      try {
        for (let t = 1; t <= 20 * 60 * MAX && !g.state.outcome; t++) {
          g.step();
          for (const a of ais) a.update(g);
          if (t % 20) continue;
          const W = g.state.map.width;
          for (const p of g.state.players) {
            if (p.neutral) continue;
            if (!(p.gold >= 0) || !(p.wood >= 0)) report('negative or NaN resources', `player ${p.id} gold ${p.gold} wood ${p.wood}`);
            if (g.popUsed(p.id) > g.popCap(p.id) + 10) report('population far above cap', `player ${p.id} ${g.popUsed(p.id)}/${g.popCap(p.id)}`);
          }
          for (const u of g.units()) {
            if (![u.x, u.y, u.hp, u.maxHp].every(Number.isFinite)) report('NaN on a unit', `${u.type}#${u.id} x${u.x} y${u.y} hp${u.hp}`);
            if (u.hp > u.maxHp + 1e-6) report('health above maximum', `${u.type}#${u.id} ${u.hp}/${u.maxHp}`);
            if (u.hp <= 0) report('dead unit still in the game', `${u.type}#${u.id} hp ${u.hp}`);
            if (u.x < 0 || u.y < 0 || u.x > W || u.y > g.state.map.height) report('unit off the map', `${u.type}#${u.id} ${u.x.toFixed(1)},${u.y.toFixed(1)}`);
            if (!u.hidden && !u.dash && !g.nav.canStand(u.x, u.y, u.radius * 0.5)) report('unit inside a wall, water or building', `${u.type}#${u.id} at ${u.x.toFixed(2)},${u.y.toFixed(2)} order ${u.order?.type}`);
            const o = u.order as { targetId?: number; nodeId?: number; siteId?: number } | null;
            // A dead target's order clears on the next step; only a lasting one is a bug.
            if (o?.targetId !== undefined && o.targetId >= 0 && !g.get(o.targetId) && u.order?.type === 'attack') {
              const k = `${u.id}:${o.targetId}`;
              if (!missing.has(k)) missing.set(k, t);
              else if (t - missing.get(k)! >= 40) report('attacking a missing target for 2 s', `${u.type}#${u.id}`);
            }
            if (u.stun < 0 || u.cooldown < 0) report('negative timer', `${u.type}#${u.id} stun ${u.stun} cooldown ${u.cooldown}`);
            // Workers standing idle for a minute while their owner has a Keep and a mine is near.
            if (isWorker(u.type) && u.owner < s.f.length && u.order === null && !u.hidden) {
              if (!idleSince.has(u.id)) idleSince.set(u.id, t);
              else if (t - idleSince.get(u.id)! > 20 * 60) {
                const keeps = g.buildings().filter((b) => b.owner === u.owner && buildingRole(b.type) === 'hq' && b.progress >= 1).length;
                const mine = g.resources().filter((r) => r.type === 'goldmine').reduce((a, r) => Math.min(a, Math.hypot(r.x - u.x, r.y - u.y)), 1e9);
                const tree = g.resources().filter((r) => r.type === 'tree').reduce((a, r) => Math.min(a, Math.hypot(r.x - u.x, r.y - u.y)), 1e9);
                report('worker idle for a minute', `${u.type}#${u.id} (player ${u.owner}${g.player(u.owner).defeated ? ', defeated' : ''}, ${keeps} finished Keeps) at ${u.x.toFixed(1)},${u.y.toFixed(1)}; nearest mine ${mine.toFixed(1)}, tree ${tree.toFixed(1)}`);
                idleSince.set(u.id, t);
              }
            } else idleSince.delete(u.id);
          }
          for (const b of g.buildings()) {
            if (!Number.isFinite(b.hp) || b.hp > b.maxHp + 1e-6) report('building health broken', `${b.type}#${b.id} ${b.hp}/${b.maxHp}`);
            if (b.progress < 0 || b.progress > 1) report('building progress out of range', `${b.type}#${b.id} ${b.progress}`);
          }
          for (const r of g.resources()) if (r.amount < 0) report('negative resource node', `${r.type}#${r.id} ${r.amount}`);
          for (const pr of g.state.projectiles) if (![pr.x, pr.y, pr.damage].every(Number.isFinite)) report('NaN projectile', `#${pr.id}`);
          for (const z of g.state.zones) if (z.until < g.state.tick) report('expired zone kept', `${z.kind}#${z.id}`);
        }
        if (!g.state.outcome) report('no winner within the limit', `${MAX} minutes`);
      } catch (e) {
        report('EXCEPTION', String((e as Error).stack ?? e).split('\n').slice(0, 4).join(' | '));
      }
    }
console.log('\nTally (checks failed, over all matches):');
for (const [k, v] of [...tally.entries()].sort((a, b) => b[1] - a[1])) console.log(`  ${v}\t${k}`);
void CONFIG;
