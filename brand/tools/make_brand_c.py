"""Splise identity v2 — Spliced square. Writes production SVGs into OUT."""
import io, os, sys, json
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
import uharfbuzz as hb
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mark_c import pieces, path_d

FONT = sys.argv[1]
OUT = sys.argv[2]
os.makedirs(OUT, exist_ok=True)

MIDNIGHT, COBALT, ICE = "#0B1A2E", "#3D6BFF", "#F3F5F8"

STD_GAP, SMALL_GAP = 3.0, 4.2
STD = [path_d(p) for p in pieces(STD_GAP)]
SMALL = [path_d(p) for p in pieces(SMALL_GAP)]


def fmt(v):
    s = f"{v:.2f}".rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


def svg(name, body, w, h, label="Splise"):
    with open(os.path.join(OUT, name), "w") as f:
        f.write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {fmt(w)} {fmt(h)}" width="{fmt(w)}" '
                f'height="{fmt(h)}" role="img" aria-label="{label}">\n{body}\n</svg>\n')


def mark(up, lo, paths=STD, tx=0, ty=0, s=1.0, crop=True):
    """Mark artwork. crop=True places the 40-unit square at the origin (no grid margin)."""
    ox, oy = (-4, -4) if crop else (0, 0)
    return (f'<g transform="translate({fmt(tx)} {fmt(ty)}) scale({fmt(s)}) translate({ox} {oy})">'
            f'<path fill="{up}" d="{paths[0]}"/><path fill="{lo}" d="{paths[1]}"/></g>')


# ---------- marks (40x40, no margin) ----------
svg("mark.svg", mark(MIDNIGHT, COBALT), 40, 40)
svg("mark-reverse.svg", mark(ICE, COBALT), 40, 40)
svg("mark-mono-midnight.svg", mark(MIDNIGHT, MIDNIGHT), 40, 40)
svg("mark-mono-white.svg", mark(ICE, ICE), 40, 40)
svg("mark-small.svg", mark(MIDNIGHT, COBALT, SMALL), 40, 40)
svg("mark-small-reverse.svg", mark(ICE, COBALT, SMALL), 40, 40)

# ---------- app icon + favicon (tile) ----------
def tile(paths, size=48, rx=10.5, pad=10):
    s = (size - 2 * pad) / 40
    return (f'<rect width="{size}" height="{size}" rx="{rx}" fill="{MIDNIGHT}"/>' + mark(ICE, COBALT, paths, pad, pad, s))
svg("app-icon.svg", tile(STD, 48, 10.5, 10), 48, 48)
svg("favicon.svg", tile(SMALL, 48, 9, 7), 48, 48)

# ---------- wordmark (outlined Schibsted Grotesk 600) ----------
f = TTFont(FONT); buf = io.BytesIO(); f.flavor = None; f.save(buf); data = buf.getvalue()
f = TTFont(io.BytesIO(data)); gs = f.getGlyphSet(); order = f.getGlyphOrder(); upm = f["head"].unitsPerEm
face = hb.Face(data); hfont = hb.Font(face)
hb_buf = hb.Buffer(); hb_buf.add_str("splise"); hb_buf.guess_segment_properties()
hb.shape(hfont, hb_buf, {"kern": True})
TRACK = -0.02 * upm
x = 0; paths = []; xmin = ymin = 1e9; xmax = ymax = -1e9
for info, pos in zip(hb_buf.glyph_infos, hb_buf.glyph_positions):
    g = order[info.codepoint]
    sp = SVGPathPen(gs, ntos=fmt)
    gs[g].draw(TransformPen(sp, (1, 0, 0, -1, x + pos.x_offset, 0)))
    bp = BoundsPen(gs); gs[g].draw(bp)
    if bp.bounds:
        b = bp.bounds
        xmin = min(xmin, x + b[0]); xmax = max(xmax, x + b[2]); ymin = min(ymin, -b[3]); ymax = max(ymax, -b[1])
    paths.append(sp.getCommands())
    x += pos.x_advance + TRACK
WW, WH = xmax - xmin, ymax - ymin       # tight box
ASC = -ymin                             # baseline -> top of 'l'
XH = f["OS/2"].sxHeight


def word(color, tx=0, ty=0, s=1.0):
    return (f'<g transform="translate({fmt(tx)} {fmt(ty)}) scale({fmt(s)}) translate({fmt(-xmin)} {fmt(-ymin)})" fill="{color}">'
            + "".join(f'<path d="{d}"/>' for d in paths) + "</g>")

svg("wordmark.svg", word(MIDNIGHT), WW, WH, "splise")
svg("wordmark-reverse.svg", word(ICE), WW, WH, "splise")

# ---------- horizontal lockup ----------
# mark height = ascender height (baseline to top of l); mark sits on the baseline.
MS = ASC / 40
GAP = 0.42 * ASC
LW = 40 * MS + GAP + WW
LH = WH
def lockup(up, lo, wc):
    return mark(up, lo, STD, 0, 0, MS) + "\n" + word(wc, 40 * MS + GAP, 0)
svg("lockup-horizontal.svg", lockup(MIDNIGHT, COBALT, MIDNIGHT), LW, LH)
svg("lockup-horizontal-reverse.svg", lockup(ICE, COBALT, ICE), LW, LH)
svg("lockup-horizontal-mono.svg", lockup(MIDNIGHT, MIDNIGHT, MIDNIGHT), LW, LH)
svg("lockup-horizontal-mono-white.svg", lockup(ICE, ICE, ICE), LW, LH)

# ---------- stacked lockup ----------
SM = 0.46 * WW / 40
SGAP = 0.32 * ASC
SW, SH = WW, 40 * SM + SGAP + WH
def stacked(up, lo, wc):
    return mark(up, lo, STD, (SW - 40 * SM) / 2, 0, SM) + "\n" + word(wc, 0, 40 * SM + SGAP)
svg("lockup-stacked.svg", stacked(MIDNIGHT, COBALT, MIDNIGHT), SW, SH)
svg("lockup-stacked-reverse.svg", stacked(ICE, COBALT, ICE), SW, SH)

json.dump({"wordmark": [WW, WH], "asc": ASC, "xh": XH, "upm": upm, "lockup": [LW, LH], "stacked": [SW, SH],
           "mark_in_lockup": 40 * MS, "gap": GAP, "seam_std": STD_GAP, "seam_small": SMALL_GAP},
          open(os.path.join(OUT, "_metrics.json"), "w"), indent=1)
print("ok", fmt(LW), fmt(LH), "asc", ASC, "xh", XH)
