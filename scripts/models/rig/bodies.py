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


def pauldrons(b, size=1.0, metal=None):
    """Two stacked steel plates per shoulder with gold rims."""
    import math
    metal = metal or STEEL
    for side in (1, -1):
        bone = 'upperarm.l' if side > 0 else 'upperarm.r'
        sh = b.bone_head(bone)
        for k, (dz, r) in enumerate([(0.13, 0.3 * size), (0.0, 0.27 * size)]):
            c = (sh.x + side * (0.06 + 0.06 * k) * size, sh.y, sh.z + dz * size)
            dome = K.bm_sphere(r, seg=16, rings=8, scale=(1.08, 1.0, 0.6))
            K.bm_transform(dome, loc=c, rot=(0, side * -24, 0))
            b.piece(dome, metal, bone, weights={bone: 0.7, 'chest': 0.3}, name='pauldron')
            n = 16
            rim = K.bm_tube([(c[0] + r * 1.08 * math.cos(a / n * 6.2832), c[1] + r * math.sin(a / n * 6.2832), c[2] - 0.02 - side * r * 0.42 * math.cos(a / n * 6.2832)) for a in range(n + 1)], [0.032 * size] * (n + 1), seg=6, cap=False)
            b.piece(rim, GOLD, bone, weights={bone: 0.7, 'chest': 0.3}, name='rim')


def tabard(b, w=0.44, h=0.36, back=True):
    """A team tabard over the hips, front (and back), trimmed in gold."""
    hips = b.bone_head('hips')
    for fy, nm in ((-1, 'tabard'), (1, 'tabardback'))[:2 if back else 1]:
        panel = K.bm_box(w, 0.05, h, bevel=0.015)
        K.bm_transform(panel, loc=(0, hips.y + fy * 0.36, hips.z + 0.23 - h / 2), rot=(fy * -8, 0, 0))
        b.piece(panel, TEAM, 'hips', weights={'hips': 0.85, 'spine': 0.15}, name=nm)
        trim = K.bm_box(w + 0.04, 0.06, 0.05, bevel=0.01)
        K.bm_transform(trim, loc=(0, hips.y + fy * 0.37, hips.z + 0.23 - h), rot=(fy * -8, 0, 0))
        b.piece(trim, GOLD, 'hips', weights={'hips': 0.85, 'spine': 0.15}, name=nm + 'trim')


def crown_shape(w=0.4, h=0.26, points=3):
    """A flat crown outline (XY plane, base on y=0): `points` tall points with dips between."""
    pts = [(-w / 2, 0.0), (w / 2, 0.0)]
    for i in range(points * 2 - 1):
        pts.append((w / 2 - w * i / (points * 2 - 2), h if i % 2 == 0 else h * 0.55))
    return pts


def marshal():
    """The Marshal (Ironvale hero): a broad, bearded, bareheaded king in gold-trimmed plate with a
    gold crown, a long team cape bearing the crown, a team mantle, a big kite shield and a
    crowned warhammer. Taller and more ornate than any soldier."""
    import math
    b = K.Body('Knight')
    b.drop('Helmet', 'HelmetVisor', 'Head')
    head = b.add_part('Barbarian', 'Head', 'Head')
    b.remap(head, recolor={(1, 0): ('#b0703a', '#5e3418')})
    for n, p in list(b.parts.items()):
        if n != 'Head':
            b.remap(p, team=red, metal=greyish)
    heroic(b, head=0.56, legs=0.14, torso=0.12, shoulders=0.12, hands=1.25)
    # A V: broad chest and shoulders over a narrower waist.
    b.scale_region('chest', (1.32, 1.05, 1.05))
    b.scale_region('spine', (0.94, 0.92, 1.0))
    ch = b.bone_head('chest')
    # The cape: longer and wider, sweeping to the calves.
    cape = b.parts['Cape']
    b.scale_region('chest', (1.3, 1.25, 1.55), pivot=(ch.x, ch.y, ch.z + 0.45), objs=[cape])
    b.scale_region('spine', (1.3, 1.25, 1.55), pivot=(ch.x, ch.y, ch.z + 0.45), objs=[cape])
    # Crown: a gold band with five points and red gems.
    hlo, hhi = bounds(b.parts['Head'])
    cz = hhi.z - 0.17
    cy = (hlo.y + hhi.y) / 2 + 0.02
    hair = K.bm_sphere(0.33, seg=16, rings=8, scale=(1.0, 1.05, 0.62))
    K.bm_transform(hair, loc=(0, cy + 0.02, cz + 0.02))
    b.piece(hair, ('#7a4422', '#3a1c0c'), 'head', name='hair')
    band = K.bm_lathe([(0.32, 0.0), (0.335, 0.14), (0.32, 0.15), (0.305, 0.01)], seg=18)
    K.bm_transform(band, loc=(0, cy, cz))
    b.piece(band, GOLD, 'head', name='crownband')
    for k in range(7):
        a = -math.pi / 2 + (k - 3) * 0.9
        pt = K.bm_cyl(0.09, 0.0, 0.26, seg=4)
        K.bm_transform(pt, loc=(0.32 * math.cos(a), cy + 0.32 * math.sin(a), cz + 0.12), rot=(0, 0, 45))
        b.piece(pt, GOLD, 'head', name='crownpoint')
        if k % 2 == 1:
            gem = K.bm_sphere(0.045, seg=6, rings=4)
            K.bm_transform(gem, loc=(0.335 * math.cos(a), cy + 0.335 * math.sin(a), cz + 0.075))
            b.piece(gem, {'top': '#ff6a5a', 'bottom': '#8a1010'}, 'head', name='gem')
    pauldrons(b)
    # A gold crown on the breastplate.
    hz = b.bone_head('head').z
    cc = K.bm_extrude2d(crown_shape(0.26, 0.17), 0.04)
    K.bm_transform(cc, rot=(90, 0, 0))
    K.bm_transform(cc, loc=(0, ch.y - 0.5, ch.z + 0.1), rot=(-10, 0, 0))
    b.piece(cc, GOLD, 'chest', name='chestcrown')
    # A crown on the back of the cape.
    cs = K.bm_extrude2d(crown_shape(0.36, 0.24), 0.03)
    K.bm_transform(cs, rot=(90, 0, 180))
    K.bm_transform(cs, loc=(0, ch.y + 0.47, ch.z - 0.25))
    b.piece(cs, GOLD, 'chest', weights={'chest': 0.6, 'spine': 0.4}, name='capecrown')
    tabard(b, w=0.5, h=0.62)
    buckle = K.bm_box(0.18, 0.05, 0.14, bevel=0.015)
    hips = b.bone_head('hips')
    K.bm_transform(buckle, loc=(0, hips.y - 0.43, hips.z + 0.24))
    b.piece(buckle, GOLD, 'spine', name='buckle')
    kite_shield(b, w=1.0, h=1.4)
    # The warhammer: a long haft, a heavy steel head with gold faces bearing the crown.
    haft = K.bm_cyl(0.045, 0.04, 1.15, seg=8)
    K.bm_transform(haft, loc=(0, -0.2, 0), rot=(-90, 0, 0))
    b.slot_piece(haft, WOOD, 'handslot.r', name='hammer_haft', axis='y')
    grip = K.bm_cyl(0.06, 0.06, 0.08, seg=8)
    K.bm_transform(grip, loc=(0, 0.83, 0), rot=(-90, 0, 0))
    hd = K.bm_box(0.5, 0.28, 0.28, bevel=0.035)
    K.bm_transform(hd, loc=(0, 1.02, 0))
    b.slot_piece(hd, STEEL, 'handslot.r', name='hammer_head', axis='y')
    for sx in (1, -1):
        face = K.bm_box(0.06, 0.32, 0.32, bevel=0.02)
        K.bm_transform(face, loc=(sx * 0.27, 1.02, 0))
        cr = K.bm_extrude2d(crown_shape(0.2, 0.13), 0.03)
        K.bm_transform(cr, loc=(0, -0.06, 0))
        K.bm_transform(cr, rot=(0, sx * 90, 0))
        K.bm_transform(cr, loc=(sx * 0.255, 1.0, 0))
        b.slot_piece(K.bm_join(face, grip) if sx > 0 else face, GOLD, 'handslot.r', name='hammer_gold', axis='y')
    return b.finish('marshal')


def guard():
    """Ironvale Guard: closed great helm with a tall team plume, broad layered pauldrons, a big
    kite shield bearing the crown, and a broadsword. Heavy, square, armoured; faceless."""
    import math
    b = K.Body('Knight')
    # No cape: a soldier's back is armour (the cape is the Marshal's).
    b.drop('Helmet', 'HelmetVisor', 'Head', 'Cape')
    for p in list(b.parts.values()):
        b.remap(p, team=red, metal=greyish, tint=STEEL_TINT)
    # Proportions: longer legs and torso, broad shoulders, big fists.
    heroic(b, head=1.0, legs=0.11, torso=0.1, shoulders=0.1, hands=1.25)
    b.scale_region('chest', (1.22, 1.12, 1.0))
    b.scale_region('spine', (1.16, 1.1, 1.0))
    b.scale_region('hips', (1.1, 1.05, 1.0))
    great_helm(b, 0.72)
    pauldrons(b)
    kite_shield(b)
    tabard(b)
    hips = b.bone_head('hips')
    buckle = K.bm_box(0.16, 0.05, 0.12, bevel=0.015)
    K.bm_transform(buckle, loc=(0, hips.y - 0.43, hips.z + 0.24))
    b.piece(buckle, GOLD, 'spine', name='buckle')
    # A broadsword, longer than KayKit's.
    b.attach_gltf(os.path.join(W, 'sword_1handed.gltf'), 'handslot.r', offset=K.Matrix.Diagonal((1.15, 1.25, 1.15, 1)), team=red, metal=greyish, tint=STEEL_TINT)
    return b.finish('guard')


def all_team(rgb):
    return True


def tool_pick(b):
    """A miner's pick in the right hand (hand-slot axes: haft along +Y)."""
    haft = K.bm_cyl(0.035, 0.03, 0.95, seg=8)
    K.bm_transform(haft, loc=(0, -0.12, 0), rot=(-90, 0, 0))
    head = K.bm_tube([(-0.32, 0.82, 0.0), (-0.12, 0.88, 0.0), (0.0, 0.89, 0.0), (0.12, 0.88, 0.0), (0.3, 0.8, 0.0)], [0.012, 0.045, 0.06, 0.045, 0.015], seg=8, flat=0.7)
    b.slot_piece(K.bm_join(haft), WOOD, 'handslot.r', name='pick_haft', separate='pick', axis='y')
    # The head joins the haft's mesh: one piece to show and hide.
    b.slot_piece(head, STEEL, 'handslot.r', name='pick_head', separate='pick', axis='y')


def tool_hammer(b):
    haft = K.bm_cyl(0.035, 0.03, 0.8, seg=8)
    K.bm_transform(haft, loc=(0, -0.1, 0), rot=(-90, 0, 0))
    head = K.bm_box(0.36, 0.16, 0.16, bevel=0.025)
    K.bm_transform(head, loc=(0, 0.72, 0))
    b.slot_piece(haft, WOOD, 'handslot.r', name='hammer_haft', separate='hammer', axis='y')
    b.slot_piece(head, DARK_STEEL, 'handslot.r', name='hammer_head', separate='hammer', axis='y')


def laborer():
    """Ironvale Laborer: a stout, cheerful, bearded working man under a wide straw hat, in team-blue
    overalls with a leather apron; carries a pick, axe or hammer, logs and gold. Civilian, round."""
    import math
    b = K.Body('Ranger')
    b.drop('Head', 'Cape', 'Quiver')
    head = b.add_part('Barbarian', 'Head', 'Head')
    b.remap(head, recolor={(1, 0): ('#9a5a32', '#5a3018')})
    SHIRT = ('#d2b483', '#6e5232')
    b.remap(b.parts['Body'], recolor={(7, 0): TEAM, (0, 1): ('#d0463a', '#7a1f18'), (7, 1): LEATHER, (5, 0): SHIRT, (6, 0): SHIRT})
    for n in ('ArmLeft', 'ArmRight'):
        b.remap(b.parts[n], recolor={(7, 0): ('#c9925e', '#7a5232'), (7, 2): ('#c9925e', '#7a5232'), (6, 0): SHIRT})
    for n in ('LegLeft', 'LegRight'):
        b.remap(b.parts[n], recolor={(3, 2): TEAM_DARK, (7, 1): ('#6a4428', '#2e1c10')})
    # Stocky: short legs, broad shoulders, big working hands, a round belly.
    b.proportion(move={'hips': (0, 0, 0.16), 'lowerleg.l': (0, 0, -0.08), 'lowerleg.r': (0, 0, -0.08), 'foot.l': (0, 0, -0.08), 'foot.r': (0, 0, -0.08),
                       'chest': (0, 0, 0.08), 'upperarm.l': (0.1, 0, 0), 'upperarm.r': (-0.1, 0, 0)},
                 scale={'head': 0.66, 'hand.l': 1.3, 'hand.r': 1.3})
    b.scale_region('spine', (1.3, 1.28, 1.1))
    b.scale_region('hips', (1.18, 1.22, 1.0))
    b.scale_region('chest', (1.25, 1.2, 1.05))
    hlo, hhi = bounds(b.parts['Head'])
    # The straw hat: a wide, slightly drooping brim and a round crown with a band.
    STRAW = {'top': '#f6dc8a', 'bottom': '#b8873a'}
    top = hhi.z - 0.12
    cy = (hlo.y + hhi.y) / 2 + 0.02
    brim = K.bm_lathe([(0.0, 0.0), (0.5, -0.05), (0.56, -0.09), (0.53, -0.06), (0.26, 0.02), (0.0, 0.03)], seg=20)
    K.bm_transform(brim, loc=(0, cy, top), rot=(-6, 0, 0), scale=(0.84, 0.84, 0.84))
    b.piece(brim, STRAW, 'head', name='brim')
    crown = K.bm_lathe([(0.3, 0.0), (0.31, 0.11), (0.28, 0.21), (0.17, 0.26), (0.0, 0.27)], seg=16)
    K.bm_transform(crown, loc=(0, cy, top), rot=(-6, 0, 0), scale=(0.84, 0.84, 0.84))
    b.piece(crown, STRAW, 'head', name='hatcrown')
    band = K.bm_lathe([(0.315, 0.02), (0.32, 0.08), (0.3, 0.09), (0.295, 0.03)], seg=16)
    K.bm_transform(band, loc=(0, cy, top), rot=(-6, 0, 0), scale=(0.84, 0.84, 0.84))
    b.piece(band, LEATHER, 'head', name='hatband')
    # Overall bib and straps over the shirt, and a leather apron below the belly.
    sp = b.bone_head('spine')
    ch = b.bone_head('chest')
    bib = K.bm_box(0.42, 0.06, 0.34, bevel=0.03)
    K.bm_transform(bib, loc=(0, sp.y - 0.43, ch.z + 0.02), rot=(-12, 0, 0))
    b.piece(bib, TEAM, 'chest', weights={'chest': 0.6, 'spine': 0.4}, name='bib')
    for side in (1, -1):
        strap = K.bm_tube([(side * 0.17, sp.y - 0.4, ch.z + 0.17), (side * 0.2, sp.y - 0.25, ch.z + 0.33), (side * 0.2, sp.y + 0.05, ch.z + 0.38), (side * 0.18, sp.y + 0.3, ch.z + 0.2)], [0.04] * 4, seg=6, flat=1.6)
        b.piece(strap, TEAM_DARK, 'chest', name='strap')
        btn = K.bm_sphere(0.04, seg=8, rings=5)
        K.bm_transform(btn, loc=(side * 0.16, sp.y - 0.47, ch.z + 0.15))
        b.piece(btn, GOLD, 'chest', name='button')
    apron = K.bm_box(0.5, 0.05, 0.42, bevel=0.02)
    K.bm_transform(apron, loc=(0, sp.y - 0.47, sp.z - 0.2), rot=(-14, 0, 0))
    b.piece(apron, LEATHER, 'spine', weights={'spine': 0.5, 'hips': 0.5}, name='apron')
    # Tools (one shown at a time, by the work at hand) and loads.
    tool_pick(b)
    tool_hammer(b)
    b.attach_gltf(os.path.join(W, 'axe_1handed.gltf'), 'handslot.r', name='axe', separate=True, metal=greyish)
    sack = K.bm_sphere(0.3, seg=12, rings=8, scale=(1.0, 0.75, 1.15))
    K.bm_transform(sack, loc=(0, ch.y + 0.42, ch.z - 0.05))
    b.piece(sack, ('#d9b779', '#8a6436'), 'chest', name='sack', separate='sack')
    for i in range(3):
        log = K.bm_cyl(0.085, 0.085, 0.95, seg=10)
        K.bm_transform(log, loc=(0.18 - i * 0.15, ch.y + 0.22 + (i % 2) * 0.06, ch.z + 0.36 + (i % 2) * 0.1), rot=(0, 90, 8 * (i - 1)))
        K.bm_transform(log, loc=(-0.47, 0, 0))
        b.piece(log, WOOD, 'chest', name=f'log{i}', separate=f'log{i}', axis='y')
    return b.finish('laborer')


def archer():
    """Ironvale Archer: young, light and long-legged, team hood and cape, leather jerkin, quiver, a
    longbow held ready. Slim and alert."""
    b = K.Body('Ranger')
    b.drop('Head')
    hood = b.add_part('Rogue_Hooded', 'Head', 'Head')
    b.remap(hood, team=lambda rgb: rgb[1] > rgb[0] * 1.3 and rgb[1] > rgb[2])
    b.remap(b.parts['Body'], recolor={(0, 1): TEAM, (3, 0): ('#b07a48', '#6a4426')})
    b.remap(b.parts['Cape'], team=all_team)
    b.remap(b.parts['Quiver'], recolor={(0, 1): TEAM})
    for n in ('ArmLeft', 'ArmRight', 'LegLeft', 'LegRight'):
        b.remap(b.parts[n])
    heroic(b, head=0.64, legs=0.22, torso=0.12, shoulders=0.08, hands=1.12)
    b.scale_region('chest', (0.96, 0.95, 1.0))
    b.attach_gltf(os.path.join(W, 'bow_withString.gltf'), 'handslot.l', offset=K.Matrix.Diagonal((1.2, 1.2, 1.6, 1)))
    return b.finish('archer')


BARK = {'top': '#a8784a', 'bottom': '#4a2c16'}
BARK_DARK = {'top': '#7a5434', 'bottom': '#2a180a'}
HEARTWOOD = {'top': '#c89a62', 'bottom': '#6e4826'}
LEAF = {'top': '#a6d455', 'bottom': '#3a6a1c'}
BONE = {'top': '#f0e6c8', 'bottom': '#9c8a66'}


def aim(bm, at, direction, roll=0.0):
    """Turn a piece built along +Z to point along `direction`, then move it to `at`."""
    import bmesh
    d = K.Vector(direction).normalized()
    m = K.Matrix.Translation(K.Vector(at)) @ K.Vector((0, 0, 1)).rotation_difference(d).to_matrix().to_4x4() @ K.Matrix.Rotation(roll, 4, 'Z')
    bmesh.ops.transform(bm, matrix=m, verts=bm.verts)
    return bm


def leaf(length=0.32, width=0.13):
    """One broad leaf, built along +Z (stem at the origin), slightly cupped."""
    import math
    n = 6
    right = [(width / 2 * math.sin(math.pi * (i / n) ** 0.8), length * i / n) for i in range(1, n)]
    outline = [(0.0, 0.0)] + right + [(0.0, length)] + [(-x, y) for x, y in reversed(right)]
    bm = K.bm_extrude2d(outline, 0.025)
    for v in bm.verts:  # folded along the midrib, the tip curling back
        v.co.z += abs(v.co.x) * 0.5 + (v.co.y / length) ** 2 * length * 0.25
    return K.bm_transform(bm, rot=(90, 0, 0))


def leaf_fan(b, joint, centre, out, n, spread, length, width, weights=None, name='leaves', droop=0.0):
    """A fan of leaves from `centre`, around the direction `out`."""
    import math
    o = K.Vector(out).normalized()
    side = o.cross(K.Vector((0, 0, 1)))
    if side.length < 1e-3:
        side = o.cross(K.Vector((0, 1, 0)))
    side.normalize()
    up = side.cross(o).normalized()
    for i in range(n):
        t = (i / (n - 1) - 0.5) if n > 1 else 0.0
        d = o + side * (t * spread) + up * (-droop + 0.15 * math.cos(t * 3))
        b.piece(aim(leaf(length * (1 - 0.25 * abs(t)), width), centre, d, roll=0.3 * t), LEAF, joint, weights=weights, name=name)


def thornguard():
    """Thornwild Thornguard: a hulking warrior grown over with bark plates, faceless under a horned
    wooden helm, leaves sprouting at the shoulders and hips; a spiked wooden mace and a big round
    shield with spikes and a team spiral. Heavy, broad, slow."""
    import math
    b = K.Body('Barbarian')
    b.drop('BearHat', 'Head')
    # Everything wooden: skin becomes dark bark, cloth and leather the lighter bark of the plates.
    rec = {(0, 0): BARK_DARK, (1, 3): HEARTWOOD, (2, 1): BARK, (3, 0): BARK_DARK, (3, 1): BARK_DARK, (3, 2): BARK,
           (5, 1): BARK, (6, 0): BARK, (6, 1): BARK_DARK, (7, 0): BARK, (7, 1): HEARTWOOD, (7, 2): BARK}
    for p in list(b.parts.values()):
        b.remap(p, recolor=rec)
    # A hulk: massive chest and arms, short thick legs, big fists.
    heroic(b, head=1.0, legs=0.03, torso=0.08, shoulders=0.16, hands=1.45, hips_width=0.03)
    b.scale_region('chest', (1.42, 1.3, 1.12))
    b.scale_region('spine', (1.3, 1.25, 1.0))
    b.scale_region('hips', (1.2, 1.15, 1.0))
    for sd in ('l', 'r'):
        b.scale_region(f'upperarm.{sd}', 1.35)
        b.scale_region(f'lowerarm.{sd}', 1.3)
        b.scale_region(f'upperleg.{sd}', (1.3, 1.3, 1.0))
        b.scale_region(f'lowerleg.{sd}', (1.25, 1.25, 1.0))
    # The helm: a carved wooden bucket, a brow ridge, two dark eye slits, curling horns and a crest.
    z0 = b.bone_head('head')
    s = 0.62
    prof = [(0.33, -0.06), (0.42, 0.04), (0.46, 0.22), (0.46, 0.46), (0.42, 0.64), (0.33, 0.78), (0.18, 0.87), (0.0, 0.9)]
    helm = K.bm_lathe([(r * s, z * s) for r, z in prof], seg=12)
    K.bm_transform(helm, loc=(z0.x, z0.y, z0.z), scale=(1.0, 1.08, 1.0))
    b.piece(helm, BARK, 'head', name='helm')
    brow = K.bm_box(0.62 * s, 0.14, 0.1 * s, bevel=0.03)
    K.bm_transform(brow, loc=(z0.x, z0.y - 0.47 * s, z0.z + 0.56 * s))
    b.piece(brow, HEARTWOOD, 'head', name='brow')
    nose = K.bm_box(0.1 * s, 0.1, 0.36 * s, bevel=0.02)
    K.bm_transform(nose, loc=(z0.x, z0.y - 0.5 * s, z0.z + 0.36 * s))
    b.piece(nose, HEARTWOOD, 'head', name='nose')
    for side in (1, -1):
        eye = K.bm_box(0.15 * s, 0.06, 0.07 * s, bevel=0.01)
        K.bm_transform(eye, loc=(z0.x + side * 0.16 * s, z0.y - 0.49 * s, z0.z + 0.44 * s), rot=(0, side * -10, 0))
        b.piece(eye, {'top': '#1a1208', 'bottom': '#050302'}, 'head', name='eye')
        horn = K.bm_tube([(z0.x + side * (0.36 + dx) * s, z0.y + dy * s, z0.z + (0.62 + dz) * s) for dx, dy, dz in
                          [(0, 0, 0), (0.14, 0.02, 0.1), (0.22, 0.04, 0.28), (0.2, 0.06, 0.46), (0.12, 0.08, 0.58)]],
                         [0.1 * s, 0.085 * s, 0.065 * s, 0.04 * s, 0.01], seg=8)
        b.piece(horn, BONE, 'head', name='horn')
    crest = K.bm_join(*[K.bm_transform(K.bm_cyl(0.06 * s, 0.0, (0.28 if k == 0 else 0.2) * s, seg=5), loc=(0, (k * 0.16) * s, 0), rot=(k * 20, 0, 0)) for k in (-1, 0, 1)])
    K.bm_transform(crest, loc=(z0.x, z0.y, z0.z + 0.84 * s))
    b.piece(crest, BONE, 'head', name='crest')
    # Bark pauldrons with a burst of leaves, and a breastplate of bark slabs with a team knot.
    for side in (1, -1):
        bone = 'upperarm.l' if side > 0 else 'upperarm.r'
        sh = b.bone_head(bone)
        c = (sh.x + side * 0.12, sh.y, sh.z + 0.1)
        dome = K.bm_sphere(0.34, seg=10, rings=7, scale=(1.1, 1.0, 0.7))
        K.bm_transform(dome, loc=c, rot=(0, side * -22, 0))
        b.piece(dome, BARK, bone, weights={bone: 0.7, 'chest': 0.3}, name='pauldron', smooth=False)
        leaf_fan(b, bone, (c[0] + side * 0.05, c[1] + 0.05, c[2] + 0.12), (side * 0.7, 0.25, 0.7), 6, 1.8, 0.56, 0.24,
                 weights={bone: 0.6, 'chest': 0.4}, name='shoulderleaves')
    ch = b.bone_head('chest')
    sp = b.bone_head('spine')
    for k, (w, h, dz) in enumerate([(0.62, 0.3, 0.26), (0.54, 0.26, 0.02)]):
        slab = K.bm_box(w, 0.08, h, bevel=0.035)
        K.bm_transform(slab, loc=(0, ch.y - 0.5 + 0.02 * k, ch.z + dz), rot=(-8, 0, 0))
        b.piece(slab, HEARTWOOD if k == 0 else BARK, 'chest', weights={'chest': 0.8, 'spine': 0.2}, name='breast', smooth=False)
    knot = K.bm_box(0.16, 0.06, 0.16, bevel=0.03)
    K.bm_transform(knot, loc=(0, ch.y - 0.56, ch.z + 0.26), rot=(-8, 0, 45))
    b.piece(knot, TEAM, 'chest', name='knot')
    # A skirt of leaves around the hips, over a team sash.
    hp = b.bone_head('hips')
    sash = K.bm_lathe([(0.48, -0.06), (0.5, 0.0), (0.5, 0.1), (0.48, 0.14)], seg=14)
    K.bm_transform(sash, loc=(0, hp.y, hp.z + 0.12), scale=(1.05, 0.9, 1.0))
    b.piece(sash, TEAM_DARK, 'hips', weights={'hips': 0.8, 'spine': 0.2}, name='sash')
    for i in range(12):
        a = (i + 0.5) / 12 * 2 * math.pi
        d = K.Vector((math.sin(a), -math.cos(a), 0))
        if abs(math.sin(a)) > 0.9:
            continue  # leave the legs' sides free
        p = (hp.x + d.x * 0.45, hp.y + d.y * 0.4, hp.z + 0.1)
        b.piece(aim(leaf(0.5, 0.26), p, (d.x * 0.4, d.y * 0.4, -1.0), roll=a), LEAF, 'hips', name='skirt')
    # The spiked mace (hand-slot axes: haft along +Y).
    haft = K.bm_cyl(0.05, 0.045, 0.8, seg=8)
    K.bm_transform(haft, loc=(0, -0.12, 0), rot=(-90, 0, 0))
    b.slot_piece(haft, WOOD, 'handslot.r', name='mace_haft', axis='y')
    ball = K.bm_sphere(0.22, seg=10, rings=7)
    K.bm_transform(ball, loc=(0, 0.78, 0))
    b.slot_piece(ball, BARK, 'handslot.r', name='mace_ball', axis='y')
    spikes = []
    gold = (1 + 5 ** 0.5) / 2
    for i in range(12):
        z = 1 - 2 * (i + 0.5) / 12
        r = math.sqrt(1 - z * z)
        a = i * 2 * math.pi / gold
        d = (r * math.cos(a), z, r * math.sin(a))
        spikes.append(aim(K.bm_cyl(0.06, 0.0, 0.16, seg=5), (d[0] * 0.19, 0.78 + d[1] * 0.19, d[2] * 0.19), d))
    b.slot_piece(K.bm_join(*spikes), BONE, 'handslot.r', name='mace_spikes', axis='y')
    # The round shield (face +Z): wooden boards, a gold rim, rim spikes and a team spiral.
    R, zf = 0.62, 0.12
    disc = K.bm_cyl(R, R, 0.08, seg=20)
    K.bm_transform(disc, loc=(0, 0, zf - 0.04))
    b.slot_piece(disc, HEARTWOOD, 'handslot.l', name='shield', axis='y')
    boss = K.bm_sphere(0.16, seg=10, rings=6, scale=(1, 1, 0.5))
    K.bm_transform(boss, loc=(0, 0, zf + 0.06))
    rim = K.bm_tube([(R * math.cos(a / 24 * 6.2832), R * math.sin(a / 24 * 6.2832), zf + 0.03) for a in range(25)], [0.05] * 25, seg=6, cap=False)
    b.slot_piece(rim, GOLD, 'handslot.l', name='shieldrim', axis='y')
    rs = [aim(K.bm_cyl(0.065, 0.0, 0.2, seg=5), (R * math.cos(a), R * math.sin(a), zf), (math.cos(a), math.sin(a), 0.15))
          for a in [(k + 0.5) / 8 * 2 * math.pi for k in range(8)]]
    b.slot_piece(K.bm_join(*rs), BONE, 'handslot.l', name='shieldspikes', axis='y')
    n = 28
    spiral = K.bm_tube([(0.06 + 0.4 * t) * math.cos(t * 2.4 * 6.2832) for t in [0]] and
                       [((0.04 + 0.4 * (i / n)) * math.cos(i / n * 2.2 * 6.2832), (0.04 + 0.4 * (i / n)) * math.sin(i / n * 2.2 * 6.2832), zf + 0.035) for i in range(n + 1)],
                       [0.045] * (n + 1), seg=6, flat=0.6)
    b.slot_piece(K.bm_join(spiral, boss), TEAM, 'handslot.l', name='spiral', axis='y')
    return b.finish('thornguard')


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
    'laborer': laborer,
    'archer': archer,
    'thornguard': thornguard,
    'marshal': marshal,
    'knight': knight,
    **{f'kk_{n.lower()}': raw(n) for n in ['Barbarian', 'Mage', 'Ranger', 'Rogue', 'Rogue_Hooded']},
}

if __name__ == '__main__':
    names = [a for a in sys.argv[1:] if not a.startswith('-')] or list(BODIES)
    for n in names:
        BODIES[n]()
