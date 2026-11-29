"""Reusable shapes: lathe profiles, rods, leaves and checked cloth."""
import math

import bmesh
from mathutils import Matrix, Vector

import lib


def lathe(bm, index, profile, matrix=None, sides=16):
    """Revolve (radius, z) points around Z. Ends are capped when their radius is above zero."""
    matrix = matrix or Matrix.Identity(4)
    rings = []
    for radius, z in profile:
        radius = max(radius, 0.001)
        rings.append([
            bm.verts.new(matrix @ Vector((radius * math.cos(a), radius * math.sin(a), z)))
            for a in (2 * math.pi * i / sides for i in range(sides))])
    for a, b in zip(rings, rings[1:]):
        lib.bridge(bm, a, b, index)
    bm.faces.new(rings[0][::-1]).material_index = index
    bm.faces.new(rings[-1]).material_index = index


def rod(bm, index, start, end, radius, sides=8, top=None):
    start, end = Vector(start), Vector(end)
    axis = end - start
    spin = axis.to_track_quat("Z", "Y").to_euler()
    return lib.cylinder(bm, index, (start + end) / 2, radius, axis.length, spin, sides, top)


def leaf(bm, index, matrix, length=1.0, width=0.4, cup=0.12, rows=6):
    """Open cupped leaf along +X; use a double-sided material."""
    grid = []
    for i in range(rows + 1):
        t = i / rows
        half = max(0.004, width / 2 * math.sin(math.pi * t ** 0.8))
        row = []
        for u in (-1, -0.5, 0, 0.5, 1):
            z = cup * length * (u * u * 0.6 + math.sin(math.pi * t) * 0.35)
            row.append(bm.verts.new(matrix @ Vector((t * length, u * half, z))))
        grid.append(row)
    for a, b in zip(grid, grid[1:]):
        for k in range(4):
            bm.faces.new((a[k], b[k], b[k + 1], a[k + 1])).material_index = index


def checked(bm, first, centre, width, depth, cell=0.5):
    """Flat gingham sheet using material slots first, first+1 and first+2."""
    cols, rows = round(width / cell), round(depth / cell)
    for i in range(cols):
        for j in range(rows):
            x = centre[0] - width / 2 + i * width / cols
            y = centre[1] - depth / 2 + j * depth / rows
            corners = ((x, y), (x + width / cols, y),
                       (x + width / cols, y + depth / rows), (x, y + depth / rows))
            verts = [bm.verts.new((cx, cy, centre[2])) for cx, cy in corners]
            bm.faces.new(verts).material_index = first + (i % 2) + (j % 2)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.0001)


def piece(name, mats, builder, angle=50, recalc=True):
    """Run builder(bm) and wrap the result in an object."""
    bm = bmesh.new()
    builder(bm)
    return lib.finish(name, bm, mats, angle=angle, recalc=recalc)
