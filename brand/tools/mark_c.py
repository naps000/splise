"""Spliced-square mark: a square cut by an S-shaped seam into two identical pieces (180° symmetric)."""
import math, sys, json
from shapely.geometry import LineString, box, Polygon
from shapely.ops import split

GRID = 48
SQ = (4, 4, 44, 44)          # square, 40 units
Y1, Y2, Y3 = 14, 24, 34      # seam: top run, middle run, bottom run
R = (Y2 - Y1) / 2            # 5
X1, X2 = 19, 29              # arc centres x (point-symmetric about 24,24)


def arc(cx, cy, r, a0, a1, n=48):
    return [(cx + r * math.cos(math.radians(a0 + (a1 - a0) * i / n)),
             cy + r * math.sin(math.radians(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]


def seam_points():
    pts = [(46, Y1), (X1, Y1)]
    # left-bulging arc from (X1,Y1) down to (X1,Y2): angles 270 -> 90 going through 180 (y-down coords)
    pts += arc(X1, (Y1 + Y2) / 2, R, -90, -270)[1:]
    pts += [(X2, Y2)]
    # right-bulging arc from (X2,Y2) down to (X2,Y3): angles -90 -> 90 through 0
    pts += arc(X2, (Y2 + Y3) / 2, R, -90, 90)[1:]
    pts += [(2, Y3)]
    return pts


def pieces(gap):
    sq = box(*SQ)
    line = LineString(seam_points())
    cut = line.buffer(gap / 2, cap_style=2, join_style=1, resolution=32)
    parts = sq.difference(cut)
    geoms = sorted(parts.geoms, key=lambda g: g.centroid.y)
    return geoms  # [upper, lower]


def path_d(poly):
    def ring(coords):
        c = list(coords)
        return "M" + " L".join(f"{x:.3f} {y:.3f}".replace(".000", "") for x, y in c[:-1]) + " Z"
    return ring(poly.exterior.coords)


if __name__ == "__main__":
    gap = float(sys.argv[1]) if len(sys.argv) > 1 else 3.0
    up, lo = pieces(gap)
    print(json.dumps({"upper": path_d(up), "lower": path_d(lo),
                      "areas": [round(up.area, 2), round(lo.area, 2)]}))
