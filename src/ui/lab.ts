// The unit lab (?lab=units): a sandbox on a real map, under the game's own
// light, camera and post-processing, to compare unit models side by side.
// Each row is one unit type; the columns show the older model, the new rigged
// one and (for the Guard) the untouched KayKit reference knight. A small panel
// switches the animation, the zoom and the team, and can walk the rows for
// real so foot contact can be checked. Nothing here touches saves, rules or
// online play: the lab only runs when asked for in the URL.

import type { ClientState } from '../input/client';
import type { World3D } from '../render3d/world';
import { RIG_UNITS } from '../render3d/rigUnits';
import type { UnitType } from '../sim/config';
import type { Game } from '../sim/game';
import type { Unit } from '../sim/types';

/** The rows: the representative selection first. */
const DEFAULT_ROWS: UnitType[] = ['worker', 'guard', 'archer', 'thornguard', 'hero'];

type Anim = 'idle' | 'walk' | 'attack' | 'work' | 'move';

export interface LabOptions {
  rows?: UnitType[];
  /** Also show the KayKit reference knight beside the Guard. */
  reference?: boolean;
  /** An extra row of reference bodies (rigUnits RIG_REFERENCE keys). */
  refs?: string[];
}

export class UnitLab {
  private units: Array<{ unit: Unit; col: number; row: number }> = [];
  private origin = { x: 0, y: 0 };
  private anim: Anim = 'idle';
  private moveDir = 1;
  private moveTimer = 0;
  readonly panel: HTMLDivElement;
  rows: UnitType[];
  /** Tile spacing between columns and rows. */
  private gapX = 2.2;
  private gapY = 2.6;

  constructor(
    private game: Game,
    private world: World3D,
    private client: ClientState,
    opts: LabOptions = {},
  ) {
    this.rows = opts.rows ?? DEFAULT_ROWS;
    client.revealAll = true;
    world.rig.minDistance = 3;
    this.origin = this.findSpace(4 * this.gapX + 2, this.rows.length * this.gapY + 2);
    this.spawn(opts.reference ?? true);
    if (opts.refs?.length) this.spawnRefs(opts.refs);
    this.panel = this.buildPanel();
    // The lab holds the simulation still: no pause banner over the models.
    const banner = document.getElementById('paused');
    if (banner) banner.style.display = 'none';
    this.setAnim('idle');
    this.zoom('normal');
  }

  /** A clear stretch of open ground near the first player's start, for the lineup. */
  private findSpace(w: number, h: number): { x: number; y: number } {
    // Strict first (clear ground in front, well away from mines), then less so.
    for (const [front, clear] of [[4, 6], [2, 5], [0, 4], [0, 2]] as const) {
      const at = this.findSpaceWith(w, h, front, clear);
      if (at) return at;
    }
    const s = this.game.state.starts[0];
    return { x: s.x + 6, y: s.y - h / 2 };
  }

  private findSpaceWith(w: number, h: number, front: number, clear: number): { x: number; y: number } | null {
    const g = this.game as unknown as { nav: { passable(x: number, y: number): boolean; entityAt: ArrayLike<number>; w: number } };
    const s = this.game.state.starts[0];
    const W = this.game.state.map.width;
    const H = this.game.state.map.height;
    let best: { x: number; y: number } | null = null;
    let bestD = Infinity;
    for (let y = 2; y < H - h - 2; y++)
      for (let x = 2; x < W - w - 2; x++) {
        const d = Math.hypot(x - s.x, y - s.y);
        if (d >= bestD || d < 9) continue;
        // Away from buildings and mines too, so nothing crowds the lineup.
        // (Distance from the lineup's rectangle: mines and halls are drawn well past their footprint.)
        const near = (e: { x: number; y: number }): number => Math.hypot(Math.max(x - e.x, 0, e.x - (x + w)), Math.max(y - e.y, 0, e.y - (y + h)));
        if ([...this.game.buildings(), ...this.game.resources().filter((r) => r.type === 'goldmine')].some((e) => near(e) < clear)) continue;
        // The lineup's own rows (and the tile in front of each figure, for marching) must be open.
        let ok = true;
        for (let r = 0; r < this.rows.length && ok; r++)
          for (let i = 0; i <= w - 1 && ok; i++)
            for (const dy of [0, 1]) if (!g.nav.passable(Math.floor(x + i), Math.floor(y + 1 + r * this.gapY + dy))) ok = false;
        // ...and so must the ground in front (south) of the last row, where trees would hide the figures.
        for (let j = 0; j < front && ok; j++)
          for (let i = 0; i <= w - 1 && ok; i++) if (!g.nav.passable(Math.floor(x + i), Math.floor(y + 2 + (this.rows.length - 1) * this.gapY + j))) ok = false;
        if (ok) {
          best = { x, y };
          bestD = d;
        }
      }
    return best;
  }

  private spawn(reference: boolean): void {
    for (const [row, type] of this.rows.entries()) {
      const cols: Array<string> = ['classic', 'rig'];
      if (type === 'guard' && reference) cols.push('ref:knight');
      for (const [col, look] of cols.entries()) {
        const x = this.origin.x + 1 + col * this.gapX;
        const y = this.origin.y + 1 + row * this.gapY;
        const u = this.game.addUnit(type, 0, x, y);
        // Face the camera (south, +y).
        u.facing = Math.PI / 2;
        if (look !== 'rig' || RIG_UNITS[type]) this.world.lookOverride.set(u.id, look);
        else this.world.lookOverride.set(u.id, 'classic-dup');
        this.units.push({ unit: u, col, row });
      }
    }
  }

  private spawnRefs(refs: string[]): void {
    const row = this.rows.length;
    for (const [col, ref] of refs.entries()) {
      const u = this.game.addUnit('guard', 0, this.origin.x + 1 + col * this.gapX, this.origin.y + 1 + row * this.gapY);
      u.facing = Math.PI / 2;
      this.world.lookOverride.set(u.id, `ref:${ref}`);
      this.units.push({ unit: u, col, row });
    }
  }

  setAnim(a: Anim): void {
    this.anim = a;
    if (a === 'move') {
      this.world.labPose = null;
      this.client.paused = false;
      this.moveTimer = 0;
      this.moveDir = 1;
      this.march();
    } else {
      // Held poses: the simulation stands still, the models play on.
      this.client.paused = true;
      this.world.labPose = { state: a, period: 1.6, tool: 'axe' };
      for (const { unit, col, row } of this.units) {
        unit.x = unit.px = this.origin.x + 1 + col * this.gapX;
        unit.y = unit.py = this.origin.y + 1 + row * this.gapY;
        unit.facing = Math.PI / 2;
      }
    }
    for (const b of this.panel?.querySelectorAll<HTMLButtonElement>('[data-anim]') ?? []) b.classList.toggle('on', b.dataset.anim === a);
  }

  setTool(t: 'axe' | 'pick' | 'hammer'): void {
    if (this.world.labPose) this.world.labPose.tool = t;
  }

  /** Walk every unit across and back (real moves, so feet can be checked against the ground). */
  private march(): void {
    for (const { unit, col, row } of this.units) {
      const x = this.origin.x + 1 + col * this.gapX;
      const y = this.origin.y + 1 + row * this.gapY;
      this.game.issue({ type: 'move', player: 0, units: [unit.id], x: x + (this.moveDir > 0 ? 7 : 0), y });
    }
  }

  /** Call every frame: keeps the march going back and forth. */
  update(dt: number): void {
    if (this.anim !== 'move') return;
    this.moveTimer += dt;
    if (this.moveTimer > 5.5) {
      this.moveTimer = 0;
      this.moveDir = -this.moveDir;
      this.march();
    }
  }

  zoom(z: 'close' | 'normal' | 'far'): void {
    const rig = this.world.rig;
    const guardRow = Math.max(0, this.rows.indexOf('guard'));
    if (z === 'close') {
      rig.distance = 10;
      rig.centerOn(this.origin.x + 1 + this.gapX, this.origin.y + 1 + guardRow * this.gapY);
    } else {
      rig.distance = z === 'normal' ? 21 : 34;
      rig.centerOn(this.origin.x + 1 + this.gapX, this.origin.y + 1 + ((this.rows.length - 1) * this.gapY) / 2);
    }
    rig.apply();
  }

  /** Each lab unit's standing height (soles to top, posed), by column, for matching sizes. */
  measure(): Array<{ type: string; col: number; height: number }> {
    const out: Array<{ type: string; col: number; height: number }> = [];
    const views = (this.world as unknown as { units: Map<number, { root: import('three').Object3D }> }).units;
    for (const { unit, col } of this.units) {
      const v = views.get(unit.id);
      if (!v) continue;
      v.root.updateMatrixWorld(true);
      let top = -Infinity;
      let bottom = Infinity;
      const p = new (v.root.position.constructor as new () => import('three').Vector3)();
      v.root.traverse((o) => {
        const m = o as import('three').SkinnedMesh;
        if (!m.isMesh || o.userData.teamDisc) return;
        const pos = m.geometry.getAttribute('position');
        for (let i = 0; i < pos.count; i += 3) {
          m.getVertexPosition(i, p);
          p.applyMatrix4(m.matrixWorld);
          top = Math.max(top, p.y);
          bottom = Math.min(bottom, p.y);
        }
      });
      out.push({ type: unit.type, col, height: +(top - bottom).toFixed(3) });
    }
    return out;
  }

  /** Centre on one row up close. */
  focusRow(row: number): void {
    const rig = this.world.rig;
    rig.distance = 4.6;
    rig.centerOn(this.origin.x + 1 + this.gapX, this.origin.y + 1 + row * this.gapY - 0.35);
    rig.apply();
  }

  private buildPanel(): HTMLDivElement {
    const p = document.createElement('div');
    p.id = 'unit-lab';
    p.style.cssText =
      'position:fixed;right:12px;top:52px;z-index:50;background:rgba(20,16,10,.88);color:#f3e6c8;font:13px/1.4 system-ui,sans-serif;padding:10px 12px;border:1px solid #8a6a3a;border-radius:8px;max-width:270px';
    const btn = (label: string, attrs: string) => `<button ${attrs} style="margin:2px;padding:3px 8px">${label}</button>`;
    p.innerHTML = `
      <b>Unit lab</b><div style="opacity:.8;margin-bottom:6px">Columns: older model · new rigged model${this.rows.includes('guard') ? ' · KayKit knight (reference)' : ''}</div>
      <div>${(['idle', 'walk', 'attack', 'work', 'move'] as Anim[]).map((a) => btn(a === 'move' ? 'walk (moving)' : a, `data-anim="${a}"`)).join('')}</div>
      <div>${(['axe', 'pick', 'hammer'] as const).map((t) => btn(t, `data-tool="${t}"`)).join('')}</div>
      <div>${(['close', 'normal', 'far'] as const).map((z) => btn(z, `data-zoom="${z}"`)).join('')}</div>
      <div>${this.rows.map((t, i) => btn(t, `data-row="${i}"`)).join('')}</div>`;
    p.addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest('button');
      if (!b) return;
      e.stopPropagation();
      if (b.dataset.anim) this.setAnim(b.dataset.anim as Anim);
      if (b.dataset.tool) this.setTool(b.dataset.tool as 'axe');
      if (b.dataset.zoom) this.zoom(b.dataset.zoom as 'close');
      if (b.dataset.row) this.focusRow(Number(b.dataset.row));
    });
    document.body.appendChild(p);
    return p;
  }
}
