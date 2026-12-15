# -*- coding: utf-8 -*-
"""Rebuild Poteho product cards in the site's unified template.

Template (matches existing assets/products cards):
  - 1000x1000, beige outer border (~42px), white rounded inner panel
  - Poteho wordmark top-left (single logo)
  - product photo fitted COMPLETELY inside the inner panel (contain, no crop),
    so tall products such as trolley carriers keep their handles.

Source photos that already carry a logo at top-left are cleaned first so the
card never shows two logos.

Usage:
  python build_product_cards.py <src> <out> [dx dy]
  dx/dy = optional product shift in px (positive dx = right, dy = down)
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "assets" / "products"
WM_PATH = ROOT / "scripts" / "poteho_wordmark.png"

SIZE = 1000
FRAME = 42            # beige border thickness
RADIUS = 42           # inner panel corner radius
BEIGE = (240, 237, 230)
WHITE = (255, 255, 255)
INNER_PAD = 34        # padding between inner panel edge and product
LOGO_BOX = (0.015, 0.01, 0.40, 0.145)  # fraction of source W/H to erase
WM_POS = (89, 72)     # wordmark top-left, matches existing cards
WM_W = 312
WM_BOTTOM = WM_POS[1] + 90   # reserve vertical space below wordmark


def _median(colors):
    colors = sorted(colors, key=lambda c: sum(c))
    return colors[len(colors) // 2] if colors else WHITE


def erase_source_logo(img):
    """Fill the top-left logo band with the surrounding background colour."""
    w, h = img.size
    x0, y0 = int(LOGO_BOX[0] * w), int(LOGO_BOX[1] * h)
    x1, y1 = int(LOGO_BOX[2] * w), int(LOGO_BOX[3] * h)
    # sample a clean strip just right of the logo band, same rows
    sx0, sx1 = min(x1 + 10, w - 2), min(x1 + 45, w - 1)
    sample = img.crop((sx0, y0 + 4, sx1, max(y0 + 30, y1)))
    px = sample.load()
    cols = [px[x, y] for y in range(sample.height) for x in range(sample.width)]
    bg = _median(cols)
    d = ImageDraw.Draw(img)
    d.rectangle((0, 0, x1, y1), fill=bg)
    return img


def trim_background(img, tol=26):
    """Crop to product bbox by colour distance from the sampled background."""
    w, h = img.size
    small = img.resize((200, 200))
    sp = small.load()
    corners = [sp[2, 2], sp[197, 2], sp[2, 197], sp[197, 197]]
    bg = _median(corners)
    # scan at reduced resolution for speed
    mask_pts = []
    for y in range(200):
        for x in range(200):
            r, g, b = sp[x, y]
            if abs(r - bg[0]) + abs(g - bg[1]) + abs(b - bg[2]) > tol:
                mask_pts.append((x, y))
    if not mask_pts:
        return img
    xs = [p[0] for p in mask_pts]
    ys = [p[1] for p in mask_pts]
    sx, sy = w / 200.0, h / 200.0
    return img.crop((max(0, int(min(xs) * sx) - 4),
                     max(0, int(min(ys) * sy) - 4),
                     min(w, int((max(xs) + 1) * sx) + 4),
                     min(h, int((max(ys) + 1) * sy) + 4)))


def rounded_panel():
    base = Image.new("RGB", (SIZE, SIZE), BEIGE)
    inner = Image.new("RGBA", (SIZE - FRAME * 2, SIZE - FRAME * 2), WHITE + (255,))
    mask = Image.new("L", inner.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle(
        (0, 0, inner.width - 1, inner.height - 1), radius=RADIUS, fill=255)
    base.paste(inner, (FRAME, FRAME), mask)
    return base.convert("RGBA")


def build(src_path, out_path, shift=(0, 0), erase_logo=True):
    img = Image.open(src_path).convert("RGB")
    if erase_logo:
        img = erase_source_logo(img)
    img = trim_background(img)

    canvas = rounded_panel()
    bx0 = FRAME + INNER_PAD
    by0 = WM_BOTTOM + 6          # keep product clear of the wordmark
    bx1 = SIZE - FRAME - INNER_PAD
    by1 = SIZE - FRAME - INNER_PAD
    bw, bh = bx1 - bx0, by1 - by0
    pw, ph = img.size
    scale = min(bw / pw, bh / ph)
    nw, nh = max(1, int(pw * scale)), max(1, int(ph * scale))
    prod = img.resize((nw, nh), Image.LANCZOS)
    x = bx0 + (bw - nw) // 2 + shift[0]
    y = by0 + (bh - nh) // 2 + shift[1]
    canvas.paste(prod.convert("RGBA"), (x, y))

    wm = Image.open(WM_PATH).convert("RGBA")
    wm = wm.resize((WM_W, int(wm.height * WM_W / wm.width)), Image.LANCZOS)
    canvas.alpha_composite(wm, WM_POS)
    canvas.convert("RGB").save(out_path, "JPEG", quality=92, optimize=True, subsampling=1)
    print("OK", out_path.name, "| product", prod.size, "@", (x, y))


if __name__ == "__main__":
    src = Path(sys.argv[1])
    dst = Path(sys.argv[2])
    dx = int(sys.argv[3]) if len(sys.argv) > 3 else 0
    dy = int(sys.argv[4]) if len(sys.argv) > 4 else 0
    build(src, dst, shift=(dx, dy))
