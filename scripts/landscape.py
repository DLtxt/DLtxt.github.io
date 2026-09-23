"""Generates src/_includes/partials/landscape.html: the homepage ink-wash mountains and sun.

    python3 scripts/landscape.py

Each ridge is its own <svg> layer so assets/js/land.js can move them at different depths.
Tweak `LAYERS` (peak positions/heights), `FOG` or `SUN`, then re-run. Colours come from the
--ridge-* / --cinnabar / --bg / --fog tokens in site.css, so both themes follow automatically.
If you move the sun, update SUN in assets/js/land.js; the day-time resting spot is set by
--sun-rest-x/--sun-rest-y in site.css.
"""
import math
import random
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "src/_includes/partials/landscape.html"

W, H = 1600, 420
SUN = (1128, 150, 50)  # cx, cy, r (viewBox units); the dark-theme resting position

LAYERS = [
    # (seed, base y, peaks as (x fraction, height, width), texture amplitude)
    (11, 250, [(0.08, 70, 90), (0.20, 120, 70), (0.31, 85, 110), (0.63, 95, 80), (0.74, 150, 60), (0.86, 110, 90), (0.97, 80, 90)], 10),
    (23, 300, [(0.03, 90, 70), (0.14, 60, 120), (0.40, 110, 65), (0.48, 70, 80), (0.69, 60, 140), (0.90, 130, 70)], 9),
    (37, 350, [(0.10, 60, 140), (0.27, 95, 75), (0.57, 70, 120), (0.80, 55, 150)], 7),
    (41, 400, [(0.18, 40, 200), (0.50, 30, 260), (0.88, 45, 180)], 5),
]
# Mist banks drifting between the second and third ridge: (cx, cy, rx, ry)
FOG = [(120, 318, 260, 16), (560, 300, 300, 20), (930, 322, 220, 14), (1330, 305, 320, 19), (1720, 318, 240, 15)]

SVG_ATTRS = f'viewBox="0 0 {W} {H}" preserveAspectRatio="xMaxYMax slice" xmlns="http://www.w3.org/2000/svg" focusable="false"'
INK_FILTER = ('<filter id="ink{n}" x="-2%" y="-10%" width="104%" height="120%">'
              '<feTurbulence type="fractalNoise" baseFrequency="0.012 0.06" numOctaves="3" seed="4" result="t"/>'
              '<feDisplacementMap in="SourceGraphic" in2="t" scale="9" xChannelSelector="R" yChannelSelector="G"/></filter>')


def ridge(seed, base, peaks, noise_amp, step=12):
    rnd = random.Random(seed)
    phase = [rnd.uniform(0, 6.28) for _ in range(4)]
    pts = []
    for x in range(-20, W + 21, step):
        y = 0.0
        for cx, h, w in peaks:
            d = (x - cx * W) / w
            y = max(y, h * math.exp(-d * d) ** 0.9)  # rounded, steep karst peaks
        y += noise_amp * (0.55 * math.sin(x / 97 + phase[0]) + 0.3 * math.sin(x / 41 + phase[1])
                          + 0.15 * math.sin(x / 17 + phase[2]))
        pts.append((x, base - y))
    return pts


def smooth_path(pts, bottom):
    # Catmull-Rom -> cubic bezier
    d = [f"M{pts[0][0]:.0f},{bottom} L{pts[0][0]:.0f},{pts[0][1]:.0f}"]
    for i in range(len(pts) - 1):
        p0 = pts[max(i - 1, 0)]; p1 = pts[i]; p2 = pts[i + 1]; p3 = pts[min(i + 2, len(pts) - 1)]
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d.append(f"C{c1[0]:.0f},{c1[1]:.0f} {c2[0]:.0f},{c2[1]:.0f} {p2[0]:.0f},{p2[1]:.0f}")
    d.append(f"L{pts[-1][0]:.0f},{bottom} Z")
    return " ".join(d)


def ridge_layer(n, seed, base, peaks, noise, extra=""):
    gradient = (f'<linearGradient id="g{n}" x1="0" y1="0" x2="0" y2="1">'
                f'<stop offset="0" class="s{n}a"/><stop offset="1" class="s{n}b"/></linearGradient>')
    path = smooth_path(ridge(seed, base, peaks, noise), H + 20)
    return (f'<svg class="land__layer" data-depth="{n}" {SVG_ATTRS}>'
            f'<defs>{INK_FILTER.format(n=n)}{gradient}</defs>'
            f'<path class="ridge r{n}" fill="url(#g{n})" filter="url(#ink{n})" d="{path}"/>{extra}</svg>')


cx, cy, r = SUN
sky = (f'<svg class="land__layer land__sky" data-depth="0.4" {SVG_ATTRS}>'
       '<defs>'
       '<radialGradient id="sun-glow"><stop offset="0" class="glow-a"/><stop offset="1" class="glow-b"/></radialGradient>'
       '<filter id="sun-edge" x="-10%" y="-10%" width="120%" height="120%">'
       '<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="2" result="t"/>'
       '<feDisplacementMap in="SourceGraphic" in2="t" scale="3"/></filter>'
       '</defs>'
       '<g class="sun-x"><g class="sun-y">'
       f'<circle class="sun-glow" cx="{cx}" cy="{cy}" r="{r * 5}" fill="url(#sun-glow)"/>'
       f'<circle class="sun" cx="{cx}" cy="{cy}" r="{r}" filter="url(#sun-edge)"/>'
       f'<circle class="sun-hit" cx="{cx}" cy="{cy}" r="{r * 1.6:.0f}"/>'
       '</g></g></svg>')

fog = (f'<div class="land__layer land__fog" data-depth="2.5"><svg {SVG_ATTRS}>'
       '<defs><filter id="fog-blur" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="14"/></filter></defs>'
       '<g class="fog" filter="url(#fog-blur)">'
       + "".join(f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}"/>' for x, y, rx, ry in FOG)
       + '</g></svg></div>')

# The mist runs 40 units past the bottom edge (fully opaque by then) so no sliver of the
# darker ridge shows through when the band's edge lands on a fractional pixel.
mist = ('<defs><linearGradient id="mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="m0"/>'
        '<stop offset="0.79" class="m1"/><stop offset="1" class="m1"/></linearGradient></defs>'
        f'<rect class="mist" x="-100" y="{H - 150}" width="{W + 200}" height="190" fill="url(#mist)"/>')

layers = [ridge_layer(i + 1, *LAYERS[i]) for i in range(2)] + [fog] + [
    ridge_layer(3, *LAYERS[2]), ridge_layer(4, *LAYERS[3], extra=mist)]

html = "\n".join([
    '<div class="land" data-land aria-hidden="true">',
    sky,
    '<div class="land__ridges">',
    *layers,
    '</div>',
    '<p class="land__hint"></p>',
    '</div>',
])
OUT.write_text(html + "\n")
print(f"wrote {OUT} ({len(html)} bytes)")
