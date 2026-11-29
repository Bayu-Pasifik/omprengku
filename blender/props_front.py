"""Foreground props: linked leaf copies, spices and a small spoon."""
import bpy

import lib
import produce
import shapes
from props_room import TABLE_Z

LEAVES = (
    ((-3.1, -2.35, 0.06), 0.5, 1.0), ((-2.4, -2.85, 0.05), 2.3, 0.75),
    ((3.5, -2.45, 0.06), 2.7, 1.1), ((2.55, -2.9, 0.05), 0.9, 0.7),
    ((-5.6, 0.9, 0.05), -0.7, 0.9), ((5.5, -1.0, 0.05), 3.9, 0.95),
    ((-1.9, -4.1, 0.05), 0.8, 1.15), ((1.5, -4.5, 0.05), 2.4, 1.0),
    ((-0.4, -5.4, 0.05), -0.3, 0.85), ((2.9, -3.8, 0.05), 4.1, 0.8),
)


def leaves():
    mats = [lib.material("leaf_fg", "5BB564", 0.65, 0, True),
            lib.material("leaf_vein", "A8DB8C", 0.65, 0, True)]

    def build(bm):
        shapes.leaf(bm, 0, lib.transform(), 1.0, 0.55, 0.1, rows=8)
        shapes.rod(bm, 1, (-0.18, 0, 0.0), (0.55, 0, 0.065), 0.016, 5)

    first = shapes.piece("prop_fg_leaf_01", mats, build, angle=70)
    made = [first]
    for n in range(1, len(LEAVES)):
        copy = bpy.data.objects.new(f"prop_fg_leaf_{n + 1:02d}", first.data)
        bpy.context.scene.collection.objects.link(copy)
        made.append(copy)
    for obj, (at, turn, size) in zip(made, LEAVES):
        obj.location, obj.rotation_euler, obj.scale = at, (0, -0.08, turn), (size,) * 3
    return made


def spices():
    mats = produce.materials()

    def left(bm):
        produce.chili(bm, (-2.0, -2.55, 0.08), -0.3)
        produce.chili(bm, (-1.85, -2.85, 0.08), 0.25)
        produce.bulb(bm, produce.SHALLOT, (-2.65, -2.4, TABLE_Z), 0.21)
        produce.bulb(bm, produce.SHALLOT, (-2.95, -2.75, TABLE_Z), 0.17)

    def right(bm):
        produce.bulb(bm, produce.GARLIC, (2.0, -2.5, TABLE_Z), 0.23)
        produce.bulb(bm, produce.GARLIC, (2.4, -2.35, TABLE_Z), 0.17)
        produce.round_fruit(bm, produce.TOMATO, (4.2, -2.1, 0.24), 0.26)
        produce.chili(bm, (0.9, -2.75, 0.08), 0.15)

    return [shapes.piece("prop_fg_spices_01", mats, left),
            shapes.piece("prop_fg_spices_02", mats, right)]


def spoon():
    mats = [lib.material("spoon_wood", "C98B4F", 0.6)]

    def build(bm):
        shapes.rod(bm, 0, (-0.9, -2.55, 0.07), (0.15, -2.4, 0.07), 0.055, 10)
        lib.sphere(bm, 0, (0.36, -2.37, 0.07), (0.27, 0.18, 0.07), (0, 0, 0.14), sub=2)

    return shapes.piece("prop_fg_spoon", mats, build)


def build_front():
    return leaves() + spices() + [spoon()]
