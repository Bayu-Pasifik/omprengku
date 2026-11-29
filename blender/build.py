"""Rebuild the whole OmprengKu scene and export public/models/ompreng.glb.

Run inside Blender:
    ROOT = r"<repo path>"; exec(open(ROOT + r"\blender\build.py", encoding="utf-8").read())
"""
import importlib
import os
import sys

import bpy

if "ROOT" not in globals():
    ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "blender"))
MODULES = ["lib", "shapes", "produce", "tray", "rice", "food_hot", "food_cold", "animate",
           "props_room", "props_back", "props_mid", "props_front"]
for name in MODULES:
    importlib.reload(importlib.import_module(name))

import animate
import food_cold
import food_hot
import lib
import props_back
import props_front
import props_mid
import props_room
import rice
import tray


def wipe():
    for block in (bpy.data.objects, bpy.data.meshes, bpy.data.materials,
                  bpy.data.actions, bpy.data.lights, bpy.data.cameras):
        for item in list(block):
            block.remove(item)


def build():
    wipe()
    scene = bpy.context.scene
    scene.render.fps = 30
    scene.frame_start, scene.frame_end = 1, 121
    scene.frame_set(1)
    steel = lib.material("steel", "C9D1D8", 0.35, 0.85)
    body = tray.build_tray(steel)
    lid = tray.build_lid(steel)
    in_tray = [
        (rice.build_rice(), "rice_lift"),
        (food_hot.chicken(), "protein_lift"),
        (food_hot.tempeh(), "plant_protein_lift"),
        (food_hot.greens(), "veg_lift"),
        (food_cold.orange(), "fruit_lift"),
    ]
    root = animate.root_for([body, lid] + [food for food, _ in in_tray])
    animate.lid_open(lid)
    # The milk stands on the table, so it stays outside the swaying tray group.
    for food, name in in_tray + [(food_cold.milk(), "milk_lift")]:
        animate.food_lift(food, name)
    animate.tray_idle(root)
    props_room.build_room()
    props_back.build_back()
    props_mid.build_mid()
    props_front.build_front()
    scene.frame_set(1)


def export():
    path = os.path.join(ROOT, "public", "models", "ompreng.glb")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    bpy.context.scene.frame_set(1)
    bpy.ops.export_scene.gltf(
        filepath=path, export_format="GLB", export_apply=False,
        export_cameras=False, export_lights=False,
        export_animations=True, export_animation_mode="NLA_TRACKS",
        export_force_sampling=True,
        export_draco_mesh_compression_enable=True,
        export_draco_position_quantization=14,
        export_draco_normal_quantization=12)
    tris = 0
    for obj in bpy.context.scene.objects:
        if obj.type == "MESH":
            obj.data.calc_loop_triangles()
            tris += len(obj.data.loop_triangles)
    print(f"EXPORT {path} bytes={os.path.getsize(path)} triangles={tris}")


build()
export()
