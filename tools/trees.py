"""Prepares the bark and twig pictures for the trees (src/grow.js, treeGeo() in src/site.js).

  npm pack @dgreenheck/ez-tree@1.1.0 && tar -xzf dgreenheck-ez-tree-1.1.0.tgz
  python3 tools/trees.py package/src/lib/assets      writes public/trees/*.webp

The pictures come with ez-tree (MIT licence); the bark there is from Poly Haven and TextureCan (CC0). The twigs:
'lime' is the aspen twig turned from autumn yellow to summer green, for the broad round trees; 'ash' for the taller
open ones; 'pine' for the conifers. Each twig picture has its colour spread out into the clear parts around the
leaves, so the edges stay green, not white, when the picture is drawn small.
"""
import sys, os, numpy as np
from PIL import Image, ImageFilter

src = sys.argv[1]
os.makedirs('public/trees', exist_ok=True)

def rgb2hsv(rgb):
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]; mx = rgb.max(-1); mn = rgb.min(-1); d = mx - mn
    h = np.zeros_like(mx); m = d > 1e-6
    rr = (mx == r) & m; gg = (mx == g) & m & ~rr; bb = m & ~rr & ~gg
    h[rr] = ((g - b)[rr] / d[rr]) % 6; h[gg] = ((b - r)[gg] / d[gg]) + 2; h[bb] = ((r - g)[bb] / d[bb]) + 4
    return np.stack([h / 6, np.where(mx > 1e-6, d / np.maximum(mx, 1e-6), 0), mx], -1)

def hsv2rgb(hsv):
    h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]; i = np.floor(h * 6) % 6; f = h * 6 - np.floor(h * 6)
    p = v * (1 - s); q = v * (1 - f * s); t = v * (1 - (1 - f) * s)
    out = np.zeros(hsv.shape, dtype=np.float32)
    for k, (a, b, c) in enumerate([(v, t, p), (q, v, p), (p, v, t), (p, q, v), (t, p, v), (v, p, q)]):
        m = i == k; out[..., 0][m] = a[m]; out[..., 1][m] = b[m]; out[..., 2][m] = c[m]
    return out

def bleed(rgba):
    """Spreads the leaves' colour into the clear pixels round them (alpha is kept)."""
    rgb, a = rgba[..., :3].copy(), rgba[..., 3]
    known = a > 0.5
    acc, w = rgb * known[..., None], known.astype(np.float32)
    for r in (2, 4, 8, 16, 32, 64):
        ca = np.asarray(Image.fromarray((acc * 255).astype(np.uint8)).filter(ImageFilter.BoxBlur(r))).astype(np.float32) / 255
        cw = np.asarray(Image.fromarray((w * 255).astype(np.uint8)).filter(ImageFilter.BoxBlur(r))).astype(np.float32) / 255
        fill = ca / np.maximum(cw[..., None], 1e-4)
        todo = (~known) & (cw > 0.01)
        rgb[todo] = fill[todo]; known = known | todo
        acc, w = rgb * known[..., None], known.astype(np.float32)
    return np.concatenate([rgb, a[..., None]], -1)

def twig(name, out, recolour=None):
    im = np.asarray(Image.open(f'{src}/leaves/{name}_color.png').convert('RGBA')).astype(np.float32) / 255
    if recolour:
        hsv = rgb2hsv(im[..., :3]); mh = np.average(hsv[..., 0], weights=im[..., 3])
        hsv[..., 0] = (hsv[..., 0] - mh + recolour[0]) % 1.0; hsv[..., 1] *= recolour[1]; hsv[..., 2] *= recolour[2]
        im = np.concatenate([np.clip(hsv2rgb(hsv), 0, 1), im[..., 3:]], -1)
    im = bleed(im)
    Image.fromarray((np.clip(im, 0, 1) * 255).astype(np.uint8), 'RGBA').save(f'public/trees/{out}.webp', quality=88, method=6, exact=True)

twig('aspen', 'lime', (0.235, 0.72, 0.6))
twig('ash', 'ash')
twig('pine', 'pine')
for kind in ('oak', 'pine'):
    for part in ('color', 'normal'):
        Image.open(f'{src}/bark/{kind}_{part}_1k.jpg').convert('RGB').resize((512, 512), Image.LANCZOS).save(f'public/trees/bark-{kind}-{part}.webp', quality=86, method=6)
print('written:', sorted(os.listdir('public/trees')))
