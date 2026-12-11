"""Pack the KayKit Rig_Medium animation clips the game uses into one small
file with only the skeleton (no mannequin meshes): public/models/rig/anims.glb.

    python3 scripts/models/rig/anims.py
"""
import os
import bpy

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
SRC = os.path.join(ROOT, 'assets-src', 'kaykit', 'animations')
OUT = os.path.join(ROOT, 'public', 'models', 'rig', 'anims.glb')

LIBS = ['General', 'MovementBasic', 'CombatMelee', 'CombatRanged', 'Tools']
# Every clip the unit specs (src/render3d/rigUnits.ts) can name.
KEEP = {
    'Idle_A', 'Idle_B', 'Hit_A', 'Hit_B', 'Death_A', 'Death_B', 'Interact', 'PickUp', 'Throw', 'Use_Item', 'Spawn_Ground',
    'Walking_A', 'Walking_B', 'Walking_C', 'Running_A', 'Running_B',
    'Melee_1H_Attack_Chop', 'Melee_1H_Attack_Slice_Diagonal', 'Melee_1H_Attack_Slice_Horizontal', 'Melee_1H_Attack_Stab',
    'Melee_1H_Attack_Jump_Chop', 'Melee_2H_Attack_Chop', 'Melee_2H_Attack_Slice', 'Melee_2H_Attack_Stab', 'Melee_2H_Attack_Spin',
    'Melee_2H_Idle', 'Melee_Block', 'Melee_Blocking', 'Melee_Block_Attack', 'Melee_Unarmed_Idle', 'Melee_Unarmed_Attack_Punch_A',
    'Melee_Dualwield_Attack_Chop', 'Melee_Dualwield_Attack_Slice',
    'Ranged_Bow_Idle', 'Ranged_Bow_Aiming_Idle', 'Ranged_Bow_Draw', 'Ranged_Bow_Release', 'Ranged_1H_Shoot', 'Ranged_2H_Shoot',
    'Ranged_2H_Aiming', 'Ranged_2H_Reload', 'Ranged_Magic_Raise', 'Ranged_Magic_Shoot', 'Ranged_Magic_Spellcasting', 'Ranged_Magic_Summon',
    'Chop', 'Chopping', 'Pickaxing', 'Hammering', 'Digging', 'Holding_A', 'Holding_B', 'Holding_C', 'Working_A', 'Working_B', 'Sawing',
}

bpy.ops.wm.read_factory_settings(use_empty=True)
arm = None
for lib in LIBS:
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=os.path.join(SRC, f'Rig_Medium_{lib}.glb'))
    new = [o for o in bpy.data.objects if o not in before]
    for o in new:
        if o.type == 'ARMATURE' and arm is None:
            arm = o
    for o in new:
        if o is not arm:
            bpy.data.objects.remove(o, do_unlink=True)
for a in list(bpy.data.actions):
    base = a.name.split('_Rig_Medium')[0].split('.')[0]
    if base not in KEEP or base in {x.name for x in bpy.data.actions if x is not a and x.name == base}:
        bpy.data.actions.remove(a)
        continue
    a.name = base
    a.use_fake_user = True
# Each clip as an NLA strip, so the exporter writes them all.
arm.animation_data_create()
arm.animation_data.action = None
for tr in list(arm.animation_data.nla_tracks):
    arm.animation_data.nla_tracks.remove(tr)
for a in bpy.data.actions:
    tr = arm.animation_data.nla_tracks.new()
    tr.name = a.name
    tr.strips.new(a.name, int(a.frame_range[0]), a)
    tr.mute = True
os.makedirs(os.path.dirname(OUT), exist_ok=True)
bpy.ops.object.select_all(action='DESELECT')
arm.select_set(True)
bpy.ops.export_scene.gltf(filepath=OUT, export_format='GLB', use_selection=True, export_animations=True,
                          export_animation_mode='NLA_TRACKS', export_skins=True, export_optimize_animation_size=True)
print('clips', sorted(a.name for a in bpy.data.actions))
