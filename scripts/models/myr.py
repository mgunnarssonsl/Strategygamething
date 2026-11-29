"""Myrclan (sheets 19 and 20): beast-folk of the swamp clans.

Built with continuous bodies (anat.body, weighted smoothly at export) on
species rigs, with clothing that follows the body (anat.shell) and rigid gear.

Boar folk: a stocky upright boar - a barrel body with no neck to speak of, the
big head carried low and forward, pink snout, upturned tusks, small ears and
a dark bristle crest down the back, thick arms, short legs on cloven hooves.
Hide vest, a belt with a big buckle, a purple (team) loincloth with the white
three-tusk mark, bone-tooth necklace, leather bracers and greaves.
  Boar Guard: spear with a tassel, round plank shield with an iron rim.
  Lizard Keeper: hook spear, bronze pauldrons, a team round shield.
  Tusk Sentinel: a great hide-and-bone shield with a tusk crest, lower stance.

Armored Lizard: a low, broad, sprawling beast. Overlapping brown armour plates
with spikes cover the back and the long tail, the limbs are yellow-green and
scaly with big curved claws, a flat crocodile-like head with yellow eyes.
Saddled: a leather seat with a ring handle, ropes, stirrups and team banners.
"""
import math
from mathutils import Vector
from blib import mat, sphere, box, lathe, tube, extrude, torus, sheet, pivot, lump, curve_tube, key, clip, flesh, skinned
import anat

FUR = '#6e4630'
FUR_D = '#3e2618'
FUR_L = '#9a6a48'
SNOUT = '#e39a8e'
TUSK = '#f0e6cc'
HOOF = '#2a1e18'
LEATHER = '#8a5a32'
LEATHER_D = '#5a3820'
BRONZE = '#b98a3e'
IRON = '#6e737c'
WOOD = '#8a5a30'
BONE = '#ece2c6'
WHITE = '#f4eee2'

SCALE_G = '#8f9a46'   # lizard limbs: yellow-green
SCALE_L = '#c9c06a'   # belly and throat
PLATE = '#6a4a30'     # armour plates
PLATE_L = '#9a7048'
CLAW = '#3a2c22'


def tusk_mark(name, parent, at, size, rot=(0, 0, 0), depth=0.006):
    """The clan mark: three white tusks (claw strokes) side by side."""
    # The strokes sit side by side across the mark's own face (its local X, turned by rot).
    ax, ay = math.cos(rot[2]), math.sin(rot[2])
    for i, dx in enumerate((-1, 0, 1)):
        pts = [(-0.18, 0.0), (0.0, -0.06), (0.16, 0.05), (0.06, 0.9), (0.0, 1.0), (-0.06, 0.6)]
        o = dx * size * 0.32
        extrude(f'{name}{i}', [(x * size * 0.5, y * size * (0.85 if dx else 1.0)) for x, y in pts], depth, mat('matte', WHITE), parent,
                at=(at[0] + ax * o, at[1] + ay * o, at[2] - size * 0.5), rot=rot, bevel=0.001)


class Rig(dict):
    """Pivots by name, plus the animation helpers."""

    def add(self, name, parent, at):
        p = pivot(name, self[parent] if parent else None, at)
        self[name] = p
        return p


# ---- boar folk ----------------------------------------------------------------------------


def boar_folk(kind='guard'):
    """A boar-folk soldier. kind: guard, keeper, sentinel. Returns the rig (pivots by name)."""
    R = Rig()
    R.add('root', None, (0, 0, 0))
    R.add('hips', 'root', (0, 0, 0.42))
    R.add('spine', 'hips', (0, 0, 0.54))
    R.add('chest', 'spine', (0, 0.01, 0.66))
    R.add('head', 'chest', (0, -0.05, 0.79))
    R.add('jaw', 'head', (0, -0.2, 0.765))
    R.add('tail', 'hips', (0, 0.15, 0.48))
    for s, sx in (('R', -1), ('L', 1)):
        R.add(f'thigh.{s}', 'hips', (sx * 0.1, 0, 0.42))
        R.add(f'shin.{s}', f'thigh.{s}', (sx * 0.115, -0.02, 0.25))
        R.add(f'foot.{s}', f'shin.{s}', (sx * 0.115, 0.0, 0.085))
        R.add(f'upperarm.{s}', 'chest', (sx * 0.2, 0, 0.72))
        R.add(f'forearm.{s}', f'upperarm.{s}', (sx * 0.26, -0.02, 0.56))
        R.add(f'hand.{s}', f'forearm.{s}', (sx * 0.275, -0.06, 0.42))
    fur, fur_d, team = mat('matte', FUR), mat('matte', FUR_D), mat('team')
    # The body: one volume from hooves to snout.
    J = [
        (0, 0.01, 0.44, 0.16, 0.14),    # 0 pelvis
        (0, -0.03, 0.56, 0.21, 0.19),   # 1 belly
        (0, 0.0, 0.67, 0.22, 0.17),     # 2 chest
        (0, 0.03, 0.75, 0.18, 0.14),    # 3 shoulder hump
        (0, -0.1, 0.83, 0.14, 0.13),    # 4 skull
        (0, -0.22, 0.8, 0.1, 0.085),    # 5 snout
        (0, -0.3, 0.785, 0.075, 0.065), # 6 snout tip
    ]
    E = [(0, 1), (1, 2), (2, 3), (3, 4), (4, 5), (5, 6)]
    for sx in (-1, 1):
        b = len(J)
        J += [(sx * 0.1, 0.0, 0.42, 0.09, 0.09), (sx * 0.115, -0.025, 0.25, 0.072, 0.072), (sx * 0.115, 0.0, 0.1, 0.052, 0.052)]
        E += [(0, b), (b, b + 1), (b + 1, b + 2)]
        a = len(J)
        J += [(sx * 0.19, 0.0, 0.72, 0.082, 0.08), (sx * 0.255, -0.02, 0.56, 0.067, 0.066), (sx * 0.272, -0.05, 0.44, 0.052, 0.05)]
        E += [(3, a), (a, a + 1), (a + 1, a + 2)]
    bod = anat.body('body', J, E, fur, R['root'], sub=2)
    # Shape the head: a broad flat-topped boar skull, the snout narrowing then a flat disc.
    def head_shape(p):
        if p.z > 0.7 and p.y < -0.02:
            k = min(1.0, (p.z - 0.7) / 0.08)
            p = Vector((p.x * (1 + 0.12 * k), p.y, p.z))
        return p
    anat.deform(bod, head_shape)
    anat.ruffle(bod, 0.012, scale=14, seed=3)
    flesh(bod, bones=['hips', 'spine', 'chest', 'head', 'thigh.R', 'shin.R', 'foot.R', 'thigh.L', 'shin.L', 'foot.L',
                      'upperarm.R', 'forearm.R', 'hand.R', 'upperarm.L', 'forearm.L', 'hand.L'])
    # Belly and chest fur a shade lighter.
    belly = anat.shell(bod, 'bellyFur', lambda p: p.y < -0.12 and 0.48 < p.z < 0.7 and abs(p.x) < 0.14, 0.004, mat('matte', FUR_L))
    flesh(belly, bones=['hips', 'spine', 'chest'])
    # Hide vest (and the Keeper's and Sentinel's heavier leather).
    vest_c = LEATHER if kind != 'sentinel' else '#6a4428'
    vest = anat.shell(bod, 'vest', lambda p: 0.5 < p.z < 0.74 and abs(p.x) < 0.2 and not (p.y < -0.13 and abs(p.x) < 0.07), 0.012, mat('matte', vest_c))
    flesh(vest, bones=['spine', 'chest', 'upperarm.R', 'upperarm.L'])
    # Leather greaves over the shins, bracers on the forearms.
    greaves = anat.shell(bod, 'greaves', lambda p: 0.1 < p.z < 0.24 and abs(p.x) > 0.06, 0.01, mat('matte', LEATHER_D))
    flesh(greaves, bones=['shin.R', 'shin.L', 'foot.R', 'foot.L'])
    bracers = anat.shell(bod, 'bracers', lambda p: 0.44 < p.z < 0.55 and abs(p.x) > 0.22, 0.01, mat('matte', LEATHER_D))
    flesh(bracers, bones=['forearm.R', 'forearm.L', 'hand.R', 'hand.L'])
    # Snout disc, nostrils, tusks, ears, eyes, brows, jaw.
    h = R['head']
    lathe('snoutDisc', [(0.0, 0.0), (0.066, 0.0), (0.07, 0.02), (0.0, 0.026)], mat('matte', SNOUT), h, at=(0, -0.34, 0.785), rot=(math.pi / 2, 0, 0), scale=(1.2, 1.0, 1.0), segs=16, sub=1)
    for sx in (-1, 1):
        sphere(f'nostril{sx}', 0.016, mat('matte', '#5a2a24'), h, at=(sx * 0.03, -0.368, 0.785), scale=(1, 0.5, 1.3), segs=6, rings=4)
        curve_tube(f'tusk{sx}', [(sx * 0.065, -0.27, 0.755), (sx * 0.11, -0.3, 0.79), (sx * 0.13, -0.27, 0.87)], 0.021, mat('matte', TUSK), h, taper=[1.0, 0.8, 0.25])
        lathe(f'ear{sx}', [(0.04, 0.0), (0.03, 0.05), (0.0, 0.1)], fur, h, at=(sx * 0.1, -0.02, 0.9), rot=(-0.6, sx * 0.8, 0), scale=(1, 0.45, 1), segs=8, sub=1)
        lathe(f'earIn{sx}', [(0.026, 0.0), (0.0, 0.07)], mat('matte', '#b8706a'), h, at=(sx * 0.1, -0.03, 0.905), rot=(-0.6, sx * 0.8, 0), scale=(1, 0.3, 1), segs=8)
        sphere(f'eye{sx}', 0.016, mat('matte', '#1a100c'), h, at=(sx * 0.075, -0.2, 0.865), segs=6, rings=4)
        sphere(f'eyeGlint{sx}', 0.005, mat('matte', '#fff8e8'), h, at=(sx * 0.077, -0.213, 0.87), segs=6, rings=4)
        box(f'brow{sx}', (0.06, 0.03, 0.022), fur_d, h, at=(sx * 0.075, -0.195, 0.89), rot=(0.2, 0, -sx * 0.35), bevel=0.01, sub=1)
    lump('jawMeat', 0.075, fur, R['jaw'], at=(0, -0.22, 0.745), scale=(1.15, 1.1, 0.55), seed=7, rough=0.05)
    for sx in (-1, 1):
        lathe(f'lowerTusk{sx}', [(0.009, 0.0), (0.0, 0.03)], mat('matte', TUSK), R['jaw'], at=(sx * 0.05, -0.28, 0.755), segs=6)
    # The bristle crest from the brow down the back; a short tufted tail.
    crest = [((0.012 if i % 2 else -0.012), -0.12 + t * 0.33, 0.91 - t * t * 0.18) for i, t in enumerate([j / 10 for j in range(11)])]
    anat.spikes('crest', fur_d, R['chest'], crest, lambda i: 0.05 + 0.035 * math.sin(i * 1.7) ** 2, 0.02, lean=lambda i: (0.25 * math.sin(i * 2.3), 0.7 + i * 0.03, 1.0), seed=4)
    side = [(sx * 0.06, -0.06 + t * 0.2, 0.88 - t * 0.1) for t in [i / 5 for i in range(6)] for sx in (-1, 1)]
    anat.spikes('crestSide', fur_d, R['head'], side, 0.045, 0.016, lean=lambda i: ((-1 if i % 2 == 0 else 1) * 0.7, 0.6, 0.8), seed=5)
    curve_tube('tailCurl', [(0, 0.15, 0.48), (0, 0.2, 0.46), (0.02, 0.23, 0.5), (0, 0.21, 0.53)], 0.012, fur_d, R['tail'], taper=[1.0, 0.8, 0.6, 0.4])
    # Hooves: two dark toes per foot.
    for s, sx in (('R', -1), ('L', 1)):
        for t in (-1, 1):
            lathe(f'hoof.{s}{t}', [(0.0, 0.0), (0.034, 0.0), (0.03, 0.05), (0.0, 0.06)], mat('matte', HOOF), R[f'foot.{s}'], at=(sx * 0.115 + t * 0.025, -0.035, 0.0), scale=(1, 1.3, 1), segs=8)
        lump(f'fetlock.{s}', 0.05, fur_d, R[f'foot.{s}'], at=(sx * 0.115, 0.0, 0.07), scale=(1.1, 1.1, 0.7), seed=11 + (sx > 0), rough=0.25)
        # Big hands: a fist round the haft or the shield grip.
        hx, hy, hz = sx * 0.275, -0.07, 0.4
        lump(f'fist.{s}', 0.05, mat('matte', '#4e3424'), R[f'hand.{s}'], at=(hx, hy, hz), scale=(1.0, 1.15, 1.1), seed=13 + (sx > 0), rough=0.05)
    # Belt with a big brass buckle, a bone-tooth necklace, the team loincloth with the mark.
    torus('belt', 0.205, 0.024, mat('matte', LEATHER_D), R['spine'], at=(0, -0.025, 0.5), scale=(1, 0.93, 1.1), segs=24, rsegs=5)
    box('buckle', (0.08, 0.02, 0.06), mat('gold', BRONZE), R['spine'], at=(0, -0.205, 0.5), bevel=0.008)
    box('buckleHole', (0.044, 0.022, 0.03), mat('matte', LEATHER_D), R['spine'], at=(0, -0.21, 0.5), bevel=0.004)
    for i in range(7):
        a = -math.pi / 2 + (i - 3) * 0.28
        lathe(f'tooth{i}', [(0.012, 0.0), (0.0, 0.05)], mat('matte', BONE), R['chest'], at=(math.cos(a) * 0.15, math.sin(a) * 0.13 - 0.02, 0.735), rot=(math.pi - 0.3, 0, 0), segs=5)
    torus('necklace', 0.15, 0.006, mat('matte', LEATHER_D), R['chest'], at=(0, -0.02, 0.745), scale=(1, 0.9, 1), rot=(0.25, 0, 0), segs=20, rsegs=3)
    cloth = sheet('loincloth', 0.15, 0.24, team, R['hips'], at=(0, -0.2, 0.48), bend=0.03, flare=0.15, cols=4, rows=6, thick=0.008, ragged=0.08, seed=9)
    tusk_mark('loinMark', R['hips'], (0, -0.215, 0.4), 0.11)
    sheet('rearFlap', 0.2, 0.2, mat('matte', LEATHER), R['hips'], at=(0, 0.17, 0.46), rot=(0, 0, math.pi), bend=0.03, flare=0.2, cols=4, rows=4, thick=0.008, ragged=0.1, seed=10)
    # Shoulder armour: a bronze pauldron on the shield side (both for the Keeper).
    for s, sx in (('L', 1), ('R', -1)):
        if (s == 'R' and kind in ('guard', 'rider')) or kind == 'chief':
            continue
        ua = R[f'upperarm.{s}']
        lathe(f'pauldron.{s}', [(0.0, 0.06), (0.06, 0.055), (0.1, 0.02), (0.11, -0.02), (0.1, -0.03)], mat('gold', BRONZE), ua, at=(sx * 0.22, 0.0, 0.73), rot=(0, sx * 0.5, 0), segs=14, sub=1)
        for k in range(3):
            sphere(f'rivet.{s}{k}', 0.01, mat('metal', IRON), ua, at=(sx * (0.24 + k * 0.02), -0.06 + k * 0.05, 0.77 - k * 0.01), segs=6, rings=4)
    if kind == 'sentinel':
        # Bone plates on the forearms and a tusk-tipped helm band.
        for s, sx in (('R', -1), ('L', 1)):
            for k in range(3):
                box(f'armPlate.{s}{k}', (0.06, 0.03, 0.035), mat('matte', BONE), R[f'forearm.{s}'], at=(sx * 0.27, -0.06, 0.53 - k * 0.04), rot=(0.2, 0, 0), bevel=0.01)
        torus('helmBand', 0.12, 0.016, mat('metal', IRON), h, at=(0, -0.05, 0.88), scale=(1.05, 1.1, 1), rot=(0.2, 0, 0), segs=18, rsegs=4)
    if kind == 'chief':
        _chief_gear(R)
        return R
    _weapon(R, 'keeper' if kind == 'rider' else kind)
    if kind != 'rider':
        _shield(R, kind)
    return R


def _chief_gear(R):
    """Boar Chieftain: a huge chipped cleaver, a war horn at the hip, a ragged trophy mantle,
    a broken tusk, scars, iron-spiked pauldrons."""
    hx, hy, hz = -0.275, -0.07, 0.4
    w = R.add('weapon', 'hand.R', (hx, hy, hz))
    w.rotation_euler = (math.pi - 0.5, 0, 0)  # the blade hangs forward of the knee
    tube('haft', 0.02, 0.022, 0.42, mat('matte', LEATHER_D), w, at=(hx, hy, hz - 0.1), segs=8)
    for i, z in enumerate((-0.06, 0.08, 0.2)):
        torus(f'grip{i}', 0.025, 0.007, mat('matte', '#b08a52'), w, at=(hx, hy, hz + z), segs=8, rsegs=3)
    top = hz + 0.32
    blade = [(-0.02, 0.0), (0.2, -0.04), (0.24, 0.12), (0.22, 0.3), (0.12, 0.34), (0.08, 0.28), (0.02, 0.3), (-0.03, 0.22)]
    extrude('cleaver', blade, 0.024, mat('metal', '#9da3aa'), w, at=(hx, hy, top), rot=(0, 0, -math.pi / 2), bevel=0.005)
    for i in range(3):
        sphere(f'cleaverRivet{i}', 0.012, mat('metal', IRON), w, at=(hx - 0.014, hy + 0.04 + i * 0.05, top + 0.05), segs=6, rings=4)
    ch, sp = R['chest'], R['spine']
    # War horn on a strap at the left hip.
    curve_tube('horn', [(0.17, -0.16, 0.5), (0.24, -0.13, 0.46), (0.27, -0.04, 0.5), (0.25, 0.02, 0.58)], 0.04, mat('matte', TUSK), sp, taper=[0.5, 0.8, 1.1, 1.5])
    torus('hornMouth', 0.05, 0.008, mat('gold', BRONZE), sp, at=(0.25, 0.02, 0.58), rot=(0.5, 0.4, 0), segs=12, rsegs=3)
    box('baldric', (0.03, 0.012, 0.5), mat('matte', LEATHER_D), ch, at=(0, -0.19, 0.62), rot=(0, 0.6, 0), bevel=0.004)
    # Trophy mantle: ragged team cloth over the shoulders and down the back, skulls on it.
    sheet('mantle', 0.46, 0.5, mat('team'), ch, at=(0, 0.15, 0.82), bend=0.08, flare=0.4, cols=8, rows=8, thick=0.012, ragged=0.15, seed=31)
    for sx in (-1, 1):
        lump(f'shoulderFur{sx}', 0.1, mat('matte', FUR_D), R[f'upperarm.{"L" if sx > 0 else "R"}'], at=(sx * 0.21, 0.02, 0.78), scale=(1.2, 1.1, 0.6), seed=33 + (sx > 0), rough=0.3)
        lathe(f'pauldron{sx}', [(0.0, 0.07), (0.07, 0.06), (0.11, 0.02), (0.12, -0.03)], mat('metal', IRON), R[f'upperarm.{"L" if sx > 0 else "R"}'], at=(sx * 0.22, 0.0, 0.74), rot=(0, sx * 0.5, 0), segs=14, sub=1)
        for k in range(3):
            lathe(f'pauldronSpike{sx}{k}', [(0.016, 0.0), (0.0, 0.07)], mat('matte', TUSK), R[f'upperarm.{"L" if sx > 0 else "R"}'], at=(sx * (0.24 + k * 0.02), -0.05 + k * 0.05, 0.8), rot=(0, sx * 0.6, 0), segs=5)
    lathe('skull', [(0.0, 0.0), (0.04, 0.01), (0.045, 0.04), (0.03, 0.07), (0.0, 0.075)], mat('matte', BONE), R['spine'], at=(0.0, -0.215, 0.45), scale=(1, 0.8, 1), segs=10, sub=1)
    for sx in (-1, 1):
        sphere(f'socket{sx}', 0.012, mat('matte', '#2a1e14'), R['spine'], at=(sx * 0.017, -0.245, 0.49), segs=6, rings=4)
    # Scars across the chest.
    for i in range(3):
        box(f'scar{i}', (0.13, 0.008, 0.008), mat('matte', '#c87a6a'), ch, at=(-0.03 + i * 0.02, -0.2, 0.64 + i * 0.03), rot=(0, 0.6, 0))



def _weapon(R, kind):
    hd = R['hand.R']
    hx, hy, hz = -0.275, -0.07, 0.4
    w = R.add('weapon', 'hand.R', (hx, hy, hz))
    w.rotation_euler = (0.12, 0, 0)  # upright, leaning a little forward
    if kind == 'keeper':
        # Hook spear: a long haft with a curved bill and a spike.
        tube('haft', 0.016, 0.018, 1.15, mat('matte', WOOD), w, at=(hx, hy, hz - 0.42), segs=8)
        for i, z in enumerate((-0.1, 0.12, 0.55)):
            torus(f'wrap{i}', 0.02, 0.006, mat('matte', LEATHER_D), w, at=(hx, hy, hz + z), segs=8, rsegs=3)
        top = hz + 0.73
        curve_tube('bill', [(hx, hy, top - 0.02), (hx, hy + 0.0, top + 0.1), (hx, hy + 0.08, top + 0.17), (hx, hy + 0.15, top + 0.13), (hx, hy + 0.14, top + 0.07)], 0.02, mat('metal', '#9aa1aa'), w, taper=[1.4, 1.2, 1.0, 0.7, 0.2])
        lathe('spike', [(0.0, 0.0), (0.018, 0.02), (0.0, 0.12)], mat('metal', '#9aa1aa'), w, at=(hx, hy, top + 0.05), segs=6)
        sheet('tassel', 0.035, 0.18, mat('team'), w, at=(hx, hy - 0.02, top - 0.05), bend=0.02, cols=2, rows=4, thick=0.004, ragged=0.1, seed=3)
    else:
        tube('haft', 0.016, 0.018, 1.08, mat('matte', WOOD), w, at=(hx, hy, hz - 0.4), segs=8)
        top = hz + 0.68
        torus('collar', 0.02, 0.007, mat('matte', LEATHER_D), w, at=(hx, hy, top - 0.03), segs=8, rsegs=3)
        extrude('blade', [(0.0, 0.0), (0.045, 0.05), (0.036, 0.15), (0.0, 0.24), (-0.036, 0.15), (-0.045, 0.05)], 0.018, mat('metal', '#a6adb6'), w, at=(hx, hy, top - 0.01), rot=(0, 0, math.pi / 2), bevel=0.004)
        sheet('tassel', 0.035, 0.16, mat('team'), w, at=(hx, hy - 0.02, top - 0.05), bend=0.02, cols=2, rows=4, thick=0.004, ragged=0.1, seed=4)
    R['weapon'] = w


def _shield(R, kind):
    fa = R['forearm.L']
    s = R.add('shield', 'forearm.L', (0.33, -0.08, 0.5))
    s.rotation_euler = (0, 0, -0.5)  # angled forward of the left side
    c = (0.335, -0.09, 0.5)
    r = 0.2 if kind != 'sentinel' else 0.27
    face = mat('team') if kind == 'keeper' else mat('matte', '#8a5a34')
    # Facing outward (+X, then turned forward by the pivot).
    lathe('shieldFace', [(0.0, 0.03), (r * 0.6, 0.028), (r, 0.012), (r, -0.01), (0.0, -0.012)], face, s, at=c, rot=(0, math.pi / 2, 0), scale=(1, 1, 1) if kind != 'sentinel' else (1.25, 1, 1), segs=24, sub=1)
    torus('shieldRim', r, 0.018, mat('metal', IRON), s, at=(c[0] + 0.012, c[1], c[2]), rot=(0, math.pi / 2, 0), scale=(1, 1, 1) if kind != 'sentinel' else (1.25, 1, 1), segs=28, rsegs=5)
    if kind == 'guard':
        for i in range(3):
            box(f'plank{i}', (0.006, 0.03, 0.36), mat('matte', '#6a4224'), s, at=(c[0] + 0.03, c[1] - 0.09 + i * 0.09, c[2]), bevel=0.002)
        extrude('hidePatch', [(-0.06, -0.05), (0.07, -0.06), (0.09, 0.04), (0.0, 0.08), (-0.08, 0.05)], 0.006, mat('matte', '#c8a070'), s, at=(c[0] + 0.033, c[1] + 0.07, c[2] + 0.08), rot=(0, 0, math.pi / 2), bevel=0.002)
    if kind == 'sentinel':
        # A tusk crest along the top and bone studs around the face.
        for sx in (-1, 1):
            curve_tube(f'shieldTusk{sx}', [(c[0] + 0.04, c[1] + sx * 0.06, c[2] + 0.2), (c[0] + 0.07, c[1] + sx * 0.12, c[2] + 0.3), (c[0] + 0.05, c[1] + sx * 0.1, c[2] + 0.38)], 0.022, mat('matte', TUSK), s, taper=[1, 0.7, 0.2])
        for i in range(10):
            a = 2 * math.pi * i / 10
            sphere(f'stud{i}', 0.016, mat('matte', BONE), s, at=(c[0] + 0.032, c[1] + math.cos(a) * r * 0.82 * 1.25, c[2] + math.sin(a) * r * 0.82), segs=6, rings=4)
    for i in range(6):
        a = 2 * math.pi * i / 6 + 0.3
        sphere(f'shieldRivet{i}', 0.011, mat('metal', IRON), s, at=(c[0] + 0.03, c[1] + math.cos(a) * r * 0.9, c[2] + math.sin(a) * r * 0.9), segs=6, rings=4)
    tusk_mark('shieldMark', s, (c[0] + 0.038, c[1], c[2] + 0.02), 0.14 if kind != 'sentinel' else 0.19, rot=(0, 0, math.pi / 2))
    R['shield'] = s


# ---- boar-folk animation -----------------------------------------------------------------


def _rest(R):
    return {n: (tuple(o.rotation_euler), tuple(o.location)) for n, o in R.items()}


def animate_boar(R, attack='thrust', mount=False, brace=False, seated=False, walk_frames=25, idle_frames=121, cast=False, work=False, gait=1.0):
    P = list(R.values())
    rest = _rest(R)

    def r(n, f, dx=0.0, dy=0.0, dz=0.0):
        if n not in R:
            return
        x, y, z = rest[n][0]
        key(R[n], f, rot=(x + dx, y + dy, z + dz))

    def at(n, f, dx=0.0, dy=0.0, dz=0.0):
        if n not in R:
            return
        x, y, z = rest[n][1]
        key(R[n], f, loc=(x + dx, y + dy, z + dz))

    seat = {}
    if seated:
        # Astride: thighs out and forward, shins down round the flanks.
        for s, sx in (('R', -1), ('L', 1)):
            seat[f'thigh.{s}'] = (-1.35, sx * 0.55, 0)
            seat[f'shin.{s}'] = (1.45, 0, 0)
            seat[f'foot.{s}'] = (-0.2, 0, 0)

    def sr(n, f, dx=0.0, dy=0.0, dz=0.0):
        b = seat.get(n, (0, 0, 0))
        r(n, f, b[0] + dx, b[1] + dy, b[2] + dz)

    def base(f):
        for n in seat:
            sr(n, f)

    def idle():
        # Breathing through the barrel chest, a slow look about, the weight settling.
        q = (idle_frames - 1) / 4
        for f, k, look in ((1, 0, 0.0), (1 + q, 1, 0.25), (1 + 2 * q, 0, -0.15), (1 + 3 * q, 1, 0.0), (idle_frames, 0, 0.0)):
            f = round(f)
            base(f)
            r('spine', f, dx=-0.02 * k)
            r('chest', f, dx=-0.03 * k)
            r('head', f, dx=0.04 * k, dz=look)
            r('jaw', f, dx=0.06 * k)
            r('tail', f, dz=0.4 * math.sin(f * 0.3))
            r('upperarm.L', f, dx=-0.02 * k)
            r('upperarm.R', f, dx=-0.03 * k)
            if not seated:
                at('hips', f, dz=-0.006 * k)
    clip('idle', P, idle_frames, idle)

    def walk():
        if seated:
            # Rocking with the beast's stride; the rider's legs stay round its flanks.
            n = walk_frames - 1
            for i in range(0, n + 1, 4):
                f = 1 + i
                ph = 2 * math.pi * i / n
                base(f)
                r('spine', f, dx=0.04 * math.sin(ph), dz=0.05 * math.sin(ph))
                r('chest', f, dx=0.03 * math.sin(ph + 0.6))
                r('head', f, dx=-0.05 * math.sin(ph + 1.2))
                r('upperarm.R', f, dx=0.05 * math.sin(ph))
            return
        # A heavy, plodding walk: contact (0/12), down (3/15), passing (6/18), up (9/21).
        for i in range(0, 25, 3):
            f = 1 + i
            ph = 2 * math.pi * i / 24
            s = math.sin(ph)
            c = math.cos(ph)
            r('thigh.L', f, dx=-0.5 * gait * s)
            r('thigh.R', f, dx=0.5 * gait * s)
            r('shin.L', f, dx=0.75 * max(0.0, c) ** 1.6 + 0.08)
            r('shin.R', f, dx=0.75 * max(0.0, -c) ** 1.6 + 0.08)
            r('foot.L', f, dx=0.25 * s)
            r('foot.R', f, dx=-0.25 * s)
            # Hips drop on each footfall and roll over the planted leg; the chest twists against them.
            at('hips', f, dz=-0.028 * abs(math.cos(ph)) + 0.01)
            r('hips', f, dy=0.07 * s, dz=-0.08 * s)
            r('spine', f, dx=0.05)
            r('chest', f, dz=0.11 * s, dy=-0.04 * s)
            # The head lags a beat behind the body.
            r('head', f, dx=-0.06 + 0.05 * abs(math.cos(ph - 0.7)), dz=-0.05 * s)
            r('jaw', f, dx=0.05 * abs(s))
            r('upperarm.R', f, dx=-0.18 * s)
            r('forearm.R', f, dx=-0.25 - 0.1 * max(0, s))
            r('upperarm.L', f, dx=0.12 * s, dz=0.05)
            r('forearm.L', f, dx=-0.5)
            r('tail', f, dz=0.5 * s)
    clip('walk', P, walk_frames, walk)

    def strike():
        # (frame, wind, hit): anticipation to 14, strike lands at 21 (70%), follow-through, recover.
        if attack == 'throw':
            # Javelin or boulder: cock the arm back with the body turned, step and hurl at 21.
            for f, w, h in ((1, 0, 0), (8, 0.6, 0), (16, 1, 0), (19, 0.7, 0.3), (21, 0, 1), (25, 0, 0.7), (30, 0, 0)):
                base(f)
                r('upperarm.R', f, dx=-2.2 * w - 1.2 * h, dz=0.5 * w)
                r('forearm.R', f, dx=-1.0 * w + 0.2 * h)
                r('chest', f, dz=0.45 * w - 0.35 * h, dx=-0.08 * w + 0.15 * h)
                r('spine', f, dz=0.12 * w - 0.1 * h)
                r('upperarm.L', f, dx=-0.9 * w - 0.3 * h, dz=-0.3 * w)
                r('head', f, dz=-0.2 * w)
                if not seated:
                    at('hips', f, dz=-0.03 * w - 0.02 * h)
                    r('thigh.L', f, dx=-0.4 * h + 0.15 * w)
                    r('shin.L', f, dx=0.3 * h + 0.1 * w)
                    r('thigh.R', f, dx=0.3 * h)
            return
        if attack in ('smash', 'staff'):
            # Two hands overhead (axe, cleaver, staff), a held beat, then down with the whole body.
            big = attack == 'smash'
            for f, w, h in ((1, 0, 0), (9, 0.6, 0), (16, 1, 0), (19, 1, 0), (21, 0, 1), (25, 0, 1.05), (30, 0, 0)):
                base(f)
                for s_, sg in (('R', 1), ('L', -1)):
                    r(f'upperarm.{s_}', f, dx=-2.7 * w - 0.9 * h, dz=sg * (0.35 * w - 0.1 * h) * (1 if big else 0.4))
                    r(f'forearm.{s_}', f, dx=-0.6 * w - 0.2 * h)
                r('weapon', f, dx=-0.4 * w + 0.6 * h)
                r('chest', f, dx=-0.25 * w + 0.45 * h)
                r('spine', f, dx=-0.08 * w + 0.2 * h)
                r('head', f, dx=0.2 * w - 0.25 * h)
                r('jaw', f, dx=0.3 * h)
                if not seated:
                    at('hips', f, dz=0.02 * w - 0.06 * h)
                    for s_ in 'RL':
                        r(f'thigh.{s_}', f, dx=-0.3 * h)
                        r(f'shin.{s_}', f, dx=0.5 * h)
            return
        if attack == 'hook':
            frames = [(1, 0, 0), (8, 0.6, 0), (15, 1, 0), (19, 0.4, 0.6), (21, 0, 1), (24, 0, 1.1), (30, 0, 0)]
            for f, w, h in frames:
                base(f)
                # Hook swung up over the shoulder, then down and across.
                r('upperarm.R', f, dx=-2.3 * w - 1.0 * h, dz=0.3 * w - 0.2 * h)
                r('forearm.R', f, dx=-0.8 * w + 0.1 * h)
                r('weapon', f, dx=0.5 * w - 0.6 * h)
                r('chest', f, dz=0.35 * w - 0.4 * h, dx=-0.08 * w + 0.15 * h)
                r('spine', f, dz=0.1 * w - 0.12 * h)
                r('head', f, dx=0.1 * w - 0.1 * h)
                r('upperarm.L', f, dx=-0.5 * (w + h), dz=0.25)
                r('forearm.L', f, dx=-0.6)
                if not seated:
                    at('hips', f, dz=-0.035 * w - 0.05 * h)
                    r('thigh.L', f, dx=-0.35 * h)
                    r('shin.L', f, dx=0.35 * h)
                    r('thigh.R', f, dx=0.2 * h)
            return
        frames = [(1, 0, 0), (8, 0.5, 0), (14, 1, 0), (18, 0.9, 0), (21, 0, 1), (24, 0, 1.05), (30, 0, 0)]
        for f, w, h in frames:
            base(f)
            # Spear drawn back with the body coiled, then driven forward with a step.
            r('upperarm.R', f, dx=0.55 * w - 1.25 * h, dz=0.2 * w - 0.1 * h)
            r('forearm.R', f, dx=-0.9 * w + 0.3 * h)
            r('weapon', f, dx=1.35 * w + 1.45 * h)  # levelled: blade forward
            r('chest', f, dz=0.38 * w - 0.32 * h, dx=-0.05 * w + 0.12 * h)
            r('spine', f, dz=0.1 * w - 0.08 * h, dx=0.06 * h)
            r('head', f, dx=0.12 * w - 0.06 * h)
            r('jaw', f, dx=0.25 * h)
            r('upperarm.L', f, dx=-0.45 * (w + h) - 0.2, dz=0.2)
            r('forearm.L', f, dx=-0.5)
            if not seated:
                at('hips', f, dy=-0.06 * h, dz=-0.035 * w - 0.03 * h)
                r('thigh.L', f, dx=-0.45 * h + 0.1 * w)
                r('shin.L', f, dx=0.35 * h + 0.15 * w)
                r('thigh.R', f, dx=0.25 * h - 0.15 * w)
                r('shin.R', f, dx=0.15 * w)
    clip('attack', P, 30, strike)

    if cast:
        # Casting / healing: staff raised, the free hand held out, a sway as the power gathers.
        def casting():
            for f, k in ((1, 0), (10, 1), (20, 0.85), (30, 1), (40, 0)):
                base(f)
                r('upperarm.R', f, dx=-1.7 * k, dz=0.2 * k)
                r('forearm.R', f, dx=-0.4 * k)
                r('upperarm.L', f, dx=-1.2 * k, dz=-0.5 * k)
                r('forearm.L', f, dx=-0.5 * k)
                r('chest', f, dx=-0.15 * k)
                r('head', f, dx=-0.2 * k)
                r('jaw', f, dx=0.3 * k)
        clip('cast', P, 40, casting)

    if work:
        # Chop, mine and hammer: tool up behind the head, down hard, a short rebound.
        def labour():
            for f, k in ((1, 0.0), (9, 1.0), (13, -0.35), (16, -0.2), (20, 0.0)):
                up = max(0.0, k)
                down = max(0.0, -k)
                r('upperarm.R', f, dx=-2.5 * up - 0.8 * down)
                r('upperarm.L', f, dx=-2.2 * up - 0.8 * down, dz=-0.3 * (up + down))
                r('forearm.R', f, dx=-0.6 * up)
                r('forearm.L', f, dx=-0.6 * up)
                r('chest', f, dx=-0.12 * up + 0.3 * down)
                r('spine', f, dx=0.1 * down)
                at('hips', f, dz=-0.03 * down)
        clip('work', P, 20, labour)

    if mount:
        # Climb aboard (the 2 s of mounting, played in time with it): step up to the flank, grab the
        # ring, swing a leg over and settle. The game moves the climber onto the beast meanwhile.
        def climbing():
            seq = [(1, 0), (12, 0.25), (24, 0.5), (36, 0.75), (48, 0.9), (60, 1.0)]
            for f, k in seq:
                lift = math.sin(min(1, k * 1.3) * math.pi / 2)
                leg = math.sin(min(1.0, max(0.0, (k - 0.35) / 0.5)) * math.pi)
                r('upperarm.R', f, dx=-1.6 * lift + 0.6 * k * k, dz=0.15)
                r('forearm.R', f, dx=-0.8 * lift)
                r('upperarm.L', f, dx=-1.2 * lift + 0.5 * k * k, dz=-0.2)
                r('forearm.L', f, dx=-0.7 * lift)
                r('weapon', f, dx=0.2)
                r('chest', f, dx=0.25 * lift - 0.2 * k * k)
                r('spine', f, dx=0.12 * lift)
                r('head', f, dx=-0.15 * lift)
                # The far leg swings up and over, then both settle astride.
                r('thigh.L', f, dx=-1.35 * k - 0.6 * leg, dy=0.55 * k + 0.4 * leg)
                r('shin.L', f, dx=1.45 * k)
                r('thigh.R', f, dx=-1.35 * k * k, dy=-0.55 * k)
                r('shin.R', f, dx=0.6 * lift + 0.85 * k)
                at('hips', f, dz=-0.04 * lift)
        clip('cast', P, 60, climbing)

    if brace:
        # Braced behind the great shield: knees bent, shield forward, spear low beside it.
        def bracing():
            for f, k in ((1, 1.0), (31, 0.94), (61, 1.0)):
                at('hips', f, dz=-0.08 * k)
                r('hips', f, dx=0.15 * k)
                r('spine', f, dx=0.18 * k)
                r('chest', f, dx=0.1 * k, dz=-0.15)
                r('head', f, dx=-0.3 * k)
                for s in 'RL':
                    r(f'thigh.{s}', f, dx=-0.55 * k, dy=(0.15 if s == 'L' else -0.15))
                    r(f'shin.{s}', f, dx=0.85 * k)
                    r(f'foot.{s}', f, dx=-0.3 * k)
                r('upperarm.L', f, dx=-1.0 * k, dz=0.55 * k)
                r('forearm.L', f, dx=-0.6 * k)
                r('shield', f, dz=0.55 * k)
                r('upperarm.R', f, dx=-0.45, dz=-0.1)
                r('forearm.R', f, dx=-0.6)
                r('weapon', f, dx=1.1)
        clip('brace', P, 61, bracing)


# ---- the Armored Lizard ---------------------------------------------------------------------


def armored_lizard(saddled=True):
    R = Rig()
    R.add('root', None, (0, 0, 0))
    R.add('body', 'root', (0, 0.02, 0.42))
    R.add('chest', 'body', (0, -0.26, 0.42))
    R.add('neck', 'chest', (0, -0.5, 0.4))
    R.add('head', 'neck', (0, -0.66, 0.4))
    R.add('jaw', 'head', (0, -0.7, 0.33))
    R.add('pelvis', 'body', (0, 0.3, 0.4))
    R.add('tail1', 'pelvis', (0, 0.55, 0.36))
    R.add('tail2', 'tail1', (0, 0.8, 0.29))
    R.add('tail3', 'tail2', (0, 1.05, 0.21))
    R.add('tail4', 'tail3', (0, 1.27, 0.15))
    legs = {}
    for k, (sx, y, par) in {'FL': (1, -0.26, 'chest'), 'FR': (-1, -0.26, 'chest'), 'HL': (1, 0.3, 'pelvis'), 'HR': (-1, 0.3, 'pelvis')}.items():
        hip = (sx * 0.29, y, 0.38)
        knee = (sx * 0.41, y + (0.02 if k[0] == 'F' else 0.03), 0.23)
        foot = (sx * 0.4, y - 0.01, 0.06)
        R.add(f'leg.{k}', par, hip)
        R.add(f'lower.{k}', f'leg.{k}', knee)
        R.add(f'paw.{k}', f'lower.{k}', foot)
        legs[k] = (sx, hip, knee, foot)
    scale_m, belly_m = mat('matte', SCALE_G), mat('matte', SCALE_L)
    # A deep, domed trunk on thick legs, a heavy head on a short neck, a long tail.
    J = [
        (0, -0.26, 0.42, 0.3, 0.26),    # 0 chest
        (0, 0.02, 0.42, 0.36, 0.3),     # 1 belly
        (0, 0.3, 0.4, 0.3, 0.25),       # 2 hips
        (0, -0.5, 0.4, 0.18, 0.16),     # 3 neck
        (0, -0.67, 0.41, 0.175, 0.15),   # 4 skull
        (0, -0.84, 0.37, 0.115, 0.085),  # 5 snout
        (0, -0.94, 0.34, 0.065, 0.05),  # 6 snout tip
        (0, 0.55, 0.36, 0.2, 0.17),     # 7 tail
        (0, 0.8, 0.29, 0.13, 0.12),     # 8
        (0, 1.05, 0.21, 0.08, 0.075),   # 9
        (0, 1.27, 0.15, 0.04, 0.04),    # 10
    ]
    E = [(0, 1), (1, 2), (0, 3), (3, 4), (4, 5), (5, 6), (2, 7), (7, 8), (8, 9), (9, 10)]
    for k, (sx, hip, knee, foot) in legs.items():
        b = len(J)
        root_i = 0 if k[0] == 'F' else 2
        J += [(*hip, 0.14, 0.13), (*knee, 0.11, 0.105), (foot[0], foot[1], 0.075, 0.09, 0.09)]
        E += [(root_i, b), (b, b + 1), (b + 1, b + 2)]
    bod = anat.body('body', J, E, scale_m, R['root'], sub=2)
    # A flat crocodilian wedge of a head; the trunk deeper than wide below, domed above.
    def shape(p):
        if p.y < -0.58:
            p = Vector((p.x * 1.08, p.y, 0.37 + (p.z - 0.37) * 0.7))
        return p
    anat.deform(bod, shape)
    anat.ruffle(bod, 0.012, scale=20, seed=8)
    bones = ['body', 'chest', 'neck', 'head', 'pelvis', 'tail1', 'tail2', 'tail3', 'tail4'] + [f'{a}.{k}' for k in legs for a in ('leg', 'lower', 'paw')]
    flesh(bod, bones=bones)
    under = anat.shell(bod, 'belly', lambda p: p.z < 0.3 and abs(p.x) < 0.26 and -1.0 < p.y < 1.0, 0.004, belly_m)
    flesh(under, bones=bones)
    # Overlapping armour plates over the dome, shingled back from the neck to the tail tip.
    def section(y):
        """Centre height and radius of the trunk at y (follows the body joints)."""
        pts = [(-0.5, 0.4, 0.17), (-0.26, 0.42, 0.29), (0.02, 0.42, 0.34), (0.3, 0.4, 0.29), (0.55, 0.36, 0.19), (0.8, 0.29, 0.125), (1.05, 0.21, 0.08), (1.27, 0.15, 0.045)]
        for (y0, z0, r0), (y1, z1, r1) in zip(pts, pts[1:]):
            if y0 <= y <= y1:
                t = (y - y0) / (y1 - y0)
                return z0 + (z1 - z0) * t, r0 + (r1 - r0) * t
        return pts[-1][1], pts[-1][2]
    bone_at = lambda y: 'neck' if y < -0.4 else 'chest' if y < -0.12 else 'body' if y < 0.16 else 'pelvis' if y < 0.45 else 'tail1' if y < 0.68 else 'tail2' if y < 0.93 else 'tail3' if y < 1.15 else 'tail4'
    plates = []
    ri = 0
    y = -0.46
    while y < 1.25:
        zc, rad = section(y)
        n = 5 if rad > 0.25 else 3 if rad > 0.1 else 1
        spread = 1.15 if n == 5 else 0.8
        size = max(0.045, rad * 0.42)
        for i in range(n):
            th = (i / (n - 1) - 0.5) * 2 * spread if n > 1 else 0.0
            th += 0.12 * (ri % 2) if n > 1 else 0.0
            x = math.sin(th) * rad * 1.02
            z = zc + math.cos(th) * rad * 0.98
            par = R[bone_at(y)]
            lump(f'plate{ri}_{i}', size, mat('matte', PLATE if (ri + i) % 2 else PLATE_L), par, at=(x, y, z), rot=(0.3, th, 0), scale=(1.15, 1.3, 0.4), seed=40 + ri * 7 + i, rough=0.08, segs=10, rings=6, sub=0)
            plates.append((x, y, z, size, th, par))
        ri += 1
        y += max(0.07, rad * 0.42)
    for k, (x, y, z, size, th, par) in enumerate(plates):
        # A conical spike rises from each plate, raking back.
        d = Vector((math.sin(th) * 1.1, 0.5, math.cos(th))).normalized()
        anat.spikes(f'plateSpike{k}', mat('matte', '#3e2818'), par, [(x * 1.03, y + size * 0.15, z + size * 0.2)], size * 1.5, size * 0.36, lean=tuple(d), seed=k, segs=5)
    # Head: heavy brow ridges, yellow eyes, teeth along the jaw, a jaw that opens.
    h = R['head']
    for sx in (-1, 1):
        lump(f'browRidge{sx}', 0.06, mat('matte', PLATE), h, at=(sx * 0.085, -0.7, 0.49), scale=(1.0, 1.6, 0.55), rot=(0, sx * 0.3, 0), seed=60 + (sx > 0), rough=0.1)
        sphere(f'eye{sx}', 0.034, mat('glow', '#ffd23a'), h, at=(sx * 0.115, -0.74, 0.44), scale=(1, 1.2, 0.85), segs=6, rings=4)
        sphere(f'pupil{sx}', 0.015, mat('matte', '#140c08'), h, at=(sx * 0.138, -0.75, 0.44), scale=(0.5, 1.2, 1.4), segs=6, rings=4)
        for i in range(5):
            lathe(f'tooth{sx}{i}', [(0.012, 0.0), (0.0, 0.035)], mat('matte', BONE), h, at=(sx * 0.085, -0.76 - i * 0.04, 0.315), rot=(math.pi, 0, 0), segs=5)
        sphere(f'nostril{sx}', 0.014, mat('matte', '#2a1e14'), h, at=(sx * 0.035, -0.975, 0.37), segs=6, rings=4)
    lump('jawSlab', 0.12, mat('matte', SCALE_L), R['jaw'], at=(0, -0.8, 0.29), scale=(0.85, 1.6, 0.35), seed=62, rough=0.05)
    lump('headPlate', 0.12, mat('matte', PLATE), h, at=(0, -0.62, 0.52), scale=(1.0, 1.1, 0.32), seed=63, rough=0.1)
    # Feet: broad pads with big curved claws.
    for k, (sx, hip, knee, foot) in legs.items():
        p = R[f'paw.{k}']
        lump(f'pad.{k}', 0.09, mat('matte', SCALE_G), p, at=(foot[0], foot[1] - 0.035, 0.035), scale=(1.2, 1.4, 0.45), seed=70 + ord(k[1]), rough=0.06)
        for c in range(4):
            a = -0.7 + c * 0.45
            cx = foot[0] + math.sin(a) * 0.08
            cy = foot[1] - 0.09 - math.cos(a) * 0.03
            curve_tube(f'claw.{k}{c}', [(cx, cy, 0.05), (cx + math.sin(a) * 0.02, cy - 0.06, 0.045), (cx + math.sin(a) * 0.03, cy - 0.1, 0.005)], 0.016, mat('matte', CLAW), p, taper=[1.0, 0.7, 0.2], segs=5)
    if saddled:
        _saddle(R)
    return R


def _saddle(R):
    b = R['body']
    team = mat('team')
    R.add('saddle', 'body', (0, -0.05, 0.8))
    sd = R['saddle']
    lathe('saddleSeat', [(0.0, 0.0), (0.17, 0.0), (0.19, 0.035), (0.16, 0.06), (0.0, 0.05)], mat('matte', LEATHER), sd, at=(0, -0.04, 0.79), scale=(1.0, 1.35, 1.0), segs=18, sub=1)
    box('cantle', (0.28, 0.05, 0.12), mat('matte', LEATHER_D), sd, at=(0, 0.17, 0.86), rot=(-0.3, 0, 0), bevel=0.02, sub=1)
    box('pommel', (0.13, 0.05, 0.09), mat('matte', LEATHER_D), sd, at=(0, -0.26, 0.85), rot=(0.3, 0, 0), bevel=0.02, sub=1)
    torus('ring', 0.05, 0.012, mat('gold', BRONZE), sd, at=(0, -0.29, 0.92), rot=(0, math.pi / 2, 0), segs=14, rsegs=4)
    # A saddle blanket over the plates, banners down both flanks, girth straps, stirrups.
    lathe('blanket', [(0.0, 0.0), (0.24, -0.02), (0.3, -0.09), (0.31, -0.16)], mat('matte', '#5a3a28'), sd, at=(0, -0.04, 0.8), scale=(1.0, 1.25, 1.0), segs=20, sub=1)
    for sx in (-1, 1):
        sheet(f'banner{sx}', 0.22, 0.34, team, sd, at=(sx * 0.33, -0.04, 0.72), rot=(0, 0, sx * math.pi / 2), bend=0.04, flare=0.1, cols=4, rows=6, thick=0.008, ragged=0.08, seed=20 + sx)
        tusk_mark(f'bannerMark{sx}', sd, (sx * 0.345, -0.04, 0.56), 0.12, rot=(0, 0, sx * math.pi / 2))
        for y in (-0.16, 0.1):
            curve_tube(f'girth{sx}{y}', [(sx * 0.2, y, 0.8), (sx * 0.36, y, 0.6), (sx * 0.38, y, 0.4), (sx * 0.3, y, 0.2), (0, y, 0.1)], 0.012, mat('matte', '#b08a52'), b)
        curve_tube(f'strap{sx}', [(sx * 0.17, -0.06, 0.8), (sx * 0.3, -0.06, 0.66), (sx * 0.36, -0.06, 0.42)], 0.01, mat('matte', LEATHER_D), sd)
        lathe(f'stirrup{sx}', [(0.045, 0.0), (0.05, 0.012), (0.045, 0.024)], mat('gold', BRONZE), sd, at=(sx * 0.37, -0.06, 0.4), rot=(0, sx * 0.4, 0), segs=12)
        curve_tube(f'rope{sx}', [(sx * 0.13, -0.22, 0.84), (sx * 0.26, -0.13, 0.78), (sx * 0.3, 0.06, 0.78), (sx * 0.2, 0.2, 0.84)], 0.012, mat('matte', '#b08a52'), sd)


def animate_lizard(R, rider=None):
    """Sprawling gait: diagonal pairs step together while the spine and tail swing side to side."""
    P = list(R.values()) + (list(rider.values()) if rider else [])
    rest = _rest(R)

    def r(n, f, dx=0.0, dy=0.0, dz=0.0):
        x, y, z = rest[n][0]
        key(R[n], f, rot=(x + dx, y + dy, z + dz))

    def at(n, f, dz=0.0):
        x, y, z = rest[n][1]
        key(R[n], f, loc=(x, y, z + dz))

    def leg(k, f, ph):
        # Lift and swing forward (sideways sprawl: the upper leg sweeps round), then push back planted.
        s = math.sin(ph)
        lift = max(0.0, math.cos(ph)) ** 1.5
        sx = 1 if k.endswith('L') else -1
        r(f'leg.{k}', f, dz=sx * -0.45 * s, dy=sx * -0.35 * lift)
        r(f'lower.{k}', f, dy=sx * 0.3 * lift)
        r(f'paw.{k}', f, dx=0.25 * s)

    def idle():
        for f, k in ((1, 0.0), (41, 1.0), (81, 0.0), (121, 1.0), (161, 0.0)):
            r('body', f, dx=0.015 * k)
            r('neck', f, dz=0.12 * math.sin(f * 0.05), dx=-0.04 * k)
            r('head', f, dz=0.1 * math.sin(f * 0.04 + 1), dx=0.03 * k)
            r('jaw', f, dx=0.04 * k)
            for i, t in enumerate(('tail1', 'tail2', 'tail3', 'tail4')):
                r(t, f, dz=0.1 * math.sin(f * 0.04 + i * 0.7))
    clip('idle', P, 161, idle)

    def walk():
        for i in range(0, 33, 4):
            f = 1 + i
            ph = 2 * math.pi * i / 32
            leg('FL', f, ph)
            leg('HR', f, ph)
            leg('FR', f, ph + math.pi)
            leg('HL', f, ph + math.pi)
            # The spine bends into an S: chest one way, hips the other, the tail whips after.
            sw = math.sin(ph)
            r('chest', f, dz=0.16 * sw)
            r('pelvis', f, dz=-0.16 * sw)
            r('neck', f, dz=-0.1 * sw)
            r('head', f, dz=-0.06 * sw)
            for j, t in enumerate(('tail1', 'tail2', 'tail3', 'tail4')):
                r(t, f, dz=0.18 * math.sin(ph - 0.9 - j * 0.6))
            r('body', f, dy=0.03 * sw)
            at('body', f, dz=0.012 * abs(math.cos(ph)))
    clip('walk', P, 33, walk)

    def bite():
        # Rear back and gather, lunge with the jaws wide, snap shut at 21, shake and settle.
        for f, w, h in ((1, 0, 0), (9, 0.7, 0), (15, 1, 0), (19, 0.2, 0.8), (21, 0, 1), (25, 0, 0.6), (30, 0, 0)):
            r('chest', f, dx=-0.12 * w + 0.1 * h)
            r('neck', f, dx=-0.25 * w + 0.2 * h, dz=0.1 * h)
            r('head', f, dx=-0.15 * w + 0.15 * h)
            r('jaw', f, dx=0.55 * w + 0.2 * (1 - h) * (1 if h > 0 else 0) - 0.05 * h)
            r('leg.FL', f, dy=-0.2 * w)
            r('leg.FR', f, dy=0.2 * w)
            for j, t in enumerate(('tail1', 'tail2', 'tail3')):
                r(t, f, dz=0.25 * w * (j + 1) / 3 - 0.2 * h)
            at('body', f, dz=0.03 * w - 0.02 * h)
    clip('attack', P, 30, bite)


# ---- the models -------------------------------------------------------------------------------


def boarguard():
    skinned()
    R = boar_folk('guard')
    animate_boar(R, 'thrust')
    return R


def lizardkeeper():
    skinned()
    R = boar_folk('keeper')
    animate_boar(R, 'hook', mount=True)
    return R


def tusksentinel():
    skinned()
    R = boar_folk('sentinel')
    animate_boar(R, 'thrust', brace=True)
    return R


def armoredlizard():
    skinned()
    L = armored_lizard(saddled=True)
    animate_lizard(L)
    return L


def lizardrider():
    """The Lizard Keeper astride the Armored Lizard: the same two models, the rider seated on the saddle."""
    from blib import world_pos
    skinned()
    L = armored_lizard(saddled=True)
    B = boar_folk('keeper')
    root = B['root']
    root.parent = L['saddle']
    # Hips on the seat: the rig's hips sit 0.42 above its root.
    root.location = Vector((0, -0.03, 0.86 - 0.42)) - world_pos(L['saddle'])
    animate_lizard(L, rider=B)
    animate_boar(B, 'hook', seated=True, walk_frames=33, idle_frames=161)
    return L
