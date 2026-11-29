"""One clip per action, each pushed to an NLA track carrying the clip name."""
import math

import bpy

LIFT = 0.4


def clip(obj, name, keys):
    """keys: list of (frame, location offset, rotation in degrees) relative to the rest pose."""
    base = obj.location.copy()
    rest = obj.rotation_euler.copy()
    for frame, offset, degrees in keys:
        obj.location = [base[i] + offset[i] for i in range(3)]
        obj.rotation_euler = [rest[i] + math.radians(degrees[i]) for i in range(3)]
        obj.keyframe_insert("location", frame=frame)
        obj.keyframe_insert("rotation_euler", frame=frame)
    data = obj.animation_data
    action = data.action
    action.name = name
    track = data.nla_tracks.new()
    track.name = name
    track.strips.new(name, 1, action)
    data.action = None
    obj.location, obj.rotation_euler = base, rest


def lid_open(lid):
    clip(lid, "lid_open", [
        (1, (0, 0, 0), (0, 0, 0)),
        (12, (0, 0.15, 1.0), (14, -4, 0)),
        (24, (0, 1.6, 1.25), (52, -3, 0)),
        (33, (0, 2.45, 0.95), (70, 0, 0)),
    ])


def food_lift(obj, name):
    """Focus (rise), dissect (hold and turn), leave (return) across three seconds."""
    clip(obj, name, [
        (1, (0, 0, 0), (0, 0, 0)),
        (10, (0, 0, LIFT * 0.7), (0, 0, 0)),
        (22, (0, 0, LIFT), (8, 0, 22)),
        (68, (0, 0, LIFT + 0.04), (8, 0, 30)),
        (80, (0, 0, LIFT * 0.7), (0, 0, 0)),
        (90, (0, 0, 0), (0, 0, 0)),
    ])


def tray_idle(root):
    clip(root, "tray_idle", [
        (frame, (0, 0, 0), (0, 0, angle))
        for frame, angle in ((1, 0), (31, 0.7), (61, 0), (91, -0.7), (121, 0))
    ])


def root_for(children):
    root = bpy.data.objects.new("tray_root", None)
    bpy.context.scene.collection.objects.link(root)
    for child in children:
        child.parent = root
    return root
