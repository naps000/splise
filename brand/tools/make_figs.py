"""Build brand-book figure PNGs (construction, clear space, misuse) as HTML, rendered later by Playwright."""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mark_c import pieces, path_d

OUT = sys.argv[1]; LOGO = sys.argv[2]
os.makedirs(OUT, exist_ok=True)
M, C, I, FOG, SL = "#0B1A2E", "#3D6BFF", "#F3F5F8", "#E3E8EF", "#4A5568"
up, lo = [path_d(p) for p in pieces(3.0)]
font = "@font-face{font-family:SG;src:url(%s/../../../fonts/schibsted-grotesk-600.woff2)}" % OUT

def mark(u=M, l=C, extra=""):
    return f'<g {extra}><path fill="{u}" d="{up}"/><path fill="{l}" d="{lo}"/></g>'

pages = {}

# --- construction: 48 grid, 40-unit square, seam + radii annotated ---
grid = "".join(f'<line x1="{x}" y1="0" x2="{x}" y2="48" stroke="#C9D2DE" stroke-width="0.08"/>' for x in range(0, 49, 2))
grid += "".join(f'<line x1="0" y1="{y}" x2="48" y2="{y}" stroke="#C9D2DE" stroke-width="0.08"/>' for y in range(0, 49, 2))
guides = (
    f'<rect x="4" y="4" width="40" height="40" fill="none" stroke="{SL}" stroke-width="0.12" stroke-dasharray="0.6 0.4"/>'
    f'<circle cx="19" cy="19" r="5" fill="none" stroke="#E0457B" stroke-width="0.14"/>'
    f'<circle cx="29" cy="29" r="5" fill="none" stroke="#E0457B" stroke-width="0.14"/>'
    f'<circle cx="24" cy="24" r="0.5" fill="#E0457B"/>'
    f'<line x1="0" y1="14" x2="48" y2="14" stroke="#E0457B" stroke-width="0.1"/>'
    f'<line x1="0" y1="24" x2="48" y2="24" stroke="#E0457B" stroke-width="0.1"/>'
    f'<line x1="0" y1="34" x2="48" y2="34" stroke="#E0457B" stroke-width="0.1"/>'
)
pages["fig-construction"] = (1200, 1200, f'<svg viewBox="0 0 48 48" width="1200" height="1200" style="background:{I}">{grid}{mark(M + "", C, "opacity=\'0.92\'")}{guides}</svg>')

# --- clear space: mark with x = seam-to-edge unit (1/4 of the mark) ---
x = 10  # quarter of the 40-unit square
cs = (f'<svg viewBox="-12 -12 64 64" width="1200" height="1200" style="background:{I}">'
      f'<rect x="-10" y="-10" width="60" height="60" fill="none" stroke="{C}" stroke-width="0.18" stroke-dasharray="0.8 0.5"/>'
      f'<g transform="translate(-4 -4)">{mark()}</g>'
      + "".join(f'<rect x="{a}" y="{b}" width="10" height="10" fill="{C}" opacity="0.14"/>' for a, b in [(-10, -10), (40, -10), (-10, 40), (40, 40)])
      + '</svg>')
pages["fig-clearspace"] = (1200, 1200, cs)

# --- misuse ---
def tile(inner, bg=I, w=600, h=600):
    return f'<div style="width:{w}px;height:{h}px;background:{bg};display:flex;align-items:center;justify-content:center;overflow:hidden">{inner}</div>'
svgm = lambda u=M, l=C, w=300, h=300, style="", extra="": f'<svg viewBox="4 4 40 40" width="{w}" height="{h}" preserveAspectRatio="none" style="{style}">{mark(u, l, extra)}</svg>'
pages["dont-stretch"] = (600, 600, tile(svgm(w=420, h=230)))
pages["dont-recolor"] = (600, 600, tile(svgm("#7A3CF0", "#F2A33A")))
pages["dont-rotate"] = (600, 600, tile(svgm(style="transform:rotate(18deg)")))
pages["dont-effects"] = (600, 600, tile(svgm(style="filter:drop-shadow(14px 18px 10px rgba(11,26,46,.45))")))
pages["dont-contrast"] = (600, 600, tile(svgm(M, C), bg="#22324A"))
pages["dont-outline"] = (600, 600, tile(f'<svg viewBox="4 4 40 40" width="300" height="300"><path fill="none" stroke="{M}" stroke-width="0.6" d="{up}"/><path fill="none" stroke="{C}" stroke-width="0.6" d="{lo}"/></svg>'))

for name, (w, h, body) in pages.items():
    with open(os.path.join(OUT, name + ".html"), "w") as f:
        f.write(f'<html><head><style>body{{margin:0}}</style></head><body>{body}</body></html>')
json.dump({k: [v[0], v[1]] for k, v in pages.items()}, open(os.path.join(OUT, "_figs.json"), "w"))
print(list(pages))
