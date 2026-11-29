"""The rest of the Myrclan (sheets 18 and 20), on the same kind of rig as the boar folk.

`biped()` grows a continuous body from species proportions (see SPECIES): the
rat-folk Scrap Scavenger, the lean digitigrade Gnoll, the squat Toad, the
pot-bellied Ogre and the bull-headed Minotaur. Heads, gear and clothing are
added per species. Pivot names match myr.animate_boar, which animates them all
with species-tuned gaits and attacks.

Quadrupeds: the Marsh Scout (a slim, frilled swamp lizard on the Armored
Lizard's rig, no armour) and the great boar the Boar Rider sits on.
"""
import math
from mathutils import Vector
from blib import mat, sphere, box, lathe, tube, extrude, torus, sheet, pivot, lump, curve_tube, key, clip, flesh, skinned
import anat
import myr as M

LEATHER, LEATHER_D, BRONZE, IRON, WOOD, BONE = M.LEATHER, M.LEATHER_D, M.BRONZE, M.IRON, M.WOOD, M.BONE

# Proportions per species (model units; the game scales each model to its height).
#   hip, chest, shoulder (z), sh_x, head (y, z), knee/ankle (z), radii, hunch (chest forward)
SPECIES = {
    'rat': dict(hip=0.3, belly=0.38, chest=0.47, sh=0.52, shx=0.13, head=(-0.16, 0.6), knee=0.17, ankle=0.06, leg_x=0.07,
                r_pelvis=(0.1, 0.09), r_belly=(0.12, 0.11), r_chest=(0.12, 0.1), r_thigh=0.05, r_shin=0.035, r_arm=0.035, r_fore=0.03,
                elbow=0.4, wrist=0.3, hunch=-0.07, digi=True),
    'gnoll': dict(hip=0.52, belly=0.66, chest=0.8, sh=0.9, shx=0.17, head=(-0.12, 1.02), knee=0.33, ankle=0.12, leg_x=0.08,
                  r_pelvis=(0.11, 0.09), r_belly=(0.1, 0.09), r_chest=(0.15, 0.11), r_thigh=0.065, r_shin=0.045, r_arm=0.045, r_fore=0.038,
                  elbow=0.68, wrist=0.5, hunch=-0.05, digi=True),
    'toad': dict(hip=0.22, belly=0.32, chest=0.42, sh=0.44, shx=0.2, head=(-0.06, 0.55), knee=0.12, ankle=0.04, leg_x=0.17,
                 r_pelvis=(0.2, 0.17), r_belly=(0.26, 0.22), r_chest=(0.23, 0.18), r_thigh=0.075, r_shin=0.05, r_arm=0.05, r_fore=0.042,
                 elbow=0.33, wrist=0.24, hunch=0.0, digi=False),
    'ogre': dict(hip=0.44, belly=0.58, chest=0.76, sh=0.86, shx=0.24, head=(-0.08, 0.98), knee=0.24, ankle=0.08, leg_x=0.13,
                 r_pelvis=(0.2, 0.17), r_belly=(0.27, 0.25), r_chest=(0.25, 0.19), r_thigh=0.11, r_shin=0.085, r_arm=0.09, r_fore=0.08,
                 elbow=0.64, wrist=0.44, hunch=-0.03, digi=False),
    'bull': dict(hip=0.5, belly=0.64, chest=0.82, sh=0.94, shx=0.24, head=(-0.12, 1.04), knee=0.29, ankle=0.1, leg_x=0.11,
                 r_pelvis=(0.15, 0.13), r_belly=(0.17, 0.15), r_chest=(0.24, 0.17), r_thigh=0.1, r_shin=0.07, r_arm=0.085, r_fore=0.07,
                 elbow=0.7, wrist=0.5, hunch=-0.02, digi=False),
}


def biped(sp, coat, tail=True):
    P = SPECIES[sp]
    R = M.Rig()
    hip, sh, shx = P['hip'], P['sh'], P['shx']
    hy, hz = P['head']
    cy = P['hunch']
    R.add('root', None, (0, 0, 0))
    R.add('hips', 'root', (0, 0, hip))
    R.add('spine', 'hips', (0, cy * 0.5, P['belly']))
    R.add('chest', 'spine', (0, cy, P['chest']))
    R.add('head', 'chest', (0, hy * 0.5, (sh + hz) / 2))
    R.add('jaw', 'head', (0, hy - 0.06, hz - 0.03))
    if tail:
        R.add('tail', 'hips', (0, 0.1, hip))
    knee_y = -0.05 if P['digi'] else -0.02
    ank_y = 0.05 if P['digi'] else 0.0
    for s, sx in (('R', -1), ('L', 1)):
        lx = P['leg_x'] * sx
        R.add(f'thigh.{s}', 'hips', (lx, 0, hip))
        R.add(f'shin.{s}', f'thigh.{s}', (lx, knee_y, P['knee']))
        R.add(f'foot.{s}', f'shin.{s}', (lx, ank_y, P['ankle']))
        R.add(f'upperarm.{s}', 'chest', (sx * shx, cy, sh))
        R.add(f'forearm.{s}', f'upperarm.{s}', (sx * shx * 1.12, cy - 0.02, P['elbow']))
        R.add(f'hand.{s}', f'forearm.{s}', (sx * shx * 1.16, cy - 0.06, P['wrist']))
    rp, rb, rc = P['r_pelvis'], P['r_belly'], P['r_chest']
    J = [(0, 0.0, hip + 0.02, *rp), (0, cy * 0.5 - 0.02, P['belly'], *rb), (0, cy, P['chest'], *rc), (0, cy + 0.01, sh, rc[0] * 0.75, rc[1] * 0.75)]
    E = [(0, 1), (1, 2), (2, 3)]
    for sx in (-1, 1):
        lx = P['leg_x'] * sx
        b = len(J)
        J += [(lx, 0.0, hip, P['r_thigh'], P['r_thigh']), (lx, knee_y, P['knee'], P['r_shin'], P['r_shin']), (lx, ank_y, P['ankle'], P['r_shin'] * 0.8, P['r_shin'] * 0.8)]
        E += [(0, b), (b, b + 1), (b + 1, b + 2)]
        if P['digi']:
            # A long foot: digitigrade animals walk on their toes.
            J.append((lx, -0.06, 0.03, P['r_shin'] * 0.7, P['r_shin'] * 0.7))
            E.append((b + 2, b + 3))
        a = len(J)
        J += [(sx * shx, cy, sh, P['r_arm'], P['r_arm']), (sx * shx * 1.12, cy - 0.02, P['elbow'], P['r_fore'], P['r_fore']), (sx * shx * 1.16, cy - 0.06, P['wrist'], P['r_fore'] * 0.9, P['r_fore'] * 0.9)]
        E += [(3, a), (a, a + 1), (a + 1, a + 2)]
    o = anat.body('body', J, E, mat('matte', coat), R['root'], sub=2)
    flesh(o, bones=['hips', 'spine', 'chest', 'thigh.R', 'shin.R', 'foot.R', 'thigh.L', 'shin.L', 'foot.L', 'upperarm.R', 'forearm.R', 'hand.R', 'upperarm.L', 'forearm.L', 'hand.L'])
    R.body = o
    return R, P


def hands(R, P, color, size=1.0):
    for s, sx in (('R', -1), ('L', 1)):
        hx, hy, hz = sx * P['shx'] * 1.16, P['hunch'] - 0.07, P['wrist'] - 0.02
        lump(f'hand.{s}', P['r_fore'] * 1.35 * size, mat('matte', color), R[f'hand.{s}'], at=(hx, hy, hz), scale=(1.0, 1.15, 1.1), seed=5 + (sx > 0), rough=0.05)


def held(R, P, name='weapon', side='R', tilt=0.12):
    sx = -1 if side == 'R' else 1
    at = (sx * P['shx'] * 1.16, P['hunch'] - 0.07, P['wrist'] - 0.02)
    w = R.add(name, f'hand.{side}', at)
    w.rotation_euler = (tilt, 0, 0)
    return w, at


def loincloth(R, P, w=0.15, h=0.2, y=None):
    hips = R['hips']
    yy = y if y is not None else -P['r_pelvis'][1] - 0.035
    sheet('loincloth', w, h, mat('team'), hips, at=(0, yy, P['hip'] + 0.04), bend=0.03, flare=0.15, cols=4, rows=5, thick=0.008, ragged=0.1, seed=9)
    M.tusk_mark('loinMark', hips, (0, yy - 0.012, P['hip'] - 0.03), w * 0.6)
    torus('belt', P['r_pelvis'][0] * 1.02, 0.018, mat('matte', LEATHER_D), hips, at=(0, 0, P['hip'] + 0.05), scale=(1, P['r_pelvis'][1] / P['r_pelvis'][0], 1.1), segs=20, rsegs=4)


# ---- Scrap Scavenger (worker) ---------------------------------------------------------------


def scavenger():
    skinned()
    R, P = biped('rat', '#7a5a48')
    o = R.body
    anat.ruffle(o, 0.006, scale=22, seed=2)
    h = R['head']
    hy, hz = P['head']
    # A pointed rat head with a pink nose, buck teeth, whiskers and huge round ears.
    lathe('skull', [(0.0, -0.06), (0.075, -0.04), (0.08, 0.02), (0.05, 0.07), (0.0, 0.08)], mat('matte', '#7a5a48'), h, at=(0, hy + 0.04, hz), scale=(1, 1.1, 0.9), segs=14, sub=1)
    lathe('snout', [(0.06, 0.0), (0.04, 0.07), (0.0, 0.12)], mat('matte', '#8a6a58'), h, at=(0, hy - 0.02, hz - 0.015), rot=(math.pi / 2 + 0.15, 0, 0), segs=12, sub=1)
    sphere('nose', 0.02, mat('matte', '#e08a90'), h, at=(0, hy - 0.14, hz - 0.03), segs=8, rings=6)
    box('teeth', (0.025, 0.01, 0.025), mat('matte', '#f2e6c8'), R['jaw'], at=(0, hy - 0.11, hz - 0.06), bevel=0.004)
    for sx in (-1, 1):
        lathe(f'ear{sx}', [(0.0, 0.0), (0.07, 0.0), (0.075, 0.01), (0.0, 0.016)], mat('matte', '#c08078'), h, at=(sx * 0.08, hy + 0.06, hz + 0.08), rot=(1.1, 0, sx * 0.5), scale=(1, 1.1, 1), segs=14, sub=1)
        sphere(f'eye{sx}', 0.016, mat('matte', '#140c08'), h, at=(sx * 0.045, hy - 0.04, hz + 0.025), segs=8, rings=6)
        for k in range(3):
            curve_tube(f'whisker{sx}{k}', [(sx * 0.025, hy - 0.12, hz - 0.03), (sx * 0.08, hy - 0.13, hz - 0.03 + (k - 1) * 0.015), (sx * 0.12, hy - 0.12, hz - 0.04 + (k - 1) * 0.03)], 0.002, mat('matte', '#e8dcc8'), h, segs=3)
    # The long bare tail, curling.
    curve_tube('tailRat', [(0, 0.08, 0.3), (0, 0.22, 0.22), (0.05, 0.36, 0.08), (0.12, 0.42, 0.02), (0.2, 0.38, 0.02)], 0.022, mat('matte', '#d69a90'), R['tail'], taper=[1.0, 0.8, 0.6, 0.4, 0.15])
    hands(R, P, '#d69a90')
    for s, sx in (('R', -1), ('L', 1)):
        for t in (-1, 0, 1):
            lathe(f'toe.{s}{t}', [(0.012, 0.0), (0.0, 0.05)], mat('matte', '#d69a90'), R[f'foot.{s}'], at=(sx * P['leg_x'] + t * 0.018, -0.08, 0.012), rot=(math.pi / 2 + 0.2, 0, 0), segs=5)
    # Patched tunic and the team loincloth.
    tunic = anat.shell(o, 'tunic', lambda p: 0.3 < p.z < 0.5 and abs(p.x) < 0.14, 0.008, mat('matte', '#7a6a48'))
    flesh(tunic, bones=['hips', 'spine', 'chest'])
    loincloth(R, P, 0.1, 0.14)
    box('satchel', (0.06, 0.04, 0.06), mat('matte', LEATHER), R['spine'], at=(0.12, -0.04, 0.32), bevel=0.012, sub=1)
    # The oversized basket on the back: scrap, cogs and the loads the game shows.
    ch = R['chest']
    lathe('basket', [(0.0, 0.0), (0.12, 0.0), (0.15, 0.22), (0.16, 0.26), (0.0, 0.24)], mat('matte', '#a07a42'), ch, at=(0, 0.17, 0.35), scale=(1, 0.8, 1), segs=14, sub=1)
    for k in range(4):
        torus(f'weave{k}', 0.125 + k * 0.01, 0.006, mat('matte', '#7a5a2a'), ch, at=(0, 0.17, 0.4 + k * 0.05), scale=(1, 0.8, 1), segs=16, rsegs=3)
    torus('cog', 0.05, 0.014, mat('metal', IRON), ch, at=(0.06, 0.2, 0.64), rot=(1.2, 0, 0.4), segs=10, rsegs=4)
    box('plank', (0.04, 0.02, 0.22), mat('matte', WOOD), ch, at=(-0.07, 0.18, 0.66), rot=(0.2, 0.3, 0), bevel=0.005)
    for sx in (-1, 1):
        curve_tube(f'strap{sx}', [(sx * 0.07, 0.08, 0.55), (sx * 0.08, -0.08, 0.5), (sx * 0.07, -0.09, 0.38), (sx * 0.07, 0.06, 0.33)], 0.008, mat('matte', LEATHER_D), ch)
    sk = R.add('sack', 'chest', (0, 0.2, 0.6))
    lump('sackBody', 0.08, mat('matte', '#b08a52'), sk, at=(0, 0.2, 0.62), scale=(1.1, 0.9, 1.0), seed=5, rough=0.06)
    for i in range(3):
        lump(f'nugget{i}', 0.025, mat('gold', '#ffd34a'), sk, at=(-0.03 + i * 0.03, 0.2, 0.69), seed=60 + i, rough=0.2, sub=0)
    for i in range(3):
        lg = R.add(f'log{i}', 'chest', (0, 0.2, 0.6 + i * 0.05))
        tube(f'logBody{i}', 0.03, 0.03, 0.26, mat('matte', '#8a5a32'), lg, at=(-0.13, 0.2, 0.6 + i * 0.055), rot=(0, math.pi / 2, 0), segs=8)
    # One tool pivot; the game shows the pick, axe or hammer head for the job.
    t, at = held(R, P, 'tool', 'R', tilt=0.3)
    tube('haft', 0.012, 0.013, 0.34, mat('matte', WOOD), t, at=(at[0], at[1], at[2] - 0.06), segs=6)
    top = (at[0], at[1], at[2] + 0.27)
    pk = R.add('pick', 'tool', top)
    lathe('pickHead', [(0.0, -0.11), (0.016, -0.07), (0.024, 0.0), (0.016, 0.07), (0.0, 0.11)], mat('metal', '#8a9098'), pk, at=top, rot=(math.pi / 2, 0, 0), segs=6, sub=1)
    ax = R.add('axe', 'tool', top)
    extrude('axeHead', [(0.0, -0.02), (0.08, -0.05), (0.09, 0.0), (0.08, 0.05), (0.0, 0.02)], 0.016, mat('metal', '#a8b0b8'), ax, at=top, rot=(0, -math.pi / 2, math.pi / 2), bevel=0.004)
    hm = R.add('hammer', 'tool', top)
    box('hammerHead', (0.11, 0.05, 0.05), mat('metal', '#6e737c'), hm, at=top, bevel=0.01)
    M.animate_boar(R, 'smash', work=True, gait=1.2)
    return R


# ---- Gnoll Hunter / Huntmaster -------------------------------------------------------------


def _gnoll(hero=False):
    R, P = biped('gnoll', '#c9a064')
    o = R.body
    # Spots: dark blotches over the coat.
    import random
    rnd = random.Random(7)
    for i in range(26):
        z = rnd.uniform(0.25, 0.9)
        a = rnd.uniform(0, 2 * math.pi)
        rad = 0.11 if z > 0.6 else 0.07
        sphere(f'spot{i}', 0.022, mat('matte', '#5a3a1e'), R['spine'] if z < 0.75 else R['chest'], at=(math.cos(a) * rad, math.sin(a) * rad * 0.85 - 0.02, z), scale=(1, 0.35, 1.2), segs=6, rings=4)
    h = R['head']
    hy, hz = P['head']
    # A hyena head: heavy brow, long dark muzzle, round ears, grinning teeth.
    lathe('skull', [(0.0, -0.06), (0.08, -0.05), (0.085, 0.02), (0.06, 0.07), (0.0, 0.085)], mat('matte', '#c9a064'), h, at=(0, hy + 0.02, hz), scale=(1, 1.15, 0.95), segs=14, sub=1)
    lathe('muzzle', [(0.06, 0.0), (0.05, 0.08), (0.03, 0.15), (0.0, 0.17)], mat('matte', '#3a2a1e'), h, at=(0, hy - 0.04, hz - 0.03), rot=(math.pi / 2 + 0.12, 0, 0), scale=(1, 1, 0.85), segs=12, sub=1)
    sphere('nose', 0.02, mat('matte', '#140c08'), h, at=(0, hy - 0.21, hz - 0.04), segs=8, rings=6)
    for i in range(5):
        lathe(f'fang{i}', [(0.007, 0.0), (0.0, 0.024)], mat('matte', '#f2e6c8'), R['jaw'], at=((i - 2) * 0.018, hy - 0.13 + abs(i - 2) * 0.02, hz - 0.085), segs=4)
    for sx in (-1, 1):
        lathe(f'ear{sx}', [(0.0, 0.0), (0.045, 0.0), (0.045, 0.04), (0.0, 0.07)], mat('matte', '#5a3a1e'), h, at=(sx * 0.06, hy + 0.06, hz + 0.07), rot=(-0.3, sx * 0.5, 0), scale=(1, 0.4, 1), segs=10, sub=1)
        sphere(f'eye{sx}', 0.014, mat('glow', '#ffb02a'), h, at=(sx * 0.05, hy - 0.05, hz + 0.03), segs=8, rings=6)
    # A spiky mane down the neck and back (red-orange for the Huntmaster).
    mane = '#c8502a' if hero else '#4a301a'
    pts = [(0, hy + 0.04 + t * 0.2, hz + 0.06 - t * 0.35) for t in [i / 9 for i in range(10)]]
    anat.spikes('mane', mat('matte', mane), R['chest'], pts, (lambda i: 0.12 - i * 0.006) if hero else 0.07, 0.025, lean=lambda i: (0.3 * math.sin(i * 2.1), 0.8, 0.7), seed=3)
    if hero:
        for i in range(6):
            curve_tube(f'dread{i}', [((i - 2.5) * 0.02, hy + 0.06, hz + 0.06), ((i - 2.5) * 0.04, hy + 0.14, hz - 0.04), ((i - 2.5) * 0.05, hy + 0.16, hz - 0.18)], 0.012, mat('matte', mane), h, taper=[1, 0.9, 0.5])
    curve_tube('gnollTail', [(0, 0.08, 0.5), (0, 0.16, 0.44), (0, 0.2, 0.34)], 0.03, mat('matte', '#5a3a1e'), R['tail'], taper=[1, 1.2, 0.6])
    hands(R, P, '#3a2a1e')
    for s, sx in (('R', -1), ('L', 1)):
        for t in (-1, 0, 1):
            lathe(f'claw.{s}{t}', [(0.01, 0.0), (0.0, 0.04)], mat('matte', '#2a2018'), R[f'foot.{s}'], at=(sx * P['leg_x'] + t * 0.02, -0.1, 0.012), rot=(math.pi / 2 + 0.3, 0, 0), segs=5)
    # Ragged team loincloth and wraps, a strap with a paw medallion, a quiver of javelins.
    loincloth(R, P, 0.13, 0.22)
    sheet('wrapTorso', 0.18, 0.12, mat('team'), R['chest'], at=(0, -0.11, 0.86), bend=0.05, flare=0.1, cols=4, rows=3, thick=0.006, ragged=0.12, seed=12)
    box('chestStrap', (0.025, 0.012, 0.42), mat('matte', LEATHER_D), R['chest'], at=(0, -0.105, 0.75), rot=(0, 0.6, 0), bevel=0.003)
    lathe('medallion', [(0.0, 0.0), (0.03, 0.0), (0.03, 0.008), (0.0, 0.01)], mat('gold', BRONZE), R['chest'], at=(0.03, -0.12, 0.78), rot=(math.pi / 2, 0, 0), segs=12)
    for sx in (-1, 1):
        for k in range(2):
            torus(f'legWrap{sx}{k}', P['r_shin'] * 1.1, 0.008, mat('matte', LEATHER), R[f'shin.{"L" if sx > 0 else "R"}'], at=(sx * P['leg_x'], -0.02, 0.18 + k * 0.06), segs=10, rsegs=3)
    lathe('quiver', [(0.0, 0.0), (0.04, 0.0), (0.045, 0.3), (0.0, 0.3)], mat('matte', LEATHER), R['chest'], at=(-0.06, 0.12, 0.6), rot=(-0.25, -0.4, 0), segs=10, sub=1)
    for i in range(4):
        tube(f'qJav{i}', 0.006, 0.006, 0.42, mat('matte', WOOD), R['chest'], at=(-0.08 + i * 0.015, 0.16, 0.62), rot=(-0.25, -0.4, 0), segs=4)
        lathe(f'qTip{i}', [(0.014, 0.0), (0.0, 0.06)], mat('metal', '#9aa1aa'), R['chest'], at=(-0.13 + i * 0.015, 0.25, 1.0), rot=(-0.25, -0.4, 0), segs=4)
    if hero:
        sheet('cape', 0.24, 0.36, mat('team'), R['chest'], at=(0, 0.1, 0.9), bend=0.06, flare=0.4, cols=6, rows=6, thick=0.008, ragged=0.18, seed=13)
        curve_tube('rope', [(0.12, -0.04, 0.5), (0.16, -0.08, 0.45), (0.16, 0.0, 0.42), (0.12, 0.04, 0.48)], 0.012, mat('matte', '#b08a52'), R['spine'])
    # The javelin (hero: a barbed spear) in the right hand.
    w, at = held(R, P, 'weapon', 'R', tilt=0.15)
    L = 0.95 if hero else 0.75
    tube('haft', 0.011, 0.012, L, mat('matte', WOOD), w, at=(at[0], at[1], at[2] - 0.25), segs=6)
    lathe('head', [(0.0, 0.0), (0.024, 0.04), (0.014, 0.1), (0.0, 0.15)], mat('metal', '#9aa1aa'), w, at=(at[0], at[1], at[2] + L - 0.25), segs=6)
    if hero:
        for k in range(2):
            lathe(f'barb{k}', [(0.008, 0.0), (0.0, 0.05)], mat('metal', '#9aa1aa'), w, at=(at[0], at[1], at[2] + L - 0.22 + k * 0.05), rot=(0.8 * (1 if k else -1), 0, 0), segs=4)
        sheet('spearRag', 0.03, 0.16, mat('team'), w, at=(at[0], at[1] - 0.015, at[2] + L - 0.3), cols=2, rows=4, thick=0.004, ragged=0.15, seed=14)
    return R


def gnoll():
    skinned()
    R = _gnoll()
    M.animate_boar(R, 'throw', gait=1.25)
    return R


def huntmaster():
    skinned()
    R = _gnoll(hero=True)
    M.animate_boar(R, 'throw', cast=True, gait=1.25)
    return R


# ---- Toad Shaman / Marsh Oracle ---------------------------------------------------------


def _toad(hero=False):
    R, P = biped('toad', '#7d9a46', tail=False)
    o = R.body
    anat.ruffle(o, 0.014, scale=11, seed=4)
    # Pale belly and a throat sac; warts.
    belly = anat.shell(o, 'belly', lambda p: p.y < -0.1 and p.z < 0.5 and abs(p.x) < 0.2, 0.004, mat('matte', '#e2d6a0'))
    flesh(belly, bones=['hips', 'spine', 'chest'])
    import random
    rnd = random.Random(9)
    for i in range(18):
        a = rnd.uniform(0.3, math.pi - 0.3)
        z = rnd.uniform(0.25, 0.5)
        sphere(f'wart{i}', rnd.uniform(0.012, 0.022), mat('matte', '#5a7430'), R['spine'], at=(math.cos(a) * 0.22, math.sin(a) * 0.19, z), segs=6, rings=4)
    h = R['head']
    hy, hz = P['head']
    # A broad flat toad head merged into the shoulders: wide mouth, bulging golden eyes.
    lump('headMass', 0.17, mat('matte', '#7d9a46'), h, at=(0, hy, hz), scale=(1.35, 1.1, 0.7), seed=3, rough=0.04)
    lump('throat', 0.11, mat('matte', '#e8dca8'), R['jaw'], at=(0, hy - 0.06, hz - 0.1), scale=(1.2, 1.0, 0.75), seed=4, rough=0.03)
    curve_tube('mouth', [(-0.17, hy - 0.11, hz - 0.03), (-0.08, hy - 0.17, hz - 0.05), (0.08, hy - 0.17, hz - 0.05), (0.17, hy - 0.11, hz - 0.03)], 0.008, mat('matte', '#3a2a1e'), h, segs=4)
    for sx in (-1, 1):
        sphere(f'eyeBulge{sx}', 0.055, mat('matte', '#7d9a46'), h, at=(sx * 0.1, hy - 0.06, hz + 0.08), segs=10, rings=8)
        sphere(f'eye{sx}', 0.04, mat('glow', '#e8b030'), h, at=(sx * 0.11, hy - 0.09, hz + 0.09), segs=10, rings=8)
        box(f'pupil{sx}', (0.045, 0.01, 0.012), mat('matte', '#140c08'), h, at=(sx * 0.115, hy - 0.128, hz + 0.09), bevel=0.004)
        box(f'lid{sx}', (0.09, 0.05, 0.02), mat('matte', '#5a7430'), h, at=(sx * 0.11, hy - 0.08, hz + 0.125), rot=(0.35, 0, 0), bevel=0.012, sub=1)
    hands(R, P, '#7d9a46', 1.1)
    for s, sx in (('R', -1), ('L', 1)):
        for t in (-1, 0, 1):
            lump(f'toe.{s}{t}', 0.025, mat('matte', '#6a8a3a'), R[f'foot.{s}'], at=(sx * P['leg_x'] + t * 0.04, -0.09, 0.015), scale=(0.8, 1.6, 0.5), seed=20 + t, rough=0.05)
    # Ragged team robe and hood, a bone necklace, gourds and a ritual bowl.
    robe = anat.shell(o, 'robe', lambda p: 0.24 < p.z < 0.46 and p.y > -0.08, 0.01, mat('team'))
    flesh(robe, bones=['hips', 'spine', 'chest'])
    sheet('robeBack', 0.4, 0.3, mat('team'), R['chest'], at=(0, 0.16, 0.5), bend=0.08, flare=0.3, cols=6, rows=5, thick=0.01, ragged=0.15, seed=11)
    lump('moss', 0.12, mat('matte', '#4c7424'), R['chest'], at=(0, 0.1, 0.52), scale=(1.6, 1.2, 0.45), seed=12, rough=0.3)
    for i in range(7):
        a = -math.pi / 2 + (i - 3) * 0.3
        lathe(f'boneBead{i}', [(0.012, 0.0), (0.0, 0.045)], mat('matte', BONE), R['chest'], at=(math.cos(a) * 0.19, math.sin(a) * 0.16, 0.42), rot=(math.pi - 0.2, 0, 0), segs=5)
    for i, (x, c) in enumerate(((0.2, '#c08040'), (-0.2, '#a06a32'))):
        lathe(f'gourd{i}', [(0.0, 0.0), (0.035, 0.01), (0.04, 0.05), (0.022, 0.08), (0.012, 0.1), (0.0, 0.11)], mat('matte', c), R['spine'], at=(x, -0.05, 0.16), segs=10, sub=1)
    bw = R.add('bowl', 'hand.L', (P['shx'] * 1.16, P['hunch'] - 0.07, P['wrist'] + 0.02))
    lathe('bowlBody', [(0.0, 0.0), (0.06, 0.005), (0.08, 0.04), (0.075, 0.045), (0.0, 0.02)], mat('matte', '#8a7a5a'), bw, at=(P['shx'] * 1.16 + 0.02, -0.12, P['wrist'] + 0.03), segs=14, sub=1)
    lump('bowlGlow', 0.05, mat('glow', '#7dff9a' if hero else '#a8ff5a'), bw, at=(P['shx'] * 1.16 + 0.02, -0.12, P['wrist'] + 0.07), scale=(1.2, 1.2, 0.45), seed=13, rough=0.3)
    # The reed (or antler) staff with hanging charms.
    w, at = held(R, P, 'weapon', 'R', tilt=0.1)
    tube('staff', 0.014, 0.016, 0.85 if hero else 0.72, mat('matte', '#8a6a3a'), w, at=(at[0], at[1], at[2] - 0.2), segs=6)
    top = at[2] + (0.65 if hero else 0.52)
    if hero:
        for sx in (-1, 1):
            curve_tube(f'antler{sx}', [(at[0], at[1], top), (at[0] + sx * 0.06, at[1], top + 0.08), (at[0] + sx * 0.09, at[1], top + 0.18), (at[0] + sx * 0.06, at[1], top + 0.24)], 0.012, mat('matte', '#c8b088'), w, taper=[1, 0.8, 0.6, 0.3])
            curve_tube(f'tine{sx}', [(at[0] + sx * 0.07, at[1], top + 0.11), (at[0] + sx * 0.13, at[1], top + 0.16)], 0.008, mat('matte', '#c8b088'), w, taper=[1, 0.3])
        for i in range(4):
            curve_tube(f'mossHang{i}', [(at[0] + (i - 1.5) * 0.03, at[1], top), (at[0] + (i - 1.5) * 0.035, at[1] - 0.01, top - 0.15 - i * 0.03)], 0.007, mat('matte', '#6a8a3a'), w, taper=[1, 0.4])
        for i in range(4):
            lathe(f'mush{i}', [(0.0, 0.0), (0.04, 0.0), (0.03, 0.02), (0.0, 0.03)], mat('glow', '#a08aff'), R['chest'], at=(-0.12 + i * 0.07, 0.12, 0.6 + (i % 2) * 0.02), segs=8)
    else:
        for i in range(3):
            curve_tube(f'reed{i}', [(at[0], at[1], top), (at[0] + (i - 1) * 0.04, at[1], top + 0.1 + i * 0.03)], 0.006, mat('matte', '#c8a85a'), w, taper=[1, 0.4])
            lathe(f'cattail{i}', [(0.0, 0.0), (0.014, 0.01), (0.014, 0.05), (0.0, 0.06)], mat('matte', '#6a3a1e'), w, at=(at[0] + (i - 1) * 0.04, at[1], top + 0.1 + i * 0.03), segs=6)
    for i in range(3):
        lathe(f'charm{i}', [(0.012, 0.0), (0.0, 0.04)], mat('matte', BONE), w, at=(at[0] + 0.02, at[1], top - 0.06 - i * 0.04), rot=(math.pi, 0, 0), segs=5)
    return R


def toadshaman():
    skinned()
    R = _toad()
    M.animate_boar(R, 'staff', cast=True, gait=0.8)
    return R


def oracle():
    skinned()
    R = _toad(hero=True)
    M.animate_boar(R, 'staff', cast=True, gait=0.8)
    return R


# ---- Boulder Ogre -------------------------------------------------------------------------


def ogre():
    skinned()
    R, P = biped('ogre', '#b08a9a', tail=False)
    o = R.body
    anat.ruffle(o, 0.01, scale=9, seed=6)
    import random
    rnd = random.Random(5)
    for i in range(22):
        a = rnd.uniform(0, 2 * math.pi)
        z = rnd.uniform(0.45, 0.95)
        rad = 0.26 if z < 0.75 else 0.22
        sphere(f'blotch{i}', rnd.uniform(0.02, 0.04), mat('matte', '#8a6878'), R['spine'] if z < 0.7 else R['chest'], at=(math.cos(a) * rad, math.sin(a) * rad * 0.9, z), scale=(1, 0.3, 1), segs=6, rings=4)
    belly = anat.shell(o, 'belly', lambda p: p.y < -0.14 and 0.45 < p.z < 0.75 and abs(p.x) < 0.2, 0.004, mat('matte', '#d8b0a8'))
    flesh(belly, bones=['hips', 'spine', 'chest'])
    h = R['head']
    hy, hz = P['head']
    # A small head sunk between the shoulders: heavy jaw, underbite tusks, tiny dented helm.
    lump('skull', 0.1, mat('matte', '#b08a9a'), h, at=(0, hy, hz), scale=(1.0, 1.0, 1.0), seed=2, rough=0.04)
    lump('jawBlock', 0.09, mat('matte', '#b08a9a'), R['jaw'], at=(0, hy - 0.05, hz - 0.07), scale=(1.3, 1.0, 0.7), seed=3, rough=0.04)
    for sx in (-1, 1):
        lathe(f'tusk{sx}', [(0.016, 0.0), (0.0, 0.06)], mat('matte', '#f2e6c8'), R['jaw'], at=(sx * 0.05, hy - 0.12, hz - 0.05), segs=5)
        sphere(f'eye{sx}', 0.014, mat('matte', '#140c08'), h, at=(sx * 0.04, hy - 0.09, hz + 0.02), segs=6, rings=4)
        lathe(f'ear{sx}', [(0.03, 0.0), (0.0, 0.06)], mat('matte', '#b08a9a'), h, at=(sx * 0.1, hy, hz + 0.01), rot=(0, sx * 1.3, 0), scale=(1, 0.5, 1), segs=6)
    lathe('helm', [(0.0, 0.0), (0.09, 0.0), (0.085, 0.04), (0.05, 0.08), (0.0, 0.09)], mat('metal', IRON), h, at=(0, hy + 0.01, hz + 0.05), segs=12, sub=1)
    lathe('helmSpike', [(0.014, 0.0), (0.0, 0.05)], mat('metal', IRON), h, at=(0, hy + 0.01, hz + 0.14), segs=5)
    hands(R, P, '#b08a9a', 1.15)
    # Loincloth, a tooth necklace, the rope net of boulders on its back, a boulder in hand.
    loincloth(R, P, 0.22, 0.24)
    for i in range(9):
        a = -math.pi / 2 + (i - 4) * 0.22
        lathe(f'tooth{i}', [(0.014, 0.0), (0.0, 0.05)], mat('matte', BONE), R['chest'], at=(math.cos(a) * 0.2, math.sin(a) * 0.16, 0.82), rot=(math.pi - 0.3, 0, 0), segs=5)
    ch = R['chest']
    for i, (x, y, z, r) in enumerate(((0.0, 0.26, 0.86, 0.13), (-0.14, 0.24, 0.76, 0.11), (0.14, 0.25, 0.75, 0.115), (0.0, 0.27, 0.66, 0.1), (-0.08, 0.3, 1.0, 0.09), (0.1, 0.28, 0.98, 0.095))):
        lump(f'stone{i}', r, mat('matte', '#8a8478'), ch, at=(x, y, z), seed=40 + i, rough=0.3, sub=0)
    for k in range(4):
        curve_tube(f'net{k}', [(-0.22, 0.2, 0.6 + k * 0.12), (0.0, 0.42, 0.62 + k * 0.12), (0.22, 0.2, 0.6 + k * 0.12)], 0.008, mat('matte', '#b08a52'), ch)
    for sx in (-1, 1):
        curve_tube(f'netStrap{sx}', [(sx * 0.15, 0.18, 1.0), (sx * 0.2, -0.12, 0.9), (sx * 0.18, -0.2, 0.7), (sx * 0.18, 0.1, 0.6)], 0.014, mat('matte', '#b08a52'), ch)
    w, at = held(R, P, 'weapon', 'R', tilt=0.0)
    lump('heldStone', 0.12, mat('matte', '#8a8478'), w, at=(at[0], at[1] - 0.04, at[2] + 0.04), seed=50, rough=0.3, sub=0)
    M.animate_boar(R, 'throw', gait=0.8)
    return R


# ---- Minotaur ------------------------------------------------------------------------------


def minotaur():
    skinned()
    R, P = biped('bull', '#7a4a30')
    o = R.body
    anat.ruffle(o, 0.012, scale=12, seed=8)
    chest = anat.shell(o, 'chestFur', lambda p: p.z > 0.82 and p.y > -0.2, 0.01, mat('matte', '#4e2e1c'))
    flesh(chest, bones=['chest', 'upperarm.R', 'upperarm.L'])
    h = R['head']
    hy, hz = P['head']
    # A bull head: a broad brow, a long muzzle with a nose ring, horns sweeping out and up.
    lump('skull', 0.12, mat('matte', '#6a3e28'), h, at=(0, hy, hz), scale=(1.1, 1.05, 1.0), seed=2, rough=0.05)
    lathe('muzzle', [(0.085, 0.0), (0.075, 0.08), (0.06, 0.13), (0.0, 0.15)], mat('matte', '#8a5a40'), h, at=(0, hy - 0.06, hz - 0.05), rot=(math.pi / 2 + 0.35, 0, 0), scale=(1.1, 1, 0.9), segs=12, sub=1)
    torus('noseRing', 0.025, 0.006, mat('gold', BRONZE), h, at=(0, hy - 0.2, hz - 0.13), rot=(0, math.pi / 2, 0), segs=10, rsegs=3)
    lump('forelock', 0.07, mat('matte', '#3a2214'), h, at=(0, hy - 0.02, hz + 0.11), scale=(1.4, 1, 0.6), seed=4, rough=0.3)
    for sx in (-1, 1):
        curve_tube(f'horn{sx}', [(sx * 0.09, hy + 0.02, hz + 0.08), (sx * 0.2, hy + 0.0, hz + 0.1), (sx * 0.28, hy - 0.04, hz + 0.18), (sx * 0.28, hy - 0.06, hz + 0.28)], 0.032, mat('matte', '#e8dcc0'), h, taper=[1.0, 0.8, 0.5, 0.15])
        torus(f'hornBand{sx}', 0.03, 0.007, mat('gold', BRONZE), h, at=(sx * 0.16, hy + 0.01, hz + 0.095), rot=(0, math.pi / 2, 0), segs=10, rsegs=3)
        sphere(f'eye{sx}', 0.016, mat('glow', '#ff6a2a'), h, at=(sx * 0.07, hy - 0.1, hz + 0.04), segs=6, rings=4)
        lathe(f'ear{sx}', [(0.03, 0.0), (0.0, 0.08)], mat('matte', '#6a3e28'), h, at=(sx * 0.13, hy + 0.02, hz + 0.04), rot=(0, sx * 1.4, 0), scale=(1, 0.5, 1), segs=6)
    hands(R, P, '#3a2214', 1.1)
    for s, sx in (('R', -1), ('L', 1)):
        for t in (-1, 1):
            lathe(f'hoof.{s}{t}', [(0.0, 0.0), (0.045, 0.0), (0.04, 0.06), (0.0, 0.07)], mat('matte', '#1e1612'), R[f'foot.{s}'], at=(sx * P['leg_x'] + t * 0.032, -0.03, 0.0), scale=(1, 1.3, 1), segs=8)
    # Iron-studded harness, a fur kilt and the team loincloth, bronze pauldron.
    for sx in (-1, 1):
        box(f'harness{sx}', (0.04, 0.014, 0.5), mat('matte', LEATHER_D), R['chest'], at=(0, -0.17, 0.82), rot=(0, sx * 0.6, 0), bevel=0.004)
    box('harnessPlate', (0.08, 0.02, 0.08), mat('metal', IRON), R['chest'], at=(0, -0.18, 0.82), rot=(0, 0, math.pi / 4), bevel=0.01)
    loincloth(R, P, 0.18, 0.26)
    lathe('kilt', [(P['r_pelvis'][0] * 1.15, 0.0), (P['r_pelvis'][0] * 1.3, -0.14)], mat('matte', '#5a3a28'), R['hips'], at=(0, 0, P['hip'] + 0.03), scale=(1, 0.9, 1), segs=16, sub=1)
    lathe('pauldron', [(0.0, 0.08), (0.08, 0.07), (0.13, 0.02), (0.14, -0.04)], mat('gold', BRONZE), R['upperarm.L'], at=(P['shx'] + 0.02, 0, P['sh'] + 0.02), rot=(0, 0.5, 0), segs=14, sub=1)
    # The great two-handed axe.
    w, at = held(R, P, 'weapon', 'R', tilt=0.35)
    tube('haft', 0.02, 0.022, 1.0, mat('matte', WOOD), w, at=(at[0], at[1], at[2] - 0.3), segs=8)
    for i, z in enumerate((-0.25, 0.0, 0.5)):
        torus(f'wrap{i}', 0.025, 0.008, mat('matte', LEATHER_D), w, at=(at[0], at[1], at[2] + z), segs=8, rsegs=3)
    top = at[2] + 0.6
    blade = [(0.0, -0.06), (0.16, -0.14), (0.26, -0.06), (0.28, 0.06), (0.2, 0.16), (0.0, 0.08)]
    extrude('axeBlade', blade, 0.026, mat('metal', '#9da3aa'), w, at=(at[0], at[1], top), rot=(0, 0, -math.pi / 2), bevel=0.006)
    extrude('axeBack', [(0.0, -0.04), (-0.1, -0.02), (-0.12, 0.02), (0.0, 0.04)], 0.024, mat('metal', '#8a9098'), w, at=(at[0], at[1], top), rot=(0, 0, -math.pi / 2), bevel=0.005)
    M.animate_boar(R, 'smash', gait=0.9)
    return R


# ---- quadrupeds ----------------------------------------------------------------------------


def marshscout():
    """A slim, quick swamp lizard: no armour, a dorsal frill and head fins, a saddlebag."""
    skinned()
    R = M.Rig()
    R.add('root', None, (0, 0, 0))
    R.add('body', 'root', (0, 0.02, 0.26))
    R.add('chest', 'body', (0, -0.16, 0.27))
    R.add('neck', 'chest', (0, -0.3, 0.32))
    R.add('head', 'neck', (0, -0.42, 0.38))
    R.add('jaw', 'head', (0, -0.45, 0.35))
    R.add('pelvis', 'body', (0, 0.18, 0.26))
    R.add('tail1', 'pelvis', (0, 0.32, 0.25))
    R.add('tail2', 'tail1', (0, 0.5, 0.22))
    R.add('tail3', 'tail2', (0, 0.68, 0.2))
    R.add('tail4', 'tail3', (0, 0.86, 0.2))
    legs = {}
    for k, (sx, y, par) in {'FL': (1, -0.16, 'chest'), 'FR': (-1, -0.16, 'chest'), 'HL': (1, 0.18, 'pelvis'), 'HR': (-1, 0.18, 'pelvis')}.items():
        hip = (sx * 0.1, y, 0.25)
        knee = (sx * 0.2, y + 0.02, 0.16)
        foot = (sx * 0.2, y - 0.02, 0.03)
        R.add(f'leg.{k}', par, hip)
        R.add(f'lower.{k}', f'leg.{k}', knee)
        R.add(f'paw.{k}', f'lower.{k}', foot)
        legs[k] = (sx, hip, knee, foot)
    J = [(0, -0.16, 0.27, 0.1, 0.09), (0, 0.02, 0.26, 0.11, 0.1), (0, 0.18, 0.26, 0.09, 0.08), (0, -0.3, 0.32, 0.06, 0.06), (0, -0.42, 0.38, 0.065, 0.07),
         (0, -0.52, 0.36, 0.045, 0.04), (0, -0.6, 0.35, 0.03, 0.025), (0, 0.32, 0.25, 0.06, 0.06), (0, 0.5, 0.22, 0.04, 0.04), (0, 0.68, 0.2, 0.025, 0.025), (0, 0.9, 0.22, 0.012, 0.012)]
    E = [(0, 1), (1, 2), (0, 3), (3, 4), (4, 5), (5, 6), (2, 7), (7, 8), (8, 9), (9, 10)]
    for k, (sx, hip, knee, foot) in legs.items():
        b = len(J)
        J += [(*hip, 0.04, 0.04), (*knee, 0.03, 0.03), (foot[0], foot[1], 0.03, 0.025, 0.025)]
        E += [(0 if k[0] == 'F' else 2, b), (b, b + 1), (b + 1, b + 2)]
    o = anat.body('body', J, E, mat('matte', '#5aa05a'), R['root'], sub=2)
    bones = ['body', 'chest', 'neck', 'head', 'pelvis', 'tail1', 'tail2', 'tail3', 'tail4'] + [f'{a}.{k}' for k in legs for a in ('leg', 'lower', 'paw')]
    flesh(o, bones=bones)
    under = anat.shell(o, 'belly', lambda p: p.z < 0.24 and abs(p.x) < 0.09, 0.003, mat('matte', '#d8d080'))
    flesh(under, bones=bones)
    # Blue-green speckles down the back, an orange dorsal frill, head fins, big yellow eyes.
    for i in range(14):
        t = i / 13
        sphere(f'speck{i}', 0.012, mat('matte', '#2a7a8a'), R['body'] if t < 0.6 else R['tail1'], at=((i % 2 - 0.5) * 0.08, -0.15 + t * 0.6, 0.35 - t * 0.08), scale=(1, 1.3, 0.4), segs=6, rings=4)
    for i in range(9):
        t = i / 8
        y = -0.26 + t * 0.6
        extrude(f'frill{i}', [(0.0, 0.0), (0.03, 0.0), (0.0, 0.06 + 0.03 * math.sin(t * math.pi))], 0.006, mat('matte', '#e07a3a'), R['chest'] if y < -0.05 else R['body'] if y < 0.2 else R['pelvis'],
                at=(0, y, 0.34 - t * 0.04 + 0.02), rot=(0, 0, math.pi / 2), bevel=0.001)
    h = R['head']
    for sx in (-1, 1):
        extrude(f'fin{sx}', [(0.0, 0.0), (0.09, 0.04), (0.08, 0.1), (0.0, 0.05)], 0.004, mat('matte', '#e07a3a'), h, at=(sx * 0.06, -0.38, 0.42), rot=(0.3, sx * 0.5, sx * -0.6), bevel=0.001)
        sphere(f'eye{sx}', 0.026, mat('glow', '#ffd23a'), h, at=(sx * 0.05, -0.47, 0.42), segs=8, rings=6)
        sphere(f'pupil{sx}', 0.012, mat('matte', '#140c08'), h, at=(sx * 0.068, -0.48, 0.42), scale=(0.5, 1, 1.4), segs=6, rings=4)
    for k, (sx, hip, knee, foot) in legs.items():
        for c in range(3):
            a = -0.5 + c * 0.5
            curve_tube(f'toe.{k}{c}', [(foot[0], foot[1] - 0.01, 0.015), (foot[0] + math.sin(a) * 0.04, foot[1] - 0.05, 0.008)], 0.008, mat('matte', '#4a8a4a'), R[f'paw.{k}'], taper=[1, 0.4], segs=4)
    # A small saddlebag and a team scarf.
    box('bag', (0.16, 0.08, 0.06), mat('matte', LEATHER), R['body'], at=(0, 0.0, 0.36), bevel=0.02, sub=1)
    for sx in (-1, 1):
        box(f'pouch{sx}', (0.03, 0.08, 0.07), mat('matte', LEATHER_D), R['body'], at=(sx * 0.1, 0.0, 0.3), bevel=0.012, sub=1)
    torus('scarf', 0.065, 0.016, mat('team'), R['neck'], at=(0, -0.3, 0.32), rot=(1.2, 0, 0), segs=14, rsegs=4)
    sheet('scarfTail', 0.04, 0.1, mat('team'), R['neck'], at=(0.02, -0.28, 0.3), cols=2, rows=3, thick=0.004, ragged=0.15, seed=5)
    M.animate_lizard(R)
    return R


def boar_beast():
    """The great war boar a Boar Rider sits on: humped shoulders, bristles, long tusks."""
    R = M.Rig()
    R.add('root', None, (0, 0, 0))
    R.add('body', 'root', (0, 0.02, 0.5))
    R.add('chest', 'body', (0, -0.22, 0.56))
    R.add('neck', 'chest', (0, -0.42, 0.56))
    R.add('head', 'neck', (0, -0.55, 0.5))
    R.add('jaw', 'head', (0, -0.62, 0.42))
    R.add('pelvis', 'body', (0, 0.26, 0.5))
    R.add('tail1', 'pelvis', (0, 0.4, 0.55))
    legs = {}
    for k, (sx, y, par) in {'FL': (1, -0.24, 'chest'), 'FR': (-1, -0.24, 'chest'), 'HL': (1, 0.26, 'pelvis'), 'HR': (-1, 0.26, 'pelvis')}.items():
        hip = (sx * 0.15, y, 0.44)
        knee = (sx * 0.16, y + (0.0 if k[0] == 'F' else 0.05), 0.24)
        foot = (sx * 0.16, y, 0.05)
        R.add(f'leg.{k}', par, hip)
        R.add(f'lower.{k}', f'leg.{k}', knee)
        R.add(f'paw.{k}', f'lower.{k}', foot)
        legs[k] = (sx, hip, knee, foot)
    J = [(0, -0.24, 0.56, 0.23, 0.24), (0, 0.02, 0.5, 0.22, 0.24), (0, 0.26, 0.5, 0.2, 0.2), (0, -0.44, 0.54, 0.17, 0.17), (0, -0.58, 0.48, 0.12, 0.13), (0, -0.72, 0.42, 0.08, 0.075), (0, -0.8, 0.4, 0.07, 0.06), (0, 0.42, 0.52, 0.08, 0.08)]
    E = [(0, 1), (1, 2), (0, 3), (3, 4), (4, 5), (5, 6), (2, 7)]
    for k, (sx, hip, knee, foot) in legs.items():
        b = len(J)
        J += [(*hip, 0.09, 0.1), (*knee, 0.055, 0.055), (foot[0], foot[1], 0.05, 0.045, 0.045)]
        E += [(0 if k[0] == 'F' else 2, b), (b, b + 1), (b + 1, b + 2)]
    o = anat.body('body', J, E, mat('matte', M.FUR), R['root'], sub=2)
    anat.ruffle(o, 0.016, scale=12, seed=5)
    bones = ['body', 'chest', 'neck', 'head', 'pelvis', 'tail1'] + [f'{a}.{k}' for k in legs for a in ('leg', 'lower', 'paw')]
    flesh(o, bones=bones)
    h = R['head']
    lathe('snoutDisc', [(0.0, 0.0), (0.07, 0.0), (0.075, 0.02), (0.0, 0.026)], mat('matte', M.SNOUT), h, at=(0, -0.86, 0.4), rot=(math.pi / 2 + 0.2, 0, 0), scale=(1.2, 1, 1), segs=14, sub=1)
    for sx in (-1, 1):
        sphere(f'nostril{sx}', 0.016, mat('matte', '#5a2a24'), h, at=(sx * 0.03, -0.885, 0.4), scale=(1, 0.5, 1.3), segs=6, rings=4)
        curve_tube(f'tusk{sx}', [(sx * 0.07, -0.76, 0.37), (sx * 0.13, -0.82, 0.42), (sx * 0.15, -0.79, 0.52)], 0.026, mat('matte', M.TUSK), h, taper=[1.0, 0.8, 0.2])
        lathe(f'ear{sx}', [(0.05, 0.0), (0.035, 0.06), (0.0, 0.12)], mat('matte', M.FUR), h, at=(sx * 0.1, -0.52, 0.6), rot=(-0.4, sx * 0.9, 0), scale=(1, 0.45, 1), segs=8, sub=1)
        sphere(f'eye{sx}', 0.018, mat('matte', '#1a100c'), h, at=(sx * 0.09, -0.67, 0.55), segs=6, rings=4)
    crest = [(0.0, -0.58 + t * 0.9, 0.66 + 0.12 * math.sin(min(1, t * 2.2) * math.pi * 0.6) - t * 0.08) for t in [i / 15 for i in range(16)]]
    anat.spikes('crest', mat('matte', M.FUR_D), R['body'], crest, lambda i: 0.08 + 0.04 * math.sin(i * 1.3) ** 2, 0.03, lean=lambda i: (0.2 * math.sin(i * 2.1), 0.7, 1.0), seed=6)
    for k, (sx, hip, knee, foot) in legs.items():
        for t in (-1, 1):
            lathe(f'hoof.{k}{t}', [(0.0, 0.0), (0.03, 0.0), (0.026, 0.05), (0.0, 0.055)], mat('matte', M.HOOF), R[f'paw.{k}'], at=(foot[0] + t * 0.02, foot[1] - 0.02, 0.0), scale=(1, 1.3, 1), segs=8)
    curve_tube('tailTuft', [(0, 0.42, 0.52), (0.02, 0.5, 0.46), (0, 0.52, 0.38)], 0.014, mat('matte', M.FUR_D), R['tail1'], taper=[1, 0.8, 1.4])
    # Saddle: a rough hide over the hump, bone ornaments, team rags.
    R.add('saddle', 'body', (0, -0.04, 0.76))
    sd = R['saddle']
    lathe('saddleSeat', [(0.0, 0.0), (0.14, 0.0), (0.16, 0.03), (0.13, 0.05), (0.0, 0.04)], mat('matte', LEATHER), sd, at=(0, -0.04, 0.74), scale=(1, 1.3, 1), segs=16, sub=1)
    lathe('blanket', [(0.0, 0.0), (0.2, -0.02), (0.25, -0.1), (0.26, -0.18)], mat('team'), sd, at=(0, -0.04, 0.75), scale=(1, 1.2, 1), segs=18, sub=1)
    for sx in (-1, 1):
        M.tusk_mark(f'flankMark{sx}', sd, (sx * 0.262, -0.04, 0.63), 0.09, rot=(0, 0, sx * math.pi / 2))
        for i in range(2):
            lathe(f'boneCharm{sx}{i}', [(0.014, 0.0), (0.0, 0.06)], mat('matte', M.BONE), sd, at=(sx * 0.2, -0.16 + i * 0.25, 0.6), rot=(math.pi, 0, 0), segs=5)
    curve_tube('girth', [(-0.22, 0.0, 0.62), (-0.2, 0.0, 0.35), (0, 0.0, 0.28), (0.2, 0.0, 0.35), (0.22, 0.0, 0.62)], 0.014, mat('matte', '#b08a52'), R['body'])
    return R


def animate_quad(R, rider=None):
    """A trotting boar: diagonal pairs swing fore and aft, the body bobs, the head nods."""
    P = list(R.values()) + (list(rider.values()) if rider else [])
    rest = M._rest(R)

    def r(n, f, dx=0.0, dy=0.0, dz=0.0):
        x, y, z = rest[n][0]
        key(R[n], f, rot=(x + dx, y + dy, z + dz))

    def at(n, f, dz=0.0):
        x, y, z = rest[n][1]
        key(R[n], f, loc=(x, y, z + dz))

    def idle():
        for f, k in ((1, 0.0), (31, 1.0), (61, 0.0)):
            r('body', f, dx=0.015 * k)
            r('head', f, dx=0.05 * k, dz=0.08 * math.sin(f * 0.1))
            r('jaw', f, dx=0.05 * k)
            r('tail1', f, dz=0.4 * math.sin(f * 0.3))
    clip('idle', P, 61, idle)

    def walk():
        for i in range(0, 21, 2):
            f = 1 + i
            ph = 2 * math.pi * i / 20
            for k, off in (('FL', 0), ('HR', 0), ('FR', math.pi), ('HL', math.pi)):
                s = math.sin(ph + off)
                c = math.cos(ph + off)
                r(f'leg.{k}', f, dx=-0.5 * s)
                r(f'lower.{k}', f, dx=(0.7 if k[0] == 'F' else -0.5) * max(0.0, c) ** 1.4)
                r(f'paw.{k}', f, dx=0.3 * s)
            at('body', f, dz=0.025 * abs(math.cos(ph)))
            r('body', f, dx=0.03 * math.sin(2 * ph))
            r('head', f, dx=0.08 * math.sin(2 * ph + 0.8))
            r('tail1', f, dz=0.5 * math.sin(ph))
    clip('walk', P, 21, walk)

    def gore():
        # Head down, a lunge, tusks hooked up at 21.
        for f, w, h in ((1, 0, 0), (10, 0.8, 0), (16, 1, 0), (21, 0, 1), (25, 0, 0.7), (30, 0, 0)):
            r('neck', f, dx=0.25 * w - 0.35 * h)
            r('head', f, dx=0.2 * w - 0.4 * h)
            r('jaw', f, dx=0.3 * h)
            r('body', f, dx=0.06 * w - 0.05 * h)
            at('body', f, dz=-0.03 * w + 0.03 * h)
            for k in ('FL', 'FR'):
                r(f'leg.{k}', f, dx=0.2 * w - 0.35 * h)
            for k in ('HL', 'HR'):
                r(f'leg.{k}', f, dx=-0.25 * w + 0.2 * h)
    clip('attack', P, 30, gore)


def boarrider():
    """A small boar-folk rider with a hook spear on a great war boar (trained mounted)."""
    from blib import world_pos
    skinned()
    B = boar_beast()
    F = M.boar_folk('rider')
    root = F['root']
    root.parent = B['saddle']
    root.scale = (0.8, 0.8, 0.8)
    root.location = Vector((0, -0.03, 0.8 - 0.42 * 0.8)) - world_pos(B['saddle'])
    animate_quad(B, rider=F)
    M.animate_boar(F, 'hook', seated=True, walk_frames=21, idle_frames=61)
    return B


def chieftain():
    skinned()
    R = M.boar_folk('chief')
    M.animate_boar(R, 'smash', cast=True)
    return R
