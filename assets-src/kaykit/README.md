# KayKit source assets (CC0)

Source files for the rigged units (`?units=rig`, the default, and the unit lab at `?lab=units`).

| Pack | Author | Licence | Used for |
| --- | --- | --- | --- |
| KayKit Adventurers 2.0 (free tier) | Kay Lousberg, www.kaylousberg.com | CC0 1.0 | Body parts (Knight, Barbarian, Ranger, Rogue_Hooded heads/bodies), the 1H sword, axe and bow, the colour-ramp textures |
| KayKit Character Animations 1.1 (free tier) | Kay Lousberg, www.kaylousberg.com | CC0 1.0 | The Rig_Medium skeleton and every animation clip (`public/models/rig/anims.glb`) |

Copied from the Solborg project (`assets/characters/kaykit`, fetched there from itch.io on 2026-12-07).
The licence texts are in this folder and next to the built models in `public/models/rig/`.

Nothing here is loaded by the game directly. `scripts/models/rig/anims.py` and
`scripts/models/rig/bodies.py` (Blender's `bpy` module, `pip install bpy`) turn these into the
files in `public/models/rig/`: they reproportion the bodies, recolour them into one atlas per
unit with team-colour cells, add our own armour, headgear and weapons, and bake everything onto
one skinned mesh per unit.

```
python3 scripts/models/rig/anims.py
python3 scripts/models/rig/bodies.py            # all bodies, or name some: guard laborer ...
```
