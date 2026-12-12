# Rigged units: before and after

The first five units (Laborer, Guard, Archer, Thornguard, Marshal) now have **rigged models**:
one skinned mesh per unit on the shared KayKit skeleton, driven by KayKit's animation library,
dressed in our own armour, headgear and weapons from the concept sheets (`warcraft-style-a 2/`).
Every other unit still uses its older model and falls back to it automatically.

## Opening the comparison

```
npm run dev
```

| URL | What it shows |
| --- | --- |
| `http://localhost:5173/?lab=units` | **Unit lab.** One row per unit: older model, new rigged model and (for the Guard) the raw KayKit knight. The panel switches animation (idle, walk, attack, work, walk while moving), tool, zoom and row. |
| `?lab=units&rows=guard,thornguard` | Only some rows. `&ref=0` hides the KayKit knight; `&refs=barbarian,mage` adds raw KayKit bodies. |
| `?start=1&seed=3` | A normal game with the rigged models (they are the default). |
| `?start=1&seed=3&units=classic` | The same game with the older models, for a before/after with equal conditions. |

## Before / after

Same seed, camera, light, time and unit positions; only `&units=classic` differs. Blue Ironvale
(3 Guards, 4 Archers, the Marshal, 2 Laborers) meets 3 red Thornguards.

Close (camera distance 12):

![skirmish, close: before left, after right](rig/skirmish-close.jpg)

Normal game zoom (camera distance 21):

![skirmish at game zoom: before top, after bottom](rig/skirmish-normal.jpg)

The unit lab lineup at game zoom (left column older, right column rigged):

![lineup at game zoom](rig/lineup-normal.jpg)

Close-ups, idle (each pair: older left, rigged right):

![close-ups](rig/closeups.jpg)

Attacks (rigged): Guard and Archer, then Thornguard and Marshal.

![guard and archer attacks](rig/attack-guard-archer.jpg)
![thornguard and marshal attacks](rig/attack-thornguard-marshal.jpg)

## What changed

- **Skinned bodies and real animation.** The older models were rigid parts on pivots. The new
  ones bend at shoulders, elbows, hips and knees. Clips come from KayKit's library (1H chop, 2H
  chop, bow draw and release, chopping, pickaxing, hammering, idles, three walks). The blow still
  lands at the simulation's impact moment: each attack clip is retimed so that its hit frame
  lands at 70% of the windup the world drives. Walk playback still follows ground speed, so feet
  don't skate.
- **Character per unit, not one body recoloured:**
  - *Laborer.* Stocky with a round belly, a bearded face, a straw hat, team overalls with a bib
    and straps, a leather apron. Pick, axe or hammer depending on the job.
  - *Guard.* Heavy and square. A closed great helm with a T-slit and a tall team plume, double
    pauldrons with gold rims, a kite shield bearing the crown, held up while walking and fighting.
  - *Archer.* Light and long-legged. A team hood, a quiver, a longbow upright at the side; draws
    and looses with the bow vertical.
  - *Thornguard.* A bark-covered hulk with a horned, faceless wooden helm, leaves bursting from the
    shoulders and hips, a spiked mace, and a round spiked shield with a team spiral. Slow, heavy
    idle; overhead two-handed smash.
  - *Marshal (hero).* Taller than any soldier. Bareheaded, bearded and crowned, in bright steel,
    with a long team cape bearing a gold crown, a crown on the breastplate, a kite shield, and a
    crowned warhammer.
- **KayKit-style surfaces.** Each unit has one atlas of smooth colour ramps with a metal/roughness
  map: steel is metallic, cloth and wood are matte. Team colour is painted into marked cells at
  load, so it sits on plumes, hoods, tabards, overalls, shields and spirals rather than on whole
  bodies.
- **Proportions.** KayKit bodies are chibi (big head, short legs). Each unit is reproportioned on
  the skeleton: longer legs and torso, a smaller head, wider shoulders, bigger hands, and a hulk
  or stout build where the concept calls for one.

## Performance

Measured with 200 extra units (a mix of the five types, a quarter of them walking) in a normal
game, older models vs rigged, in headless Chromium:

| | Older models | Rigged |
| --- | --- | --- |
| Triangles in the scene | 4.96 M | 2.73 M |
| of which units | 4.55 M | 2.32 M |
| Meshes in the scene | 2,054 | 1,974 |
| CPU per frame, world update + skeletons | 8.5-9.4 ms | 7.6-9.3 ms (two runs each; within noise) |

Rigged units are about half the triangles of the older ones, with a similar mesh count and CPU
cost. Each rigged unit is one skinned mesh (plus a separate tool or load for the Laborer), with
materials shared per unit type and team. GPU frame time could not be measured here: the
container renders in software (SwiftShader), where 120 units take seconds per frame either way.
It should be checked on a real GPU.

## What remains

- Spread the pipeline to the other units (Rifleman, Knight, the Thornwild army, Myrclan, the
  other heroes, neutral creatures). Each needs a body function in
  `scripts/models/rig/bodies.py` and an entry in `RIG_UNITS` (`src/render3d/rigUnits.ts`).
- Faces still have KayKit's big-eyed, friendly look. The Marshal and Laborer read younger and
  cuter than the concept art; a sterner custom head would help the heroes most.
- The Laborer's carry poses (logs, sack) still use the walk clip unchanged; a carry clip
  (KayKit `Holding_*`) would read better.
- The hit frame of each attack clip (`hit` in `RIG_UNITS`) was set from the clip and checked by
  eye in frame strips, not measured. Fine-tune it if a blow looks early or late against the
  damage number.
- Death and hit-reaction clips exist in the library but are not wired to the world yet.
- The Thornguard's leaf skirt is readable but simple, and its mace is mostly hidden behind
  the shield from the default camera.

## Rebuilding the models

Rigged models are built with Blender's Python module (`pip install bpy`) from the CC0 KayKit
sources in `assets-src/kaykit/`:

```
python3 scripts/models/rig/anims.py      # the clip library
python3 scripts/models/rig/bodies.py     # every body, or name some
```
