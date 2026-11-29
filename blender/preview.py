"""Bright preview lighting and camera for checking the scene in Blender (never exported)."""
import math

import bpy
from mathutils import Vector


def sun(name, rotation, energy, color):
    data = bpy.data.lights.new(name, "SUN")
    data.energy, data.color, data.angle = energy, color, math.radians(20)
    obj = bpy.data.objects.new(name, data)
    obj.rotation_euler = [math.radians(a) for a in rotation]
    bpy.context.scene.collection.objects.link(obj)


def camera(eye, target, lens=45):
    obj = bpy.data.objects.get("preview_cam")
    if obj is None:
        obj = bpy.data.objects.new("preview_cam", bpy.data.cameras.new("preview_cam"))
        bpy.context.scene.collection.objects.link(obj)
    obj.data.lens = lens
    obj.location = eye
    obj.rotation_euler = (Vector(target) - Vector(eye)).to_track_quat("-Z", "Y").to_euler()
    bpy.context.scene.camera = obj


def setup():
    world = bpy.context.scene.world or bpy.data.worlds.new("preview_world")
    bpy.context.scene.world = world
    world.use_nodes = True
    background = next(n for n in world.node_tree.nodes if n.type == "BACKGROUND")
    background.inputs["Color"].default_value = (0.85, 0.82, 0.76, 1)
    background.inputs["Strength"].default_value = 0.8
    sun("preview_key", (40, -30, 0), 2.6, (1.0, 0.93, 0.82))
    sun("preview_fill", (55, 55, 0), 1.0, (0.9, 0.95, 1.0))
    camera((0, -6.2, 6.0), (0, 0.1, 0.3))
    bpy.context.scene.render.resolution_x = 1280
    bpy.context.scene.render.resolution_y = 800
