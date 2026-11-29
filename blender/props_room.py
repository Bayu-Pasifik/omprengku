"""Table, patterned cloth and bright tiled kitchen wall."""
import random

import bmesh

import lib
import shapes

TABLE_Z = -0.02
WALL_Y = 5.2


def table():
    mats = [lib.material("wood_light", "F2C896", 0.7), lib.material("wood_warm", "E8B67E", 0.7),
            lib.material("wood_pale", "F6D4A8", 0.7)]

    def boards(bm):
        for i in range(8):
            y = -4.2 + i * 1.2 + 0.0
            lib.box(bm, i % 3, (0, y, TABLE_Z - 0.17), (17, 1.17, 0.3), bevel=0.04, segments=1)

    return shapes.piece("prop_mid_table", mats, boards)


def tablecloth():
    mats = [lib.material("cloth_white", "FFF8E8", 0.95), lib.material("cloth_mint", "BFE6C9", 0.95),
            lib.material("cloth_leaf", "86C795", 0.95)]
    return shapes.piece("prop_mid_tablecloth", mats, lambda bm: shapes.checked(
        bm, 0, (0, -0.1, TABLE_Z + 0.008), 6.6, 4.4, 0.44), recalc=False)


def wall():
    random.seed(11)
    mats = [lib.material("grout", "F3E6CC", 0.9), lib.material("tile_cream", "FFF6E2", 0.35),
            lib.material("tile_sky", "D6F0FB", 0.35), lib.material("tile_peach", "FFE3CB", 0.35)]
    size = 1.1

    def tiles(bm):
        lib.box(bm, 0, (0, WALL_Y + 0.12, 2.9), (22, 0.1, 9.4), bevel=0)
        for i in range(20):
            for j in range(8):
                x = -10.45 + i * size
                z = -1.2 + j * size + size / 2
                pick = random.choice((1, 1, 1, 1, 2, 3))
                tile(bm, pick, x, z, (size - 0.05) / 2)

    return shapes.piece("prop_bg_wall", mats, tiles, angle=30)


def tile(bm, index, x, z, half):
    """Front face plus four bevel faces: ten triangles per tile."""
    loops = []
    for inset, y in ((0.0, WALL_Y + 0.07), (0.035, WALL_Y + 0.02)):
        h = half - inset
        loops.append([bm.verts.new((x + sx * h, y, z + sz * h))
                      for sx, sz in ((-1, -1), (1, -1), (1, 1), (-1, 1))])
    lib.bridge(bm, loops[0], loops[1], index)
    bm.faces.new(loops[1]).material_index = index


def build_room():
    return [table(), tablecloth(), wall()]
