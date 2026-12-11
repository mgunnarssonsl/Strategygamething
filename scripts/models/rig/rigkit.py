"""Tools for building rigged unit bodies on the KayKit Rig_Medium skeleton.

A body is assembled from KayKit character parts, KayKit weapons and our own
pieces (hats, pauldrons, beards, bark plates...), then joined into ONE skinned
mesh with ONE texture: a per-unit palette atlas. KayKit textures are grids of
vertical colour ramps; each 128x256 block a part uses is copied into the
atlas (deduplicated) and the part's UVs moved with it. Our own pieces get
ramps of their own, so they shade like the KayKit parts. Blocks painted in
the owner's colour are written as grey ramps and listed in the mesh's
"teamCells" extra; the game paints them per team (src/render3d/rigUnits.ts).

Coordinates: Blender Z-up, the figure faces -Y (KayKit's front), its left
hand on +X. The rig stands ~2.35 tall to the top of a bare head.
"""
import json
import math
import os
import struct

import bpy  # noqa: I001 (bpy first: it provides bmesh and mathutils)
import bmesh
import numpy as np
from mathutils import Matrix, Vector

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
KK = os.path.join(ROOT, 'assets-src', 'kaykit')
OUT = os.path.join(ROOT, 'public', 'models', 'rig')

COLS, ROWS = 8, 4
# Finishes for metal blocks: (roughness, metalness).
METALS = {'steel': (0.45, 0.7), 'dark': (0.5, 0.6), 'gold': (0.32, 0.9), 'satin': (0.55, 0.35)}
SIZE = 1024
BW, BH = SIZE // COLS, SIZE // ROWS


def hexrgb(h):
    h = h.lstrip('#')
    return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))


# ---- atlas -----------------------------------------------------------------------

class Atlas:
    def __init__(self):
        self.img = np.zeros((SIZE, SIZE, 4), dtype=np.float32)
        self.img[..., 3] = 1
        self.used = 0
        self.keys = {}
        self.team = []
        # glTF metallic-roughness map: G = roughness, B = metalness (cloth and skin matte by default).
        self.mr = np.zeros((SIZE, SIZE, 4), dtype=np.float32)
        self.mr[..., 1] = 0.85
        self.mr[..., 3] = 1

    def _take(self, block, key, team=False, metal=None):
        key = key + (metal,)
        if key in self.keys:
            return self.keys[key]
        if self.used >= COLS * ROWS:
            raise RuntimeError('atlas full')
        i = self.used
        self.used += 1
        c, r = i % COLS, i // COLS
        self.img[r * BH:(r + 1) * BH, c * BW:(c + 1) * BW] = block
        if metal is not None:
            rough, met = METALS[metal]
            self.mr[r * BH:(r + 1) * BH, c * BW:(c + 1) * BW, 1] = rough
            self.mr[r * BH:(r + 1) * BH, c * BW:(c + 1) * BW, 2] = met
        self.keys[key] = i
        if team:
            self.team.append(i)
        return i

    def from_source(self, src_name, src, col, row, team=False, metal=None, tint=None):
        """Copy block (col,row) of a source texture (top-down float RGBA array)."""
        h, w = src.shape[:2]
        bw, bh = w // COLS, h // ROWS
        block = src[row * bh:(row + 1) * bh, col * bw:(col + 1) * bw]
        if block.shape[:2] != (BH, BW):
            block = _resize(block, BW, BH)
        block = block.copy()
        if tint is not None:
            block[..., :3] = np.clip(block[..., :3] * np.array(tint)[None, None, :], 0, 1)
        if team:
            lum = block[..., 0] * 0.3 + block[..., 1] * 0.59 + block[..., 2] * 0.11
            lum = lum / max(1e-3, lum.max()) * 0.9
            block[..., 0] = block[..., 1] = block[..., 2] = lum
        return self._take(block, ('src', src_name, col, row, team, None if tint is None else tuple(tint)), team, metal)

    def ramp(self, top, bottom=None, team=False, curve=1.0, metal=None):
        """A vertical ramp block (KayKit style: lighter at the top)."""
        t = np.array(hexrgb(top) if isinstance(top, str) else top)
        if bottom is None:
            b = t * 0.55
        else:
            b = np.array(hexrgb(bottom) if isinstance(bottom, str) else bottom)
        k = (np.linspace(0, 1, BH) ** curve)[:, None]
        rgb = t[None, :] * (1 - k) + b[None, :] * k
        if team:
            lum = rgb[:, 0] * 0.3 + rgb[:, 1] * 0.59 + rgb[:, 2] * 0.11
            rgb = np.repeat(lum[:, None], 3, axis=1)
        block = np.ones((BH, BW, 4), dtype=np.float32)
        block[..., :3] = rgb[:, None, :]
        return self._take(block, ('ramp', tuple(t), tuple(b), team, curve), team, metal)

    def uv_rect(self, i, margin=0.04):
        """(u0, v0, u1, v1) of a block in Blender UV space (v up), inset a little."""
        c, r = i % COLS, i // COLS
        u0, u1 = c / COLS, (c + 1) / COLS
        v1, v0 = 1 - r / ROWS, 1 - (r + 1) / ROWS
        du, dv = (u1 - u0) * margin, (v1 - v0) * margin
        return u0 + du, v0 + dv, u1 - du, v1 - dv

    def image(self, name, mr=False):
        im = bpy.data.images.new(name, SIZE, SIZE, alpha=True)
        im.pixels = np.flipud(self.mr if mr else self.img).ravel()
        if mr:
            im.colorspace_settings.name = 'Non-Color'
        im.pack()
        return im


def _resize(block, w, h):
    ys = (np.arange(h) * block.shape[0] / h).astype(int)
    xs = (np.arange(w) * block.shape[1] / w).astype(int)
    return block[ys][:, xs]


def image_array(img):
    """A Blender image as a top-down float RGBA array."""
    w, h = img.size
    a = np.array(img.pixels[:], dtype=np.float32).reshape(h, w, 4)
    return np.flipud(a)


# ---- scene -----------------------------------------------------------------------

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def gltf_json(path):
    if path.endswith('.gltf'):
        return json.load(open(path))
    b = open(path, 'rb').read()
    n = struct.unpack('<I', b[12:16])[0]
    return json.loads(b[20:20 + n])


def _trs(node):
    t = Vector(node.get('translation', [0, 0, 0]))
    q = node.get('rotation', [0, 0, 0, 1])
    s = node.get('scale', [1, 1, 1])
    from mathutils import Quaternion
    m = Matrix.Translation(t) @ Quaternion((q[3], q[0], q[1], q[2])).to_matrix().to_4x4()
    m = m @ Matrix.Diagonal((s[0], s[1], s[2], 1))
    return m


Y2Z = Matrix(((1, 0, 0, 0), (0, 0, -1, 0), (0, 1, 0, 0), (0, 0, 0, 1)))


def joint_matrix(char_glb, joint):
    """A joint's rest frame, from the character's glTF file, in Blender space."""
    j = gltf_json(char_glb)
    parent = {}
    for i, n in enumerate(j['nodes']):
        for c in n.get('children', []):
            parent[c] = i
    idx = next(i for i, n in enumerate(j['nodes']) if n.get('name') == joint)
    m = Matrix.Identity(4)
    i = idx
    while i is not None:
        m = _trs(j['nodes'][i]) @ m
        i = parent.get(i)
    return Y2Z @ m @ Y2Z.inverted()


class Body:
    """A character under construction: its armature, the pieces, and the atlas."""

    def __init__(self, base):
        reset()
        self.base_glb = os.path.join(KK, f'{base}.glb')
        bpy.ops.import_scene.gltf(filepath=self.base_glb)
        self.atlas = Atlas()
        self.arm = next(o for o in bpy.data.objects if o.type == 'ARMATURE')
        self.parts = {}
        for o in list(bpy.data.objects):
            if o.type == 'MESH' and o.parent is None:
                bpy.data.objects.remove(o, do_unlink=True)
        for o in bpy.data.objects:
            if o.type == 'MESH':
                self.parts[o.name.split('_', 1)[1]] = o
        self.mapped = set()
        # Each bone's glTF joint frame relative to its Blender bone frame: hand-slot pieces keep
        # KayKit's placement even after the skeleton is reproportioned.
        self.joint_fix = {}
        for bone in self.arm.data.bones:
            jm = joint_matrix(self.base_glb, bone.name)
            self.joint_fix[bone.name] = (self.arm.matrix_world @ bone.matrix_local).inverted() @ jm

    # -- KayKit parts ------------------------------------------------------------

    def drop(self, *names):
        for n in names:
            o = self.parts.pop(n, None)
            if o:
                bpy.data.objects.remove(o, do_unlink=True)

    def add_part(self, base, name, as_name=None):
        """Bring one part from another KayKit character (same skeleton)."""
        before = set(bpy.data.objects)
        bpy.ops.import_scene.gltf(filepath=os.path.join(KK, f'{base}.glb'))
        new = [o for o in bpy.data.objects if o not in before]
        keep = None
        for o in new:
            if o.type == 'MESH' and o.name.split('_', 1)[-1] == name and o.parent is not None:
                keep = o
        others = [o for o in new if o is not keep]
        keep.parent = self.arm
        for m in keep.modifiers:
            if m.type == 'ARMATURE':
                m.object = self.arm
        for o in others:
            bpy.data.objects.remove(o, do_unlink=True)
        self.parts[as_name or f'{base}_{name}'] = keep
        return keep

    def remap(self, obj, team=lambda rgb: False, recolor=None, metal=lambda rgb: None, tint=None):
        """tint: {metal finish: (r, g, b)} multiplies the blocks given that finish (darker steel...)."""
        """Move a textured part's UVs into the atlas (copying the blocks it uses)."""
        mat = obj.material_slots[0].material
        img = next(n.image for n in mat.node_tree.nodes if n.type == 'TEX_IMAGE')
        src = image_array(img)
        uv = obj.data.uv_layers.active.data
        cache = {}
        for poly in obj.data.polygons:
            us = [uv[li].uv[0] for li in poly.loop_indices]
            vs = [uv[li].uv[1] for li in poly.loop_indices]
            cu, cv = sum(us) / len(us), sum(vs) / len(vs)
            col = min(COLS - 1, max(0, int(cu * COLS)))
            row = min(ROWS - 1, max(0, int((1 - cv) * ROWS)))
            key = (col, row)
            if key not in cache:
                h, w = src.shape[:2]
                bw, bh = w // COLS, h // ROWS
                blk = src[row * bh:(row + 1) * bh, col * bw:(col + 1) * bw]
                avg = tuple(blk[..., :3].reshape(-1, 3).mean(0))
                name = (recolor or {}).get(key)
                if name is not None:
                    cache[key] = self.cell(name)
                else:
                    fin = None if team(avg) else metal(avg)
                    cache[key] = self.atlas.from_source(img.name, src, col, row, team=team(avg), metal=fin, tint=(tint or {}).get(fin))
            d = cache[key]
            dc, dr = d % COLS, d // COLS
            for li in poly.loop_indices:
                u, v = uv[li].uv
                u = min(max(u, (col + 0.06) / COLS), (col + 0.94) / COLS)
                uv[li].uv = (u - col / COLS + dc / COLS, v + (row - dr) / ROWS * 1.0)
        self.mapped.add(obj.name)

    # -- weapons and props from glTF files ----------------------------------------

    def attach_gltf(self, path, joint, offset=Matrix.Identity(4), team=lambda rgb: False, recolor=None, name=None, metal=lambda rgb: None, separate=False, tint=None):
        """A KayKit weapon held at a hand slot (rigid on that bone), placed as KayKit authored it."""
        before = set(bpy.data.objects)
        bpy.ops.import_scene.gltf(filepath=path)
        new = [o for o in bpy.data.objects if o not in before and o.type == 'MESH']
        frame = self.joint(joint)
        objs = []
        for o in new:
            o.matrix_world = frame @ Y2Z @ offset @ Y2Z.inverted() @ o.matrix_world
            self.remap(o, team=team, recolor=recolor, metal=metal, tint=tint)
            if separate:
                o['separate'] = name
            self.bind_rigid(o, joint)
            objs.append(o)
            self.parts[name or os.path.basename(path)] = o
        return objs[0]

    # -- our own pieces ------------------------------------------------------------

    def bind_rigid(self, obj, joint, weights=None):
        """Skin a piece to one bone (or blend several: weights {bone: w})."""
        bpy.context.view_layer.update()
        mw = obj.matrix_world.copy()
        obj.parent = self.arm
        obj.matrix_world = mw
        obj.vertex_groups.clear()
        for bone, w in (weights or {joint: 1.0}).items():
            g = obj.vertex_groups.new(name=bone)
            g.add(list(range(len(obj.data.vertices))), w, 'REPLACE')
        if not any(m.type == 'ARMATURE' for m in obj.modifiers):
            m = obj.modifiers.new('Armature', 'ARMATURE')
            m.object = self.arm

    def bone_head(self, bone):
        """A bone's head in Blender world space (rest pose)."""
        return self.arm.matrix_world @ self.arm.data.bones[bone].head_local

    def piece(self, bm, ramp, joint, at=(0, 0, 0), rot=(0, 0, 0), smooth=True, weights=None, name='piece', vrange=None, matrix=None, separate=None, axis='z', local_axis=None):
        """Turn a bmesh into a part: UVs on a ramp block (top of the piece lightest), skinned to `joint`."""
        me = bpy.data.meshes.new(name)
        bm.to_mesh(me)
        bm.free()
        obj = bpy.data.objects.new(name, me)
        bpy.context.scene.collection.objects.link(obj)
        obj.matrix_world = matrix if matrix is not None else Matrix.Translation(Vector(at)) @ _euler(rot)
        bpy.context.view_layer.update()
        if separate:
            obj['separate'] = separate
        if smooth:
            for p in me.polygons:
                p.use_smooth = True
        cell = self.cell(ramp)
        u0, v0, u1, v1 = self.atlas.uv_rect(cell)
        mw = obj.matrix_world
        if local_axis:
            sign = -1 if local_axis.startswith('-') else 1
            li_ax = {'x': 0, 'y': 1, 'z': 2}[local_axis[-1]]
            coord = lambda co: sign * co[li_ax]  # noqa: E731
        else:
            ax = {'x': 0, 'y': 1, 'z': 2}[axis]
            coord = lambda co: (mw @ co)[ax]  # noqa: E731
        zs = [coord(v.co) for v in me.vertices]
        zmin, zmax = (vrange or (min(zs), max(zs)))
        span = max(1e-4, zmax - zmin)
        uvl = me.uv_layers.new(name='UVMap')
        for poly in me.polygons:
            for li in poly.loop_indices:
                vi = me.loops[li].vertex_index
                k = (coord(me.vertices[vi].co) - zmin) / span
                k = min(1, max(0, k))
                uvl.data[li].uv = ((u0 + u1) / 2, v0 + (v1 - v0) * k)
        if self.material:
            me.materials.append(self.material)
        self.bind_rigid(obj, joint, weights)
        self.parts[name + str(len(self.parts))] = obj
        self.mapped.add(obj.name)
        return obj

    material = None

    def cell(self, ramp):
        """An atlas block from a spec: an index, a colour, (top, bottom), or a dict of Atlas.ramp arguments."""
        if isinstance(ramp, int):
            return ramp
        if isinstance(ramp, dict):
            return self.atlas.ramp(**ramp)
        if isinstance(ramp, tuple):
            return self.atlas.ramp(*ramp)
        return self.atlas.ramp(ramp)

    def slot_matrix(self, joint, loc=(0, 0, 0), rot=(0, 0, 0), scale=1.0):
        """World matrix for a piece authored in a hand slot's own (glTF) axes, as KayKit weapons are:
        for handslot.r a blade runs along +Y from the grip, its flat in X; a shield faces +Z."""
        sc = scale if isinstance(scale, (tuple, list)) else (scale, scale, scale)
        local = Matrix.Translation(Vector(loc)) @ _euler(rot) @ Matrix.Diagonal((*sc, 1))
        return self.joint(joint) @ Y2Z @ local @ Y2Z.inverted()

    def joint(self, name):
        """A joint's current rest frame (glTF axes, as KayKit authored props for it), in world space."""
        return self.arm.matrix_world @ self.arm.data.bones[name].matrix_local @ self.joint_fix[name]

    def slot_piece(self, bm, ramp, joint, loc=(0, 0, 0), rot=(0, 0, 0), scale=1.0, axis='y', **kw):
        """A piece authored in hand-slot (glTF) axes, see slot_matrix; its ramp runs along a slot axis
        ('y', 'x' or 'z'; '-y' etc. to run it the other way: the light end at the low values)."""
        bmesh.ops.transform(bm, matrix=Y2Z, verts=bm.verts)
        local = {'x': 'x', '-x': '-x', 'y': 'z', '-y': '-z', 'z': '-y', '-z': 'y'}[axis]
        return self.piece(bm, ramp, joint, matrix=self.slot_matrix(joint, loc, rot, scale), local_axis=local, **kw)

    # -- shaping -------------------------------------------------------------------

    def scale_region(self, bone, s, pivot=None, objs=None):
        """Scale the vertices bound to a bone about its head (s: number or (x, y, z)), by their weight."""
        sv = Vector(s if isinstance(s, (tuple, list)) else (s, s, s))
        p = Vector(pivot) if pivot is not None else self.bone_head(bone)
        for o in objs or [o for o in self.parts.values()]:
            g = o.vertex_groups.get(bone)
            if not g:
                continue
            mw = o.matrix_world
            inv = mw.inverted()
            for v in o.data.vertices:
                w = 0
                for ge in v.groups:
                    if ge.group == g.index:
                        w = ge.weight
                if w <= 0:
                    continue
                wp = mw @ v.co
                d = wp - p
                k = Vector((1 + (sv.x - 1) * w, 1 + (sv.y - 1) * w, 1 + (sv.z - 1) * w))
                v.co = inv @ (p + Vector((d.x * k.x, d.y * k.y, d.z * k.z)))

    def move_region(self, bone, off, objs=None):
        """Shift the vertices bound to a bone, by their weight."""
        o3 = Vector(off)
        for o in objs or list(self.parts.values()):
            g = o.vertex_groups.get(bone)
            if not g:
                continue
            inv = o.matrix_world.inverted().to_3x3()
            for v in o.data.vertices:
                for ge in v.groups:
                    if ge.group == g.index and ge.weight > 0:
                        v.co += inv @ (o3 * ge.weight)

    def proportion(self, move=None, scale=None):
        """Re-proportion the skeleton and the body with it: `move` {bone: (dx, dy, dz)} shifts a bone
        (and everything below it) in world axes; `scale` {bone: s or (x, y, z)} scales a bone's own
        flesh about its head (children keep their size). The pose becomes the new rest pose; the game
        keeps only the clips' rotations (and the hips' height), so animations fit any proportions."""
        bpy.context.view_layer.update()
        bpy.ops.object.select_all(action='DESELECT')
        bpy.context.view_layer.objects.active = self.arm
        self.arm.select_set(True)
        bpy.ops.object.mode_set(mode='POSE')
        for name, d in (move or {}).items():
            pb = self.arm.pose.bones[name]
            # World offset into the bone's parent-relative rest axes.
            rest = self.arm.data.bones[name].matrix_local.to_3x3()
            pb.location = rest.inverted() @ Vector(d)
        for name, sc in (scale or {}).items():
            pb = self.arm.pose.bones[name]
            pb.scale = Vector(sc if isinstance(sc, (tuple, list)) else (sc, sc, sc))
            # Children keep their own size.
            for c in pb.children:
                self.arm.data.bones[c.name].inherit_scale = 'NONE'
        bpy.ops.object.mode_set(mode='OBJECT')
        bpy.context.view_layer.update()
        for o in [o for o in bpy.data.objects if o.type == 'MESH']:
            mod = next((m for m in o.modifiers if m.type == 'ARMATURE'), None)
            if not mod:
                continue
            bpy.ops.object.select_all(action='DESELECT')
            bpy.context.view_layer.objects.active = o
            o.select_set(True)
            bpy.ops.object.modifier_apply(modifier=mod.name)
            m = o.modifiers.new('Armature', 'ARMATURE')
            m.object = self.arm
        bpy.ops.object.select_all(action='DESELECT')
        bpy.context.view_layer.objects.active = self.arm
        self.arm.select_set(True)
        bpy.ops.object.mode_set(mode='POSE')
        bpy.ops.pose.armature_apply(selected=False)
        bpy.ops.object.mode_set(mode='OBJECT')
        for b in self.arm.data.bones:
            b.inherit_scale = 'FULL'
        bpy.context.view_layer.update()

    # -- output --------------------------------------------------------------------

    def finish(self, name):
        """Join everything into one mesh with the atlas, and export it."""
        mat = bpy.data.materials.new(name)
        mat.use_nodes = True
        nt = mat.node_tree
        bsdf = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
        tex = nt.nodes.new('ShaderNodeTexImage')
        tex.image = self.atlas.image(f'{name}_atlas')
        tex.interpolation = 'Linear'
        nt.links.new(tex.outputs['Color'], bsdf.inputs['Base Color'])
        mr = nt.nodes.new('ShaderNodeTexImage')
        mr.image = self.atlas.image(f'{name}_mr', mr=True)
        sep = nt.nodes.new('ShaderNodeSeparateColor')
        nt.links.new(mr.outputs['Color'], sep.inputs['Color'])
        nt.links.new(sep.outputs['Green'], bsdf.inputs['Roughness'])
        nt.links.new(sep.outputs['Blue'], bsdf.inputs['Metallic'])
        meshes = [o for o in bpy.data.objects if o.type == 'MESH']
        for o in meshes:
            if o.name not in self.mapped:
                raise RuntimeError(f'{o.name} not mapped into the atlas')
            o.data.materials.clear()
            o.data.materials.append(mat)
            # One UV layer, the active one, named alike so they join.
            uvn = o.data.uv_layers.active.name
            for l in list(o.data.uv_layers):
                if l.name != uvn:
                    o.data.uv_layers.remove(l)
            o.data.uv_layers.active.name = 'UVMap'
        # Pieces the game shows and hides (tools, loads) stay their own meshes, named for it.
        groups = {}
        for o in meshes:
            if o.get('separate'):
                groups.setdefault(o['separate'], []).append(o)
        apart = []
        for gname, objs in groups.items():
            bpy.ops.object.select_all(action='DESELECT')
            for o in objs:
                o.select_set(True)
            bpy.context.view_layer.objects.active = objs[0]
            if len(objs) > 1:
                bpy.ops.object.join()
            o = bpy.context.view_layer.objects.active
            o.name = gname
            o.data.name = gname
            apart.append(o)
        meshes = [o for o in bpy.data.objects if o.type == 'MESH' and not o.get('separate')]
        bpy.ops.object.select_all(action='DESELECT')
        for o in meshes:
            o.select_set(True)
        bpy.context.view_layer.objects.active = meshes[0]
        bpy.ops.object.join()
        body = bpy.context.view_layer.objects.active
        body.name = name
        body['teamCells'] = self.atlas.team
        # Standing height (soles to the top of the headgear), for scaling in the game.
        # (Only what the head carries: a bow or raised weapon held in the bind pose does not count.)
        hg = body.vertex_groups.get('head')
        zs = [(body.matrix_world @ v.co).z for v in body.data.vertices if hg and any(g.group == hg.index and g.weight > 0.5 for g in v.groups)]
        body['top'] = round(max(zs or [(body.matrix_world @ v.co).z for v in body.data.vertices]), 4)
        print(f'  top {body["top"]}')
        body['grid'] = [COLS, ROWS]
        # At most four weights per vertex, normalized.
        bpy.ops.object.mode_set(mode='WEIGHT_PAINT')
        bpy.ops.object.vertex_group_limit_total(limit=4)
        bpy.ops.object.vertex_group_normalize_all(lock_active=False)
        bpy.ops.object.mode_set(mode='OBJECT')
        bpy.ops.object.select_all(action='DESELECT')
        body.select_set(True)
        for o in apart:
            o.select_set(True)
        self.arm.select_set(True)
        os.makedirs(OUT, exist_ok=True)
        path = os.path.join(OUT, f'{name}.glb')
        bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_animations=False,
                                  export_skins=True, export_extras=True, export_image_format='AUTO')
        tris = sum(len(p.vertices) - 2 for p in body.data.polygons)
        print(f'built {name}: {len(body.data.vertices)} verts, {tris} tris, {self.atlas.used} atlas blocks, team {self.atlas.team}, apart {[o.name for o in apart]}')
        return path


def _euler(rot):
    from mathutils import Euler
    return Euler(tuple(math.radians(a) for a in rot)).to_matrix().to_4x4()


# ---- primitive pieces (bmesh) -----------------------------------------------------

def bm_sphere(r=1.0, seg=12, rings=8, scale=(1, 1, 1)):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=rings, radius=r)
    bmesh.ops.scale(bm, vec=Vector(scale), verts=bm.verts)
    return bm


def bm_cyl(r1, r2, h, seg=12, cap=True):
    """A (truncated) cone along +Z from 0 to h."""
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=cap, cap_tris=False, segments=seg, radius1=r1, radius2=r2, depth=h)
    bmesh.ops.translate(bm, vec=Vector((0, 0, h / 2)), verts=bm.verts)
    return bm


def bm_box(sx, sy, sz, bevel=0.0, seg=2):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=Vector((sx, sy, sz)), verts=bm.verts)
    if bevel > 0:
        bmesh.ops.bevel(bm, geom=list(bm.edges), offset=bevel, segments=seg, affect='EDGES', profile=0.5)
    return bm


def bm_lathe(profile, seg=14):
    """Revolve a profile [(r, z), ...] (bottom to top) around Z."""
    bm = bmesh.new()
    rings = []
    for r, z in profile:
        ring = []
        for i in range(seg):
            a = 2 * math.pi * i / seg
            ring.append(bm.verts.new((r * math.cos(a), r * math.sin(a), z)))
        rings.append(ring)
    for a, b in zip(rings, rings[1:]):
        for i in range(seg):
            j = (i + 1) % seg
            bm.faces.new((a[i], a[j], b[j], b[i]))
    if profile[0][0] > 1e-4:
        bm.faces.new(list(reversed(rings[0])))
    if profile[-1][0] > 1e-4:
        bm.faces.new(rings[-1])
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm


def bm_tube(path, radii, seg=10, cap=True, flat=1.0):
    """A tube along a path of points with a radius at each (a plume, horn, strap...). `flat` squashes it sideways."""
    bm = bmesh.new()
    pts = [Vector(p) for p in path]
    rings = []
    up = Vector((0, 0, 1))
    for i, p in enumerate(pts):
        t = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized()
        side = t.cross(up)
        if side.length < 1e-3:
            side = t.cross(Vector((0, 1, 0)))
        side.normalize()
        nrm = side.cross(t).normalized()
        ring = []
        for k in range(seg):
            a = 2 * math.pi * k / seg
            ring.append(bm.verts.new(p + side * math.cos(a) * radii[i] * flat + nrm * math.sin(a) * radii[i]))
        rings.append(ring)
    for a, b in zip(rings, rings[1:]):
        for k in range(seg):
            j = (k + 1) % seg
            bm.faces.new((a[k], a[j], b[j], b[k]))
    if cap:
        if radii[0] > 1e-4:
            bm.faces.new(list(reversed(rings[0])))
        if radii[-1] > 1e-4:
            bm.faces.new(rings[-1])
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm


def bm_extrude2d(outline, depth, bevel=0.0):
    """A flat shape from an outline [(x, y), ...] in the XY plane, depth along Z (centred)."""
    bm = bmesh.new()
    vs = [bm.verts.new((x, y, -depth / 2)) for x, y in outline]
    f = bm.faces.new(vs)
    r = bmesh.ops.extrude_face_region(bm, geom=[f])
    top = [e for e in r['geom'] if isinstance(e, bmesh.types.BMVert)]
    bmesh.ops.translate(bm, vec=Vector((0, 0, depth)), verts=top)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if bevel > 0:
        bmesh.ops.bevel(bm, geom=list(bm.edges), offset=bevel, segments=2, affect='EDGES', profile=0.5)
    return bm


def bm_transform(bm, loc=(0, 0, 0), rot=(0, 0, 0), scale=(1, 1, 1)):
    m = Matrix.Translation(Vector(loc)) @ _euler(rot) @ Matrix.Diagonal((*scale, 1))
    bmesh.ops.transform(bm, matrix=m, verts=bm.verts)
    return bm


def bm_join(*bms):
    out = bmesh.new()
    for b in bms:
        me = bpy.data.meshes.new('tmp')
        b.to_mesh(me)
        out.from_mesh(me)
        bpy.data.meshes.remove(me)
        b.free()
    return out
