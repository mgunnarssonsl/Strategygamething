"""Crown heavy infantry in heroic plate (sheets 02 and 16): the Guard, the Sentinel and
the Bearwarden share one body - broad layered pauldrons with gold rims, a sculpted
breastplate crossed by gold straps, a wide belt with a big buckle, steel tassets over
a short pointed team tabard, plated legs with knee cops and broad sabatons.

- guard: great helm with a tall team plume, kite shield with a crown, a broadsword.
- sentinel: crowned great helm, a tall tower shield, broadsword, short cape.
- bearwarden: bare-headed with long hair and beard, a long team cape, a kite shield
  with crown and laurels, and a long warhammer."""
import math
from blib import mat, sphere, box, lathe, tube, extrude, torus, sheet, pivot, curve_tube, boolean_cut
from figure import Figure, HIP, KNEE, ANKLE, SHOULDER, SH_X, ELBOW_DROP, WRIST_DROP, NECK, HEAD
from common import face, hand_at, arm_x, GOLD, LEATHER, LEATHER_D
import crown as CR

STEEL = '#a3adba'
STEEL_D = '#6e7886'
MAIL = '#5f6874'
TRIM = '#e8b84c'


def legs(F):
    steel, trim, b = mat('metal', STEEL), mat('gold', TRIM), F.bulk
    for s, sx in (('R', -1), ('L', 1)):
        x = 0.078 * b * sx
        th, sh, ft = F[f'thigh.{s}'], F[f'shin.{s}'], F[f'foot.{s}']
        tube(f'mailThigh.{s}', 0.066 * b, 0.054 * b, HIP - KNEE, mat('metal', MAIL), th, at=(x, 0, KNEE + 0.01), segs=12, sub=1)
        lathe(f'cuisse.{s}', [(0.072 * b, 0.0), (0.078 * b, 0.07), (0.07 * b, 0.15), (0.056 * b, 0.19)], steel, th, at=(x, -0.006, KNEE + 0.025), scale=(1, 0.95, 1), segs=14, angle=math.pi * 1.25, rot=(0, 0, math.pi * 0.875), sub=1)
        # Knee cop: a dome with a fan wing and a gold rim.
        lathe(f'poleyn.{s}', [(0.0, 0.035), (0.045 * b, 0.028), (0.062 * b, 0.0), (0.058 * b, -0.012)], steel, sh, at=(x, -0.03, KNEE), rot=(math.pi / 2, 0, 0), segs=16, sub=1)
        torus(f'poleynRim.{s}', 0.06 * b, 0.007, trim, sh, at=(x, -0.032, KNEE), rot=(math.pi / 2, 0, 0), segs=18, rsegs=4)
        sphere(f'poleynStud.{s}', 0.014, trim, sh, at=(x, -0.068, KNEE))
        lathe(f'greave.{s}', [(0.0, 0.0), (0.058 * b, 0.0), (0.064 * b, 0.05), (0.058 * b, 0.12), (0.05 * b, KNEE - ANKLE - 0.03), (0.0, KNEE - ANKLE - 0.03)], steel, sh, at=(x, 0, ANKLE + 0.01), segs=14, sub=1)
        torus(f'greaveTrim.{s}', 0.057 * b, 0.007, trim, sh, at=(x, 0, ANKLE + 0.13), segs=16, rsegs=4)
        # Broad sabatons of overlapping lames.
        for i in range(3):
            box(f'sabaton{i}.{s}', (0.095 * b, 0.065, 0.05 - i * 0.008), steel, ft, at=(x, -0.02 - i * 0.045, 0.032 - i * 0.004), bevel=0.016, sub=1)
        box(f'sole.{s}', (0.1 * b, 0.19, 0.018), mat('matte', LEATHER_D), ft, at=(x, -0.05, 0.009), bevel=0.006)


def torso(F, tabard=True):
    team, team_d = mat('team'), mat('team_dark')
    steel, trim, b = mat('metal', STEEL), mat('gold', TRIM), F.bulk
    hips, spine, ch = F['hips'], F['spine'], F['chest']
    # Mail under it all.
    lathe('mail', [(0.0, 0.0), (0.125 * b, 0.0), (0.135 * b, 0.1), (0.14 * b, 0.22), (0.0, 0.24)], mat('metal', MAIL), ch, at=(0, 0, 0.48), scale=(1, 0.82, 1), segs=18, sub=1)
    # Breastplate: a strong chest and a lower plackart, gold-trimmed at the neck and waist.
    lathe('breastplate', [(0.0, 0.0), (0.13 * b, 0.0), (0.155 * b, 0.05), (0.168 * b, 0.12), (0.16 * b, 0.18), (0.12 * b, 0.225), (0.0, 0.235)], steel, ch, at=(0, -0.004, 0.53), scale=(1, 0.84, 1), segs=22, sub=1)
    box('chestRidge', (0.014, 0.012, 0.2), mat('metal', '#c8d0da'), ch, at=(0, -0.142 * b, 0.62), rot=(-0.14, 0, 0), bevel=0.004)
    torus('neckTrim', 0.09 * b, 0.009, trim, ch, at=(0, -0.004, 0.755), scale=(1, 0.86, 1), segs=22, rsegs=4)
    lathe('plackart', [(0.128 * b, 0.0), (0.138 * b, 0.05), (0.13 * b, 0.08)], steel, ch, at=(0, -0.004, 0.5), scale=(1, 0.84, 1), segs=22, sub=1)
    torus('waistTrim', 0.136 * b, 0.008, trim, ch, at=(0, -0.004, 0.535), scale=(1, 0.84, 1), segs=22, rsegs=4)
    torus('gorget', 0.08 * b, 0.024, steel, ch, at=(0, 0, NECK - 0.012), scale=(1, 0.9, 1), segs=18, rsegs=6)
    # Crossed gold straps over the chest (sheet 02), meeting at a boss.
    for sgn in (-1, 1):
        box(f'strap{sgn}', (0.026, 0.014, 0.25), trim, ch, at=(0, -0.15 * b, 0.635), rot=(-0.12, sgn * 0.62, 0), bevel=0.004)
    sphere('strapBoss', 0.022, trim, ch, at=(0, -0.158 * b, 0.635), scale=(1, 0.6, 1), sub=1)
    # A wide belt with a big square buckle and a pouch.
    torus('belt', 0.14 * b, 0.022, mat('matte', LEATHER_D), spine, at=(0, 0, 0.5), scale=(1, 0.86, 1.25), segs=24, rsegs=6)
    box('buckle', (0.075, 0.02, 0.06), mat('gold', TRIM), spine, at=(0, -0.124 * b, 0.5), bevel=0.008)
    box('buckleHole', (0.045, 0.022, 0.03), mat('matte', LEATHER_D), spine, at=(0, -0.13 * b, 0.5), bevel=0.004)
    box('pouch', (0.07, 0.04, 0.07), mat('matte', LEATHER), spine, at=(0.1 * b, -0.09, 0.46), rot=(0, 0, -0.4), bevel=0.014, sub=1)
    # Tassets: steel lames flaring over the hips, gold-edged.
    for i in range(3):
        r0 = (0.142 + i * 0.013) * b
        lathe(f'tasset{i}', [(r0, 0.0), (r0 + 0.012, -0.05)], steel, hips, at=(0, 0, 0.485 - i * 0.045), scale=(1, 0.86, 1), segs=22, sub=1)
    lathe('tassetTrim', [(0.184 * b, 0.0), (0.186 * b, -0.008)], trim, hips, at=(0, 0, 0.395), scale=(1, 0.86, 1), segs=22)
    if tabard:
        # A short team tabard, front and back, cut to a point, gold-edged.
        pts = [(-0.1, 0.0), (0.1, 0.0), (0.095, -0.22), (0.0, -0.3), (-0.095, -0.22)]
        for side, y, rz in (('Front', -0.128 * b, 0.0), ('Back', 0.128 * b, math.pi)):
            extrude(f'tabard{side}', [(px * b, pz) for px, pz in pts], 0.012, team, hips, at=(0, y * 1.08, 0.49), rot=(0, 0, rz), bevel=0.003)
            extrude(f'tabardEdge{side}', [(px * b * 1.08, pz * 1.04 - 0.006) for px, pz in pts], 0.008, trim, hips, at=(0, y * 1.07, 0.494), rot=(0, 0, rz), bevel=0.002)
        extrude('tabardCrown', CR.crown_outline(0.08, 0.058), 0.008, trim, hips, at=(0, -0.146 * b, 0.33), bevel=0.002)


def arms(F, pauldron=1.0):
    for s in 'RL':
        CR.armoured_arm(F, s, plate=STEEL, pauldron=pauldron)


def great_helm(F, crest=False, plume=1.0):
    h, steel, trim = F['head'], mat('metal', STEEL), mat('gold', TRIM)
    helm = lathe('helm', [(0.0, -0.11), (0.095, -0.11), (0.104, -0.06), (0.106, 0.0), (0.103, 0.05), (0.09, 0.09), (0.055, 0.115), (0.0, 0.122)], steel, h, at=(0, 0, HEAD), scale=(1.12, 1.15, 1.1), segs=22, sub=1)
    slit = box('visorCut', (0.19, 0.06, 0.02), steel, h, at=(0, -0.12, HEAD + 0.016))
    slit['cutter'] = True
    boolean_cut(helm, slit)
    box('visorDark', (0.17, 0.02, 0.018), mat('matte', '#16120e'), h, at=(0, -0.1, HEAD + 0.016))
    for sx in (-1, 1):
        box(f'breaths{sx}', (0.013, 0.01, 0.055), mat('matte', '#16120e'), h, at=(sx * 0.034, -0.119, HEAD - 0.05), bevel=0.003)
    box('helmCross', (0.026, 0.022, 0.18), trim, h, at=(0, -0.121, HEAD - 0.01), bevel=0.006)
    torus('helmBand', 0.105, 0.009, trim, h, at=(0, 0, HEAD + 0.053), scale=(1.12, 1.15, 1), segs=22, rsegs=4)
    torus('helmRim', 0.1, 0.009, trim, h, at=(0, 0, HEAD - 0.115), scale=(1.12, 1.15, 1), segs=22, rsegs=4)
    # A tall plume of team feathers sweeping back (a crowned crest for the Sentinel).
    path = [(0, 0.0, HEAD + 0.12), (0, 0.04 * plume, HEAD + 0.12 + 0.1 * plume), (0, 0.13 * plume, HEAD + 0.12 + 0.12 * plume), (0, 0.22 * plume, HEAD + 0.12 + 0.04 * plume), (0, 0.26 * plume, HEAD + 0.12 - 0.07 * plume)]
    for i in range(14):
        t = i / 13
        seg = t * (len(path) - 1)
        k = min(int(seg), len(path) - 2)
        f = seg - k
        p = [path[k][j] * (1 - f) + path[k + 1][j] * f for j in range(3)]
        size = (0.05 * (1 - 0.5 * t) + 0.012) * (1 + (plume - 1) * 0.6)
        sphere(f'plume{i}', size * 1.2, mat('team'), h, at=p, scale=(0.55, 1.0, 0.8), rot=(0.3 + t * 1.6, 0, 0), sub=1)
    curve_tube('plumeCore', path, 0.03, mat('team_dark'), h, taper=[0.8, 1.0, 0.9, 0.6, 0.2])
    if crest:
        extrude('helmCrown', CR.crown_outline(0.1, 0.075), 0.016, trim, h, at=(0, -0.095, HEAD + 0.075), bevel=0.003)


def bearwarden_head(F):
    h = F['head']
    face(F, hair='#3a2414', beard='#3a2414', brows='#2a180c', size=1.06, hair_style='long')
    for sx in (-1, 1):
        for i in range(3):
            from blib import lump
            lump(f'lock{sx}{i}', 0.034, mat('matte', '#3a2414'), h, at=(sx * 0.09, 0.03 + i * 0.02, HEAD - 0.05 - i * 0.04), scale=(0.8, 1.0, 1.25), seed=80 + i + (sx > 0) * 5, rough=0.2)


def kite_shield(F, laurels=False, size=1.0):
    """Kite shield on the left forearm: gold rim, team face, a crown (with laurels)."""
    fa, team, trim = F['forearm.L'], mat('team'), mat('gold', TRIM)
    sx = SH_X * F.bulk * 1.05 + 0.035
    sz = SHOULDER - WRIST_DROP + 0.07
    yaw = -0.55
    def on(dx, dy, dz):
        c, sn = math.cos(yaw), math.sin(yaw)
        return (sx + dx * c - dy * sn, -0.08 + dx * sn + dy * c, sz + dz)
    extrude('shieldRim', CR.kite_outline(0.38 * size, 0.54 * size), 0.04, trim, fa, at=on(0, 0, 0), rot=(0, 0, yaw), bevel=0.012)
    extrude('shieldFace', CR.kite_outline(0.33 * size, 0.48 * size), 0.046, team, fa, at=on(0, -0.006, 0.004), rot=(0, 0, yaw), bevel=0.008)
    extrude('shieldCrown', CR.crown_outline(0.13 * size, 0.095 * size), 0.02, trim, fa, at=on(0, -0.032, 0.035 * size), rot=(0, 0, yaw), bevel=0.004)
    if laurels:
        for sgn in (-1, 1):
            for i in range(4):
                a = -0.6 + i * 0.35
                extrude(f'laurel{sgn}{i}', [(-0.012, 0.0), (0.0, -0.01), (0.012, 0.0), (0.0, 0.03)], 0.006, trim, fa,
                        at=on(sgn * (0.085 - 0.01 * i), -0.033, -0.07 + i * 0.045), rot=(0, sgn * a, yaw), bevel=0.001)
    else:
        extrude('shieldChevron', [(-0.11, 0.0), (0.0, -0.1), (0.11, 0.0), (0.11, 0.028), (0.0, -0.072), (-0.11, 0.028)], 0.02, trim, fa, at=on(0, -0.03, -0.05), rot=(0, 0, yaw), bevel=0.003)


def broadsword(F, length=1.0):
    hd, trim = F['hand.R'], mat('gold', TRIM)
    hx, hy, hz = hand_at(F, 'R')
    w = pivot('weapon', hd, (hx, hy, hz))
    w.rotation_euler = (2.55, 0, 0)  # point forward and down at rest
    F.p['weapon'] = w
    tube('grip', 0.016, 0.016, 0.11, mat('matte', LEATHER_D), w, at=(hx, hy, hz - 0.055), segs=8)
    sphere('pommel', 0.026, trim, w, at=(hx, hy, hz - 0.07), sub=1)
    box('crossguard', (0.17, 0.026, 0.026), trim, w, at=(hx, hy, hz + 0.06), bevel=0.008)
    extrude('blade', [(-0.046, 0.0), (0.046, 0.0), (0.042, 0.32 * length), (0.0, 0.4 * length), (-0.042, 0.32 * length)], 0.016, mat('metal', '#e4e9f0'), w, at=(hx, hy + 0.007, hz + 0.07), bevel=0.004)
    box('fuller', (0.012, 0.018, 0.27 * length), mat('metal', '#b8c0ca'), w, at=(hx, hy, hz + 0.07 + 0.15 * length))


def warhammer(F):
    hd, trim, steel = F['hand.R'], mat('gold', TRIM), mat('metal', STEEL)
    hx, hy, hz = hand_at(F, 'R')
    w = pivot('weapon', hd, (hx, hy, hz))
    w.rotation_euler = (0.5, 0, 0)  # haft upright, leaning a little forward
    F.p['weapon'] = w
    tube('haft', 0.016, 0.016, 0.78, mat('matte', LEATHER_D), w, at=(hx, hy, hz - 0.3), segs=8)
    for i, z in enumerate((-0.28, -0.05, 0.2, 0.4)):
        tube(f'haftBand{i}', 0.019, 0.019, 0.025, trim, w, at=(hx, hy, hz + z), segs=8, caps=False)
    sphere('haftFoot', 0.022, trim, w, at=(hx, hy, hz - 0.31), sub=1)
    top = hz + 0.5
    box('hammerHead', (0.24, 0.1, 0.11), steel, w, at=(hx, hy, top), bevel=0.016, sub=1)
    for sx in (-1, 1):
        box(f'hammerFace{sx}', (0.022, 0.12, 0.13), trim, w, at=(hx + sx * 0.125, hy, top), bevel=0.008)
        box(f'hammerBand{sx}', (0.02, 0.104, 0.115), trim, w, at=(hx + sx * 0.06, hy, top), bevel=0.004)
    extrude('hammerCrown', CR.crown_outline(0.05, 0.035), 0.008, trim, w, at=(hx, hy - 0.052, top - 0.015), bevel=0.002)
    lathe('hammerSpike', [(0.022, 0.0), (0.0, 0.08)], steel, w, at=(hx, hy, top + 0.055), segs=8)


def lance(F):
    """A long jousting lance on its own pivot, striped in the team colour, a steel vamplate."""
    hd, trim, steel = F['hand.R'], mat('gold', TRIM), mat('metal', STEEL)
    hx, hy, hz = hand_at(F, 'R')
    w = pivot('weapon', hd, (hx, hy, hz))
    w.rotation_euler = (math.pi / 2 + 0.25, 0, 0)  # couched: forward, a little down
    F.p['weapon'] = w
    tube('lanceButt', 0.026, 0.03, 0.3, mat('matte', '#e9dcc0'), w, at=(hx, hy, hz - 0.3), segs=10)
    lathe('lanceShaft', [(0.032, 0.0), (0.026, 0.4), (0.016, 0.95)], mat('matte', '#e9dcc0'), w, at=(hx, hy, hz), segs=12, sub=1)
    for i in range(6):
        z = 0.12 + i * 0.13
        r = 0.032 - 0.016 * (z / 0.95) + 0.002
        tube(f'lanceStripe{i}', r, r, 0.06, mat('team'), w, at=(hx, hy, hz + z), segs=12, caps=False)
    lathe('vamplate', [(0.0, 0.0), (0.09, 0.05), (0.035, 0.13), (0.0, 0.14)], steel, w, at=(hx, hy, hz + 0.03), segs=16, sub=1)
    torus('vamplateTrim', 0.088, 0.008, trim, w, at=(hx, hy, hz + 0.05), segs=18, rsegs=4)
    lathe('lanceTip', [(0.02, 0.0), (0.026, 0.03), (0.0, 0.2)], mat('metal', '#e1e6ee'), w, at=(hx, hy, hz + 0.95), segs=10)


def build(kind='guard', F=None, animate=True):
    if kind == 'lancer':
        F = F or Figure(bulk=1.12)
        legs(F)
        torso(F)
        arms(F)
        great_helm(F)
        CR_cape(F, w=0.34, h=0.42)
        lance(F)
        return F
    F = F or Figure(bulk=1.22)
    hero = kind == 'guard'
    legs(F)
    torso(F)
    arms(F, pauldron=1.22 if hero else 1.0)
    if kind == 'bearwarden':
        bearwarden_head(F)
        CR_cape(F, w=0.36, h=0.62)
        kite_shield(F, laurels=True)
        warhammer(F)
    else:
        great_helm(F, crest=kind == 'sentinel', plume=1.12 if hero else 1.0)
        if hero:
            CR_cape(F, w=0.3, h=0.34)
        if kind == 'sentinel':
            CR_cape(F, w=0.3, h=0.38)
            CR._guard_gear(F, 'tower', 'none', mat('metal', STEEL), mat('gold', TRIM), mat('team'))
        else:
            kite_shield(F, size=1.1 if hero else 1.0)
        broadsword(F, length=1.15 if hero else 1.0)
    if animate:
        if hero:
            guard_clips(F)
        else:
            F.animate(attack='slash')
    return F


# ---- the Guard's own animations: a shield-up combat stance, a march, a stepping slash ----

def _pose_clip(F, name, frames, keys):
    """keys: [(frame, {pivot: (dx, dy, dz)}, hip_dz)], offsets from the rest pose."""
    from blib import key, clip
    P = F.p
    rest = {n: tuple(o.rotation_euler) for n, o in P.items()}
    names = sorted({n for _, d, _ in keys for n in d} | {'hips'})
    def build():
        for f, d, hz in keys:
            for n in names:
                dx, dy, dz = d.get(n, (0.0, 0.0, 0.0))
                x, y, z = rest[n]
                if n == 'hips':
                    key(P[n], f, rot=(x + dx, y + dy, z + dz), loc=(P[n].location.x, P[n].location.y, HIP + hz))
                else:
                    key(P[n], f, rot=(x + dx, y + dy, z + dz))
    clip(name, [P[n] for n in names], frames, build)


def _mix(*poses, **w):
    out = {}
    for p in poses:
        for n, v in p.items():
            o = out.get(n, (0.0, 0.0, 0.0))
            out[n] = tuple(a + b for a, b in zip(o, v))
    return out


# Shield up across the body, sword ready at the side, left foot forward, a little crouched.
READY = {
    'upperarm.L': (-0.22, 0.0, -0.18), 'forearm.L': (-0.12, 0.0, 0.0),
    'upperarm.R': (-0.25, -0.18, 0.0), 'forearm.R': (-0.55, 0.0, 0.0), 'weapon': (-0.75, 0.0, 0.0),
    'chest': (0.04, 0.0, -0.2), 'head': (-0.02, 0.0, 0.17), 'hips': (0.0, 0.0, -0.08),
    'thigh.L': (-0.22, 0.0, 0.0), 'shin.L': (0.2, 0.0, 0.0), 'foot.L': (0.02, 0.0, 0.0),
    'thigh.R': (0.16, 0.0, 0.0), 'shin.R': (0.14, 0.0, 0.0), 'foot.R': (-0.3, 0.0, 0.0),
}


def guard_clips(F):
    # Idle: breathe in the stance, the weight rocking a touch between the feet, sword tip bobbing.
    keys = []
    for f, k in ((1, 0.0), (31, 1.0), (61, 0.0)):
        breath = {'chest': (-0.03 * k, 0.0, 0.03 * k), 'head': (0.03 * k, 0.0, -0.02 * k), 'weapon': (0.08 * k, 0.0, 0.0),
                  'upperarm.L': (0.04 * k, 0.0, 0.0), 'thigh.L': (-0.03 * k, 0.0, 0.0), 'shin.L': (0.04 * k, 0.0, 0.0)}
        keys.append((f, _mix(READY, breath), -0.012 - 0.006 * k))
    _pose_clip(F, 'idle', 61, keys)

    # Walk: a heavy march with the shield held steady, the sword arm swinging a little.
    keys = []
    n = 24
    for i in range(0, n + 1, 3):
        f = 1 + i
        ph = 2 * math.pi * i / n
        s, c = math.sin(ph), math.cos(ph)
        d = {
            'thigh.L': (-0.46 * s - 0.03, 0.0, 0.0), 'thigh.R': (0.46 * s - 0.03, 0.0, 0.0),
            'shin.L': (0.6 * max(0.0, c) ** 1.5 + 0.06, 0.0, 0.0), 'shin.R': (0.6 * max(0.0, -c) ** 1.5 + 0.06, 0.0, 0.0),
            'foot.L': (0.2 * s, 0.0, 0.0), 'foot.R': (-0.2 * s, 0.0, 0.0),
            'upperarm.L': (-0.2 + 0.04 * s, 0.0, -0.16), 'forearm.L': (-0.12, 0.0, 0.0),
            'upperarm.R': (-0.15 - 0.3 * s, -0.12, 0.0), 'forearm.R': (-0.45 - 0.12 * max(0.0, s), 0.0, 0.0), 'weapon': (-0.65, 0.0, 0.0),
            'chest': (0.08, -0.03 * s, -0.14 + 0.08 * s), 'hips': (0.0, 0.03 * s, -0.06 * s), 'head': (-0.05, 0.02 * s, 0.13 - 0.04 * s),
        }
        keys.append((f, d, 0.028 * abs(c) - 0.008))
    _pose_clip(F, 'walk', 25, keys)

    # Attack: shield up and sword drawn back over the shoulder, then a lunge that sweeps the
    # blade down across the body - it lands at frame 21 (70%) - follow through, recover.
    wind = {
        'upperarm.R': (-2.45, -0.55, 0.05), 'forearm.R': (-1.0, 0.0, 0.0), 'weapon': (0.45, 0.0, 0.0),
        'upperarm.L': (-0.36, 0.0, -0.3), 'forearm.L': (-0.18, 0.0, 0.0),
        'chest': (-0.1, 0.0, 0.32), 'head': (0.05, 0.0, -0.22), 'hips': (0.0, 0.0, 0.1),
        'thigh.L': (-0.12, 0.0, 0.0), 'shin.L': (0.12, 0.0, 0.0), 'thigh.R': (0.22, 0.0, 0.0), 'shin.R': (0.2, 0.0, 0.0), 'foot.R': (-0.25, 0.0, 0.0),
    }
    peak = dict(wind, **{'upperarm.R': (-2.65, -0.55, 0.1), 'forearm.R': (-1.15, 0.0, 0.0), 'chest': (-0.14, 0.0, 0.38)})
    hit = {
        'upperarm.R': (-1.05, -0.05, 0.6), 'forearm.R': (-0.3, 0.0, 0.0), 'weapon': (-0.75, 0.0, 0.0),
        'upperarm.L': (0.05, 0.0, 0.12), 'forearm.L': (-0.1, 0.0, 0.0),
        'chest': (0.28, 0.0, -0.42), 'head': (-0.18, 0.0, 0.32), 'hips': (0.06, 0.0, -0.22),
        'thigh.L': (-0.65, 0.0, 0.0), 'shin.L': (0.6, 0.0, 0.0), 'foot.L': (0.1, 0.0, 0.0),
        'thigh.R': (0.38, 0.0, 0.0), 'shin.R': (0.22, 0.0, 0.0), 'foot.R': (-0.35, 0.0, 0.0),
    }
    follow = dict(hit, **{'upperarm.R': (-0.7, 0.0, 0.85), 'forearm.R': (-0.2, 0.0, 0.0), 'chest': (0.3, 0.0, -0.55), 'weapon': (-0.6, 0.0, 0.0)})
    _pose_clip(F, 'attack', 30, [(1, READY, -0.012), (9, wind, -0.0), (17, peak, 0.005), (21, hit, -0.05), (24, follow, -0.055), (30, READY, -0.012)])


def CR_cape(F, w, h):
    """A long team cape from the shoulders, gold clasps."""
    sheet('cape', w * F.bulk, h, mat('team'), F['chest'], at=(0, 0.11 * F.bulk, NECK - 0.01), bend=0.06, flare=0.4, cols=8, rows=10, thick=0.012)
    for sx in (-1, 1):
        sphere(f'capeClasp{sx}', 0.02, mat('gold', TRIM), F['chest'], at=(sx * 0.1 * F.bulk, -0.05, NECK - 0.02), sub=1)
