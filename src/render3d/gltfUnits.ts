// Unit models made in Blender (scripts/models, public/models/<type>.glb).
//
// Each model is a tree of pivots (hips, chest, upper arms, forearms, thighs,
// shins...) with rigid parts under them and animation clips (idle, walk,
// attack, and work or cast for some). On load, every pivot's parts are merged
// per finish into one vertex-coloured mesh using the shared kit materials, so
// a detailed model is still only a few draw calls; materials named "team" and
// "team_dark" take the owner's colour. Copies share geometry.

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import type { UnitType } from '../sim/config';
import { kitMaterial, type Finish } from './kit';
import { UNIT_SIZE, type UnitParts } from './rig';

/** Models that exist, and how tall each stands (in tiles, before UNIT_SIZE). */
export const GLTF_UNITS: Partial<Record<UnitType, number>> = {
  worker: 1.62,
  guard: 1.75,
  archer: 1.68,
  cleric: 1.68,
  lancer: 1.62,
  outrider: 1.58,
  mangonel: 1.5,
  hero: 1.95,
  ranger: 1.9,
  sage: 1.9,
  tender: 1.62,
  thornguard: 1.75,
  slinger: 1.66,
  fox: 2.3,
  stagrider: 1.6,
  mender: 1.68,
  rootcrusher: 1.65,
  warden: 2.0,
  huntress: 1.92,
  speaker: 1.92,
  brigand: 1.72,
  poacher: 1.66,
  chief: 2.0,
  brute: 2.1,
  wolf: 1.45,
  musketeer: 1.72,
  warbear: 2.05,
  sentinel: 1.8,
  bearwarden: 1.78,
  bearrider: 1.95,
  naturewolf: 1.75,
  barksentinel: 1.75,
  wolfkeeper: 1.72,
  wolfrider: 1.62,
  shifter: 1.78,
  panther: 1.85,
  boarguard: 1.85,
  lizardkeeper: 1.85,
  tusksentinel: 1.85,
  armoredlizard: 1.75,
  lizardrider: 1.75,
  scavenger: 1.3,
  gnoll: 1.8,
  marshscout: 1.6,
  boarrider: 1.75,
  toadshaman: 1.45,
  ogre: 2.3,
  minotaur: 2.35,
  chieftain: 2.15,
  huntmaster: 1.95,
  oracle: 1.7,
};

interface Loaded {
  scene: THREE.Group;
  clips: THREE.AnimationClip[];
}
const loaded = new Map<UnitType, Loaded>();
const templates = new Map<string, THREE.Group>();

/** Load every model; `done` runs once they are all in (or failed: those keep the old models). */
export function loadUnitModels(done: () => void): void {
  const loader = new GLTFLoader();
  const types = Object.keys(GLTF_UNITS) as UnitType[];
  let left = types.length;
  if (!left) return done();
  for (const t of types) {
    loader.load(
      `models/${t}.glb`,
      (g) => {
        loaded.set(t, { scene: g.scene, clips: g.animations });
        if (--left === 0) done();
      },
      undefined,
      () => {
        if (--left === 0) done();
      },
    );
  }
}

export function hasGltfUnit(t: UnitType): boolean {
  return loaded.has(t);
}


/** The finish and colour a Blender material name stands for. */
function finishOf(name: string, team: THREE.Color, teamDark: THREE.Color): { finish: Finish; color: THREE.Color } {
  if (name === 'team') return { finish: 'cloth', color: team };
  if (name === 'team_dark') return { finish: 'cloth', color: teamDark };
  const [f, hex] = name.split('#');
  const finish = (['metal', 'gold', 'glow', 'matte'].includes(f) ? f : 'matte') as Finish;
  return { finish, color: new THREE.Color(`#${(hex ?? 'ffffff').slice(0, 6)}`) };
}

/**
 * One skinned mesh per finish for the whole model: every part is tied fully
 * to the pivot it hangs from, so joints still bend while the unit costs only
 * a few draw calls.
 */
function convert(src: THREE.Group, teamHex: string): THREE.Group {
  let skinned = false;
  src.traverse((o) => {
    if ((o as THREE.SkinnedMesh).isSkinnedMesh) skinned = true;
  });
  if (skinned) return convertSkinned(src, teamHex);
  const root = src.clone(true);
  const team = new THREE.Color(teamHex);
  const teamDark = team.clone().multiplyScalar(0.62);
  root.updateMatrixWorld(true);
  const meshes: THREE.Mesh[] = [];
  root.traverse((o) => {
    if ((o as THREE.Mesh).isMesh) meshes.push(o as THREE.Mesh);
  });
  // Every pivot becomes a bone.
  const bones: THREE.Object3D[] = [];
  const boneIndex = new Map<THREE.Object3D, number>();
  const pivotOf = (m: THREE.Mesh) => {
    let p = m.parent!;
    if (isPartGroup(p) && p.parent) p = p.parent;
    return p;
  };
  for (const m of meshes) {
    const p = pivotOf(m);
    if (!boneIndex.has(p)) {
      boneIndex.set(p, bones.length);
      bones.push(p);
    }
  }
  const rootInv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const byFinish = new Map<Finish, THREE.BufferGeometry[]>();
  for (const m of meshes) {
    const mats = Array.isArray(m.material) ? m.material : [m.material];
    const { finish, color } = finishOf(mats[0].name, team, teamDark);
    const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
    const ao = g.getAttribute('color');
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    // Into the model's space, in the rest pose.
    g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(rootInv, m.matrixWorld));
    const n = g.getAttribute('position').count;
    const c = new Float32Array(n * 3);
    const si = new Uint16Array(n * 4);
    const sw = new Float32Array(n * 4);
    const bi = boneIndex.get(pivotOf(m))!;
    for (let i = 0; i < n; i++) {
      const k = ao ? ao.getX(i) : 1;
      c[i * 3] = color.r * k;
      c[i * 3 + 1] = color.g * k;
      c[i * 3 + 2] = color.b * k;
      si[i * 4] = bi;
      sw[i * 4] = 1;
    }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4));
    g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4));
    const list = byFinish.get(finish) ?? [];
    list.push(g);
    byFinish.set(finish, list);
  }
  for (const m of meshes) m.removeFromParent();
  const empties: THREE.Object3D[] = [];
  root.traverse((o) => {
    if (o !== root && isPartGroup(o) && o.children.length === 0) empties.push(o);
  });
  for (const e of empties) e.removeFromParent();
  root.updateMatrixWorld(true);
  const skeleton = new THREE.Skeleton(bones as THREE.Bone[]);
  for (const [finish, list] of byFinish) {
    const geo = mergeGeometries(list)!;
    for (const g of list) g.dispose();
    geo.computeBoundingSphere();
    // Room for the poses: limbs swing out of the rest-pose bounds.
    geo.boundingSphere!.radius *= 1.6;
    geo.userData.shared = true;
    const mesh = new THREE.SkinnedMesh(geo, skinnedMaterial(finish));
    mesh.castShadow = finish !== 'glow';
    mesh.receiveShadow = true;
    mesh.userData.part = true;
    root.add(mesh);
    mesh.bind(skeleton, new THREE.Matrix4());
  }
  return root;
}

/**
 * Models exported with an armature and smooth weights (continuous bodies that
 * bend at hips, shoulders and necks; scripts/models/blib.py `skinned()`): the
 * same one-mesh-per-finish result, but each vertex keeps its own weights.
 */
function convertSkinned(src: THREE.Group, teamHex: string): THREE.Group {
  const root = cloneSkinned(src) as THREE.Group;
  const team = new THREE.Color(teamHex);
  const teamDark = team.clone().multiplyScalar(0.62);
  root.updateMatrixWorld(true);
  const meshes: THREE.SkinnedMesh[] = [];
  root.traverse((o) => {
    if ((o as THREE.SkinnedMesh).isSkinnedMesh) meshes.push(o as THREE.SkinnedMesh);
  });
  const bones: THREE.Bone[] = [];
  const boneIndex = new Map<THREE.Object3D, number>();
  const rootInv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const byFinish = new Map<Finish, THREE.BufferGeometry[]>();
  for (const m of meshes) {
    const mats = Array.isArray(m.material) ? m.material : [m.material];
    const { finish, color } = finishOf(mats[0].name, team, teamDark);
    const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
    const ao = g.getAttribute('color');
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'skinIndex', 'skinWeight'].includes(k)) g.deleteAttribute(k);
    g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(rootInv, m.matrixWorld));
    const n = g.getAttribute('position').count;
    const c = new Float32Array(n * 3);
    const si = g.getAttribute('skinIndex');
    const sw = g.getAttribute('skinWeight');
    const idx = new Uint16Array(n * 4);
    const wts = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      // Baked ambient occlusion (grey vertex colour), where the model has it.
      const ak = ao ? ao.getX(i) : 1;
      c[i * 3] = color.r * ak;
      c[i * 3 + 1] = color.g * ak;
      c[i * 3 + 2] = color.b * ak;
      for (let k = 0; k < 4; k++) {
        const bone = m.skeleton.bones[si.getComponent(i, k)];
        let b = boneIndex.get(bone);
        if (b === undefined) {
          b = bones.length;
          boneIndex.set(bone, b);
          bones.push(bone);
        }
        idx[i * 4 + k] = b;
        wts[i * 4 + k] = sw.getComponent(i, k);
      }
    }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(idx, 4));
    g.setAttribute('skinWeight', new THREE.BufferAttribute(wts, 4));
    const list = byFinish.get(finish) ?? [];
    list.push(g);
    byFinish.set(finish, list);
  }
  for (const m of meshes) m.removeFromParent();
  root.updateMatrixWorld(true);
  const skeleton = new THREE.Skeleton(bones);
  for (const [finish, list] of byFinish) {
    const geo = mergeGeometries(list)!;
    for (const g of list) g.dispose();
    geo.computeBoundingSphere();
    geo.boundingSphere!.radius *= 1.6;
    geo.userData.shared = true;
    const mesh = new THREE.SkinnedMesh(geo, skinnedMaterial(finish));
    mesh.castShadow = finish !== 'glow';
    mesh.receiveShadow = true;
    mesh.userData.part = true;
    root.add(mesh);
    mesh.bind(skeleton, new THREE.Matrix4());
  }
  return root;
}

/** The kit materials, as used by skinned meshes (same look; cached per finish). */
const skinnedMats = new Map<Finish, THREE.Material>();
function skinnedMaterial(f: Finish): THREE.Material {
  let m = skinnedMats.get(f);
  if (!m) {
    m = kitMaterial(f);
    skinnedMats.set(f, m);
  }
  return m;
}

/** A glTF node that only holds a multi-material mesh's parts. */
function isPartGroup(o: THREE.Object3D): boolean {
  // GLTFLoader turns a mesh with several materials into a group of meshes named after it.
  return o.type === 'Group' && !!o.children.length && o.children.every((c) => (c as THREE.Mesh).isMesh && c.name.startsWith(o.name));
}

export interface GltfUnitParts extends UnitParts {
  mixer: THREE.AnimationMixer;
  actions: Partial<Record<'idle' | 'walk' | 'attack' | 'work' | 'cast' | 'reload' | 'brace' | 'harvest' | 'work_axe' | 'work_pick' | 'work_hammer', THREE.AnimationAction>>;
  /** The whole tool (hidden while a Tender tends a tree) and the drawn fibre strand. */
  toolRoot: THREE.Object3D;
  fiber: THREE.Object3D;
  current?: THREE.AnimationAction;
  /** When the last blow landed (seconds), to play the follow-through. */
  struckAt: number;
  /** The clip being blended out, and when the blend began. */
  fading?: THREE.AnimationAction;
  fadeAt?: number;
  /** Where in the walk cycle the unit is, and the time it was last posed. */
  walkT?: number;
  walkAt?: number;
}

/** A copy of a Blender unit, posable and animated. */
export function makeGltfUnit(type: UnitType, team: string): GltfUnitParts {
  const src = loaded.get(type)!;
  const key = `${type}|${team}`;
  let tpl = templates.get(key);
  if (!tpl) {
    tpl = convert(src.scene, team);
    templates.set(key, tpl);
  }
  const model = cloneSkinned(tpl) as THREE.Group;
  const root = new THREE.Group();
  const body = new THREE.Group();
  body.name = 'body';
  body.scale.setScalar((GLTF_UNITS[type] ?? 1.5) * UNIT_SIZE);
  body.add(model);
  root.add(body);
  const mixer = new THREE.AnimationMixer(model);
  const actions: GltfUnitParts['actions'] = {};
  for (const clip of src.clips) {
    const a = mixer.clipAction(clip);
    a.enabled = true;
    actions[clip.name as keyof GltfUnitParts['actions']] = a;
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
    fiber: find('fiber') ?? none(),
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

/**
 * Pose a Blender unit from what it is doing: the clip and the time in it.
 * `swing` is the wind-up progress (0-1) while a blow is coming; the blow lands
 * at 70% of the attack clip.
 */
/** How long one animation blends into the next (seconds). */
const BLEND = 0.14;

export function poseGltfUnit(
  v: GltfUnitParts,
  state: 'idle' | 'walk' | 'attack' | 'work' | 'cast' | 'reload' | 'brace' | 'harvest' | 'work_axe' | 'work_pick' | 'work_hammer',
  now: number,
  swing: number | null,
  walkRate: number,
  id = 0,
  /** For a clip played in time with something in the simulation (mounting): 0..1 through it. */
  progress: number | null = null,
): void {
  const a = v.actions[state] ?? v.actions.idle;
  if (!a) return;
  if (v.current !== a) {
    // Blend out of the previous clip (held where it was) instead of snapping to the new one.
    if (v.fading && v.fading !== a) v.fading.stop();
    v.fading = v.current && v.current !== a ? v.current : undefined;
    v.fadeAt = now;
    if (!a.isRunning()) a.play();
    v.current = a;
  }
  const dur = a.getClip().duration;
  // Each unit has its own place in the walk and idle cycles, so a squad does not march in lockstep.
  const offset = ((id * 0.6180339) % 1) * dur;
  let t: number;
  if (state === 'attack' || ((state === 'work_axe' || state === 'work_pick' || state === 'work_hammer') && swing !== null)) {
    if (swing !== null) {
      t = swing * 0.7 * dur;
      if (swing >= 0.99) v.struckAt = now;
    } else t = Math.min(dur * 0.999, 0.7 * dur + (now - v.struckAt));
  } else if (state === 'walk') {
    // Walking: advance by the distance covered, so the feet keep pace with the ground.
    v.walkT = ((v.walkT ?? offset) + Math.max(0, now - (v.walkAt ?? now)) * walkRate) % dur;
    t = v.walkT;
  } else if (progress !== null) t = Math.max(0, Math.min(1, progress)) * dur * 0.999;
  else t = (now + offset) % dur;
  v.walkAt = now;
  a.time = t;
  const k = v.fading ? Math.min(1, (now - (v.fadeAt ?? now)) / BLEND) : 1;
  a.setEffectiveWeight(k);
  if (v.fading) {
    if (k >= 1) {
      v.fading.stop();
      v.fading = undefined;
    } else v.fading.setEffectiveWeight(1 - k);
  }
  v.mixer.update(0);
}

/**
 * How tall each unit's model stands (scene units), measured once from its first copy: the body,
 * not a raised lance or pennant. Health bars and rank badges sit just above it.
 */
export const UNIT_TOPS = new Map<string, number>();
const PROPS = new Set(['weapon', 'pennant', 'bow', 'tool', 'sling', 'gun']);
export function measureTop(type: string, root: THREE.Object3D): void {
  if (UNIT_TOPS.has(type)) return;
  root.updateMatrixWorld(true);
  const box = new THREE.Box3();
  const b = new THREE.Box3();
  root.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh) return;
    for (let p: THREE.Object3D | null = m; p && p !== root; p = p.parent) if (PROPS.has(p.name)) return;
    if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
    b.copy(m.geometry.boundingBox!).applyMatrix4(m.matrixWorld);
    box.union(b);
  });
  if (!box.isEmpty()) UNIT_TOPS.set(type, box.max.y - root.position.y);
}

/**
 * How far the ground moves under a planted foot per second of each unit's walk clip (scene
 * units), measured once from its first copy. Walk playback is scaled by it so feet stay planted
 * instead of skating: the sole of each foot (or hoof) is found from the joints it is bound to,
 * and its slide backward is averaged while it is down.
 */
export const UNIT_STRIDE = new Map<string, number>();
export const UNIT_CAPPED = new Set<string>();
/** The fastest a walk cycle plays (cycles per second) before legs blur. */
export const MAX_CYCLES = 3;
(globalThis as { __unitStride?: Map<string, number> }).__unitStride = UNIT_STRIDE; // for the dev probes
export function measureStride(type: string, v: GltfUnitParts): void {
  if (UNIT_STRIDE.has(type)) return;
  const a = v.actions.walk;
  UNIT_STRIDE.set(type, 0);
  if (!a) return;
  const tmp = new THREE.Vector3();
  const was = v.current;
  for (const x of Object.values(v.actions)) x?.stop();
  a.play();
  a.setEffectiveWeight(1);
  const dur = a.getClip().duration;
  const pose = (t: number) => {
    a.time = t;
    v.mixer.update(0);
    v.root.updateMatrixWorld(true);
  };
  pose(0);
  const soles: Array<[THREE.SkinnedMesh, number]> = [];
  let beast = false;
  v.root.traverse((o) => {
    const m = o as THREE.SkinnedMesh;
    if (!m.isSkinnedMesh) return;
    const si = m.geometry.attributes.skinIndex;
    const sw = m.geometry.attributes.skinWeight;
    m.skeleton.bones.forEach((bone, bi) => {
      if (!/^(foot[LRlr]|lower(FL|FR|HL|HR))$/.test(bone.name)) return;
      if (bone.name.startsWith('lower')) beast = true;
      let best = -1;
      let low = Infinity;
      for (let i = 0; i < si.count; i++) {
        if (si.getX(i) !== bi || sw.getX(i) < 0.5) continue;
        m.getVertexPosition(i, tmp).applyMatrix4(m.matrixWorld);
        if (tmp.y < low) {
          low = tmp.y;
          best = i;
        }
      }
      if (best >= 0) soles.push([m, best]);
    });
  });
  const N = 64;
  const track = soles.map(() => [] as Array<[number, number]>);
  for (let s = 0; s <= N; s++) {
    pose((dur * s) / N);
    soles.forEach(([m, i], k) => {
      m.getVertexPosition(i, tmp).applyMatrix4(m.matrixWorld);
      track[k].push([tmp.y, tmp.z]);
    });
  }
  let sum = 0;
  let n = 0;
  for (const tr of track) {
    const ymin = Math.min(...tr.map((q) => q[0]));
    if (ymin > 0.08) continue; // never touches the ground (a rider's feet in the stirrups)
    for (let s = 1; s < tr.length; s++)
      if (tr[s][0] < ymin + 0.03 && tr[s - 1][0] < ymin + 0.03) {
        sum += Math.abs(tr[s][1] - tr[s - 1][1]);
        n++;
      }
  }
  a.stop();
  if (was) was.play();
  if (n) UNIT_STRIDE.set(type, ((sum / n) * N) / dur);
  // Four-legged gaits are short for their speed: matching the ground exactly would blur the legs,
  // so their walk is capped at a natural pace (see MAX_CYCLES).
  if (beast) UNIT_CAPPED.add(type);
}
