// Textured, rigged unit models on the shared KayKit "Rig_Medium" skeleton.
//
// Unlike the Blender pivot models (gltfUnits.ts), these keep their texture,
// UVs, skin weights and skeleton exactly as built. Each body is one skinned
// mesh with one palette texture (scripts/models/rig/bodies.py packs every
// part, weapon and custom piece into a per-unit atlas), so a unit is a single
// draw call. Animation clips come from one shared library (anims.glb) and are
// cut, joined and retimed per unit type here, then exposed through the same
// interface as the Blender models so the world animates both alike.
//
// Team colour: atlas cells listed in the model's extras ("teamCells") are
// repainted with the owner's colour, keeping each cell's light-to-dark ramp.

import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import type { UnitType } from '../sim/config';
import { withFog } from './fog';
import type { GltfUnitParts } from './gltfUnits';

type State = keyof GltfUnitParts['actions'] | 'work_axe' | 'work_pick' | 'work_hammer';

/** One clip, or several played back to back; `hit` is when the blow lands (seconds into the joined clip). */
interface ClipSpec {
  clip: string | string[];
  /** Seconds into the (joined) clip where the blow lands or the arrow leaves; 'join' = where the second clip starts. */
  hit?: number | 'join';
  /** Play speed (1 = as authored). */
  speed?: number;
  /** Keep only part of it: [from, to] seconds. */
  range?: [number, number];
  /** Upper body from another clip (bones from the spine up), e.g. walk with the bow held ready. */
  upper?: string;
  /**
   * Some bones from another clip: held still at a moment of it (`at`, seconds), or looping with it.
   * E.g. a Guard marches with its shield arm steady, or an archer walks with the bow raised.
   */
  hold?: Array<{ clip: string; bones: RegExp; at?: number }>;
  /** Extra turns on bones (local XYZ degrees, after the clip's own rotation), e.g. a bow turned upright in the hand. */
  twist?: Record<string, [number, number, number]>;
}

/** Bone groups for `hold`. */
export const ARM_L = /^(upperarml|lowerarml|wristl|handl|handslotl)$/;
export const ARM_R = /^(upperarmr|lowerarmr|wristr|handr|handslotr)$/;

export interface RigSpec {
  /** File in public/models/rig/ (without .glb). */
  body: string;
  /** Standing height in scene units, soles to the top of the headgear (the older models stand 1.35-1.7). */
  height: number;
  clips: Partial<Record<State, ClipSpec>>;
}

/** Units with a rigged body, and how each is animated. */
const TWQ = new URLSearchParams(globalThis.location?.search ?? '').get('tw')?.split(',').map(Number);
const TW: Record<string, [number, number, number]> = { handslotl: (TWQ as [number, number, number]) ?? [0, 90, 0] };

export const RIG_UNITS: Partial<Record<UnitType, RigSpec>> = {
  worker: {
    body: 'laborer',
    height: 1.4,
    clips: {
      idle: { clip: 'Idle_B' },
      walk: { clip: 'Walking_B' },
      attack: { clip: 'Melee_1H_Attack_Chop', hit: 0.62 },
      work: { clip: 'Chopping' },
      work_axe: { clip: 'Chopping' },
      work_pick: { clip: 'Pickaxing' },
      work_hammer: { clip: 'Hammering' },
    },
  },
  archer: {
    body: 'archer',
    height: 1.55,
    clips: {
      // At rest the longbow hangs upright at the side (the bow-ready stance reads as a crossbow from above).
      idle: { clip: 'Idle_A', twist: TW },
      walk: { clip: 'Walking_A', twist: TW },
      attack: { clip: ['Ranged_Bow_Draw', 'Ranged_Bow_Release'], hit: 'join' },
    },
  },
  hero: {
    body: 'marshal',
    height: 1.86,
    clips: {
      idle: { clip: 'Idle_A', speed: 0.8, hold: [{ clip: 'Melee_Block', bones: ARM_L, at: 0.25 }] },
      walk: { clip: 'Walking_A', hold: [{ clip: 'Melee_Block', bones: ARM_L, at: 0.25 }] },
      attack: { clip: 'Melee_1H_Attack_Chop', hit: 0.62, hold: [{ clip: 'Melee_Block', bones: ARM_L, at: 0.25 }] },
      cast: { clip: 'Ranged_Magic_Raise' },
      brace: { clip: 'Melee_Blocking' },
    },
  },
  thornguard: {
    body: 'thornguard',
    height: 1.82,
    clips: {
      // Slow and heavy, the shield always up; the mace comes down overhead.
      idle: { clip: 'Idle_A', speed: 0.65, hold: [{ clip: 'Melee_Block', bones: ARM_L, at: 0.25 }] },
      walk: { clip: 'Walking_C', hold: [{ clip: 'Melee_Block', bones: ARM_L, at: 0.25 }] },
      attack: { clip: 'Melee_2H_Attack_Chop', hit: 0.8, hold: [{ clip: 'Melee_Block', bones: ARM_L, at: 0.25 }] },
      brace: { clip: 'Melee_Blocking' },
    },
  },
  guard: {
    body: 'guard',
    height: 1.66,
    clips: {
      // On guard: the kite shield half raised before the body, its crown toward the enemy.
      idle: { clip: 'Idle_A', speed: 0.8, hold: [{ clip: 'Melee_Block', bones: ARM_L, at: 0.25 }] },
      // A heavy march: legs from the walk, the shield held up steady and the sword arm low.
      walk: { clip: 'Walking_A', hold: [{ clip: 'Melee_Block', bones: ARM_L, at: 0.25 }, { clip: 'Idle_A', bones: ARM_R, at: 0.3 }] },
      // An overhead chop from behind the shield.
      attack: { clip: 'Melee_1H_Attack_Chop', hit: 0.62, hold: [{ clip: 'Melee_Block', bones: ARM_L, at: 0.25 }] },
      brace: { clip: 'Melee_Blocking' },
    },
  },
};

/** Same but with the raw KayKit knight, for the side-by-side comparison only (lab). */
export const RIG_REFERENCE: Record<string, RigSpec> = {
  knight: {
    body: 'knight',
    height: 1.2,
    clips: {
      idle: { clip: 'Idle_A', twist: TW },
      walk: { clip: 'Walking_A', twist: TW },
      attack: { clip: 'Melee_1H_Attack_Chop', hit: 0.62 },
    },
  },
  // The untouched KayKit characters (the lab's gallery: ?lab=units&refs=kk_mage,...).
  ...Object.fromEntries(
    ['barbarian', 'mage', 'ranger', 'rogue', 'rogue_hooded'].map((n) => [
      `kk_${n}`,
      { body: `kk_${n}`, height: 1.2, clips: { idle: { clip: 'Idle_A' }, walk: { clip: 'Walking_A' }, attack: { clip: 'Melee_1H_Attack_Chop', hit: 0.62 } } } as RigSpec,
    ]),
  ),
};

interface Body {
  scene: THREE.Group;
  /** The model's own standing height (from the build). */
  top: number;
  teamCells: number[];
  /** Atlas grid (columns, rows). */
  grid: [number, number];
}

let library: THREE.AnimationClip[] = [];
/** Where the clip library's skeleton holds its hips at rest (the clips' hips heights are relative to it). */
const libraryHips = new THREE.Vector3(0, 0.4, 0);
const bodies = new Map<string, Body>();
const clipCache = new Map<string, Partial<Record<State, THREE.AnimationClip>>>();
const templates = new Map<string, THREE.Group>();

/** Which look a unit is drawn with: the rigged one where it exists, or the older model. */
export type UnitLook = 'rig' | 'classic';
let defaultLook: UnitLook = 'rig';
export function setDefaultLook(l: UnitLook): void {
  defaultLook = l;
}
export function getDefaultLook(): UnitLook {
  return defaultLook;
}

function specFor(key: string): RigSpec | undefined {
  return RIG_UNITS[key as UnitType] ?? RIG_REFERENCE[key];
}

/** Load the clip library and every body; `done` runs once all are in (failures fall back to the older models). */
export function loadRigUnits(done: () => void): void {
  const loader = new GLTFLoader();
  const names = new Set<string>();
  for (const s of [...Object.values(RIG_UNITS), ...Object.values(RIG_REFERENCE)]) if (s) names.add(s.body);
  let left = names.size + 1;
  const finish = () => {
    if (--left === 0) done();
  };
  loader.load(
    'models/rig/anims.glb',
    (g) => {
      library = g.animations;
      const h = g.scene.getObjectByName('hips');
      if (h) libraryHips.copy(h.position);
      finish();
    },
    undefined,
    () => {
      library = [];
      finish();
    },
  );
  for (const n of names)
    loader.load(
      `models/rig/${n}.glb`,
      (g) => {
        const extras = (g.scene.userData ?? {}) as { teamCells?: number[]; grid?: [number, number] };
        // Blender writes the scene's custom properties onto the root; the body may also carry them.
        let teamCells = extras.teamCells;
        let grid = extras.grid;
        g.scene.traverse((o) => {
          if (!teamCells && Array.isArray(o.userData?.teamCells)) teamCells = o.userData.teamCells as number[];
          if (!grid && Array.isArray(o.userData?.grid)) grid = o.userData.grid as [number, number];
        });
        let top = 0;
        g.scene.traverse((o) => {
          if (typeof o.userData?.top === 'number') top = Math.max(top, o.userData.top as number);
        });
        bodies.set(n, { scene: g.scene, teamCells: teamCells ?? [], grid: grid ?? [8, 4], top: top || RIG_HEIGHT });
        finish();
      },
      undefined,
      finish,
    );
}

export function hasRigUnit(key: string): boolean {
  const s = specFor(key);
  return !!s && bodies.has(s.body) && library.length > 0;
}

// ---- clips ----------------------------------------------------------------------

function findClip(name: string): THREE.AnimationClip | undefined {
  return library.find((c) => c.name === name);
}

/** Bones from the spine up (the upper body), by their sanitized glTF names. */
const UPPER = /^(spine|chest|head|upperarm|lowerarm|wrist|hand|handslot)/;

/**
 * Fit a clip to a body: bones keep the body's own proportions (only the clip's rotations are used,
 * plus the hips' rise and fall, scaled to the body's leg length), and the horizontal travel of the
 * hips is removed: units move by the simulation, not the clip.
 */
function fitTo(clip: THREE.AnimationClip, hipsRest: THREE.Vector3): THREE.AnimationClip {
  const k = hipsRest.y / Math.max(1e-3, libraryHips.y);
  clip.tracks = clip.tracks.filter((t) => !t.name.endsWith('.position') || t.name === 'hips.position');
  for (const t of clip.tracks) {
    if (t.name !== 'hips.position') continue;
    const v = t.values;
    const x0 = v[0];
    const z0 = v[2];
    for (let i = 0; i < v.length; i += 3) {
      v[i] = hipsRest.x + (x0 - libraryHips.x);
      v[i + 1] = hipsRest.y + (v[i + 1] - libraryHips.y) * k;
      v[i + 2] = hipsRest.z + (z0 - libraryHips.z);
    }
  }
  return clip;
}

/** Join clips end to end into one. */
function join(clips: THREE.AnimationClip[], name: string): THREE.AnimationClip {
  if (clips.length === 1) {
    const c = clips[0].clone();
    c.name = name;
    return c;
  }
  const byName = new Map<string, { times: number[]; values: number[]; ctor: new (n: string, t: number[], v: number[]) => THREE.KeyframeTrack }>();
  let offset = 0;
  for (const c of clips) {
    for (const t of c.tracks) {
      let e = byName.get(t.name);
      if (!e) {
        e = { times: [], values: [], ctor: t.constructor as never };
        byName.set(t.name, e);
      }
      const n = t.getValueSize();
      for (let i = 0; i < t.times.length; i++) {
        // Nudge a key that would land on the previous clip's last key.
        const time = t.times[i] + offset + (i === 0 && offset > 0 ? 1e-4 : 0);
        e.times.push(time);
        for (let k = 0; k < n; k++) e.values.push(t.values[i * n + k]);
      }
    }
    offset += c.duration;
  }
  const tracks = [...byName].map(([n, e]) => new e.ctor(n, e.times, e.values));
  return new THREE.AnimationClip(name, offset, tracks);
}

/**
 * Re-time a clip so its blow lands at 70% of it (where the world expects it: the wind-up plays the
 * first 70% in time with the simulation's swing, the follow-through the rest), and apply its speed.
 */
function retime(clip: THREE.AnimationClip, hit: number | undefined, speed: number): THREE.AnimationClip {
  const D = clip.duration;
  const warp = (t: number) => {
    if (hit === undefined || hit <= 0 || hit >= D) return t / speed;
    const T = D / speed;
    return t <= hit ? (t / hit) * 0.7 * T : 0.7 * T + ((t - hit) / (D - hit)) * 0.3 * T;
  };
  for (const tr of clip.tracks) {
    const times = new Float32Array(tr.times.length);
    for (let i = 0; i < times.length; i++) times[i] = warp(tr.times[i]);
    tr.times = times;
  }
  clip.duration = D / speed;
  return clip;
}

function buildClip(name: State, s: ClipSpec, hipsRest: THREE.Vector3): THREE.AnimationClip | undefined {
  const parts = (Array.isArray(s.clip) ? s.clip : [s.clip]).map(findClip);
  if (parts.some((p) => !p)) return undefined;
  const hit = s.hit === 'join' ? parts[0]!.duration : s.hit;
  let clip = join(parts as THREE.AnimationClip[], name);
  if (s.range) {
    const fps = 30;
    clip = THREE.AnimationUtils.subclip(clip, name, Math.round(s.range[0] * fps), Math.round(s.range[1] * fps), fps);
  }
  if (s.upper) {
    const up = findClip(s.upper);
    if (up) {
      const keep = clip.tracks.filter((t) => !UPPER.test(t.name.split('.')[0]));
      // The upper body holds the other clip's pose, looped over this clip's length.
      const add = up.tracks
        .filter((t) => UPPER.test(t.name.split('.')[0]))
        .map((t) => {
          const c = t.clone();
          const n = c.getValueSize();
          const times: number[] = [];
          const values: number[] = [];
          for (let base = 0; base < clip.duration + up.duration; base += up.duration)
            for (let i = 0; i < c.times.length; i++) {
              const tt = c.times[i] + base;
              if (tt > clip.duration) break;
              times.push(tt);
              for (let k = 0; k < n; k++) values.push(c.values[i * n + k]);
            }
          return new (c.constructor as new (n: string, t: number[], v: number[]) => THREE.KeyframeTrack)(c.name, times, values);
        });
      clip = new THREE.AnimationClip(name, clip.duration, [...keep, ...add]);
    }
  }
  for (const h of s.hold ?? []) {
    const src = findClip(h.clip);
    if (!src) continue;
    const keep = clip.tracks.filter((t) => !h.bones.test(t.name.split('.')[0]));
    const add = src.tracks
      .filter((t) => h.bones.test(t.name.split('.')[0]))
      .map((t) => {
        const Ctor = t.constructor as new (n: string, t: number[], v: number[]) => THREE.KeyframeTrack;
        const n = t.getValueSize();
        if (h.at !== undefined) {
          // Held: the value at that moment, for the whole clip.
          const interp = (t as unknown as { createInterpolant(): THREE.Interpolant }).createInterpolant();
          const v = Array.from(interp.evaluate(Math.min(h.at, src.duration)) as ArrayLike<number>);
          return new Ctor(t.name, [0, clip.duration], [...v, ...v]);
        }
        const times: number[] = [];
        const values: number[] = [];
        for (let base = 0; base < clip.duration + src.duration; base += src.duration)
          for (let i = 0; i < t.times.length; i++) {
            const tt = t.times[i] + base;
            if (tt > clip.duration) break;
            times.push(tt);
            for (let k = 0; k < n; k++) values.push(t.values[i * n + k]);
          }
        return new Ctor(t.name, times, values);
      });
    clip = new THREE.AnimationClip(clip.name, clip.duration, [...keep, ...add]);
  }
  for (const [bone, deg] of Object.entries(s.twist ?? {})) {
    const turn = new THREE.Quaternion().setFromEuler(new THREE.Euler(...(deg.map((d) => (d * Math.PI) / 180) as [number, number, number])));
    const q = new THREE.Quaternion();
    clip = new THREE.AnimationClip(
      clip.name,
      clip.duration,
      clip.tracks.map((t) => {
        if (t.name !== `${bone}.quaternion`) return t;
        const c = t.clone();
        for (let i = 0; i < c.values.length; i += 4) q.fromArray(c.values, i).multiply(turn).toArray(c.values, i);
        return c;
      }),
    );
  }
  return retime(fitTo(clip, hipsRest), hit, s.speed ?? 1);
}

function clipsFor(key: string): Partial<Record<State, THREE.AnimationClip>> {
  let c = clipCache.get(key);
  if (!c) {
    c = {};
    const spec = specFor(key)!;
    const hips = bodies.get(spec.body)?.scene.getObjectByName('hips')?.position ?? libraryHips;
    for (const [state, s] of Object.entries(spec.clips) as Array<[State, ClipSpec]>) {
      const clip = buildClip(state, s, hips);
      if (clip) c[state] = clip;
    }
    clipCache.set(key, c);
  }
  return c;
}

// ---- team colour -----------------------------------------------------------------

const teamTextures = new Map<string, THREE.Texture>();

/** The body's atlas with its team cells painted in the owner's colour (cached per body and team). */
function teamTexture(bodyName: string, body: Body, src: THREE.Texture, team: string): THREE.Texture {
  const key = `${bodyName}|${team}`;
  let tex = teamTextures.get(key);
  if (tex) return tex;
  const img = src.image as CanvasImageSource & { width: number; height: number };
  if (!body.teamCells.length || typeof document === 'undefined') return src;
  const canvas = document.createElement('canvas');
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  ctx.drawImage(img, 0, 0);
  const [cols, rows] = body.grid;
  const cw = img.width / cols;
  const ch = img.height / rows;
  const c = new THREE.Color(team);
  // Work in sRGB bytes: the ramp's lightness scales a slightly lifted team colour.
  const tr = Math.round(c.r * 255);
  const tg = Math.round(c.g * 255);
  const tb = Math.round(c.b * 255);
  for (const cell of body.teamCells) {
    const x0 = Math.round((cell % cols) * cw);
    const y0 = Math.round(Math.floor(cell / cols) * ch);
    const data = ctx.getImageData(x0, y0, Math.round(cw), Math.round(ch));
    const d = data.data;
    for (let i = 0; i < d.length; i += 4) {
      // The source cell is painted as a grey ramp: its value says how light this row is.
      const l = (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11) / 255;
      const k = 0.35 + l * 1.05;
      const hi = Math.max(0, l - 0.78) * 1.6; // the lightest rows catch a sheen
      d[i] = Math.min(255, tr * k + 255 * hi);
      d[i + 1] = Math.min(255, tg * k + 255 * hi);
      d[i + 2] = Math.min(255, tb * k + 255 * hi);
    }
    ctx.putImageData(data, x0, y0);
  }
  tex = new THREE.CanvasTexture(canvas);
  tex.flipY = src.flipY;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  teamTextures.set(key, tex);
  return tex;
}

const materials = new Map<string, THREE.MeshStandardMaterial>();
let rigEnv: THREE.Texture | null = null;
/** The reflections metal parts show (the world's environment map). */
export function setRigEnv(env: THREE.Texture): void {
  rigEnv = env;
  for (const m of materials.values()) {
    m.envMap = env;
    m.needsUpdate = true;
  }
}
function bodyMaterial(bodyName: string, body: Body, src: THREE.MeshStandardMaterial, team: string): THREE.MeshStandardMaterial {
  const key = `${bodyName}|${src.name}|${team}`;
  let m = materials.get(key);
  if (!m) {
    m = withFog(
      new THREE.MeshStandardMaterial({
        map: src.map ? teamTexture(bodyName, body, src.map, team) : null,
        // Armour shines and cloth stays matte: the atlas carries a metal/roughness map.
        roughnessMap: src.roughnessMap,
        metalnessMap: src.metalnessMap,
        roughness: src.roughnessMap ? 1 : 0.8,
        metalness: src.metalnessMap ? 1 : 0,
        envMap: rigEnv,
        envMapIntensity: 0.35,
      }),
    );
    m.name = src.name;
    m.userData.keep = true;
    materials.set(key, m);
  }
  return m;
}

// ---- copies -------------------------------------------------------------------------

function template(key: string, team: string): THREE.Group {
  const k = `${key}|${team}`;
  let tpl = templates.get(k);
  if (tpl) return tpl;
  const spec = specFor(key)!;
  const body = bodies.get(spec.body)!;
  tpl = cloneSkinned(body.scene) as THREE.Group;
  tpl.traverse((o) => {
    const m = o as THREE.SkinnedMesh;
    if (!m.isMesh) return;
    m.material = bodyMaterial(spec.body, body, m.material as THREE.MeshStandardMaterial, team);
    m.castShadow = true;
    m.receiveShadow = true;
    m.geometry.userData.shared = true;
    m.userData.part = true;
    if (m.isSkinnedMesh) {
      // Limbs and weapons swing well outside the rest pose.
      m.geometry.computeBoundingSphere();
      m.geometry.boundingSphere!.radius *= 1.7;
    }
  });
  templates.set(k, tpl);
  return tpl;
}

/** A copy of a rigged unit, posable and animated like the Blender models. */
export function makeRigUnit(key: string, team: string): GltfUnitParts {
  const spec = specFor(key)!;
  const model = cloneSkinned(template(key, team)) as THREE.Group;
  // Scaled to the unit's standing height.
  const root = new THREE.Group();
  const body = new THREE.Group();
  body.name = 'body';
  body.scale.setScalar(spec.height / (bodies.get(spec.body)?.top ?? RIG_HEIGHT));
  body.add(model);
  root.add(body);
  const mixer = new THREE.AnimationMixer(model);
  const actions: GltfUnitParts['actions'] & Partial<Record<State, THREE.AnimationAction>> = {};
  for (const [state, clip] of Object.entries(clipsFor(key)) as Array<[State, THREE.AnimationClip]>) {
    const a = mixer.clipAction(clip);
    a.enabled = true;
    (actions as Record<string, THREE.AnimationAction>)[state] = a;
  }
  const none = () => new THREE.Object3D();
  const find = (n: string) => model.getObjectByName(n);
  return {
    root,
    body,
    legL: none(),
    legR: none(),
    tool: none(),
    toolRoot: find('tool') ?? none(),
    fiber: none(),
    pickHead: find('pick') ?? none(),
    axeHead: find('axe') ?? none(),
    hammerHead: find('hammer') ?? none(),
    goldSack: find('sack') ?? none(),
    logs: [0, 1, 2].map((i) => find(`log${i}`)).filter((o): o is THREE.Object3D => !!o),
    mixer,
    actions,
    struckAt: -10,
  };
}

/** Height of the KayKit rig from the soles to the top of a bare head, in its own units. */
export const RIG_HEIGHT = 2.35;
