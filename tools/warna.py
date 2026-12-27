# Siapkan gambar akhir daripada EXR: kabus jarak, silau halus, dedahan automatik, lengkung filem AgX.
#   PYTHONPATH=<bpy>:<OpenEXR> python3 tools/warna.py <folder exr> <folder keluar> [id ...]
import bpy, OpenEXR, numpy as np, json, os, sys, glob, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pandangan import PANDANGAN
from PIL import Image, ImageFilter
src, out = sys.argv[1:3]; ids = sys.argv[3:] or [os.path.basename(f)[:-4] for f in glob.glob(src + '/*.exr')]; os.makedirs(out, exist_ok=True); S = bpy.context.scene
def kabur(a, r):  # gaussian melalui fft-less: skala kecil, kabur, skala semula
    k = max(1, int(r / 3)); h, w = a.shape[:2]; o = []
    for c in range(3):
        i = Image.fromarray(a[:, :, c].astype('f4'), 'F').resize((max(2, w // k), max(2, h // k)), Image.BOX); b = np.asarray(i); s = r / k; x = np.arange(-int(3 * s) - 1, int(3 * s) + 2); g = np.exp(-x * x / (2 * s * s)); g /= g.sum(); p = len(x) // 2
        b = np.apply_along_axis(lambda v: np.convolve(np.pad(v, p, 'edge'), g, 'valid'), 0, b); b = np.apply_along_axis(lambda v: np.convolve(np.pad(v, p, 'edge'), g, 'valid'), 1, b); o.append(np.asarray(Image.fromarray(b.astype('f4'), 'F').resize((w, h), Image.BICUBIC)))
    return np.stack(o, 2)
for n in ids:
    J = json.load(open(f'{src}/{n}.json')); parts = OpenEXR.File(f'{src}/{n}.exr').parts; ch = {k: v for q in parts for k, v in q.channels.items()}; g = lambda s: next(ch[k].pixels for k in ch if s in k)
    a = np.array(g('Combined'))[:, :, :3].astype('f4'); mist = np.array(g('Mist')).astype('f4'); mist = mist[:, :, 0] if mist.ndim == 3 else mist; d = mist * 40000; mode = J['mode']; h, w = d.shape
    sky = d > 39500
    # kaca jernih memberi jarak berbintik dalam pas kabus: guna jarak kaca itu sendiri
    kc = next((np.array(ch[k].pixels).astype('f4') for k in ch if 'kaca' in k), None)
    if kc is not None: kc = kc[:, :, 0] if kc.ndim == 3 else kc; q = kc > 2; d = np.where(q, np.minimum(kc, d), d); sky = sky & ~q
    L = a @ np.array([.2126, .7152, .0722])
    # langit di bawah garis ufuk ikut warna ufuk, supaya tiada jalur gelap di belakang gunung
    V = next((v for v in PANDANGAN if v['id'] == n), {}); P, T = J['p'], J['t']; yh = int(round(h / 2 + (T[1] - P[1]) / max(1e-6, math.hypot(T[0] - P[0], T[2] - P[2])) * V.get('lens', 35) / 36 * w))
    if 16 < yh < h:
        r0 = sky[yh - 14:yh - 3]
        if r0.sum() > 50: c0 = a[yh - 14:yh - 3][r0].mean(0); m0 = sky.copy(); m0[:yh - 3] = False; a[m0] = c0
    # warna kabus = langit berhampiran ufuk
    hor = np.array(dict(siang=[.78, .90, 1.06], senja=[1.25, .78, .56], malam=[.075, .07, .085])[mode]) * (1 if mode == 'malam' else np.percentile(L[sky], 50) if sky.mean() > .02 else np.percentile(L, 75)); dens = dict(siang=1 / 21000, senja=1 / 9000, malam=1 / 14000)[mode] * J['haze']; f = 1 - np.exp(-np.minimum(d, 22000) * dens * np.array([.8, 1., 1.25])[None, None].T.reshape(3, 1, 1)).transpose(1, 2, 0); f = f * (~sky)[:, :, None]; atas = np.zeros_like(sky)
    if V.get('lintas'):  # asap jet lut sinar di langit: kabus ikut kelegapan asap, bukan jarak langit di belakangnya
        F = np.subtract(T, P).astype('f8'); F /= np.linalg.norm(F); Rr = np.cross(F, [0, 1, 0]); Rr /= np.linalg.norm(Rr); U = np.cross(Rr, F); yy, xx = np.mgrid[0:h, 0:w]; kl = 36 / V.get('lens', 35); D = F + ((xx / w - .5) * kl)[:, :, None] * Rr + ((.5 - yy / h) * h / w * kl)[:, :, None] * U
        atas = D[:, :, 1] / np.linalg.norm(D, axis=2) > .075; g0 = 1 - np.exp(-np.minimum(d, 700) * dens); f = np.where(atas[:, :, None], np.minimum(f, (g0 * (1 - np.clip(mist, 0, 1)))[:, :, None]), f)
    a = a * (1 - f) + hor * f
    a = a * np.array(dict(siang=[1.045, 1., .925], senja=[1.0, 1., 1.0], malam=[1., 1., 1.])[mode])
    # silau lensa
    k = w / 1920; a = a * .93 + kabur(np.minimum(a, 30), 7 * k) * .045 + kabur(np.minimum(a, 60), 60 * k) * .025
    # dedahan ikut kawasan bukan langit
    L = a @ np.array([.2126, .7152, .0722]); m = ~sky & ~atas if sky.mean() < .85 else np.ones_like(sky); key = np.exp(np.log(np.maximum(L[m], 1e-4)).mean()); ev = np.log2(dict(siang=.185, senja=.13, malam=.06)[mode] / key); ev = float(np.clip(ev, -4, 5)) + J['ev']
    y, x = np.mgrid[0:h, 0:w]; r2 = ((x / w - .5) ** 2 + ((y / h - .5) * h / w) ** 2); a *= (1 - .42 * r2)[:, :, None]
    im = bpy.data.images.new(n, w, h, float_buffer=True); im.colorspace_settings.name = 'Linear Rec.709'; im.pixels.foreach_set(np.concatenate([a, np.ones((h, w, 1))], 2)[::-1].astype('f4').ravel()); v = S.view_settings; S.display_settings.display_device = 'sRGB'; v.view_transform = 'AgX'; v.look = 'AgX - High Contrast'; v.exposure = ev; S.render.image_settings.media_type = 'IMAGE'; S.render.image_settings.file_format = 'PNG'; im.save_render(f'{out}/{n}.png', scene=S)
    i = np.asarray(Image.open(f'{out}/{n}.png').convert('RGB')).astype('f4') / 255; l = (i @ np.array([.3, .59, .11]))[:, :, None]; i = l + (i - l) * 1.17; i = Image.fromarray((np.clip(i, 0, 1) * 255).astype('u1')).filter(ImageFilter.UnsharpMask(1.1, 45, 2)); r = np.random.default_rng(1).normal(0, 1.3, (h, w, 1)); i = Image.fromarray(np.clip(np.asarray(i) + r, 0, 255).astype('u1')); i.save(f'{out}/{n}.jpg', quality=93); os.remove(f'{out}/{n}.png'); print(n, 'ev %.2f' % ev, 'langit %.2f' % sky.mean(), flush=True)
