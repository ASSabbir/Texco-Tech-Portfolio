"""Renders the licence-free demo imagery in public/images.

No stock photos are bundled. Every picture is computed here (numpy + Pillow),
so it can be replaced by real TeXco photography without licensing concerns.
Run:  python3 scripts/generate_images.py
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

OUT = Path(__file__).resolve().parent.parent / "public" / "images"
RNG = np.random.default_rng(2003)

NAVY = (19, 0, 125)
BLUE = (22, 52, 190)
RED = (196, 22, 36)
YELLOW = (245, 196, 20)
TEAL = (0, 128, 132)
INDIGO = (32, 48, 100)
PLUM = (112, 30, 88)
ORANGE = (222, 100, 28)
GREEN = (34, 118, 74)
IVORY = (232, 226, 212)
STEEL = (168, 174, 184)


def noise(w, h, scale, seed=None):
    r = np.random.default_rng(seed) if seed is not None else RNG
    sw, sh = max(2, int(w / scale) + 2), max(2, int(h / scale) + 2)
    small = Image.fromarray((r.random((sh, sw)) * 255).astype(np.uint8))
    return np.asarray(small.resize((w, h), Image.BICUBIC), np.float32) / 255.0


def fbm(w, h, scale, octaves=4):
    total, amp, norm = 0, 1.0, 0
    for i in range(octaves):
        total = total + noise(w, h, max(1.0, scale / 2**i)) * amp
        norm += amp
        amp *= 0.5
    return total / norm


def grid(w, h):
    return np.meshgrid(np.arange(w, dtype=np.float32), np.arange(h, dtype=np.float32))


def col(c):
    return np.array(c, np.float32)


def to_img(a):
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))


def save(img, name, grain=3.0, q=84):
    a = np.asarray(img.convert("RGB"), np.float32)
    a = a + RNG.normal(0, grain, a.shape[:2])[..., None]
    h, w = a.shape[:2]
    x, y = grid(w, h)
    v = 1 - 0.20 * (((x / w - 0.5) ** 2 + (y / h - 0.5) ** 2) * 2) ** 1.3
    path = OUT / name
    path.parent.mkdir(parents=True, exist_ok=True)
    to_img(a * v[..., None]).save(path, quality=q, optimize=True, progressive=True)
    print(name)


def light(height, strength=1.0, spec=0.25, power=24):
    gy, gx = np.gradient(height)
    n = np.dstack([-gx * strength, -gy * strength, np.ones_like(height)])
    n /= np.linalg.norm(n, axis=2, keepdims=True)
    l = np.array([-0.55, -0.6, 0.58], np.float32)
    l /= np.linalg.norm(l)
    diff = np.clip(n @ l, 0, 1)
    hv = l + np.array([0, 0, 1], np.float32)
    hv /= np.linalg.norm(hv)
    sp = np.clip(n @ hv, 0, 1) ** power * spec
    return diff, sp


# ------------------------------------------------------------------ fabrics
def weave_tex(w, h, pitch, twill=False, angle=0.06):
    x, y = grid(w, h)
    xr = x * np.cos(angle) - y * np.sin(angle) + fbm(w, h, 140) * pitch * 1.6
    yr = x * np.sin(angle) + y * np.cos(angle) + fbm(w, h, 140) * pitch * 1.6
    i, j = np.floor(xr / pitch), np.floor(yr / pitch)
    fx, fy = (xr / pitch) % 1, (yr / pitch) % 1
    over = ((i + j) % 4 < 3) if twill else ((i + j) % 2 == 0)
    warp = np.sin(np.pi * fx) ** 0.6 * (0.72 + 0.28 * np.sin(np.pi * fy))
    weft = np.sin(np.pi * fy) ** 0.6 * (0.72 + 0.28 * np.sin(np.pi * fx))
    return over, np.where(over, warp, weft)


def drape(w, h, colors, name, folds=5.0, angle=0.9, weave=4.0, bands=False):
    x, y = grid(w, h)
    u, v = x / w, y / h
    warp = fbm(w, h, w * 0.45, 3) - 0.5
    warp2 = fbm(w, h, w * 0.3, 3) - 0.5
    t = u * np.cos(angle) + v * np.sin(angle) + warp * 0.55
    height = (np.sin(t * folds * np.pi * 2) * 0.62 + np.sin(t * folds * 3.9 + warp2 * 9) * 0.38)
    height = height * (0.6 + fbm(w, h, w * 0.5, 2) * 0.8)
    diff, sp = light(height * (w / folds) * 0.11, 1.0, 0.32, 18)
    if bands:
        pos = u * 0.85 + v * 0.3 + warp * 0.18
        idx = np.clip((pos / 1.15 * len(colors)).astype(int), 0, len(colors) - 1)
        base = np.array(colors, np.float32)[idx]
    else:
        pos = np.clip(u * 0.8 + warp * 0.9, 0, 0.999) * (len(colors) - 1)
        i = pos.astype(int)
        f = (pos - i)[..., None]
        arr = np.array(colors + [colors[-1]], np.float32)
        base = arr[i] * (1 - f) + arr[i + 1] * f
    _, tex = weave_tex(w, h, weave)
    shade = (0.24 + diff * 1.02) * (0.82 + tex * 0.24)
    out = base * shade[..., None] + sp[..., None] * 190
    save(to_img(out), name)


def macro(w, h, warp_c, weft_c, name, pitch=22, twill=True, curve=True):
    over, tex = weave_tex(w, h, pitch, twill, 0.12)
    base = np.where(over[..., None], col(warp_c), col(weft_c))
    fib = noise(w, h, 2.2) * 0.34 + noise(w, h, 7) * 0.22
    shade = 0.22 + tex * 0.9 + (fib - 0.28) * 0.7
    out = base * shade[..., None]
    if curve:
        x, y = grid(w, h)
        hgt = np.sin((x / w * 1.6 + y / h * 0.7 + fbm(w, h, w * 0.6, 2)) * np.pi * 2) * w * 0.035
        diff, sp = light(hgt, 1.0, 0.18, 14)
        out = out * (0.35 + diff * 0.95)[..., None] + sp[..., None] * 120
    save(to_img(out), name, 4)


def knit(w, h, color, name, cell=44):
    x, y = grid(w, h)
    x = x + fbm(w, h, 220) * cell * 0.9
    y = y + fbm(w, h, 220) * cell * 0.9
    best = np.zeros((h, w), np.float32)
    for oy in (-1, 0, 1):
        fx = (x % cell) / cell - 0.5
        fy = ((y / cell) % 1) - 0.5 - oy * 1.0
        for side in (-1, 1):
            cx = fx - side * 0.22
            ca, sa = np.cos(side * 0.48), np.sin(side * 0.48)
            a = cx * ca + fy * sa
            b = -cx * sa + fy * ca
            d = (a / 0.23) ** 2 + (b / 0.72) ** 2
            best = np.maximum(best, np.sqrt(np.clip(1 - d, 0, 1)))
    fib = noise(w, h, 2.4) * 0.4 + noise(w, h, 9) * 0.2
    hx, hy = grid(w, h)
    big = np.sin((hx / w * 1.2 + hy / h + fbm(w, h, w * 0.6, 2) * 1.4) * np.pi * 1.6)
    out = col(color) * (0.16 + best * 0.95 + (fib - 0.3) * 0.55)[..., None] * (0.82 + big * 0.26)[..., None]
    save(to_img(out), name, 4)


# ------------------------------------------------------------------ liquids and powders
def liquid(w, h, colors, name, swirl=1.0):
    x, y = grid(w, h)
    q = fbm(w, h, w * 0.5, 3)
    r = fbm(w, h, w * 0.4, 3)
    u = x / w + (q - 0.5) * 1.5 * swirl
    v = y / h + (r - 0.5) * 1.5 * swirl
    t = 0.5 + 0.5 * np.sin((u * 2.1 + v * 1.4 + np.sin(v * 5.2 + q * 6) * 0.35) * np.pi)
    pos = np.clip(t, 0, 0.999) * (len(colors) - 1)
    i = pos.astype(int)
    f = pos - i
    f = (f * f * (3 - 2 * f))[..., None]
    arr = np.array(colors + [colors[-1]], np.float32)
    base = arr[i] * (1 - f) + arr[i + 1] * f
    hgt = np.sin(t * 7 + r * 5) * w * 0.006 + q * w * 0.05
    diff, sp = light(hgt, 1.0, 0.55, 60)
    save(to_img(base * (0.45 + diff * 0.72)[..., None] + sp[..., None] * 235), name)


def powders(w, h, items, name, bg=(231, 232, 238)):
    x, y = grid(w, h)
    out = np.ones((h, w, 3), np.float32) * col(bg)
    out *= (0.95 + fbm(w, h, 300, 3) * 0.1)[..., None]
    for cx, cy, rad, color in items:
        cx, cy, rad = cx * w, cy * h, rad * w
        d = np.hypot(x - cx, y - cy)
        shadow = np.clip(1 - np.hypot(x - cx - rad * 0.16, y - cy - rad * 0.2) / (rad * 1.18), 0, 1)
        out *= 1 - np.clip(shadow * 2.6, 0, 1)[..., None] * 0.3
        dish = d < rad
        rim = np.clip(1 - np.abs(d - rad * 0.95) / (rad * 0.05), 0, 1)
        lit = 1 - ((x - cx) + (y - cy)) / (rad * 9)
        out[dish] = (col((246, 247, 250)) * lit[..., None])[dish]
        out += (rim * ((-(x - cx) - (y - cy)) / rad * 16))[..., None] * dish[..., None]
        edge = rad * 0.78 * (1 + (fbm(w, h, rad * 0.5, 3) - 0.5) * 0.42)
        m = np.clip(1 - d / edge, 0, 1)
        hgt = m**0.75 * rad * 0.62 + (fbm(w, h, rad * 0.22, 3) - 0.5) * rad * 0.2 * (m > 0) + noise(w, h, 2) * 1.6
        diff, _ = light(hgt, 1.0, 0, 2)
        a = np.clip((edge - d) / 3 + (noise(w, h, 3) - 0.5) * 2.4, 0, 1)[..., None]
        pw = col(color) * (0.38 + diff * 0.86 + (noise(w, h, 1.6) - 0.5) * 0.36)[..., None]
        out = out * (1 - a) + pw * a
    save(to_img(out), name, 3)


# ------------------------------------------------------------------ still life
def cylinder_shade(u):
    """u in -1..1 across a cylinder."""
    nz = np.sqrt(np.clip(1 - u**2, 0, 1))
    d = np.clip(-u * 0.55 + nz * 0.83, 0, 1)
    s = np.clip(-u * 0.3 + nz * 0.954, 0, 1) ** 40
    return 0.22 + d * 0.92, s


def backdrop(w, h, top, bottom, floor_at=0.8, floor=None):
    x, y = grid(w, h)
    t = (y / h)[..., None]
    out = col(top) * (1 - t) + col(bottom) * t
    if floor is not None:
        fy = int(h * floor_at)
        f = ((y[fy:] - fy) / (h - fy))[..., None]
        out[fy:] = col(floor) * (1.02 - f * 0.18)
    glow = np.clip(1 - np.hypot((x - w * 0.3) / w, (y - h * 0.25) / h) * 1.4, 0, 1)
    return out + glow[..., None] * 18


def paint_cone(out, cx, base_y, ch, bw, tw, color, seed):
    h, w = out.shape[:2]
    x, y = grid(w, h)
    top = base_y - ch
    t = np.clip((y - top) / ch, 0, 1)
    half = tw / 2 + (bw - tw) / 2 * t
    bottom = base_y + np.sqrt(np.clip(1 - ((x - cx) / (bw / 2)) ** 2, 0, 1)) * bw * 0.11
    upper = top + np.sqrt(np.clip(1 - ((x - cx) / (tw / 2)) ** 2, 0, 1)) * tw * 0.11
    sh = np.clip(1 - np.hypot((x - cx - bw * 0.14) / (bw * 0.72), (y - base_y - bw * 0.07) / (bw * 0.2)), 0, 1)
    out *= 1 - np.clip(sh * 2, 0, 1)[..., None] * 0.34
    mask = np.clip(half - np.abs(x - cx), 0, 1) * ((y >= upper) & (y <= bottom))
    u = (x - cx) / np.maximum(half, 1)
    shade, spec = cylinder_shade(np.clip(u, -1, 1))
    arc = np.sqrt(np.clip(1 - u**2, 0, 1)) * bw * 0.09
    r = np.random.default_rng(seed)
    wind = np.sin((y - arc) * 1.45 + np.arcsin(np.clip(u, -1, 1)) * half * 0.34)
    wind2 = np.sin((y - arc) * 1.45 - np.arcsin(np.clip(u, -1, 1)) * half * 0.34)
    tex = 1 + wind * 0.09 + wind2 * 0.06 + (noise(w, h, 2.5, r.integers(1e6)) - 0.5) * 0.16
    body = col(color) * (shade * tex)[..., None] + spec[..., None] * 90
    a = mask[..., None]
    out[:] = out * (1 - a) + body * a
    # paper tube
    tr = tw * 0.27
    for dy, k, c in ((0, 1.0, (222, 205, 170)), (0, 0.66, (96, 78, 58))):
        e = ((x - cx) / (tr * k)) ** 2 + ((y - (top - dy)) / (tr * k * 0.34)) ** 2
        a = np.clip((1 - e) * 8, 0, 1)[..., None]
        out[:] = out * (1 - a) + col(c) * a


def cones(w, h, rows, name, bg=((226, 228, 236), (205, 208, 220)), floor=(188, 190, 202)):
    out = backdrop(w, h, *bg, floor_at=0.62, floor=floor)
    for n, (cx, by, s, c) in enumerate(sorted(rows, key=lambda r: r[1])):
        paint_cone(out, cx * w, by * h, s * h, s * h * 0.66, s * h * 0.4, c, n + 7)
    save(to_img(out), name)


def rolls(w, h, name, palette, cols=5):
    out = backdrop(w, h, (58, 60, 78), (30, 30, 46))
    x, y = grid(w, h)
    r = w / cols / 2
    row = 0
    cy = h - r * 0.75
    k = 0
    while cy > -r:
        cx = (r if row % 2 == 0 else 0)
        while cx < w + r:
            rr = r * (0.93 + RNG.random() * 0.08)
            color = col(palette[(k * 3 + row) % len(palette)])
            d = np.hypot(x - cx, y - cy)
            sh = np.clip(1 - np.hypot(x - cx - r * 0.12, y - cy - r * 0.2) / (rr * 1.12), 0, 1)
            out *= 1 - np.clip(sh * 3, 0, 1)[..., None] * 0.45
            a = np.clip(rr - d, 0, 1)[..., None]
            ang = np.arctan2(y - cy, x - cx)
            rings = np.sin((d + ang / (2 * np.pi) * r * 0.09) / (r * 0.09) * 2 * np.pi)
            lit = 1 - ((x - cx) + (y - cy)) / (rr * 4.2)
            body = color * ((0.8 + rings * 0.16 + (noise(w, h, 3) - 0.5) * 0.14) * lit)[..., None]
            core = np.clip(r * 0.2 - d, 0, 1)[..., None]
            body = body * (1 - core) + col((205, 186, 150)) * core
            hole = np.clip(r * 0.12 - d, 0, 1)[..., None]
            body = body * (1 - hole) + col((38, 30, 26)) * hole
            out = out * (1 - a) + body * a
            cx += r * 2
            k += 1
        cy -= r * 1.74
        row += 1
    save(to_img(out), name)


def glass_shape(kind, cx, base, s):
    if kind == "beaker":
        return [(cx - s * .36, base - s), (cx + s * .36, base - s), (cx + s * .34, base - s * .03), (cx + s * .3, base), (cx - s * .3, base), (cx - s * .34, base - s * .03)]
    if kind == "flask":
        return [(cx - s * .1, base - s * 1.15), (cx + s * .1, base - s * 1.15), (cx + s * .1, base - s * .72), (cx + s * .46, base - s * .05), (cx + s * .42, base), (cx - s * .42, base), (cx - s * .46, base - s * .05), (cx - s * .1, base - s * .72)]
    return [(cx - s * .13, base - s * 1.5), (cx + s * .13, base - s * 1.5), (cx + s * .13, base - s * .02), (cx + s * .11, base), (cx - s * .11, base), (cx - s * .13, base - s * .02)]


def lab(w, h, items, name, bg=((236, 238, 246), (214, 218, 232)), floor=(196, 199, 212)):
    S = 2
    W, H = w * S, h * S
    base_img = to_img(backdrop(W, H, *bg, floor_at=0.78, floor=floor))
    d0 = ImageDraw.Draw(base_img)
    for i in range(1, 8):  # tiled wall
        d0.line([(i * W / 8, 0), (i * W / 8, H * .78)], fill=(206, 210, 224), width=S)
    for j in (0.26, 0.52):
        d0.line([(0, H * j), (W, H * j)], fill=(206, 210, 224), width=S)
    img = base_img.convert("RGBA")
    for kind, cx, by, s, level, color in items:
        cx, by, s = cx * W, by * H, s * H
        pts = glass_shape(kind, cx, by, s)
        sh = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        ImageDraw.Draw(sh).ellipse([cx - s * .5, by - s * .05, cx + s * .65, by + s * .1], fill=(20, 18, 60, 90))
        img.alpha_composite(sh.filter(ImageFilter.GaussianBlur(14 * S)))
        mask = Image.new("L", (W, H), 0)
        ImageDraw.Draw(mask).polygon(pts, fill=255)
        ys = [p[1] for p in pts]
        height = max(ys) - min(ys)
        ly = max(ys) - height * level
        x, y = grid(W, H)
        wpx = np.abs(x - cx) / (s * .46)
        liq = col(color) * (1.12 - wpx**2 * .42 - np.clip((y - ly) / height, 0, 1) * .25)[..., None]
        glass = np.ones((H, W, 3), np.float32) * col((250, 251, 255))
        a = np.where(y > ly, 232, 66).astype(np.float32)
        rgb = np.where((y > ly)[..., None], liq, glass)
        m = np.asarray(mask, np.float32) / 255
        layer = np.dstack([np.clip(rgb, 0, 255), a * m]).astype(np.uint8)
        img.alpha_composite(Image.fromarray(layer, "RGBA"))
        ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        od = ImageDraw.Draw(ov)
        half = {"beaker": .345, "flask": .2, "tube": .128}[kind] * s
        if level > 0:
            lw = half if kind != "flask" else s * (.1 + .36 * np.clip((ly - (by - s * .72)) / (s * .67), 0, 1))
            od.ellipse([cx - lw, ly - s * .025, cx + lw, ly + s * .025], fill=tuple(min(255, int(c * 1.25 + 30)) for c in color) + (190,))
        od.line(pts + [pts[0]], fill=(120, 128, 160, 200), width=3 * S, joint="curve")
        top = min(ys)
        tw = abs(pts[1][0] - pts[0][0]) / 2
        od.ellipse([cx - tw, top - s * .025, cx + tw, top + s * .025], outline=(120, 128, 160, 210), width=3 * S)
        hx = cx - {"beaker": .27, "flask": .05, "tube": .08}[kind] * s
        od.rounded_rectangle([hx, top + height * .12, hx + s * .035, by - s * .1], radius=s * .018, fill=(255, 255, 255, 130))
        if kind != "flask":
            for k in range(1, 9):
                gy = by - height * k / 10
                od.line([(cx + half * .35, gy), (cx + half * (.82 if k % 2 == 0 else .65), gy)], fill=(70, 74, 110, 150), width=2 * S)
        img.alpha_composite(ov)
    save(img.convert("RGB").resize((w, h), Image.LANCZOS), name, 2)


def swatch_board(w, h, name, palette, cols=5, rows=4):
    out = to_img(backdrop(w, h, (224, 222, 216), (206, 204, 200))).convert("RGBA")
    cw, ch = w / (cols + 0.6), h / (rows + 0.5)
    k = 0
    for j in range(rows):
        for i in range(cols):
            sw, sh_ = int(cw * .84), int(ch * .84)
            _, tex = weave_tex(sw, sh_, 4.5)
            c = col(palette[k % len(palette)]) * (0.9 + 0.1 * (j % 3))
            body = c * (0.7 + tex * 0.36 + (fbm(sw, sh_, 40) - 0.5) * 0.12)[..., None]
            tile = to_img(body).convert("RGBA")
            m = Image.new("L", (sw, sh_), 0)
            md = ImageDraw.Draw(m)
            teeth = 7
            pts = []
            for t in range(0, sw + 1, teeth):
                pts.append((t, 0 if (t // teeth) % 2 == 0 else teeth * .8))
            for t in range(sw, -1, -teeth):
                pts.append((t, sh_ - (0 if (t // teeth) % 2 == 0 else teeth * .8)))
            md.polygon(pts, fill=255)
            tile.putalpha(m)
            tile = tile.rotate(float(RNG.normal(0, 2.2)), expand=True, resample=Image.BICUBIC)
            px, py = int(cw * .38 + i * cw), int(ch * .34 + j * ch)
            shadow = Image.new("RGBA", tile.size, (0, 0, 0, 0))
            shadow.putalpha(tile.getchannel("A").point(lambda v: int(v * .34)))
            pad = Image.new("RGBA", (tile.width + 40, tile.height + 40), (0, 0, 0, 0))
            pad.paste(shadow, (26, 28))
            out.alpha_composite(pad.filter(ImageFilter.GaussianBlur(7)), (max(0, px - 20), max(0, py - 20)))
            out.alpha_composite(tile, (px, py))
            d = ImageDraw.Draw(out)
            d.rectangle([px + sw * .12, py + sh_ * .72, px + sw * .62, py + sh_ * .9], fill=(250, 249, 244, 245))
            for n in range(2):
                d.line([(px + sw * .17, py + sh_ * (.77 + n * .07)), (px + sw * (.5 - n * .12), py + sh_ * (.77 + n * .07))], fill=(60, 60, 80, 255), width=3)
            k += 1
    save(out.convert("RGB"), name)


def machine(w, h, name, accent=BLUE):
    out = backdrop(w, h, (222, 225, 234), (196, 200, 212), floor_at=0.83, floor=(122, 124, 140))
    x, y = grid(w, h)

    def tube(x0, y0, x1, y1, color, horizontal=True, caps=True):
        nonlocal out
        if horizontal:
            r = (y1 - y0) / 2
            u = (y - (y0 + r)) / r
            bulge = np.sqrt(np.clip(1 - u**2, 0, 1)) * (r * .42 if caps else 0)
            m = (np.abs(u) <= 1) & (x >= x0 - bulge) & (x <= x1 + bulge)
        else:
            r = (x1 - x0) / 2
            u = (x - (x0 + r)) / r
            m = (np.abs(u) <= 1) & (y >= y0) & (y <= y1)
        s, sp = cylinder_shade(np.clip(u, -1, 1))
        brushed = 1 + (noise(w, h, 3) - 0.5) * 0.07
        body = col(color) * (s * brushed)[..., None] + sp[..., None] * 120
        out = np.where(m[..., None], body, out)

    def shadow(cx, cy, rx, ry):
        nonlocal out
        s = np.clip(1 - np.hypot((x - cx) / rx, (y - cy) / ry), 0, 1)
        out = out * (1 - np.clip(s * 1.8, 0, 1) * .4)[..., None]

    shadow(w * .5, h * .85, w * .46, h * .07)
    for lx in (.2, .42, .66, .8):
        tube(w * lx, h * .56, w * (lx + .028), h * .84, (110, 114, 128), False)
    tube(w * .07, h * .16, w * .93, h * .205, STEEL)
    for px in (.17, .36, .55, .74):
        tube(w * px, h * .19, w * (px + .036), h * .36, STEEL, False)
    tube(w * .14, h * .3, w * .82, h * .66, STEEL)
    for px in (.24, .45, .66):
        tube(w * px, h * .292, w * (px + .018), h * .668, (132, 138, 150), False)
    tube(w * .1, h * .72, w * .9, h * .755, accent)
    tube(w * .86, h * .19, w * .884, h * .75, STEEL, False)
    for px in (.345, .565):
        cx, cy, r = w * px, h * .47, h * .085
        d = np.hypot(x - cx, y - cy)
        ring = (d < r) & (d > r * .7)
        lit = 1 - ((x - cx) + (y - cy)) / (r * 2.6)
        out = np.where(ring[..., None], col((150, 156, 170)) * lit[..., None], out)
        glass = d <= r * .7
        swirl = 0.6 + 0.4 * np.sin((x + y) / 14 + fbm(w, h, 60) * 9)
        out = np.where(glass[..., None], col(accent) * (swirl * lit)[..., None], out)
        for k in range(8):
            a = k * np.pi / 4
            bolt = np.hypot(x - cx - np.cos(a) * r * .85, y - cy - np.sin(a) * r * .85) < r * .06
            out = np.where(bolt[..., None], col((74, 78, 92)), out)
    img = to_img(out)
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([w * .72, h * .42, w * .8, h * .6], radius=8, fill=(36, 34, 70))
    d.rectangle([w * .733, h * .44, w * .787, h * .49], fill=(120, 220, 200))
    for i, c in enumerate([RED, YELLOW, GREEN]):
        d.ellipse([w * (.733 + i * .02), h * .52, w * (.745 + i * .02), h * .545], fill=c)
    save(img, name)


def warehouse(w, h, name):
    out = backdrop(w, h, (66, 70, 92), (120, 124, 142), floor_at=0.86, floor=(150, 150, 160))
    x, y = grid(w, h)
    blues = [(24, 74, 160), (30, 92, 178), (20, 62, 138)]
    for level in range(3):
        by = h * (.33 + level * .26)
        for i in range(9):
            cx = w * (.065 + i * .11)
            bw, bh = w * .087, h * .19
            u = (x - cx) / (bw / 2)
            m = (np.abs(u) <= 1) & (y > by - bh) & (y < by)
            s, sp = cylinder_shade(np.clip(u, -1, 1))
            c = col(blues[(i + level) % 3] if (i + level * 2) % 5 else (222, 224, 228))
            ribs = 1 - ((np.abs(y - (by - bh * .7)) < 3) | (np.abs(y - (by - bh * .3)) < 3)) * .28
            out = np.where(m[..., None], c * (s * ribs)[..., None] + sp[..., None] * 70, out)
            lab_m = (np.abs(u) < .5) & (y > by - bh * .6) & (y < by - bh * .4)
            out = np.where(lab_m[..., None], col((238, 236, 228)) * s[..., None], out)
        beam = (y >= by) & (y < by + h * .022)
        out = np.where(beam[..., None], col(ORANGE) * (1.05 - (y - by) / (h * .08))[..., None], out)
    for px in (.0, .332, .665, .992):
        post = (np.abs(x - w * px) < w * .007) & (y < h * .9)
        out = np.where(post[..., None], col((36, 42, 96)), out)
    save(to_img(out), name)


def office(w, h, name):
    img = to_img(backdrop(w * 2, h * 2, (172, 196, 232), (232, 238, 250)))
    d = ImageDraw.Draw(img)
    W, H = w * 2, h * 2
    d.rectangle([W * .12, H * .14, W * .68, H * .9], fill=(236, 233, 228))
    d.rectangle([W * .68, H * .3, W * .9, H * .9], fill=(206, 202, 198))
    for r in range(5):
        for c in range(6):
            x0, y0 = W * (.15 + c * .087), H * (.19 + r * .128)
            d.rectangle([x0, y0, x0 + W * .068, y0 + H * .088], fill=(38, 52, 100))
            d.polygon([(x0, y0 + H * .088), (x0 + W * .034, y0), (x0 + W * .05, y0), (x0 + W * .016, y0 + H * .088)], fill=(92, 118, 178))
            d.rectangle([x0 - 6, y0 + H * .09, x0 + W * .068 + 6, y0 + H * .1], fill=(180, 176, 170))
    for r in range(4):
        for c in range(2):
            x0, y0 = W * (.71 + c * .09), H * (.35 + r * .128)
            d.rectangle([x0, y0, x0 + W * .065, y0 + H * .08], fill=(48, 62, 108))
    d.rectangle([W * .12, H * .12, W * .68, H * .15], fill=NAVY)
    d.rectangle([W * .12, H * .15, W * .68, H * .158], fill=RED)
    d.rectangle([0, H * .9, W, H], fill=(120, 122, 136))
    for i, px in enumerate((.04, .09, .93, .97)):
        d.rectangle([W * px - 5, H * .78, W * px + 5, H * .9], fill=(90, 70, 50))
        d.ellipse([W * px - 60, H * .66 + i % 2 * 30, W * px + 60, H * .81], fill=(52, 108, 74))
    save(img.resize((w, h), Image.LANCZOS), name)


def portrait(name, tone):
    w, h = 900, 1120
    base = backdrop(w, h, tone, tuple(int(c * .7) for c in tone))
    _, tex = weave_tex(w, h, 7)
    img = to_img(base * (0.9 + tex * 0.14)[..., None])
    ov = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    d.ellipse([w * .34, h * .22, w * .66, h * .52], fill=(255, 255, 255, 72))
    d.rounded_rectangle([w * .16, h * .57, w * .84, h * 1.2], radius=260, fill=(255, 255, 255, 72))
    img = img.convert("RGBA")
    img.alpha_composite(ov)
    save(img.convert("RGB"), name)


def main():
    W, H = 1400, 1050
    spectrum = [NAVY, BLUE, TEAL, YELLOW, ORANGE, RED, PLUM]
    drape(1200, 1400, [NAVY, BLUE, TEAL], "hero/dyebath.jpg", folds=3.2, angle=0.5)
    lab(1200, 1400, [("flask", .3, .8, .27, .5, RED), ("beaker", .68, .84, .28, .62, BLUE), ("tube", .5, .76, .26, .55, YELLOW)], "hero/lab.jpg")
    drape(1200, 1400, [YELLOW, ORANGE, RED], "hero/fabric.jpg", folds=4, angle=1.1)

    # product categories
    powders(W, H, [(.36, .46, .25, (196, 24, 46)), (.72, .66, .19, (26, 60, 190)), (.74, .23, .14, (240, 180, 12))], "categories/reactive.jpg")
    liquid(W, H, [(10, 14, 90), (0, 120, 150), (230, 240, 246), (16, 62, 176)], "categories/disperse.jpg")
    powders(W, H, [(.55, .5, .3, (118, 28, 104)), (.17, .24, .14, (10, 120, 116)), (.18, .78, .13, (206, 46, 30))], "categories/acid.jpg", bg=(218, 220, 232))
    macro(W, H, (46, 62, 112), (178, 184, 200), "categories/vat.jpg", 17)
    knit(W, H, (206, 24, 110), "categories/cationic.jpg", 40)
    liquid(W, H, [(170, 20, 30), (232, 92, 20), (250, 196, 24), (120, 14, 60)], "categories/pigment.jpg", 1.3)
    drape(W, H, [(236, 240, 252), (214, 226, 255), (250, 250, 252)], "categories/optical.jpg", folds=3, angle=.8)
    lab(W, H, [("beaker", .3, .86, .4, .6, (214, 170, 80)), ("flask", .66, .84, .38, .46, (120, 190, 200))], "categories/auxiliaries.jpg")
    liquid(W, H, [(236, 240, 220), (130, 172, 96), (30, 100, 92), (214, 224, 180)], "categories/enzymes.jpg", .8)
    drape(W, H, [(236, 190, 190), (232, 214, 196), (196, 170, 210)], "categories/softeners.jpg", folds=2.4, angle=1.3, weave=6)
    rolls(W, H, "categories/finishing.jpg", [TEAL, IVORY, NAVY, (178, 60, 66), YELLOW, INDIGO])
    machine(W, H, "categories/machinery.jpg")

    # industries (tall)
    knit(1000, 1300, (26, 120, 124), "industries/knit.jpg", 34)
    macro(1000, 1300, (182, 40, 44), (228, 214, 190), "industries/woven.jpg", 15, False)
    macro(1000, 1300, (30, 46, 92), (190, 196, 210), "industries/denim.jpg", 19)
    drape(1000, 1300, [(96, 128, 170), (170, 190, 214), (60, 84, 130)], "industries/washing.jpg", folds=5.5, angle=.4, weave=6)
    cones(1000, 1300, [(.28, .62, .25, RED), (.72, .62, .25, TEAL), (.5, .76, .28, YELLOW), (.22, .93, .31, BLUE), (.78, .93, .31, PLUM)], "industries/yarn.jpg")
    drape(1000, 1300, spectrum, "industries/printing.jpg", folds=4.5, angle=.25, bands=True)

    # about, facility, news, cases, career
    cones(1600, 1100, [(.12 + i * .19, .68, .36, spectrum[i]) for i in range(5)] + [(.21 + i * .19, .93, .39, spectrum[(i + 3) % 7]) for i in range(4)], "about/cones.jpg")
    liquid(1400, 1100, [NAVY, BLUE, (0, 140, 160), (12, 8, 70)], "about/dye.jpg")
    drape(1800, 800, [NAVY, BLUE, PLUM, RED], "about/years.jpg", folds=6, angle=.2)
    # small copy used as the CSS fill of the large "2003" on the About page
    save(Image.open(OUT / "about/years.jpg").resize((720, 320), Image.LANCZOS), "about/years-small.jpg", 0, 62)
    swatch_board(1400, 1050, "facility/swatches.jpg", spectrum + [GREEN, IVORY, INDIGO])
    lab(1600, 1100, [("tube", .12, .82, .28, .6, RED), ("tube", .2, .82, .28, .45, ORANGE), ("tube", .28, .82, .28, .7, YELLOW), ("flask", .46, .85, .34, .5, TEAL), ("beaker", .68, .86, .36, .55, BLUE), ("beaker", .87, .84, .24, .7, PLUM)], "facility/lab.jpg")
    office(1400, 1050, "facility/office.jpg")
    warehouse(1400, 1050, "facility/warehouse.jpg")
    machine(1400, 1050, "facility/trial.jpg", accent=(150, 30, 90))
    rolls(1400, 1050, "facility/shipment.jpg", [INDIGO, TEAL, IVORY, ORANGE], 4)
    swatch_board(1400, 900, "news/seminar.jpg", [BLUE, NAVY, TEAL, (90, 150, 210), INDIGO, IVORY], 6, 4)
    drape(1200, 900, [TEAL, GREEN, YELLOW], "news/launch.jpg", folds=4)
    cones(1200, 900, [(.2, .84, .46, BLUE), (.43, .9, .52, RED), (.68, .82, .44, YELLOW), (.86, .92, .5, NAVY)], "news/expo.jpg")
    lab(1200, 900, [("flask", .3, .84, .4, .42, PLUM), ("tube", .55, .82, .4, .66, TEAL), ("beaker", .76, .86, .34, .5, ORANGE)], "news/workshop.jpg")
    knit(1400, 900, (46, 52, 140), "cases/knit.jpg", 30)
    macro(1400, 900, (24, 38, 80), (160, 170, 190), "cases/denim.jpg", 14)
    cones(1400, 900, [(.14 + i * .18, .8 + (i % 2) * .1, .46, [PLUM, TEAL, ORANGE, BLUE, RED][i]) for i in range(5)], "cases/yarn.jpg")
    swatch_board(1600, 900, "career/team.jpg", [RED, ORANGE, YELLOW, GREEN, TEAL, BLUE, NAVY, PLUM], 7, 4)
    portrait("team/founder-1.jpg", (52, 56, 140))
    portrait("team/founder-2.jpg", (18, 112, 118))


if __name__ == "__main__":
    main()
