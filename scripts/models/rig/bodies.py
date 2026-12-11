"""Build rigged unit bodies on the KayKit Rig_Medium skeleton into
public/models/rig/<name>.glb: one skinned mesh, one atlas texture, no clips
(those come from anims.glb, shared by every body; see rigkit.py).

    pip install bpy
    python3 scripts/models/rig/anims.py             # the shared clip library
    python3 scripts/models/rig/bodies.py            # every body
    python3 scripts/models/rig/bodies.py guard      # some
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import rigkit as K  # noqa: E402

W = os.path.join(K.KK, 'weapons')


def red(rgb):
    """KayKit's red cloth: the team colour."""
    r, g, b = rgb
    return r > 0.45 and r > g * 1.8 and r > b * 1.5


# ---- shared palette (ramps: top colour, bottom colour) -----------------------------
STEEL = {'top': '#aab4bf', 'bottom': '#3b424b', 'metal': 'steel'}
STEEL_TINT = {'steel': (0.74, 0.77, 0.82)}
DARK_STEEL = {'top': '#9aa3ad', 'bottom': '#3c424a', 'metal': 'dark'}
GOLD = {'top': '#ffe08a', 'bottom': '#b06a1c', 'metal': 'gold'}
TEAM = {'top': '#f0f0f0', 'bottom': '#7a7a7a', 'team': True}
TEAM_DARK = {'top': '#b8b8b8', 'bottom': '#4a4a4a', 'team': True}
LEATHER = {'top': '#a8754a', 'bottom': '#5a3520'}
WOOD = {'top': '#b98a58', 'bottom': '#6a4526'}


def greyish(rgb):
    """KayKit's armour greys: shiny steel."""
    r, g, b = rgb
    mx, mn = max(rgb), min(rgb)
    return 'steel' if mx > 0.3 and (mx - mn) < 0.09 else None


def bounds(obj):
    """World-space bounding box (min, max) of a part."""
    from mathutils import Vector
    pts = [obj.matrix_world @ v.co for v in obj.data.vertices]
    return Vector([min(p[i] for p in pts) for i in range(3)]), Vector([max(p[i] for p in pts) for i in range(3)])


def kite_outline(w, h, n=10):
    """A kite shield: a flat top with rounded shoulders, sides curving to a point (point at +y)."""
    import math
    pts = []
    top = -h * 0.42
    # Across the top, left to right.
    for i in range(n + 1):
        t = i / n
        x = -w / 2 + w * t
        pts.append((x, top - math.sin(math.pi * t) * h * 0.04))
    # Down the right side to the point, then up the left.
    for i in range(1, n + 1):
        t = i / n
        x = w / 2 * (1 - t) ** 1.25 * math.cos(t * 0.6)
        pts.append((x, top + (h * 1.0) * (t ** 0.9)))
    for i in range(n - 1, 0, -1):
        t = i / n
        x = w / 2 * (1 - t) ** 1.25 * math.cos(t * 0.6)
        pts.append((-x, top + (h * 1.0) * (t ** 0.9)))
    return pts


def heroic(b, head=0.8, legs=0.06, torso=0.06, shoulders=0.06, hands=1.15, hips_width=0.0):
    """Warcraft-like proportions on the KayKit rig: longer thighs and shins (`legs` each), a longer
    torso, shoulders set wider, a smaller head and bigger hands. Feet stay on the ground."""
    move = {
        'hips': (0, 0, 2 * legs),
        'lowerleg.l': (0, 0, -legs), 'lowerleg.r': (0, 0, -legs),
        'foot.l': (0, 0, -legs), 'foot.r': (0, 0, -legs),
        'chest': (0, 0, torso),
        'upperarm.l': (shoulders, 0, 0), 'upperarm.r': (-shoulders, 0, 0),
    }
    if hips_width:
        move['upperleg.l'] = (hips_width, 0, 0)
        move['upperleg.r'] = (-hips_width, 0, 0)
    b.proportion(move=move, scale={'head': head, 'hand.l': hands, 'hand.r': hands})


VISOR = 62


def great_helm(b, scale=1.0, plume=True):
    """Ironvale's closed great helm: a rounded steel bucket with a T-shaped eye slit, a gold band and
    ridge, and a tall team plume sweeping back. Returns the helm's top (world)."""
    import math
    z0 = b.bone_head('head')
    s = scale
    prof = [(0.30, -0.04), (0.40, 0.05), (0.445, 0.2), (0.455, 0.45), (0.435, 0.62), (0.37, 0.76), (0.23, 0.86), (0.0, 0.9)]
    helm = K.bm_lathe([(r * s, z * s) for r, z in prof], seg=18)
    K.bm_transform(helm, loc=(z0.x, z0.y, z0.z), scale=(1.0, 1.06, 1.0))
    b.piece(helm, STEEL, 'head', name='helm')
    band = K.bm_tube([(z0.x + 0.425 * s * math.cos(a), z0.y + 0.45 * s * math.sin(a), z0.z + 0.08 * s) for a in [i / 20 * 6.2832 for i in range(21)]], [0.035 * s] * 21, seg=6, cap=False)
    b.piece(band, GOLD, 'head', name='helmband')
    ridge = K.bm_tube([(z0.x, z0.y - 0.48 * s * math.cos(t), z0.z + (0.45 + 0.44 * math.sin(t)) * s) for t in [i / 12 * math.pi for i in range(13)]], [0.03 * s] * 13, seg=6)
    b.piece(ridge, GOLD, 'head', name='helmridge')
    slit = K.bm_join(K.bm_box(0.5 * s, 0.08, 0.075 * s), K.bm_transform(K.bm_box(0.085 * s, 0.08, 0.26 * s), loc=(0, 0, -0.14 * s)))
    K.bm_transform(slit, loc=(z0.x, z0.y - 0.455 * s * 1.06, z0.z + 0.44 * s))
    b.piece(slit, {'top': '#2a2d33', 'bottom': '#0c0d10'}, 'head', name='slit')
    top = K.Vector((z0.x, z0.y, z0.z + 0.88 * s))
    if plume:
        path = [(0, 0.0, -0.06), (0, 0.03, 0.16), (0, 0.15, 0.36), (0, 0.38, 0.44), (0, 0.62, 0.34), (0, 0.78, 0.08), (0, 0.84, -0.26)]
        rad = [0.1, 0.15, 0.19, 0.19, 0.16, 0.12, 0.04]
        b.piece(K.bm_tube([(top.x + x * s, top.y + y * s, top.z + z * s) for x, y, z in path], [r * s for r in rad], seg=10, flat=0.55), TEAM, 'head', name='plume', axis='z')
    return top


def kite_shield(b, w=1.05, h=1.45, z=0.1, crown=True, turn=0):
    """A big kite shield on the left arm: team field, gold rim and crown (hand-slot axes: its face
    is +Z, toward the enemy when the arm blocks)."""
    def place(bm, dz, dy=-0.08):
        K.bm_transform(bm, loc=(0, dy, z + dz))
        return K.bm_transform(bm, rot=(0, turn, 0))
    outline = [(x, -y) for x, y in kite_outline(w, h)][::-1]
    b.slot_piece(place(K.bm_extrude2d(outline, 0.07), 0), TEAM, 'handslot.l', axis='y', name='shield')
    rim = [(x * 1.08, y * 1.06 - 0.012) for x, y in outline]
    b.slot_piece(place(K.bm_extrude2d(rim, 0.05), -0.045), GOLD, 'handslot.l', axis='y', name='shieldrim')
    if crown:
        cr = K.bm_join(
            K.bm_box(0.4, 0.1, 0.05),
            *[K.bm_transform(K.bm_cyl(0.065, 0.0, 0.2, seg=4), loc=(x, 0.05, 0), rot=(90, 0, 45)) for x in (-0.15, 0.0, 0.15)],
        )
        b.slot_piece(place(cr, 0.05, -0.16), GOLD, 'handslot.l', axis='-y', name='crown')


def guard():
    """Ironvale Guard: closed great helm with a tall team plume, broad layered pauldrons, a big
    kite shield bearing the crown, and a broadsword. Heavy, square, armoured; faceless."""
    import math
    b = K.Body('Knight')
    b.drop('Helmet', 'HelmetVisor', 'Head')
    for p in list(b.parts.values()):
        b.remap(p, team=red, metal=greyish, tint=STEEL_TINT)
    # Proportions: longer legs and torso, broad shoulders, big fists.
    heroic(b, head=1.0, legs=0.07, torso=0.08, shoulders=0.09, hands=1.25)
    b.scale_region('chest', (1.22, 1.12, 1.0))
    b.scale_region('spine', (1.16, 1.1, 1.0))
    b.scale_region('hips', (1.1, 1.05, 1.0))
    great_helm(b, 0.8)
    # Pauldrons: two stacked plates per shoulder, steel with gold rims.
    for side in (1, -1):
        bone = 'upperarm.l' if side > 0 else 'upperarm.r'
        sh = b.bone_head(bone)
        for k, (dz, r) in enumerate([(0.13, 0.3), (0.0, 0.27)]):
            c = (sh.x + side * (0.06 + 0.06 * k), sh.y, sh.z + dz)
            dome = K.bm_sphere(r, seg=16, rings=8, scale=(1.08, 1.0, 0.6))
            K.bm_transform(dome, loc=c, rot=(0, side * -24, 0))
            b.piece(dome, STEEL, bone, weights={bone: 0.7, 'chest': 0.3}, name='pauldron')
            n = 16
            rim = K.bm_tube([(c[0] + side * 0.0 + r * 1.08 * math.cos(a / n * 6.2832), c[1] + r * math.sin(a / n * 6.2832), c[2] - 0.02 - side * r * 0.42 * math.cos(a / n * 6.2832)) for a in range(n + 1)], [0.032] * (n + 1), seg=6, cap=False)
            b.piece(rim, GOLD, bone, weights={bone: 0.7, 'chest': 0.3}, name='rim')
    kite_shield(b)
    # A team tabard over the hips, front and back, trimmed in gold, and a gold buckle.
    hips = b.bone_head('hips')
    for fy, nm in ((-1, 'tabard'), (1, 'tabardback')):
        panel = K.bm_box(0.44, 0.05, 0.36, bevel=0.015)
        K.bm_transform(panel, loc=(0, hips.y + fy * 0.36, hips.z + 0.05), rot=(fy * -8, 0, 0))
        b.piece(panel, TEAM, 'hips', weights={'hips': 0.85, 'spine': 0.15}, name=nm)
        trim = K.bm_box(0.48, 0.06, 0.05, bevel=0.01)
        K.bm_transform(trim, loc=(0, hips.y + fy * 0.37, hips.z - 0.12), rot=(fy * -8, 0, 0))
        b.piece(trim, GOLD, 'hips', weights={'hips': 0.85, 'spine': 0.15}, name=nm + 'trim')
    buckle = K.bm_box(0.16, 0.05, 0.12, bevel=0.015)
    K.bm_transform(buckle, loc=(0, hips.y - 0.43, hips.z + 0.24))
    b.piece(buckle, GOLD, 'spine', name='buckle')
    # A broadsword, longer than KayKit's.
    b.attach_gltf(os.path.join(W, 'sword_1handed.gltf'), 'handslot.r', offset=K.Matrix.Diagonal((1.15, 1.25, 1.15, 1)), team=red, metal=greyish, tint=STEEL_TINT)
    return b.finish('guard')


def knight():
    """The untouched KayKit knight with sword and shield, as Solborg uses it (the reference)."""
    b = K.Body('Knight')
    b.drop('HelmetVisor')
    for p in list(b.parts.values()):
        b.remap(p, team=red)
    b.attach_gltf(os.path.join(W, 'sword_1handed.gltf'), 'handslot.r', team=red)
    b.attach_gltf(os.path.join(W, 'shield_square_color.gltf'), 'handslot.l', team=red)
    return b.finish('knight')


def raw(base):
    """An untouched KayKit character (for the lab's reference gallery)."""
    def build():
        b = K.Body(base)
        for p in list(b.parts.values()):
            b.remap(p, team=red)
        return b.finish(f'kk_{base.lower()}')
    return build


BODIES = {
    'guard': guard,
    'knight': knight,
    **{f'kk_{n.lower()}': raw(n) for n in ['Barbarian', 'Mage', 'Ranger', 'Rogue', 'Rogue_Hooded']},
}

if __name__ == '__main__':
    names = [a for a in sys.argv[1:] if not a.startswith('-')] or list(BODIES)
    for n in names:
        BODIES[n]()
