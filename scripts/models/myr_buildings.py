"""Myrclan buildings (sheet 17): rounded mud-and-timber halls on low stilts, shaggy reed roofs,
lashed poles, purple (team) hides with the white three-tusk mark, bone and tusk trophies.
One unit = one tile; the entrance faces -Y. The Clan Hall keeps its base shape as it is
raised to a Warlodge (a watch tower, palisade and more tusks) and a Great Stronghold (a
second tower, a great skull over the door, a wider roof)."""
import math
from blib import mat, sphere, box, lathe, tube, extrude, torus, sheet, lump, curve_tube, pivot
from bkit import ground_skirt, barrel, Rng
import anat
from myr import tusk_mark

MUD = '#9a7650'
MUD_D = '#7a5a3a'
REED = '#c49440'
REED_D = '#8e6a2a'
POLE = '#6e4a2c'
POLE_L = '#8a6038'
TUSK = '#efe4c8'
BONE = '#e6dcc0'
LEATHER = '#8a5a32'
IRON = '#6e737c'
ROPE = '#b08a52'


def reed_roof(name, P, at, r, h, seed=1, eave=0.12):
    """A shaggy conical reed thatch: a cone, a ragged eave of reed bundles, a lashed crown."""
    x, y, z = at
    o = lathe(name, [(r + eave, 0.0), (r * 0.86, h * 0.3), (r * 0.6, h * 0.55), (r * 0.3, h * 0.82), (0.08, h), (0.0, h * 1.02)], mat('matte', REED), P, at=at, segs=24, sub=1)
    anat.ruffle(o, 0.035, scale=7, seed=seed)
    # Darker reed bundles in rings down the slope.
    for k in range(2):
        rr = r * (0.82 - k * 0.3)
        torus(f'{name}Band{k}', rr + 0.03, 0.04, mat('matte', REED_D), P, at=(x, y, z + h * (0.32 + k * 0.28)), segs=22, rsegs=4)
    rnd = Rng(seed)
    pts = []
    n = int(r * 26)
    for i in range(n):
        a = 2 * math.pi * i / n + rnd(-0.05, 0.05)
        pts.append((x + math.cos(a) * (r + eave * 0.85), y + math.sin(a) * (r + eave * 0.85), z + 0.02))
    anat.spikes(name + 'Eave', mat('matte', REED_D), P, pts, lambda i: 0.18 + 0.08 * math.sin(i * 1.7) ** 2, 0.045,
                lean=lambda i: (math.cos(2 * math.pi * i / n) * 0.9, math.sin(2 * math.pi * i / n) * 0.9, -1.0), seed=seed, segs=4)
    for k in range(3):
        torus(f'{name}Lash{k}', r * (0.75 - k * 0.2) + 0.02, 0.02, mat('matte', ROPE), P, at=(x, y, z + h * (0.35 + k * 0.2)), segs=20, rsegs=3)
    # Crossed poles poking out of the top.
    for s in (-1, 1):
        tube(f'{name}Pole{s}', 0.03, 0.03, h * 0.5, mat('matte', POLE), P, at=(x, y, z + h * 0.8), rot=(0, s * 0.35, 0), segs=6)


def mud_hall(name, P, at, r, h, seed=1, stilts=True):
    """A round mud-and-timber wall on a timber deck raised on short stilts."""
    x, y, z = at
    base = z
    if stilts:
        lathe(f'{name}Deck', [(0.0, 0.0), (r + 0.18, 0.0), (r + 0.18, 0.08), (0.0, 0.08)], mat('matte', POLE_L), P, at=(x, y, z + 0.18), segs=18)
        for i in range(8):
            a = 2 * math.pi * i / 8 + 0.2
            tube(f'{name}Stilt{i}', 0.05, 0.05, 0.22, mat('matte', POLE), P, at=(x + math.cos(a) * (r + 0.1), y + math.sin(a) * (r + 0.1), z), segs=6)
        base = z + 0.26
    o = lathe(f'{name}Wall', [(r * 1.02, 0.0), (r, h * 0.5), (r * 0.94, h)], mat('matte', MUD), P, at=(x, y, base), segs=22, sub=1)
    # Timber uprights round the wall.
    for i in range(10):
        a = 2 * math.pi * i / 10
        tube(f'{name}Post{i}', 0.04, 0.04, h + 0.05, mat('matte', POLE), P, at=(x + math.cos(a) * (r + 0.02), y + math.sin(a) * (r + 0.02), base - 0.02), segs=6)
    # Mud patches and claw scratches.
    rnd = Rng(seed)
    for i in range(6):
        a = rnd(0, 2 * math.pi)
        lump(f'{name}Patch{i}', 0.12, mat('matte', MUD_D), P, at=(x + math.cos(a) * r, y + math.sin(a) * r, base + rnd(0.15, h - 0.1)), scale=(1, 1, 0.6), seed=seed + i, rough=0.2, segs=8, rings=5)
    return base + h


def door(name, P, at, w=0.5, h=0.7):
    """A dark doorway under a pair of tusks, a plank ramp down to the ground."""
    x, y, z = at
    box(f'{name}Dark', (w, 0.08, h), mat('matte', '#24160c'), P, at=(x, y, z + h / 2), bevel=0.02)
    lathe(f'{name}Arch', [(0.0, 0.0), (w / 2 + 0.02, 0.0), (w / 2 + 0.02, 0.04), (0.0, 0.04)], mat('matte', '#24160c'), P, at=(x, y, z + h), rot=(math.pi / 2, 0, 0), segs=12, angle=math.pi, scale=(1, 1, 1))
    for s in (-1, 1):
        curve_tube(f'{name}Tusk{s}', [(x + s * (w / 2 + 0.05), y - 0.05, z), (x + s * (w / 2 + 0.12), y - 0.2, z + h * 0.6), (x + s * (w / 2 - 0.02), y - 0.18, z + h * 1.15)], 0.07, mat('matte', TUSK), P, taper=[1.0, 0.8, 0.2])
    for i in range(4):
        box(f'{name}Ramp{i}', (w + 0.1, 0.14, 0.03), mat('matte', POLE_L), P, at=(x, y - 0.12 - i * 0.14, z - 0.04 - i * 0.06), rot=(0.4, 0, 0), bevel=0.01)


def banner(name, P, at, w=0.3, h=0.5, rot_z=0.0):
    """A ragged purple (team) hide hung from a crossbar, the white three-tusk mark on it."""
    x, y, z = at
    sheet(name, w, h, mat('team'), P, at=at, rot=(0, 0, rot_z), bend=0.03, flare=0.05, cols=4, rows=5, thick=0.01, ragged=0.12, seed=hash(name) % 97)
    c, s = math.cos(rot_z), math.sin(rot_z)
    tusk_mark(name + 'Mark', P, (x + s * 0.012, y - c * 0.012, z - h * 0.35), w * 0.55, rot=(0, 0, rot_z))
    tube(name + 'Bar', 0.02, 0.02, w + 0.1, mat('matte', POLE), P, at=(x - c * (w / 2 + 0.05), y - s * (w / 2 + 0.05), z + 0.02), rot=(0, math.pi / 2, rot_z), segs=6)


def drape(name, P, centre, r, z, h, w=0.6):
    """A ragged team hide thrown over the front of a roof, the mark on it."""
    x, y = centre
    sheet(name, w, h, mat('team'), P, at=(x, y - r * 0.35, z), rot=(-0.85, 0, 0), bend=0.08, flare=0.25, cols=5, rows=5, thick=0.012, ragged=0.15, seed=hash(name) % 89)
    tusk_mark(name + 'Mark', P, (x, y - r * 0.35 - math.sin(0.85) * h * 0.5 - 0.03, z - math.cos(0.85) * h * 0.45), w * 0.45, rot=(-0.85, 0, 0))


def pole_banner(name, P, at, h=1.2):
    x, y, z = at
    tube(name + 'Pole', 0.035, 0.035, h, mat('matte', POLE), P, at=at, segs=6)
    sheet(name + 'Flag', 0.08, 0.26, mat('team'), P, at=(x + 0.04, y, z + h - 0.02), rot=(0, 0, -math.pi / 2), bend=0.05, flare=-0.4, cols=3, rows=3, thick=0.006, ragged=0.1, seed=hash(name) % 31)
    lathe(name + 'Skull', [(0.0, 0.0), (0.05, 0.01), (0.055, 0.05), (0.035, 0.08), (0.0, 0.085)], mat('matte', BONE), P, at=(x, y, z + h), segs=8, sub=1)


def palisade(name, P, a, b, h=0.55):
    """Sharpened stakes lashed together."""
    ln = math.hypot(b[0] - a[0], b[1] - a[1])
    n = max(2, round(ln / 0.14))
    for i in range(n):
        t = i / (n - 1)
        x = a[0] + (b[0] - a[0]) * t
        y = a[1] + (b[1] - a[1]) * t
        hh = h * (0.85 + 0.15 * math.sin(i * 2.3))
        tube(f'{name}{i}', 0.05, 0.05, hh, mat('matte', POLE if i % 2 else POLE_L), P, at=(x, y, 0.0), segs=5)
        lathe(f'{name}Tip{i}', [(0.05, 0.0), (0.0, 0.12)], mat('matte', '#c8a070'), P, at=(x, y, hh), segs=5)
    ang = math.atan2(b[1] - a[1], b[0] - a[0])
    for zz in (0.18, 0.38):
        tube(f'{name}Rope{zz}', 0.015, 0.015, ln, mat('matte', ROPE), P, at=(a[0], a[1], zz), rot=(0, math.pi / 2, ang), segs=4)


def watchtower(name, P, at, h=1.6):
    """A lashed pole tower with a reed-roofed platform and a ladder."""
    x, y, z = at
    for sx in (-1, 1):
        for sy in (-1, 1):
            tube(f'{name}Leg{sx}{sy}', 0.04, 0.035, h, mat('matte', POLE), P, at=(x + sx * 0.22, y + sy * 0.22, z), rot=(-sy * 0.06, sx * 0.06, 0), segs=6)
    for k in (0.35, 0.75):
        for sx in (-1, 1):
            tube(f'{name}Brace{k}{sx}', 0.02, 0.02, 0.5, mat('matte', POLE_L), P, at=(x - 0.25, y + sx * 0.22, z + h * k), rot=(0, math.pi / 2, 0), segs=4)
    lathe(f'{name}Floor', [(0.0, 0.0), (0.36, 0.0), (0.36, 0.06), (0.0, 0.06)], mat('matte', POLE_L), P, at=(x, y, z + h), segs=8)
    for i in range(8):
        a = 2 * math.pi * i / 8
        tube(f'{name}Rail{i}', 0.02, 0.02, 0.26, mat('matte', POLE), P, at=(x + math.cos(a) * 0.33, y + math.sin(a) * 0.33, z + h + 0.06), segs=4)
    reed_roof(f'{name}Roof', P, (x, y, z + h + 0.34), 0.34, 0.42, seed=hash(name) % 53, eave=0.08)
    for i in range(6):
        box(f'{name}Rung{i}', (0.22, 0.025, 0.025), mat('matte', POLE_L), P, at=(x, y - 0.32, z + 0.2 + i * h / 7), bevel=0.004)
    for sx in (-1, 1):
        tube(f'{name}Rail{sx}', 0.018, 0.018, h, mat('matte', POLE), P, at=(x + sx * 0.11, y - 0.32, z), segs=4)
    banner(f'{name}Banner', P, (x, y - 0.38, z + h - 0.05), 0.26, 0.42)


def trophy_skull(name, P, at, s=1.0, horns=True):
    """A great horned skull."""
    x, y, z = at
    lump(name, 0.16 * s, mat('matte', BONE), P, at=at, scale=(1.1, 0.9, 1.0), seed=7, rough=0.05, segs=12, rings=8)
    lump(name + 'Snout', 0.1 * s, mat('matte', BONE), P, at=(x, y - 0.1 * s, z - 0.08 * s), scale=(0.9, 1.0, 0.7), seed=8, rough=0.05, segs=10, rings=6)
    for sx in (-1, 1):
        sphere(f'{name}Eye{sx}', 0.04 * s, mat('matte', '#24160c'), P, at=(x + sx * 0.06 * s, y - 0.13 * s, z + 0.03 * s), segs=8, rings=6)
        if horns:
            curve_tube(f'{name}Horn{sx}', [(x + sx * 0.13 * s, y, z + 0.05 * s), (x + sx * 0.3 * s, y - 0.04 * s, z + 0.1 * s), (x + sx * 0.36 * s, y - 0.1 * s, z + 0.3 * s)], 0.05 * s, mat('matte', TUSK), P, taper=[1, 0.7, 0.15])


def tusks_round(P, cx, cy, r, z, n, length, start=0.0, spread=2 * math.pi, name='rt'):
    for i in range(n):
        a = start + spread * i / max(1, n - (0 if spread >= 2 * math.pi - 1e-6 else 1))
        x, y = cx + math.cos(a) * r, cy + math.sin(a) * r
        curve_tube(f'{name}{i}', [(x, y, z), (x + math.cos(a) * length * 0.35, y + math.sin(a) * length * 0.35, z + length * 0.45), (x + math.cos(a) * length * 0.2, y + math.sin(a) * length * 0.2, z + length)], 0.05, mat('matte', TUSK), P, taper=[1, 0.75, 0.15])


# ---- the buildings -----------------------------------------------------------------------------


def clanhall(tier=1):
    P = pivot('root')
    ground_skirt(P, 3.9, 3.9, seed=81)
    top = mud_hall('hall', P, (0, 0.15, 0.0), 1.15, 0.75, seed=82)
    reed_roof('roof', P, (0, 0.15, top - 0.05), 1.35 if tier < 3 else 1.5, 1.35 if tier < 3 else 1.55, seed=83, eave=0.16)
    drape('roofDrape', P, (0, 0.15), 1.35, top + 0.75, 0.7, 0.8)
    door('door', P, (0, -1.02, 0.26), 0.55, 0.62)
    banner('frontBanner', P, (0, -1.08, top + 0.15), 0.5, 0.55)
    # Tusks curling up from the roof's base, and the eave hung with bone charms.
    tusks_round(P, 0, 0.15, 1.3, top - 0.05, 8 if tier < 3 else 12, 0.55 if tier < 3 else 0.7, name='roofTusk')
    for i in range(10):
        a = 2 * math.pi * i / 10 + 0.3
        lathe(f'charm{i}', [(0.02, 0.0), (0.0, 0.1)], mat('matte', BONE), P, at=(math.cos(a) * 1.4, 0.15 + math.sin(a) * 1.4, top - 0.2), rot=(math.pi, 0, 0), segs=5)
    barrel('barrel', P, (1.2, -1.2, 0.0))
    lump('logs', 0.18, mat('matte', POLE_L), P, at=(-1.35, -1.1, 0.1), scale=(1.8, 0.8, 0.6), seed=84, rough=0.1, segs=10, rings=6)
    if tier >= 2:
        # Warlodge: a watch tower at the back corner and a palisade either side of the door.
        watchtower('tower', P, (1.3, 1.2, 0.0), 1.7)
        palisade('palL', P, (-1.85, -1.5), (-0.55, -1.5))
        palisade('palR', P, (0.55, -1.5), (1.85, -1.5))
        for sx in (-1, 1):
            pole_banner(f'gateBanner{sx}', P, (sx * 0.5, -1.55, 0.0), 1.3)
            banner(f'sideBanner{sx}', P, (sx * 1.22, 0.1, top - 0.1), 0.34, 0.5, rot_z=sx * math.pi / 2)
    if tier >= 3:
        # Great Stronghold: a second tower, a great horned skull over the door, iron-bound gates.
        watchtower('tower2', P, (-1.3, 1.2, 0.0), 2.0)
        trophy_skull('greatSkull', P, (0, -1.12, top + 0.55), 1.5)
        for sx in (-1, 1):
            box(f'gateBand{sx}', (0.6, 0.02, 0.04), mat('metal', IRON), P, at=(0, -1.07, 0.5 + sx * 0.15), bevel=0.005)
            tusks_round(P, sx * 0.75, -1.5, 0.0, 0.0, 1, 0.9, start=-math.pi / 2, spread=0.0, name=f'gateTusk{sx}')
    return P


def burrow():
    """Burrow Huts: three small mud domes round a cooking fire, a drying rack."""
    P = pivot('root')
    ground_skirt(P, 1.9, 1.9, seed=91)
    for i, (x, y, r) in enumerate(((-0.45, 0.35, 0.42), (0.5, 0.3, 0.38), (0.0, -0.3, 0.33))):
        lathe(f'dome{i}', [(r, 0.0), (r * 0.95, r * 0.5), (r * 0.6, r * 0.9), (0.0, r)], mat('matte', MUD), P, at=(x, y, 0.0), segs=16, sub=1)
        reed_roof(f'cap{i}', P, (x, y, r * 0.7), r * 0.75, r * 0.8, seed=92 + i, eave=0.06)
        a = math.atan2(-y, -x) if (x, y) != (0, 0) else -math.pi / 2
        box(f'hole{i}', (0.16, 0.06, 0.2), mat('matte', '#24160c'), P, at=(x + math.cos(a) * r * 0.92, y + math.sin(a) * r * 0.92, 0.1), rot=(0, 0, a + math.pi / 2), bevel=0.03)
    banner('banner', P, (0.5, 0.3 - 0.4, 0.55), 0.18, 0.28)
    # Fire and pot.
    for i in range(6):
        a = 2 * math.pi * i / 6
        lump(f'fireStone{i}', 0.05, mat('matte', '#8a8478'), P, at=(0.55 + math.cos(a) * 0.14, -0.45 + math.sin(a) * 0.14, 0.03), seed=95 + i, rough=0.2, segs=6, rings=4)
    lump('fire', 0.08, mat('glow', '#ff9a2a'), P, at=(0.55, -0.45, 0.07), scale=(1, 1, 1.5), seed=99, rough=0.3, segs=8, rings=5)
    lathe('pot', [(0.0, 0.0), (0.09, 0.02), (0.1, 0.08), (0.07, 0.12)], mat('metal', '#3a3a3e'), P, at=(0.55, -0.45, 0.2), segs=10)
    for sx in (-1, 1):
        tube(f'potPole{sx}', 0.02, 0.02, 0.42, mat('matte', POLE), P, at=(0.55 + sx * 0.18, -0.45, 0.0), rot=(0, -sx * 0.3, 0), segs=4)
    for sx in (-0.75, -0.25):
        tube(f'rackPost{sx}', 0.025, 0.025, 0.55, mat('matte', POLE), P, at=(sx, -0.75, 0.0), segs=4)
    tube('rackBar', 0.02, 0.02, 0.55, mat('matte', POLE), P, at=(-0.78, -0.75, 0.52), rot=(0, math.pi / 2, 0), segs=4)
    for i in range(3):
        box(f'hide{i}', (0.1, 0.01, 0.2), mat('matte', '#a8603a'), P, at=(-0.68 + i * 0.16, -0.75, 0.4), bevel=0.01)
    return P


def warcamp():
    """War Camp: an open lodge under a ragged team awning, weapon racks, targets, a boar pen."""
    P = pivot('root')
    ground_skirt(P, 2.9, 2.9, seed=101)
    for sx in (-1, 1):
        for sy in (-1, 1):
            tube(f'post{sx}{sy}', 0.06, 0.06, 1.0, mat('matte', POLE), P, at=(sx * 0.9, 0.3 + sy * 0.6, 0.0), segs=6)
    # A pitched hide roof, team-coloured, with tusks at the ridge ends.
    for sx in (-1, 1):
        box(f'roof{sx}', (1.1, 1.6, 0.04), mat('team'), P, at=(sx * 0.48, 0.3, 1.2), rot=(0, sx * 0.55, 0), bevel=0.02)
    tusk_mark('roofMark', P, (0.48, -0.51, 1.15), 0.3, rot=(0, 0, 0))
    tube('ridge', 0.05, 0.05, 1.8, mat('matte', POLE), P, at=(0, -0.6, 1.47), rot=(-math.pi / 2, 0, 0), segs=6)
    for y in (-0.6, 1.2):
        for sx in (-1, 1):
            curve_tube(f'ridgeTusk{y}{sx}', [(0, y, 1.47), (sx * 0.15, y + (-0.1 if y < 0 else 0.1), 1.62), (sx * 0.08, y + (-0.18 if y < 0 else 0.18), 1.8)], 0.05, mat('matte', TUSK), P, taper=[1, 0.7, 0.15])
    reed_roof('reedBack', P, (0, 0.9, 0.0), 0.7, 0.9, seed=102, eave=0.06)
    # Weapon rack with spears and round shields; a training target; a boar in a pen.
    for i in range(5):
        tube(f'spear{i}', 0.015, 0.015, 1.0, mat('matte', POLE_L), P, at=(-1.25, -0.6 + i * 0.12, 0.0), rot=(0.15, 0, 0), segs=4)
        lathe(f'spearTip{i}', [(0.03, 0.0), (0.0, 0.12)], mat('metal', IRON), P, at=(-1.25, -0.45 + i * 0.12, 0.98), segs=4)
    for i in range(2):
        lathe(f'shield{i}', [(0.0, 0.02), (0.17, 0.0), (0.0, -0.02)], mat('matte', '#8a5a34'), P, at=(-0.4 + i * 0.4, -0.9, 0.3), rot=(math.pi / 2, 0, 0), segs=14)
        torus(f'shieldRim{i}', 0.17, 0.015, mat('metal', IRON), P, at=(-0.4 + i * 0.4, -0.92, 0.3), rot=(math.pi / 2, 0, 0), segs=16, rsegs=3)
    for r, c in ((0.2, '#efe6d0'), (0.13, '#c8402e'), (0.06, '#efe6d0')):
        lathe(f'target{r}', [(0.0, 0.0), (r, 0.0), (r, 0.04), (0.0, 0.04)], mat('matte', c), P, at=(1.1, -1.0, 0.45), rot=(math.pi / 2, 0, 0), segs=14)
    tube('targetPost', 0.03, 0.03, 0.42, mat('matte', POLE), P, at=(1.1, -0.98, 0.0), segs=4)
    palisade('pen', P, (0.5, 1.4), (1.4, 1.4), 0.35)
    lump('penBoar', 0.2, mat('matte', '#6e4630'), P, at=(0.95, 1.05, 0.2), scale=(0.8, 1.4, 0.8), seed=103, rough=0.15, segs=10, rings=6)
    for sx in (-1, 1):
        pole_banner(f'banner{sx}', P, (sx * 1.3, -1.2, 0.0), 1.2)
    return P


def timberyard():
    """Timber Yard: a reed-roofed shed, log piles, a saw horse with a saw, a crane with a log bundle."""
    P = pivot('root')
    ground_skirt(P, 2.9, 2.9, seed=111)
    for sx in (-1, 1):
        for sy in (-1, 1):
            tube(f'post{sx}{sy}', 0.05, 0.05, 0.85, mat('matte', POLE), P, at=(sx * 0.7 + 0.2, 0.5 + sy * 0.45, 0.0), segs=6)
    for sx in (-1, 1):
        box(f'roof{sx}', (0.9, 1.25, 0.08), mat('matte', REED), P, at=(0.2 + sx * 0.38, 0.5, 1.05), rot=(0, sx * 0.5, 0), bevel=0.03)
    box('ridgeBanner', (0.5, 0.02, 0.4), mat('team'), P, at=(0.2, -0.15, 0.95), bevel=0.01)
    tusk_mark('shedMark', P, (0.2, -0.17, 1.0), 0.22)
    for i in range(3):
        for j in range(3 - i):
            tube(f'log{i}{j}', 0.12, 0.12, 0.9, mat('matte', POLE_L if (i + j) % 2 else '#7a5230'), P, at=(-1.3, -0.7 + j * 0.25 + i * 0.12, 0.12 + i * 0.21), rot=(0, math.pi / 2, 0), segs=10)
            lathe(f'logEnd{i}{j}', [(0.0, 0.0), (0.12, 0.0), (0.0, 0.005)], mat('matte', '#d8b888'), P, at=(-1.3, -0.7 + j * 0.25 + i * 0.12, 0.12 + i * 0.21), rot=(0, -math.pi / 2, 0), segs=10)
    # Saw horse.
    for sx in (-1, 1):
        tube(f'horseLeg{sx}', 0.03, 0.03, 0.45, mat('matte', POLE), P, at=(0.6, -0.95 + sx * 0.15, 0.0), rot=(sx * 0.3, 0, 0), segs=4)
    tube('sawLog', 0.1, 0.1, 0.8, mat('matte', POLE_L), P, at=(0.2, -0.95, 0.45), rot=(0, math.pi / 2, 0), segs=10)
    extrude('saw', [(0.0, 0.0), (0.45, 0.0), (0.45, 0.1), (0.0, 0.06)], 0.01, mat('metal', '#a8b0b8'), P, at=(0.5, -0.95, 0.56), bevel=0.002)
    lump('stump', 0.16, mat('matte', '#7a5230'), P, at=(1.1, -0.5, 0.1), scale=(1, 1, 0.8), seed=112, rough=0.1, segs=10, rings=6)
    # Crane with a hanging log bundle.
    tube('craneMast', 0.05, 0.05, 1.6, mat('matte', POLE), P, at=(1.2, 0.9, 0.0), segs=6)
    tube('craneArm', 0.04, 0.04, 0.9, mat('matte', POLE), P, at=(1.2, 0.9, 1.55), rot=(math.pi / 2 - 0.2, 0, 0), segs=6)
    curve_tube('craneRope', [(1.2, 0.05, 1.68), (1.2, 0.05, 1.1)], 0.01, mat('matte', ROPE), P, segs=4)
    for i in range(3):
        tube(f'bundle{i}', 0.07, 0.07, 0.5, mat('matte', POLE_L), P, at=(0.95, 0.05 + (i - 1) * 0.12, 0.95 + (i % 2) * 0.1), rot=(0, math.pi / 2, 0), segs=8)
    return P


def bonewatch():
    """Bone Watch: a tall lashed tower with a reed roof, tusks, a spear rack at its foot."""
    P = pivot('root')
    ground_skirt(P, 1.8, 1.8, seed=121)
    watchtower('watch', P, (0, 0, 0.0), 2.0)
    for sx in (-1, 1):
        curve_tube(f'sideTusk{sx}', [(sx * 0.25, -0.2, 2.0), (sx * 0.5, -0.3, 2.1), (sx * 0.55, -0.28, 2.35)], 0.05, mat('matte', TUSK), P, taper=[1, 0.7, 0.15])
    trophy_skull('skull', P, (0, -0.42, 1.55), 0.7)
    for i in range(4):
        tube(f'rackSpear{i}', 0.014, 0.014, 0.8, mat('matte', POLE_L), P, at=(0.55, -0.4 + i * 0.1, 0.0), rot=(0.2, 0, 0), segs=4)
        lathe(f'rackTip{i}', [(0.025, 0.0), (0.0, 0.1)], mat('metal', IRON), P, at=(0.55, -0.24 + i * 0.1, 0.78), segs=4)
    return P


def shrine():
    """Ancestor Shrine: a ring of standing stones round a stepped stone dais, giant tusks, candles,
    a skull altar, banners strung between the tusks."""
    P = pivot('root')
    ground_skirt(P, 2.9, 2.9, seed=131)
    for k, r in enumerate((1.05, 0.8, 0.55)):
        lathe(f'step{k}', [(0.0, 0.0), (r, 0.0), (r, 0.1), (0.0, 0.1)], mat('matte', '#8a8478' if k % 2 else '#9a9488'), P, at=(0, 0.1, k * 0.1), segs=18)
    for i, a in enumerate((2.2, 1.57, 0.94)):
        x, y = math.cos(a) * 0.55, 0.1 + math.sin(a) * 0.55
        curve_tube(f'bigTusk{i}', [(x, y, 0.3), (x * 1.1, y + 0.1, 1.0), (x * 0.9, y + 0.05, 1.6), (x * 0.5, y - 0.15, 1.95)], 0.13 if i == 1 else 0.11, mat('matte', TUSK), P, taper=[1.0, 0.9, 0.6, 0.15])
    for sx in (-1, 1):
        lump(f'stone{sx}', 0.3, mat('matte', '#7a7670'), P, at=(sx * 1.05, -0.2, 0.4), scale=(0.7, 0.5, 1.4), seed=132 + (sx > 0), rough=0.12, segs=10, rings=7)
        extrude(f'rune{sx}', [(-0.04, 0.0), (0.0, 0.12), (0.04, 0.0), (0.0, -0.06)], 0.01, mat('glow', '#c08aff'), P, at=(sx * 1.05, -0.36, 0.5), bevel=0.002)
        banner(f'tuskBanner{sx}', P, (sx * 0.4, -0.15, 1.25), 0.22, 0.4)
    trophy_skull('altarSkull', P, (0, -0.05, 0.45), 0.9)
    for i in range(5):
        a = -math.pi / 2 + (i - 2) * 0.45
        x, y = math.cos(a) * 0.78, 0.1 + math.sin(a) * 0.78
        lathe(f'candle{i}', [(0.0, 0.0), (0.035, 0.0), (0.035, 0.12), (0.0, 0.12)], mat('matte', BONE), P, at=(x, y, 0.2), segs=8)
        lump(f'flame{i}', 0.03, mat('glow', '#ffb43a'), P, at=(x, y, 0.36), scale=(1, 1, 1.6), seed=135 + i, rough=0.2, segs=6, rings=4)
    return P


def scrapforge():
    """Scrap Forge: a reed-roofed open smithy over a stone furnace with a glowing mouth, an anvil,
    weapon racks, shields, a tusk frame."""
    P = pivot('root')
    ground_skirt(P, 2.9, 2.9, seed=141)
    for sx in (-1, 1):
        for sy in (-1, 1):
            tube(f'post{sx}{sy}', 0.06, 0.06, 0.95, mat('matte', POLE), P, at=(sx * 0.95, 0.2 + sy * 0.75, 0.0), segs=6)
    reed_roof('roof', P, (0, 0.2, 0.92), 1.25, 1.1, seed=142, eave=0.12)
    drape('roofDrape', P, (0, 0.2), 1.25, 1.55, 0.55, 0.6)
    tusks_round(P, 0, 0.2, 1.2, 0.9, 6, 0.5, start=math.pi, spread=math.pi, name='frontTusk')
    banner('banner', P, (0.55, -0.62, 0.9), 0.36, 0.5)
    lathe('furnace', [(0.0, 0.0), (0.42, 0.0), (0.4, 0.5), (0.25, 0.75), (0.12, 1.05), (0.0, 1.06)], mat('matte', '#7a7670'), P, at=(-0.35, 0.35, 0.0), segs=14, sub=1)
    for k in range(4):
        torus(f'furnaceBand{k}', 0.4 - k * 0.06, 0.02, mat('matte', '#5a5650'), P, at=(-0.35, 0.35, 0.15 + k * 0.17), segs=14, rsegs=3)
    lump('furnaceMouth', 0.14, mat('glow', '#ff7a1a'), P, at=(-0.35, 0.0, 0.28), scale=(1.1, 0.4, 0.9), seed=143, rough=0.15, segs=8, rings=6)
    # Anvil on a stump, a hammer, a rack of spears and an iron shield with the mark.
    lump('stump', 0.18, mat('matte', '#7a5230'), P, at=(0.45, -0.05, 0.14), scale=(1, 1, 0.9), seed=144, rough=0.1, segs=10, rings=6)
    box('anvil', (0.34, 0.14, 0.1), mat('metal', '#4a4e56'), P, at=(0.45, -0.05, 0.35), bevel=0.02)
    lathe('anvilHorn', [(0.06, 0.0), (0.0, 0.16)], mat('metal', '#4a4e56'), P, at=(0.62, -0.05, 0.35), rot=(0, math.pi / 2, 0), segs=8)
    for i in range(4):
        tube(f'rack{i}', 0.014, 0.014, 0.85, mat('matte', POLE_L), P, at=(-1.15, -0.4 + i * 0.12, 0.0), rot=(0.15, 0, 0), segs=4)
        lathe(f'rackTip{i}', [(0.028, 0.0), (0.0, 0.12)], mat('metal', IRON), P, at=(-1.15, -0.27 + i * 0.12, 0.83), segs=4)
    extrude('ironShield', [(-0.16, 0.18), (0.16, 0.18), (0.16, -0.05), (0.0, -0.22), (-0.16, -0.05)], 0.03, mat('metal', IRON), P, at=(1.05, -0.65, 0.4), bevel=0.01)
    tusk_mark('ironShieldMark', P, (1.05, -0.668, 0.42), 0.18)
    return P


def brewhut():
    """Brew Hut: a mossy reed hut on a jetty over a pond, a bubbling green cauldron, hanging gourds,
    mushrooms, a basket of purple caps."""
    P = pivot('root')
    ground_skirt(P, 2.9, 2.9, seed=151)
    lathe('pond', [(0.0, 0.0), (0.7, 0.0), (0.72, 0.01), (0.0, 0.01)], mat('glow', '#3a8a8a'), P, at=(-0.6, -0.7, 0.0), scale=(1.3, 1, 1), segs=18)
    top = mud_hall('hut', P, (0.25, 0.3, 0.0), 0.85, 0.6, seed=152)
    reed_roof('roof', P, (0.25, 0.3, top - 0.05), 1.0, 1.15, seed=153, eave=0.12)
    drape('roofDrape', P, (0.25, 0.3), 1.0, top + 0.55, 0.5, 0.5)
    for i in range(5):
        lump(f'moss{i}', 0.16, mat('matte', '#6f9a34'), P, at=(0.25 + math.cos(i * 1.3) * 0.6, 0.3 + math.sin(i * 1.3) * 0.6, top + 0.25), scale=(1.4, 1.1, 0.4), seed=154 + i, rough=0.3, segs=8, rings=5)
    door('door', P, (0.25, -0.55, 0.26), 0.45, 0.55)
    banner('banner', P, (0.8, -0.35, top + 0.05), 0.28, 0.42)
    for i in range(4):
        box(f'jetty{i}', (0.7, 0.16, 0.04), mat('matte', POLE_L), P, at=(-0.55, -0.35 - i * 0.18, 0.1), bevel=0.01)
    lathe('cauldron', [(0.0, 0.0), (0.22, 0.03), (0.26, 0.15), (0.22, 0.3), (0.2, 0.32)], mat('metal', '#3a3a3e'), P, at=(-0.75, 0.55, 0.06), segs=14, sub=1)
    lump('brew', 0.19, mat('glow', '#5aff8a'), P, at=(-0.75, 0.55, 0.36), scale=(1, 1, 0.25), seed=158, rough=0.2, segs=10, rings=5)
    for i in range(4):
        lathe(f'gourd{i}', [(0.0, 0.0), (0.05, 0.01), (0.06, 0.06), (0.03, 0.1), (0.0, 0.12)], mat('matte', '#c08040' if i % 2 else '#a06a32'), P, at=(-0.1 + i * 0.25, -0.62, top - 0.35), segs=10, sub=1)
    for i in range(4):
        lathe(f'mushroom{i}', [(0.0, 0.0), (0.08, 0.0), (0.06, 0.04), (0.0, 0.06)], mat('matte', '#9a6ad8'), P, at=(1.05 + (i % 2) * 0.12, -0.8 + i * 0.12, 0.15 + (i % 2) * 0.05), segs=10)
        tube(f'stem{i}', 0.02, 0.02, 0.15, mat('matte', BONE), P, at=(1.05 + (i % 2) * 0.12, -0.8 + i * 0.12, 0.0), segs=5)
    return P


def ogrepit():
    """Ogre Pit: a stake-walled sandy pit under a ragged hide awning, a plank ramp, boulder piles,
    big training targets, a horned skull over the gate."""
    P = pivot('root')
    ground_skirt(P, 2.9, 2.9, seed=161)
    lathe('pitFloor', [(0.0, 0.0), (1.05, 0.0), (1.05, 0.03), (0.0, 0.03)], mat('matte', '#c8a870'), P, at=(0, 0.15, 0.0), segs=18)
    palisade('wallL', P, (-1.3, -0.9), (-1.3, 1.25), 0.7)
    palisade('wallR', P, (1.3, -0.9), (1.3, 1.25), 0.7)
    palisade('wallB', P, (-1.3, 1.25), (1.3, 1.25), 0.7)
    palisade('wallFL', P, (-1.3, -0.9), (-0.45, -0.9), 0.7)
    palisade('wallFR', P, (0.45, -0.9), (1.3, -0.9), 0.7)
    for sx in (-1, 1):
        tube(f'awnPost{sx}', 0.05, 0.05, 1.3, mat('matte', POLE), P, at=(sx * 1.2, 1.15, 0.0), segs=6)
    sheet('awning', 2.3, 0.9, mat('team'), P, at=(0, 1.2, 1.3), rot=(-1.2, 0, 0), bend=0.04, cols=8, rows=4, thick=0.01, ragged=0.15, seed=162)
    tusk_mark('awningMark', P, (0, 0.75, 1.1), 0.3, rot=(-1.2, 0, 0))
    trophy_skull('gateSkull', P, (0, -0.95, 0.9), 1.0)
    for i in range(4):
        box(f'ramp{i}', (0.6, 0.18, 0.04), mat('matte', POLE_L), P, at=(0, -1.0 - i * 0.16, 0.12 - i * 0.03), rot=(0.25, 0, 0), bevel=0.01)
    for i, (x, y, r) in enumerate(((-0.7, -0.4, 0.22), (-0.45, -0.55, 0.18), (-0.6, -0.15, 0.17), (0.65, 0.6, 0.2), (0.85, 0.35, 0.16))):
        lump(f'boulder{i}', r, mat('matte', '#8a8478'), P, at=(x, y, r * 0.8), seed=165 + i, rough=0.3, segs=10, rings=6)
    for k, x in enumerate((-0.3, 0.4)):
        for r, c in ((0.26, '#efe6d0'), (0.17, '#c8402e'), (0.08, '#efe6d0')):
            lathe(f'target{k}{r}', [(0.0, 0.0), (r, 0.0), (r, 0.05), (0.0, 0.05)], mat('matte', c), P, at=(x, 1.0, 0.55), rot=(math.pi / 2, 0, 0), segs=16)
    return P
