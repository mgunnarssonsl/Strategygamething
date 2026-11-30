// Shared forests: how the three factions' woodcutters interact on the same trees.
//
// Rules verified here:
// - Crown Laborers and Myrclan Scavengers chop: each load comes off the tree, which is felled at 0.
// - Thornwild Tenders draw wood from a living tree: the tree's amount never goes down because of
//   them, but they never add to it either, and they give it no protection: Crown and Myrclan
//   workers chop the very same tree down while Tenders work it.
// - The per-tree worker cap is shared by everyone (first come, first served); a full tree sends
//   newcomers to another tree, whoever is working it.
// - When the tree a worker is working disappears, it moves on to the nearest reachable tree
//   (or delivers what it carries and stops if there is none).
// - Wood counts only when delivered; the animation and effects play no part in income.
import { describe, expect, it } from 'vitest';
import { CONFIG } from '../src/sim/config';
import type { Game } from '../src/sim/game';
import type { GameEvent, Unit } from '../src/sim/types';
import { emptyGame, run, runUntil } from './helpers';

function camp(g: Game, owner: number, faction: 'crown' | 'wild' | 'myr', x: number, y: number) {
  g.player(owner).faction = faction;
  const hall = { crown: 'hq', wild: 'heartwood', myr: 'clanhall' }[faction] as 'hq' | 'heartwood' | 'clanhall';
  return g.addBuilding(hall, owner, x, y);
}
const worker = { crown: 'worker', wild: 'tender', myr: 'scavenger' } as const;

describe('shared forests', () => {
  it('Tenders never deplete a tree; Laborers and Scavengers do', () => {
    for (const f of ['crown', 'wild', 'myr'] as const) {
      const g = emptyGame(30, 20);
      camp(g, 0, f, 3, 3);
      const t = g.addResource('tree', 10, 5, 50);
      const u = g.addUnit(worker[f], 0, 9.5, 5.5);
      g.issue({ type: 'gather', player: 0, units: [u.id], nodeId: t.id });
      runUntil(g, () => g.player(0).wood >= 20, 20 * 120);
      if (f === 'wild') expect(g.resource(t.id)!.amount).toBe(50);
      else expect(g.resource(t.id)!.amount).toBe(50 - g.player(0).wood - (u.carry.res === 'wood' ? u.carry.amount : 0));
    }
  });

  it('Tenders give no protection: an enemy Laborer fells the tree they work, and the Tenders move on', () => {
    const g = emptyGame(36, 20);
    camp(g, 0, 'wild', 2, 3);
    camp(g, 1, 'crown', 26, 3);
    const t = g.addResource('tree', 16, 6, 12);
    const t2 = g.addResource('tree', 16, 10, 50);
    const tender = g.addUnit('tender', 0, 15.5, 5.5);
    const lab = g.addUnit('worker', 1, 17.5, 6.5);
    g.issue({ type: 'gather', player: 0, units: [tender.id], nodeId: t.id });
    g.issue({ type: 'gather', player: 1, units: [lab.id], nodeId: t.id });
    const ev: GameEvent[] = [];
    runUntil(g, () => (ev.push(...g.drainEvents()), !g.resource(t.id)), 20 * 60);
    expect(ev.some((e) => e.type === 'treeFelled')).toBe(true);
    // The Tender's harvesting neither added to nor restored the tree: it fell after exactly 12 chopped.
    const chopped = g.player(1).wood + (lab.carry.res === 'wood' ? lab.carry.amount : 0);
    expect(chopped).toBe(12);
    expect(ev.filter((e) => e.type === 'tend').length).toBeGreaterThan(0);
    // Both recover onto the other tree.
    runUntil(g, () => (tender.order?.type === 'gather' && tender.order.nodeId === t2.id) || false, 20 * 20);
    runUntil(g, () => lab.order?.type === 'gather' && lab.order.nodeId === t2.id, 20 * 20);
  });

  it('Myrclan Scavengers chop down trees that Tenders work, just like Laborers', () => {
    const g = emptyGame(36, 20);
    camp(g, 0, 'wild', 2, 3);
    camp(g, 1, 'myr', 26, 3);
    const t = g.addResource('tree', 16, 6, 10);
    const tender = g.addUnit('tender', 0, 15.5, 5.5);
    const scav = g.addUnit('scavenger', 1, 17.5, 6.5);
    g.issue({ type: 'gather', player: 0, units: [tender.id], nodeId: t.id });
    g.issue({ type: 'gather', player: 1, units: [scav.id], nodeId: t.id });
    runUntil(g, () => !g.resource(t.id), 20 * 60);
    // With nothing left nearby, both deliver what they carry and stop.
    runUntil(g, () => tender.order === null && scav.order === null, 20 * 60);
    expect(tender.carry.amount + scav.carry.amount).toBe(0);
    expect(g.player(1).wood).toBe(10);
  });

  it('the per-tree cap is shared: a tree full of Tenders sends an enemy worker to the next tree', () => {
    const g = emptyGame(36, 20);
    camp(g, 0, 'wild', 2, 3);
    camp(g, 1, 'crown', 26, 3);
    const t = g.addResource('tree', 16, 6, 50);
    const t2 = g.addResource('tree', 17, 9, 50);
    const tenders = [g.addUnit('tender', 0, 15.5, 5.5), g.addUnit('tender', 0, 15.5, 7.5)];
    g.issue({ type: 'gather', player: 0, units: tenders.map((u) => u.id), nodeId: t.id });
    runUntil(g, () => tenders.every((u) => u.order?.type === 'gather' && u.order.phase === 'working'), 200);
    expect(CONFIG.resources.tree.maxChoppers).toBe(2);
    const lab = g.addUnit('worker', 1, 17.5, 6.5);
    g.issue({ type: 'gather', player: 1, units: [lab.id], nodeId: t.id });
    runUntil(g, () => g.resource(t2.id)!.amount < 50, 20 * 20);
    expect(g.resource(t.id)!.amount).toBe(50); // untouched by anyone
  });

  it('a worker whose tree vanishes mid-swing with a part load moves on and still delivers it all', () => {
    for (const f of ['crown', 'wild', 'myr'] as const) {
      const g = emptyGame(30, 20);
      camp(g, 0, f, 2, 3);
      const t = g.addResource('tree', 12, 5, 50);
      const t2 = g.addResource('tree', 13, 8, 50);
      const u: Unit = g.addUnit(worker[f], 0, 11.5, 5.5);
      g.issue({ type: 'gather', player: 0, units: [u.id], nodeId: t.id });
      runUntil(g, () => u.carry.amount >= 3, 400);
      g.removeEntity(t.id); // felled by someone else
      runUntil(g, () => u.order?.type === 'gather' && u.order.nodeId === t2.id, 40);
      runUntil(g, () => g.player(0).wood >= 10, 20 * 60);
      expect(g.player(0).wood).toBe(10); // a full load: the part load was kept and topped up
    }
  });

  it('income counts on delivery only, never from the harvesting itself', () => {
    const g = emptyGame(30, 20);
    camp(g, 0, 'wild', 2, 3);
    const t = g.addResource('tree', 14, 5, 50);
    const u = g.addUnit('tender', 0, 13.5, 5.5);
    g.issue({ type: 'gather', player: 0, units: [u.id], nodeId: t.id });
    let tends = 0;
    runUntil(g, () => {
      tends += g.drainEvents().filter((e) => e.type === 'tend').length;
      return u.carry.amount === CONFIG.units.worker.carryWood;
    }, 400);
    expect(tends).toBe(CONFIG.units.worker.carryWood);
    expect(g.player(0).wood).toBe(0);
    runUntil(g, () => g.player(0).wood === CONFIG.units.worker.carryWood, 400);
    run(g, 1);
  });
});
