"""Anatomy helpers for the Myrclan creatures: continuous bodies instead of
stacked primitives.

`body()` grows one smooth mesh from a graph of joints with radii (Blender's
Skin modifier, then subdivision): torso, limbs, neck and head come out as a
single volume, and `blib.flesh()` weights it smoothly to the rig at export.
`shell()` copies part of a body a little outward (hide vests, leather
greaves, plated hides) so clothing follows the body and bends with it.
`ruffle()` breaks a smooth surface with low, broad noise (fur, scales).

All coordinates are model space (Z up, facing -Y), like the rest of the kit.
"""
import math
import random
import bpy
import bmesh
from mathutils import Vector, noise
from blib import world_pos


def body(name, joints, edges, material, parent, sub=2, root=0):
    """A continuous mesh grown from joints [(x, y, z, rx, ry), ...] joined by edges [(i, j), ...].

    rx is the radius across (X), ry front to back; the Skin modifier makes the
    cross-sections elliptical, subdivision rounds them."""
    me = bpy.data.meshes.new(name + 'Src')
    me.from_pydata([j[:3] for j in joints], edges, [])
    o = bpy.data.objects.new(name + 'Src', me)
    bpy.context.scene.collection.objects.link(o)
    skin = o.modifiers.new('skin', 'SKIN')
    skin.use_smooth_shade = True
    skin.branch_smoothing = 0.6
    sv = me.skin_vertices[0].data
    for i, j in enumerate(joints):
        sv[i].radius = (j[3], j[4])
        sv[i].use_root = i == root
    s = o.modifiers.new('sub', 'SUBSURF')
    s.levels = sub
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get()
    m2 = bpy.data.meshes.new_from_object(o.evaluated_get(dg))
    bpy.data.objects.remove(o)
    bpy.data.meshes.remove(me)
    for p in m2.polygons:
        p.use_smooth = True
    out = bpy.data.objects.new(name, m2)
    bpy.context.scene.collection.objects.link(out)
    out.data.materials.append(material)
    out.parent = parent
    out.location = -world_pos(parent)
    return out


def deform(o, fn):
    """Move every vertex: fn(Vector) -> Vector (model space)."""
    off = world_pos(o.parent) if o.parent else Vector()
    for v in o.data.vertices:
        w = v.co + o.location + off
        v.co = fn(w) - o.location - off
    o.data.update()


def ruffle(o, amount, scale=6.0, seed=1, where=None):
    """Low, broad bumps along the normals (fur tufts, scales); `where(p)` limits it (0..1)."""
    off = world_pos(o.parent) if o.parent else Vector()
    sh = Vector((seed * 13.1, seed * 7.7, seed * 3.3))
    for v in o.data.vertices:
        w = v.co + o.location + off
        k = 1.0 if where is None else where(w)
        if k <= 0:
            continue
        n = noise.noise(w * scale + sh)
        v.co += v.normal * amount * n * k
    o.data.update()


def shell(src, name, keep, offset, material, parent=None):
    """A copy of the faces of `src` whose centres pass keep(p), pushed out by `offset` (clothing, plates)."""
    off = world_pos(src.parent) if src.parent else Vector()
    bm = bmesh.new()
    bm.from_mesh(src.data)
    bm.normal_update()
    drop = [f for f in bm.faces if not keep(f.calc_center_median() + src.location + off)]
    bmesh.ops.delete(bm, geom=drop, context='FACES')
    for v in bm.verts:
        v.co += v.normal * offset
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    for p in me.polygons:
        p.use_smooth = True
    o = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(o)
    o.data.materials.append(material)
    o.parent = parent or src.parent
    o.location = src.location + off - (world_pos(o.parent) if o.parent else Vector())
    # Give the thin shell a little thickness so it never shows its back faces.
    sol = o.modifiers.new('solid', 'SOLIDIFY')
    sol.thickness = max(0.004, offset * 0.6)
    sol.offset = 1
    return o


def spikes(name, material, parent, base_pts, length, radius, lean=(0, 0, 1), seed=1, jitter=0.25, segs=5):
    """A row of cones (bristles, dorsal plates, claws) at base points, pointing along `lean`."""
    rnd = random.Random(seed)
    bm = bmesh.new()
    for i, p in enumerate(base_pts):
        L = length * (1 + rnd.uniform(-jitter, jitter)) if not callable(length) else length(i)
        r = radius if not callable(radius) else radius(i)
        d = Vector(lean if not callable(lean) else lean(i)).normalized()
        ring = []
        # Any vector not parallel to d for the cone's base circle.
        a = d.orthogonal().normalized()
        b = d.cross(a)
        for k in range(segs):
            t = 2 * math.pi * k / segs
            ring.append(bm.verts.new(Vector(p) + (a * math.cos(t) + b * math.sin(t)) * r))
        tip = bm.verts.new(Vector(p) + d * L)
        for k in range(segs):
            bm.faces.new((ring[k], ring[(k + 1) % segs], tip))
        bm.faces.new(list(reversed(ring)))
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    o = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(o)
    o.data.materials.append(material)
    o.parent = parent
    o.location = -world_pos(parent)
    return o
