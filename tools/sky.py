"""Prepares a photographed sky (an equirectangular .hdr) for the site's sky dome.

  python3 tools/sky.py <sky.hdr>      writes public/sky/sky-4k.webp and public/sky/sky-2k.webp (lossless)

The sky half only is kept. The sun is painted out (the site draws its own, where the time of day puts it) and the
ground, trees and hills are replaced by the sky just above them, since the site has its own horizon. Light is stored
as (value / RANGE) ^ (1 / GAMMA) in an ordinary 8-bit picture, with a little noise so the blue does not band; the
sky shader in src/site.js undoes it. The first line printed gives where the sun was, which src/viewer.js needs.
"""
import sys, numpy as np
from PIL import Image

RANGE, GAMMA = 8.0, 2.6

def read_hdr(path):
    data = open(path, 'rb').read(); pos = 0
    while True:
        e = data.index(b'\n', pos); line = data[pos:e]; pos = e + 1
        if line == b'': break
    e = data.index(b'\n', pos); res = data[pos:e].split(); pos = e + 1
    assert res[0] == b'-Y' and res[2] == b'+X', res
    H, W = int(res[1]), int(res[3])
    buf = np.frombuffer(data, dtype=np.uint8, offset=pos); out = np.empty((H, W, 4), dtype=np.uint8); p = 0
    for y in range(H):
        assert buf[p] == 2 and buf[p + 1] == 2, 'only run-length coded files are read'
        p += 4
        for c in range(4):
            x = 0; row = out[y, :, c]
            while x < W:
                n = int(buf[p]); p += 1
                if n > 128: n -= 128; row[x:x + n] = buf[p]; p += 1
                else: row[x:x + n] = buf[p:p + n]; p += n
                x += n
    e = out[..., 3].astype(np.int32)
    return out[..., :3].astype(np.float32) * np.where(e > 0, np.ldexp(1.0, e - 136), 0.0).astype(np.float32)[..., None]

def blur_h(a, r):
    k = np.ones(2 * r + 1, dtype=np.float32) / (2 * r + 1)
    pad = np.concatenate([a[:, -r:], a, a[:, :r]], axis=1)
    return np.stack([np.stack([np.convolve(pad[y, :, c], k, mode='valid') for c in range(a.shape[2])], -1) for y in range(a.shape[0])])

im = read_hdr(sys.argv[1]); H, W, _ = im.shape
lum = im @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)
sy, sx = np.unravel_index(np.argmax(lum), lum.shape)
el = np.pi / 2 - (sy + 0.5) / H * np.pi
print('sun at u = %.4f, elevation %.1f degrees' % ((sx + 0.5) / W, np.degrees(el)))

# the sun and its flare: an ellipse (the picture is stretched sideways up there) filled in from its rim, by letting
# the colours round it seep inwards until they settle
ry = int(H * 12.5 / 180); rx = int(ry / max(np.cos(el), 0.3)); pad = 12
y0, y1 = max(sy - ry - pad, 0), min(sy + ry + pad, H)
xs = np.arange(sx - rx - pad, sx + rx + pad) % W
patch = im[y0:y1][:, xs].copy()
yy, xx = np.mgrid[y0:y1, 0:len(xs)]
inside = ((yy - sy) / ry) ** 2 + ((xx - rx - pad) / rx) ** 2 < 1.0
small = patch[::4, ::4].copy(); ins = inside[::4, ::4]
small[ins] = np.median(patch[~inside], axis=0)
for _ in range(3000):
    avg = (np.roll(small, 1, 0) + np.roll(small, -1, 0) + np.roll(small, 1, 1) + np.roll(small, -1, 1)) * 0.25
    small[ins] = avg[ins]
fill = np.stack([np.asarray(Image.fromarray(small[..., c]).resize((patch.shape[1], patch.shape[0]), Image.BICUBIC)) for c in range(3)], -1)
soft = np.clip((1.0 - (((yy - sy) / ry) ** 2 + ((xx - rx - pad) / rx) ** 2)) * 6.0, 0, 1)[..., None]
patch = patch * (1 - soft) + fill * soft
for i, x in enumerate(xs): im[y0:y1, x] = patch[:, i]

# the ground: in each column, the first place going down where it stops being sky (sky is blue or white; grass, trees
# and hills are not), widened sideways, then everything from a little above there is the colour found there
top = int(H * 0.28); half = H // 2
r, b = im[top:half + 8, :, 0], im[top:half + 8, :, 2]
non = (b < 0.95 * r) | (lum[top:half + 8] < 0.05)
non[half - top - int(H * 2.5 / 180):] = True      # the last couple of degrees are never clean sky
run = np.ones_like(non)
run[:-6] = np.all(np.stack([non[k:non.shape[0] - 6 + k] for k in range(6)]), axis=0)
hz = top + np.argmax(run, axis=0)
hz = np.minimum(hz, half)
win = 14; hz = np.min(np.stack([np.roll(hz, s) for s in range(-win, win + 1)]), axis=0) - 10

def smooth_cols(v, r, times=2):
    # a box blur round the picture (it wraps), a few times over: near enough a gaussian
    k = np.ones(2 * r + 1, dtype=np.float32) / (2 * r + 1)
    for _ in range(times): v = np.convolve(np.concatenate([v[-r:], v, v[:r]]), k, mode='valid')
    return v

# The line the sky is cut along is smoothed, so it rolls instead of stepping, and never comes below where the
# ground was found. Above it the photographed sky fades over BAND rows into a horizon colour taken from just above
# the line and blurred far along it, so no steps, streaks or flat blocks are left where the hills and trees were.
BAND = 30
hz_f = np.minimum(smooth_cols(hz.astype(np.float32), 60) - 6, hz.astype(np.float32))
hz_f = smooth_cols(hz_f, 8)
sky = im[:half + 2].copy()
fill = np.zeros((W, 3), dtype=np.float32)
for x in range(W):
    h0 = int(hz_f[x]); fill[x] = im[max(h0 - BAND - 6, 0):max(h0 - 4, 1), max(x - 3, 0):x + 4].reshape(-1, 3).mean(0)
fill = np.stack([smooth_cols(fill[:, c], 110, 3) for c in range(3)], -1)
rows = np.arange(sky.shape[0], dtype=np.float32)[:, None]
t = np.clip((rows - (hz_f[None, :] - BAND)) / BAND, 0, 1); w = (t * t * (3 - 2 * t))[..., None]
sky = sky * (1 - w) + fill[None, :, :] * w
sky = sky[:half]
print('99.9th percentile of what is left: %.2f (RANGE is %.1f)' % (np.percentile(sky, 99.9), RANGE))
print('mean colour of the sky: %s' % np.round(sky.reshape(-1, 3).mean(0), 3))

rng = np.random.default_rng(7)
def save(a, name, lossless=False):
    v = np.clip(a / RANGE, 0, 1) ** (1 / GAMMA) * 255.0 + rng.uniform(-0.5, 0.5, a.shape)
    img = Image.fromarray(np.clip(np.round(v), 0, 255).astype(np.uint8))
    # both pictures are kept lossless: lossy coding leaves small blocks and colour smears round the cloud edges, and
    # the sky is shown two to seven times larger than it is stored (more on phones)
    if lossless: img.save(name, lossless=True, quality=100, method=6)
    else: img.save(name, quality=95, method=6)
import os; os.makedirs('public/sky', exist_ok=True)
save(sky, 'public/sky/sky-4k.webp', lossless=True)
half_res = np.stack([np.asarray(Image.fromarray(sky[..., c]).resize((W // 2, half // 2), Image.BOX)) for c in range(3)], -1)
save(half_res, 'public/sky/sky-2k.webp', lossless=True)
t = sky * 2.0; t = np.clip(t / (1 + t) * 1.4, 0, 1) ** (1 / 2.2)
Image.fromarray((t * 255).astype(np.uint8)).resize((1024, 256)).save('/tmp/hdri/sky_prev.jpg', quality=88)
