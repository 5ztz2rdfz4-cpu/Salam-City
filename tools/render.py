# Render Salam City dengan Blender Cycles daripada fail tools/eksport.cjs.
#   PYTHONPATH=<bpy> python3 tools/render.py <folder eksport> <folder keluar> [--v id,id] [--w 1920] [--h 1080] [--spp 96]
import warnings; warnings.filterwarnings('ignore')
import bpy, addon_utils, numpy as np, json, os, sys, math, time, random
from mathutils import Matrix, Vector
A = sys.argv[1:]; SRC, OUT = A[0], A[1]
opt = lambda k, d: type(d)(A[A.index(k) + 1]) if k in A else d
W, H, SPP = opt('--w', 1920), opt('--h', 1080), opt('--spp', 96)
os.makedirs(OUT, exist_ok=True); T0 = time.time()
log = lambda *a: print(f'[{time.time()-T0:6.1f}]', *a, flush=True)
addon_utils.enable('cycles', default_set=True)
bpy.ops.wm.read_factory_settings(use_empty=True); addon_utils.enable('cycles', default_set=True)
S = bpy.context.scene; S.render.engine = 'CYCLES'; col = S.collection
M = json.load(open(f'{SRC}/indeks.json')); BH = M['bahan']
lin = lambda c: [(v/255/12.92 if v/255 <= .04045 else ((v/255+.055)/1.055)**2.4) for v in c]

# ---------- bahan
class N:
    def __init__(s, tree): s.t = tree; s.n = tree.nodes; s.l = tree.links
    def __call__(s, typ, inp=None, **kw):
        n = s.n.new(typ)
        for k, v in kw.items(): setattr(n, k, v)
        for k, v in (inp or {}).items():
            i = n.inputs[k]
            if isinstance(v, bpy.types.NodeSocket): s.l.new(v, i)
            else: i.default_value = v
        return n
    def m(s, op, a, b=0., c=None, clamp=False): return s('ShaderNodeMath', {0: a, 1: b, **({2: c} if c is not None else {})}, operation=op, use_clamp=clamp).outputs[0]
    def vm(s, op, a, b=None, **k):
        n = s('ShaderNodeVectorMath', {0: a, **({1: b} if b is not None else {})}, operation=op, **k); return n.outputs['Value' if op in ('LENGTH', 'DOT_PRODUCT') else 0]
    def mul(s, a, b, f=1.): 
        n = s('ShaderNodeMix', data_type='RGBA', blend_type='MULTIPLY', clamp_result=False); n.inputs[0].default_value = f if not isinstance(f, bpy.types.NodeSocket) else 0
        if isinstance(f, bpy.types.NodeSocket): s.l.new(f, n.inputs[0])
        for i, v in ((6, a), (7, b)):
            if isinstance(v, bpy.types.NodeSocket): s.l.new(v, n.inputs[i])
            else: n.inputs[i].default_value = v
        return n.outputs[2]
    def mix(s, f, a, b):
        n = s('ShaderNodeMix', data_type='RGBA', clamp_result=False)
        for i, v in ((0, f), (6, a), (7, b)):
            if isinstance(v, bpy.types.NodeSocket): s.l.new(v, n.inputs[i])
            else: n.inputs[i].default_value = v
        return n.outputs[2]
    def rmp(s, x, a, b, c=0., d=1., smooth=True):
        return s('ShaderNodeMapRange', {0: x, 1: a, 2: b, 3: c, 4: d}, interpolation_type='SMOOTHSTEP' if smooth else 'LINEAR').outputs[0]
    def noise(s, v, sc, det=3., r=.55, dist=0.): return s('ShaderNodeTexNoise', {'Vector': v, 'Scale': sc, 'Detail': det, 'Roughness': r, 'Distortion': dist}).outputs[0]
rgb1 = lambda c: (*c[:3], 1.)
RUMPUT = {'rumput', 'semak', 'padang', 'hutan'}; TURAP = {'turap', 'turapGelap', 'konkrit', 'apron', 'trek', 'pasir', 'kerikil', 'batuPasir'}; JALAN = {'blv', 'd4', 'd2', 'hw', 'lokal', 'tar', 'tar2', 'taxi', 'runway'}
PO = dict(garis=-5, garisKuning=-5, garisTaxi=-6, bekasTayar=-4, hutan=12, semak=11, rumput=10, air=9, pasir=8, padang=6, trek=7, turap=5, turapGelap=4, apron=4, tar=2, blv=1, d4=1, d2=1, lokal=1, taxi=2, runway=1)
TINT = {'kereta', 'baju', 'dinding'}; EMI = []; LMP = []  # (nod, siang, malam); LMP: pancaran peta cahaya malam
imgs = {}
def img(f, data=False):
    if f not in imgs:
        im = bpy.data.images.load(f'{SRC}/{f}'); im.colorspace_settings.name = 'Non-Color' if data else 'sRGB'; imgs[f] = im
    return imgs[f]
def suluh(n, t, sh, base):
    # cahaya lampu jalan, taman, apron dan litar daripada peta yang sama dengan paparan 3D
    ox, oz, lx, lz = M['cahaya']; g = n('ShaderNodeNewGeometry'); s = n('ShaderNodeSeparateXYZ', {0: g.outputs['Position']}); u = n.m('DIVIDE', n.m('SUBTRACT', s.outputs[0], ox), lx); v = n.m('SUBTRACT', 1., n.m('DIVIDE', n.m('SUBTRACT', n.m('MULTIPLY', s.outputs[1], -1.), oz), lz))
    L = n('ShaderNodeTexImage', {'Vector': n('ShaderNodeCombineXYZ', {0: u, 1: v}).outputs[0]}, image=img('cahaya.png', True), extension='CLIP').outputs[0]; nz = n('ShaderNodeSeparateXYZ', {0: g.outputs['Normal']}).outputs[2]
    f = n.m('MULTIPLY', n.m('EXPONENT', n.m('DIVIDE', n.m('MAXIMUM', n.m('SUBTRACT', s.outputs[2], 5.), 0.), -11.)), n.rmp(nz, -1., 1., .22, 1., False)); e = n('ShaderNodeEmission', {'Color': n.mul(base, L), 'Strength': 0.}); st = n('ShaderNodeValue'); st.outputs[0].default_value = 0.; LMP.append(st)
    t.links.new(n.m('MULTIPLY', f, st.outputs[0]), e.inputs[1]); return n('ShaderNodeAddShader', {0: sh, 1: e.outputs[0]}).outputs[0]
def tingkap(n, uv, pos, T, em):
    # setiap tingkap hidup atau padam sendiri; pejabat ikut zon, rumah ikut bilik
    NN, MM, p, rumah = T; s = n('ShaderNodeSeparateXYZ', {0: uv}); q = n('ShaderNodeSeparateXYZ', {0: pos}); fl = lambda x: n.m('FLOOR', x); bg = n.m('ADD', n.m('MULTIPLY', fl(n.m('DIVIDE', q.outputs[0], 83.)), 7.), n.m('MULTIPLY', fl(n.m('DIVIDE', q.outputs[1], 83.)), 31.))
    cx = n.m('ADD', fl(n.m('MULTIPLY', s.outputs[0], float(NN))), n.m('MULTIPLY', bg, 3.)); cy = n.m('ADD', fl(n.m('MULTIPLY', s.outputs[1], float(MM))), bg); H = lambda a, b, z: n('ShaderNodeTexWhiteNoise', {'Vector': n('ShaderNodeCombineXYZ', {0: a, 1: b, 2: z}).outputs[0]}, noise_dimensions='3D').outputs[0]
    if rumah:
        on = n.m('LESS_THAN', H(cx, cy, 1.), p); w = n.mix(H(cx, cy, 2.), rgb1([1., .56, .27]), rgb1([1., .80, .55])); c = n.mix(n.m('LESS_THAN', H(cx, cy, 3.), .30), w, rgb1([.80, .92, 1.])); k = n.m('ADD', .22, n.m('MULTIPLY', n.m('POWER', H(cx, cy, 4.), 1.4), .78))
    else:
        rw = H(cy, bg, 5.); zw = n.m('ADD', 3., fl(n.m('MULTIPLY', rw, 5.))); z = fl(n.m('DIVIDE', n.m('ADD', cx, fl(n.m('MULTIPLY', rw, 13.))), zw)); on = n.m('MULTIPLY', n.m('LESS_THAN', H(z, cy, 6.), n.m('MULTIPLY', p, n.m('ADD', 1., n.m('MULTIPLY', n.m('GREATER_THAN', rw, .86), .7)))), n.m('GREATER_THAN', rw, .14)); on = n.m('MULTIPLY', on, n.m('GREATER_THAN', H(cx, cy, 7.), .07)); on = n.m('MAXIMUM', on, n.m('MULTIPLY', n.m('GREATER_THAN', H(cx, cy, 8.), .955), .7))
        c = n.mix(H(z, cy, 9.), rgb1([1., .70, .40]), rgb1([1., .93, .82])); k = n.m('MULTIPLY', n.m('ADD', .38, n.m('MULTIPLY', H(z, cy, 10.), .62)), n.m('ADD', .82, n.m('MULTIPLY', H(cx, cy, 11.), .18)))
    v = n('ShaderNodeVectorMath', {0: c}, operation='SCALE'); n.l.new(n.m('MULTIPLY', on, k), v.inputs['Scale']); return n.mul(em, v.outputs[0])
mats = {}
def mat(k):
    if k in mats: return mats[k]
    b = BH[k]; m = bpy.data.materials.new(k); mats[k] = m; m.use_nodes = True; m.cycles.emission_sampling = 'NONE'; t = m.node_tree; t.nodes.clear(); n = N(t); out = n('ShaderNodeOutputMaterial')
    geo = n('ShaderNodeNewGeometry'); pos = geo.outputs['Position']; uv = n('ShaderNodeUVMap').outputs[0]
    P = n('ShaderNodeBsdfPrincipled'); I = P.inputs
    tx = lambda q, d=False: n('ShaderNodeTexImage', {'Vector': uv}, image=img(b[q], d), interpolation='Cubic' if q == 'map' else 'Linear', extension='EXTEND' if b.get('clamp') else 'REPEAT')
    base = None
    if b.get('map'): mp = tx('map'); base = mp.outputs[0]
    else: base = n('ShaderNodeRGB').outputs[0]; base.default_value = rgb1(lin(b['c']))
    if not b.get('water'): base = n.mul(base, n('ShaderNodeVertexColor', layer_name='Col').outputs[0])
    if b.get('map') or k in TINT: base = n.mul(base, n('ShaderNodeObjectInfo').outputs['Color'])
    rough = b.get('r', .8); metal = b.get('m') or 0.; bump = None
    if b.get('orm'):
        s = n('ShaderNodeSeparateColor', {0: tx('orm', True).outputs[0]}); rough, metal = s.outputs[1], s.outputs[2]
    if k in RUMPUT:
        a = n.noise(pos, .011, 4.); c = n.noise(pos, .0035, 3.); f = n.noise(pos, 1.7, 6., .7); g = n.noise(pos, .16, 4.)
        base = n.mul(base, n.mix(n.rmp(a, .3, .7), rgb1([.62, .68, .60]), rgb1([1.02, .98, .92]))); base = n.mul(base, rgb1([1.32, 1.06, .62]), n.rmp(c, .48, .66, 0., .55)); base = n.mul(base, n.mix(n.rmp(g, .35, .7), rgb1([.80, .84, .78]), rgb1([1.08, 1.04, 1.])));
        base = n.mul(base, n.mix(f, rgb1([.55, .55, .5]), rgb1([1.35, 1.35, 1.25])))
        if k == 'hutan': f = n.noise(pos, .12, 6., .7); bump = n('ShaderNodeBump', {'Height': f, 'Strength': 1., 'Distance': 5.}).outputs[0]
        else: bump = n('ShaderNodeBump', {'Height': f, 'Strength': .8, 'Distance': .09}).outputs[0]
        rough = 1.; I['Specular IOR Level'].default_value = .15
    elif k in JALAN or k in TURAP:
        a = n.noise(pos, .045, 5., .62); f = n.noise(pos, 9., 4., .7); c = n.noise(pos, .5, 5., .7)
        base = n.mul(base, n.mix(n.rmp(a, .3, .72), rgb1([.74, .73, .71]), rgb1([1.04, 1.03, 1.02]))); base = n.mul(base, n.mix(n.rmp(c, .32, .7), rgb1([.90, .90, .90]), rgb1([1.04, 1.04, 1.04])))
        rough = n.rmp(c, .3, .72, .66, .92); bump = n('ShaderNodeBump', {'Height': f, 'Strength': .25, 'Distance': .02}).outputs[0]
    elif b.get('water'):
        big = k == 'air'; h = n.m('ADD', n.m('MULTIPLY', n.noise(pos, .055 if big else .8, 3.), 1.), n.m('ADD', n.m('MULTIPLY', n.noise(pos, .42 if big else 2.6, 4., .6, .4), .42), n.m('MULTIPLY', n.noise(pos, 2.1 if big else 7., 3., .6), .10)))
        cd = n('ShaderNodeCameraData').outputs['View Distance']; st = n.rmp(cd, 60., 1800., .62 if big else .35, .16 if big else .1)
        bump = n('ShaderNodeBump', {'Height': h, 'Strength': st, 'Distance': .55 if big else .06}).outputs[0]
        base = n('ShaderNodeRGB').outputs[0]; base.default_value = rgb1([.010, .034, .036] if big else [.05, .36, .42]); rough = n.rmp(cd, 200., 3500., .03, .16); metal = 0.; I['IOR'].default_value = 1.333; I['Specular IOR Level'].default_value = .5
    elif k == 'kereta':
        I['Coat Weight'].default_value = 1.; I['Coat Roughness'].default_value = .03; rough = .32; metal = .25
    elif k.startswith('kapal') or k.startswith('lv') or k in ('airNavy', 'sayap', 'emasCat', 'autoHitam', 'cityHijau', 'cityHijauCerah'):
        I['Coat Weight'].default_value = .55; I['Coat Roughness'].default_value = .08; rough = .34; metal = min(metal, .15)
    elif k == 'hijauTentera':  # cat tentera: tiga warna bertepi lembut, debu di bahagian bawah, bucu sedikit haus
        ob = n('ShaderNodeTexCoord').outputs['Object']; rd = n('ShaderNodeObjectInfo').outputs['Random']; an = n('ShaderNodeCombineXYZ', {0: n.m('MULTIPLY', rd, 37.), 1: n.m('MULTIPLY', rd, 19.)}).outputs[0]; q = n.vm('ADD', ob, an)
        g = n('ShaderNodeSeparateXYZ', {0: ob}).outputs[2]; a = n.noise(q, .62, 2.2, .52); c = n.noise(n.vm('ADD', q, n('ShaderNodeRGB').outputs[0]), .55, 2.2, .5); f = n.noise(ob, 5.5, 5., .65); h = n.noise(ob, 34., 3., .6)
        base = n.mix(n.rmp(a, .525, .54), rgb1([.082, .098, .046]), rgb1([.036, .050, .026])); base = n.mix(n.rmp(c, .575, .59), base, rgb1([.115, .082, .048])); base = n.mix(n.rmp(n.noise(q, .8, 2.), .66, .672), base, rgb1([.016, .018, .015]))
        base = n.mul(base, n.mix(n.rmp(f, .3, .72), rgb1([.80, .80, .80]), rgb1([1.16, 1.15, 1.12])))
        db = n.m('MULTIPLY', n.rmp(g, 1.5, .25), n.rmp(f, .30, .66), clamp=True); base = n.mix(n.m('MULTIPLY', db, .62), base, rgb1([.21, .165, .115]))
        bv = n('ShaderNodeBevel', {'Radius': .035}); bv.samples = 4; gn = n('ShaderNodeNewGeometry').outputs['Normal']; e = n.rmp(n.vm('DOT_PRODUCT', bv.outputs[0], gn), .985, .90); base = n.mix(n.m('MULTIPLY', e, n.rmp(h, .42, .66, 0., .55)), base, rgb1([.23, .24, .17]))
        rough = n.rmp(f, .3, .7, .62, .86); metal = 0.; bump = n('ShaderNodeBump', {'Height': h, 'Strength': .10, 'Distance': .004}).outputs[0]
    elif k == 'kanvasTentera':  # kanvas: kedut, jahitan dan pudar
        ob = n('ShaderNodeTexCoord').outputs['Object']; mpg = n('ShaderNodeMapping', {'Vector': ob, 'Scale': (1.5, 1., .75)}).outputs[0]; a = n.noise(mpg, 1.5, 4., .5, .5); c = n.noise(ob, .9, 4., .6)
        base = n.mix(n.rmp(c, .32, .7), rgb1([.105, .112, .062]), rgb1([.178, .172, .105])); base = n.mul(base, n.mix(n.rmp(a, .3, .7), rgb1([.74, .74, .74]), rgb1([1.14, 1.13, 1.1]))); rough = .94
        bump = n('ShaderNodeBump', {'Height': n.m('ADD', a, n.m('MULTIPLY', n.noise(ob, 60., 2.), .06)), 'Strength': .42, 'Distance': .05}).outputs[0]
    elif k == 'rantai':
        ob = n('ShaderNodeTexCoord').outputs['Object']; f = n.noise(ob, 7., 4., .6); base = n.mix(n.rmp(f, .38, .68), rgb1([.028, .026, .024]), rgb1([.125, .100, .074])); rough = n.rmp(f, .3, .7, .45, .85); metal = .35
    elif k in ('cat', 'keluliBakar', 'kelabuLaut', 'krim', 'biruPDRM', 'biruAPM', 'orenAPM'):
        ob = n('ShaderNodeTexCoord').outputs['Object']; f = n.noise(ob, 1.6, 4., .6); base = n.mul(base if isinstance(base, bpy.types.NodeSocket) else tuple(base), n.mix(n.rmp(f, .3, .7), rgb1([.93, .93, .925]), rgb1([1., 1., 1.]))); rough = n.rmp(f, .3, .7, .22, .36) if k != 'keluliBakar' else .38; metal = 0. if k != 'keluliBakar' else .9
        if k != 'keluliBakar': I['Coat Weight'].default_value = .55; I['Coat Roughness'].default_value = .06
    elif k == 'cermin': base = n('ShaderNodeRGB').outputs[0]; base.default_value = rgb1([.012, .015, .018]); rough = .03; metal = 0.; I['Specular IOR Level'].default_value = 1.
    elif k in ('putih', 'dinding', 'kelabu', 'logamPutih', 'logamKelabu', 'trim', 'genting', 'gentingGelap', 'granit', 'pejabatBatu', 'loyang'):
        mpg = n('ShaderNodeMapping', {'Vector': pos, 'Scale': (.5, .5, .035)}).outputs[0]; a = n.noise(mpg, 1., 5., .65); c = n.noise(pos, .13, 4.)
        base = n.mul(base, n.mix(n.rmp(a, .32, .7), rgb1([.84, .83, .80]), rgb1([1., 1., 1.]))); base = n.mul(base, n.mix(n.rmp(c, .3, .7), rgb1([.93, .93, .92]), rgb1([1., 1., 1.])))
    if b.get('orm') and 'kaca' in k:  # kaca bangunan: pantulan sedikit beralun ikut panel
        w = n.noise(pos, .16, 2.); bump = n('ShaderNodeBump', {'Height': w, 'Strength': .05, 'Distance': 1.}).outputs[0]; I['Coat Weight'].default_value = .5; I['Coat Roughness'].default_value = .02
    if b.get('nor'):
        nm = n('ShaderNodeNormalMap', {'Color': tx('nor', True).outputs[0], 'Strength': .55}).outputs[0]
        if bump: t.links.new(nm, bump.node.inputs['Normal'])
        else: bump = nm
    for q, v in (('Base Color', base), ('Roughness', rough), ('Metallic', metal)):
        if isinstance(v, bpy.types.NodeSocket): t.links.new(v, I[q])
        else: I[q].default_value = v
    if bump: t.links.new(bump, I['Normal'])
    if b.get('emi'):
        em = tx('emi').outputs[0]
        if b.get('tingkap'): em = tingkap(n, uv, pos, b['tingkap'], em)
        t.links.new(em, I['Emission Color']); EMI.append((P, b.get('siang') or 0., 1.5 if b.get('tingkap') else 1.1))
    elif k == 'kacaRumah':  # tingkap rumah: ikut rumah dan tingkat
        oi = n('ShaderNodeObjectInfo').outputs['Random']; q = n('ShaderNodeSeparateXYZ', {0: pos}); tg = n.m('GREATER_THAN', q.outputs[2], 3.25); blk = n.m('ADD', n.m('FLOOR', n.m('DIVIDE', q.outputs[0], 3.7)), n.m('MULTIPLY', n.m('FLOOR', n.m('DIVIDE', q.outputs[1], 3.7)), 57.)); H = lambda z: n('ShaderNodeTexWhiteNoise', {'Vector': n('ShaderNodeCombineXYZ', {0: n.m('ADD', n.m('FLOOR', n.m('MULTIPLY', oi, 997.)), blk), 1: tg, 2: z}).outputs[0]}, noise_dimensions='3D').outputs[0]
        on = n.m('MULTIPLY', n.m('LESS_THAN', H(1.), n.m('SUBTRACT', .74, n.m('MULTIPLY', tg, .18))), n.m('ADD', .22, n.m('MULTIPLY', H(2.), .55))); v = n('ShaderNodeVectorMath', {0: n.mix(H(3.), rgb1([.62, .27, .09]), rgb1([.66, .40, .19]))}, operation='SCALE'); n.l.new(on, v.inputs['Scale']); t.links.new(v.outputs[0], I['Emission Color']); EMI.append((P, 0., 1.1))
    elif b.get('e'): I['Emission Color'].default_value = rgb1(lin(b['e'])); EMI.append((P, .12 * b['ei'], {'lampuLitar': 60., 'led': 14., 'lampuDepan': 16., 'lampuBelakang': 5.}.get(k, 1.6 * b['ei'])))
    sh = P.outputs[0]
    if k == 'kacaJernih':
        lw = n('ShaderNodeLayerWeight', {'Blend': .28}).outputs['Fresnel']; gl = n('ShaderNodeBsdfGlossy', {'Color': rgb1([1, 1, 1]), 'Roughness': .015}).outputs[0]; tr = n('ShaderNodeBsdfTransparent', {'Color': rgb1([.86, .93, .92])}).outputs[0]
        sh = n('ShaderNodeMixShader', {0: n.m('ADD', n.m('MULTIPLY', lw, .8), .05, clamp=True), 1: tr, 2: gl}).outputs[0]
        ao = n('ShaderNodeOutputAOV'); ao.aov_name = 'kaca'; t.links.new(n('ShaderNodeCameraData').outputs['View Distance'], ao.inputs['Value'])  # jarak kaca untuk warna.py
    if k == 'buih': sh = n('ShaderNodeMixShader', {0: .42, 1: n('ShaderNodeBsdfTransparent').outputs[0], 2: sh}).outputs[0]
    if b.get('alfa'):
        al = n.m('GREATER_THAN', mp.outputs[1], .4); sh = n('ShaderNodeMixShader', {0: al, 1: n('ShaderNodeBsdfTransparent').outputs[0], 2: sh}).outputs[0]
    if not (b.get('e') or b.get('water') or b.get('alfa') or k in ('kacaJernih', 'buih', 'cermin')) and isinstance(base, bpy.types.NodeSocket): sh = suluh(n, t, sh, base)
    t.links.new(sh, out.inputs[0]); return m

def daunMat(nama, c1, c2, tr=.45, gl=.5, attr=True):
    m = bpy.data.materials.new(nama); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); n = N(t); out = n('ShaderNodeOutputMaterial'); oi = n('ShaderNodeObjectInfo'); r = n('ShaderNodeAttribute', attribute_name='rw').outputs['Fac']
    c = n.mix(r, rgb1(c1), rgb1(c2)); c = n.mul(c, n.mix(oi.outputs['Random'], rgb1([.72, .80, .72]), rgb1([1.28, 1.12, .92]))); c = n.mul(c, oi.outputs['Color'])
    p = n('ShaderNodeBsdfPrincipled', {'Base Color': c, 'Roughness': gl, 'Specular IOR Level': .35}); tl = n('ShaderNodeBsdfTranslucent', {'Color': n.mul(c, rgb1([1.45, 1.5, .55]))})
    t.links.new(suluh(n, t, n('ShaderNodeMixShader', {0: tr, 1: p.outputs[0], 2: tl.outputs[0]}).outputs[0], c), out.inputs[0]); m.cycles.emission_sampling = 'NONE'; return m

# ---------- jasad
def baca(e):
    v, t = e['v'], e['t']; a = np.fromfile(f"{SRC}/{e['f']}.bin", 'f4'); P = a[:v*3].reshape(-1, 3); Q = a[v*3:v*6].reshape(-1, 3); U = a[v*6:v*8].reshape(-1, 2); C = a[v*8:v*11].reshape(-1, 3); I = a[v*11:].view('u4').reshape(-1, 3)
    y = lambda p: np.stack([p[:, 0], -p[:, 2], p[:, 1]], 1); return y(P), y(Q), U.copy(), C, I
def jala(nama, bah, dy=0.):
    """bah: senarai (bahan, P, N, U, C, I)"""
    me = bpy.data.meshes.new(nama); o = 0; Ps, Ns, Us, Cs, Is, Ms = [], [], [], [], [], []
    for j, (k, P, Q, U, C, I) in enumerate(bah):
        tl = BH[k].get('tile') or [1, 1]; me.materials.append(mat(k)); Ps.append(P + [0, 0, (12 - PO.get(k, 0)) * .003 if dy and k in PO else 0]); Ns.append(Q); Us.append(U / np.array(tl)); Cs.append(C); Is.append(I + o); Ms.append(np.full(len(I), j)); o += len(P)
    P, Q, U, C, I, mi = (np.concatenate(x) for x in (Ps, Ns, Us, Cs, Is, Ms)); return buat(me, P, Q, U, C, I, mi)
def buat(me, P, Q, U, C, I, mi=None):
    nt = len(I); f = I.astype('i4').ravel(); me.vertices.add(len(P)); me.vertices.foreach_set('co', P.astype('f4').ravel()); me.loops.add(nt * 3); me.loops.foreach_set('vertex_index', f); me.polygons.add(nt); me.polygons.foreach_set('loop_start', np.arange(nt, dtype='i4') * 3)
    if mi is not None: me.polygons.foreach_set('material_index', mi.astype('i4'))
    if U is not None: u = me.uv_layers.new(name='UVMap'); u.uv.foreach_set('vector', U[f].astype('f4').ravel())
    if C is not None: c = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); c.data.foreach_set('color', np.concatenate([C, np.ones((len(C), 1))], 1).astype('f4').ravel())
    me.update(calc_edges=True)
    if Q is not None: me.polygons.foreach_set('use_smooth', np.ones(nt, bool)); me.normals_split_custom_set_from_vertices(Q / np.maximum(1e-9, np.linalg.norm(Q, axis=1, keepdims=True)))
    return me
def obj(nama, me, mw=None, c=None):
    o = bpy.data.objects.new(nama, me); 
    if mw is not None: o.matrix_world = mw
    if c is not None: o.color = c
    col.objects.link(o); return o
TANAH = []
ACARA = 'b' if '--v' in A and opt('--v', '').endswith('-biasa') else 'p'  # perarakan atau hari biasa, satu jenis bagi setiap larian
for e in M['jasad']:
    if e['nama'].split('/')[0] == ('perarakan' if ACARA == 'b' else 'biasa'): continue
    if e['m'] in ('hutan',) and 0: continue
    b = (e['m'], *baca(e)); obj(e['nama'], jala(e['nama'], [b], 1)); 
    if e['nama'].split('/')[0]: TANAH.append((e['m'], b[1], b[5]))
log('jasad', len(M['jasad']))

# ---------- tumbuhan sebenar: setiap daun ialah geometri
rs = np.random.default_rng(5)
def daun(pos, nrm, s, asp=.5, lent=.25):
    """satu daun = dua segi tiga berlipat pada urat tengah"""
    n = len(pos); a = rs.normal(size=(n, 3)); a -= nrm * (a * nrm).sum(1, keepdims=True); a /= np.linalg.norm(a, axis=1, keepdims=True); b = np.cross(nrm, a); s = np.asarray(s).reshape(-1, 1)
    p0 = pos - a * s * .5; p1 = pos + b * s * asp * .5 + nrm * s * lent * .3; p2 = pos + a * s * .5 - nrm * s * lent * .4; p3 = pos - b * s * asp * .5 + nrm * s * lent * .3
    P = np.stack([p0, p1, p2, p3], 1).reshape(-1, 3); k = np.arange(n)[:, None] * 4; return P, np.concatenate([k + [0, 1, 2], k + [0, 2, 3]])
def tiub(a, b, r0, r1, n=7):
    d = np.subtract(b, a); d = d / np.linalg.norm(d); u = np.cross(d, [0, 0, 1.] if abs(d[2]) < .9 else [1., 0, 0]); u /= np.linalg.norm(u); v = np.cross(d, u); t = np.arange(n) / n * 2 * np.pi; R = np.outer(np.cos(t), u) + np.outer(np.sin(t), v)
    P = np.concatenate([a + R * r0, b + R * r1]); i = np.arange(n); j = (i + 1) % n; return P, np.concatenate([np.stack([i, j, j + n], 1), np.stack([i, j + n, i + n], 1)])
def gabung(L):
    P, I, m, o = [], [], [], 0
    for p, i, k in L: P.append(p); I.append(i + o); m.append(np.full(len(i), k)); o += len(p)
    return np.concatenate(P), np.concatenate(I), np.concatenate(m)
def tumbuhan(nama, L, ms, rw):
    P, I, m = gabung(L); me = bpy.data.meshes.new(nama)
    for x in ms: me.materials.append(x)
    buat(me, P, None, None, None, I, m); a = me.attributes.new('rw', 'FLOAT', 'POINT'); r = np.full(len(P), .5, 'f4'); r[len(P) - len(rw) * 4:] = np.repeat(rw, 4); a.data.foreach_set('value', r); return me
def pokok(nama, tg, bt, rad, tinggi, nd, sz, ms, seed, tb=.24, lebar=1.):
    """dahan bercabang, daun berkelompok di hujung ranting; tg=tinggi batang, rad=jejari silara"""
    r = np.random.default_rng(seed); L = []; hujung = []; ctr = np.array([0, 0, tg + (tinggi - tg) * .5]); ext = np.array([rad, rad, (tinggi - tg) * .52])
    a = np.zeros(3); lean = np.array([r.normal() * .25, r.normal() * .25, tg]); L.append((*tiub(a, lean * .55, tb * 1.25, tb, 9), 0)); L.append((*tiub(lean * .55, lean, tb, tb * .82, 9), 0))
    def cab(p, d, l, rr, lv):
        q = p + d * l; L.append((*tiub(p, q, rr, rr * .66, 6 if lv < 2 else 4), 0))
        if lv >= 3: hujung.append(q); return
        for _ in range(3 if lv else 4):
            nd2 = d + r.normal(size=3) * [.62, .62, .34]; out = (q - ctr) / ext; nd2 = nd2 / np.linalg.norm(nd2) + np.array([out[0], out[1], .12]) * .35; nd2 /= np.linalg.norm(nd2); cab(q, nd2, l * r.uniform(.6, .82), rr * .62, lv + 1)
    for i in range(bt):
        t = i / bt * 2 * np.pi + r.uniform(-.4, .4); el = r.uniform(.35, .95); cab(lean, np.array([math.cos(t) * math.cos(el) * lebar, math.sin(t) * math.cos(el) * lebar, math.sin(el)]), rad * .42, tb * .55, 0)
    # hujung tambahan pada permukaan silara yang berbonjol
    k = 230; v = r.normal(size=(k, 3)); v /= np.linalg.norm(v, axis=1, keepdims=True); v[:, 2] = np.where(v[:, 2] < -.35, -v[:, 2], v[:, 2]); lob = 1 + .30 * np.sin(v[:, 0] * 4.1 + seed) * np.cos(v[:, 1] * 3.7 + seed * 2) + .16 * np.sin(v[:, 2] * 6 + v[:, 0] * 7 + seed); E = ctr + v * ext * (lob * r.uniform(.62, .98, k))[:, None]
    H = np.concatenate([np.array(hujung), E]); d = (H - ctr) / ext; H = H[np.linalg.norm(d, axis=1) < 1.18]; c = H[r.integers(0, len(H), nd)]; sp = rad * .10; P = c + r.normal(size=(nd, 3)) * [sp, sp, sp * .62]
    nr = (P - ctr) / ext; nr = nr / np.maximum(.2, np.linalg.norm(nr, axis=1, keepdims=True)) * .6 + r.normal(size=(nd, 3)) * .55 + [0, 0, .55]; nr /= np.linalg.norm(nr, axis=1, keepdims=True)
    p, i = daun(P, nr, r.uniform(.7, 1.3, nd) * sz); L.append((p, i, 1)); return tumbuhan(nama, L, ms, r.random(nd))
def palma(nama, tg, ms, seed, n=19):
    r = np.random.default_rng(seed); L = []; z = np.linspace(0, tg, 7); rr = [.30, .25, .22, .21, .20, .19, .17]
    for i in range(6): L.append((*tiub([.05 * i * .3, 0, z[i]], [.05 * (i + 1) * .3, 0, z[i + 1]], rr[i], rr[i + 1], 10), 0))
    top = np.array([.1, 0, tg]); L.append((*tiub(top, top + [0, 0, 1.1], .19, .09, 9), 2)); top = top + [0, 0, .95]; Lf = []
    for j in range(n):
        az = j * 2.399 + r.uniform(-.15, .15); el = 1.25 - (j / n) * 1.55; l = r.uniform(3.3, 4.1); d = np.array([math.cos(az), math.sin(az), 0]); q = []; p = top.copy(); e = el
        for s in range(15): q.append(p.copy()); p = p + (d * math.cos(e) + np.array([0, 0, math.sin(e)])) * l / 14; e -= .115 + .03 * s / 14
        q = np.array(q)
        for s in range(14): L.append((*tiub(q[s], q[s + 1], .035 * (1 - s / 16), .035 * (1 - (s + 1) / 16), 3), 2))
        sd = np.cross(d, [0, 0, 1.])
        for t in np.linspace(.13, .995, 46):
            f = t * 14; i = min(13, int(f)); c = q[i] + (q[i + 1] - q[i]) * (f - i); tg2 = q[i + 1] - q[i]; tg2 /= np.linalg.norm(tg2); ll = .78 * math.sin(math.pi * min(.97, t * .82 + .16)) + .1
            for S_ in (1, -1): v = sd * S_ * .86 + tg2 * .55 + np.array([0, 0, r.uniform(-.55, .12)]); v /= np.linalg.norm(v); w = np.cross(v, [0, 0, 1.]); w /= np.linalg.norm(w); Lf.append((c, c + v * ll * .5 + w * .034, c + v * ll - [0, 0, ll * .22], c + v * ll * .5 - w * .034))
    P = np.array(Lf).reshape(-1, 3); k = np.arange(len(Lf))[:, None] * 4; L.append((P, np.concatenate([k + [0, 1, 2], k + [0, 2, 3]]), 1)); return tumbuhan(nama, L, ms, r.random(len(Lf)))
def renek(nama, nd, sz, ms, seed, bunga=0.):
    r = np.random.default_rng(seed); v = r.normal(size=(nd, 3)); v /= np.linalg.norm(v, axis=1, keepdims=True); v[:, 2] = abs(v[:, 2]); P = v * [.82, .82, 1.05] * (r.random(nd) ** .28)[:, None] * (1 + .12 * np.sin(v[:, 0] * 7 + seed))[:, None]; nr = v * .6 + r.normal(size=(nd, 3)) * .5 + [0, 0, .4]; nr /= np.linalg.norm(nr, axis=1, keepdims=True)
    k = int(nd * (1 - bunga)); a, i = daun(P[:k], nr[:k], r.uniform(.7, 1.3, k) * sz); L = [(a, i, 0)]
    if bunga: o = np.linalg.norm(P[k:] / [.82, .82, 1.05], axis=1, keepdims=True); a, i = daun(P[k:] / np.maximum(.1, o) * 1.0, nr[k:], r.uniform(.8, 1.3, nd - k) * sz * 1.15, .8); L.append((a, i, 1))
    return tumbuhan(nama, L, ms, r.random(nd))
kulit = bpy.data.materials.new('kulitKayu'); kulit.use_nodes = True; _n = N(kulit.node_tree); _p = [x for x in kulit.node_tree.nodes if x.type == 'BSDF_PRINCIPLED'][0]; _g = _n('ShaderNodeTexCoord').outputs['Object']; _q = _n.noise(_n('ShaderNodeMapping', {'Vector': _g, 'Scale': (7, 7, 1.6)}).outputs[0], 2., 6., .7)
kulit.node_tree.links.new(_n.mix(_q, (.045, .034, .025, 1), (.21, .175, .14, 1)), _p.inputs['Base Color']); _p.inputs['Roughness'].default_value = .95; kulit.node_tree.links.new(_n('ShaderNodeBump', {'Height': _q, 'Strength': .7, 'Distance': .04}).outputs[0], _p.inputs['Normal'])
kpalma = bpy.data.materials.new('kulitPalma'); kpalma.use_nodes = True; _p = [x for x in kpalma.node_tree.nodes if x.type == 'BSDF_PRINCIPLED'][0]; _p.inputs['Base Color'].default_value = (.30, .27, .23, 1); _p.inputs['Roughness'].default_value = .9
D1 = daunMat('daun1', [.060, .118, .022], [.150, .230, .048]); D2 = daunMat('daun2', [.045, .095, .024], [.110, .180, .042]); D3 = daunMat('daun3', [.078, .135, .020], [.185, .245, .052]); DP = daunMat('daunPalma', [.055, .110, .022], [.125, .200, .042], .3, .42); BG = daunMat('kelopak', [.45, .02, .16], [.75, .10, .32], .5, .6)
G = {'pokok': [pokok(f'pokok{i}', 2.7, 5, 3.9 + .2 * i, 8.4, 15000, .27, [kulit, [D1, D3, D1][i]], 11 + i) for i in range(3)],
     'hutan': [pokok(f'hutan{i}', 5.6, 5, 5.0, 14.6 + i * .5, 13000, .42, [kulit, [D2, D1, D2][i]], 31 + i, .36) for i in range(3)],
     'payungan': [pokok(f'payungan{i}', 3.5, 7, 7.3, 10.2, 34000, .27, [kulit, D2], 51 + i, .46, 1.25) for i in range(2)],
     'kemboja': [pokok(f'kemboja{i}', 1.5, 4, 1.9, 3.9, 2600, .26, [kulit, daunMat(f'kemb{i}', [.07, .15, .03], [.75, .72, .60], .4, .5)], 61 + i, .13, 1.2) for i in range(2)],
     'palma': [palma(f'palma{i}', 7.8 + i * .7, [kpalma, DP, DP], 71 + i) for i in range(2)],
     'renek': [renek(f'renek{i}', 2600, .13, [D1], 81 + i) for i in range(2)], 'bunga': [renek(f'bunga{i}', 1800, .12, [D1, BG], 91 + i, .42) for i in range(2)]}
log('tumbuhan')

def licin(me, w, seg=2):
    import bmesh
    b = bmesh.new(); b.from_mesh(me); bmesh.ops.remove_doubles(b, verts=b.verts, dist=.004); bmesh.ops.dissolve_limit(b, angle_limit=.02, verts=b.verts, edges=b.edges, delimit={'MATERIAL'})
    e = [x for x in b.edges if len(x.link_faces) == 2 and x.calc_face_angle(0) > .6 and x.calc_length() > w * 2.2]; bmesh.ops.bevel(b, geom=e, offset=w, segments=seg, profile=.5, affect='EDGES', clamp_overlap=True); bmesh.ops.triangulate(b, faces=b.faces)
    if me.has_custom_normals: me.free_normals_split() if hasattr(me, 'free_normals_split') else None
    b.to_mesh(me); b.free()
    a = me.attributes.get('custom_normal'); 
    if a: me.attributes.remove(a)
    me.shade_smooth(); me.set_sharp_from_angle(angle=.6); return me
BULAT = dict(bas=.012, basAntara=.012, trakSampah=.02, trakAir=.02, trakSapu=.02, motorKuasa=.012, basEkspres=.012, basSekolah=.012, tren=.16, bomba=.02, bombaTangga=.02, trakAPM=.025, ambulan=.02, ambulans=.02, treler=.02, troli=.05, bot=.05, kebal=.03, pengangkut=.04, trakBerat=.03, trakBot=.025, trakTentera=.03, heli=.012, motor=.012, motorPolis=.012)
def orang(nama, seed, tudung=False, jalan=0., kawad=None, bahan=None):  # kawad = (gaya, bahan topi): 'dada' batang ringkas di dada, 'ayun' tangan kosong, 'tabik' tabik hormat
    P = lambda *q: np.array(q, float); L = []
    def bola(c, r, k, n=10):
        th = np.linspace(0, math.pi, n); q = [tiub(P(c[0], c[1], c[2] + r[2] * math.cos(th[i])), P(c[0], c[1], c[2] + r[2] * math.cos(th[i + 1])), max(.002, r[0] * math.sin(th[i])), max(.002, r[0] * math.sin(th[i + 1])), 10) for i in range(n - 1)]
        for a, i in q: a[:, 1] = c[1] + (a[:, 1] - c[1]) * r[1] / r[0]; L.append((a, i, k))
    def lengan(a, b, c, r0, r1, r2, k, k2=None): L.append((*tiub(P(*a), P(*b), r0, r1, 8), k)); L.append((*tiub(P(*b), P(*c), r1, r2, 8), k if k2 is None else k2)); bola(b, (r1, r1, r1), k, 6)
    if kawad and kawad[0] == 'kuda':  # polis berkuda: kuda (bahan 4) dan penunggang beruniform
        for c, r in (((0, 0, 1.27), (.80, .285, .33)), ((.5, 0, 1.30), (.36, .265, .36)), ((-.56, 0, 1.33), (.38, .295, .36)), ((.66, 0, 1.46), (.24, .19, .26)), ((1.04, 0, 2.02), (.125, .095, .125)), ((1.45, 0, 1.73), (.085, .062, .075))): bola(c, r, 4, 14)
        L.append((*tiub(P(.60, 0, 1.44), P(1.05, 0, 2.0), .20, .115, 12), 4)); L.append((*tiub(P(1.04, 0, 2.02), P(1.45, 0, 1.735), .112, .07, 12), 4)); L.append((*tiub(P(.52, 0, 1.66), P(.97, 0, 2.13), .045, .045, 6), 3)); L.append((*tiub(P(-.90, 0, 1.5), P(-1.10, 0, .72), .065, .03, 8), 3))
        for s in (1, -1):
            L.append((*tiub(P(1.0, s * .06, 2.1), P(1.0, s * .075, 2.25), .032, .004, 6), 4)); q = .16 * s
            for h, k, f, r in (((.52, s * .15, 1.16), (.58 + q, s * .15, .64), (.50 + q, s * .15, .14), (.13, .068, .044)), ((-.58, s * .16, 1.22), (-.74 - q, s * .16, .64), (-.66 - q, s * .16, .14), (.17, .072, .046))): lengan(h, k, f, *r, 4); L.append((*tiub(P(f[0], f[1], .13), P(f[0] + .03, f[1], 0), .05, .068, 8), 3))
            lengan((0, s * .13, 1.70), (.27, s * .35, 1.38), (.17, s * .36, .96), .10, .078, .06, 3); bola((.24, s * .36, .90), (.13, .05, .05), 3, 8); lengan((0, s * .19, 2.17), (.05, s * .27, 1.92), (.36, s * .09, 1.86), .062, .052, .042, 0); bola((.38, s * .08, 1.86), (.045, .04, .04), 8, 6)
        bola((-.02, 0, 1.38), (.36, .315, .28), 1, 12); z = [1.62, 1.72, 1.86, 2.02, 2.17, 2.24]; r = [.19, .165, .15, .185, .19, .09]
        for i in range(5): a, k = tiub(P(0, 0, z[i]), P(0, 0, z[i + 1]), r[i], r[i + 1], 12); a[:, 0] *= .66; L.append((a, k, 0))
        L.append((*tiub(P(0, 0, 2.21), P(0, 0, 2.32), .055, .05, 8), 2)); bola((.01, 0, 2.39), (.098, .078, .118), 2); bola((0, 0, 2.45), (.135, .118, .10), 8)
        A_, I_, m = gabung(L); me = bpy.data.meshes.new(nama)
        for k in bahan: me.materials.append(k)
        buat(me, A_, None, None, None, I_, m); me.shade_smooth(); return me
    if kawad and kawad[0] == 'motor':  # penunggang motosikal: duduk, tangan pada pemegang, topi keledar putih
        for s in (1, -1):
            lengan((-.32, s * .10, .93), (.10, s * .25, .80), (-.02, s * .25, .40), .100, .078, .062, 3); bola((.05, s * .25, .355), (.14, .055, .05), 3, 8)
            lengan((-.24, s * .19, 1.42), (-.03, s * .33, 1.20), (.24, s * .34, 1.07), .064, .054, .044, 0); bola((.27, s * .34, 1.06), (.05, .045, .045), 3, 8)
        bola((-.33, 0, .95), (.19, .185, .13), 3, 10); z = [.96, 1.08, 1.24, 1.38, 1.47, 1.53]; r = [.185, .172, .188, .20, .17, .08]; x = [-.33, -.32, -.29, -.255, -.235, -.225]
        for i in range(5): a, k = tiub(P(x[i], 0, z[i]), P(x[i + 1], 0, z[i + 1]), r[i], r[i + 1], 14); a[:, 0] = x[i] + (a[:, 0] - x[i]) * .70; L.append((a, k, 0))
        L.append((*tiub(P(-.225, 0, 1.5), P(-.21, 0, 1.6), .055, .05, 8), 2)); bola((-.195, 0, 1.68), (.10, .08, .118), 2); bola((-.205, 0, 1.73), (.142, .125, .125), 8, 12); bola((-.115, 0, 1.69), (.05, .082, .045), 3, 8)
        A_, I_, m = gabung(L); me = bpy.data.meshes.new(nama)
        for k in bahan: me.materials.append(k)
        buat(me, A_, None, None, None, I_, m); me.shade_smooth(); return me
    j = jalan
    if kawad:
        gy, tp = kawad
        if gy == 'tabik':
            for s in (1, -1): lengan((0, s * .09, .9), (.01, s * .092, .5), (0, s * .09, .09), .088, .066, .052, 0); bola((.05, s * .09, .05), (.13, .05, .05), 3, 8)
            lengan((0, .2, 1.4), (-.01, .25, 1.13), (.03, .235, .88), .054, .045, .036, 0); bola((.03, .235, .82), (.035, .03, .06), 2, 8); lengan((0, -.2, 1.4), (.1, -.54, 1.37), (.12, -.24, 1.6), .054, .046, .036, 0); bola((.115, -.17, 1.655), (.02, .075, .04), 2, 8); 
            if tp != 3: bola((0, 0, 1.69), (.135, .118, .105), tp, 10)
            for z0, z1, r0, r1 in ((1.665, 1.80, .104, .098), (1.80, 1.803, .098, .001)) if tp == 3 else (): a, k = tiub(P(0, 0, z0), P(0, 0, z1), r0, r1, 16); a[:, 0] = a[:, 0] * 1.12 - .004; a[:, 1] *= .84; L.append((a, k, 3))
        else:
            sl = 1 if gy == 'main' else 0; but = gy == 'dada' and tp in (4, 5)
            for h_, k_, f_, d_ in (((0, -.09, .9), (.16, -.092, .54), (.31, -.09, .19), .06), ((0, .09, .9), (-.05, .092, .5), (-.17, .09, .1), .05)):
                lengan(h_, k_, f_, .098, .076, .066, sl); bola((f_[0] + d_, f_[1], f_[2] - .04), (.14, .056, .055), 3, 8)
                if but: m_ = tuple(np.array(k_) * .42 + np.array(f_) * .58); L.append((*tiub(P(*m_), P(*f_), .078, .066, 10), 3))
            if gy in ('dada', 'main'):
                for s in (1, -1): h = (.245, -s * .1, (1.32 if s > 0 else 1.12) if gy == 'dada' else 1.2); lengan((0, -s * .19, 1.39), (.02, -s * .265, 1.13), h, .062, .052, .042, 0); bola(h, (.045, .045, .045), 8, 6)
                if gy == 'dada': L.append((*tiub(P(.265, .2, 1.0), P(.265, -.2, 1.42), .024, .024, 6), 3))
            else: lengan((0, -.19, 1.39), (-.12, -.25, 1.15), (-.22, -.25, .92), .062, .052, .042, 0); bola((-.24, -.25, .87), (.04, .04, .055), 8, 6); lengan((0, .19, 1.39), (.14, .25, 1.16), (.3, .22, 1.0), .062, .052, .042, 0); bola((.33, .22, .98), (.05, .04, .045), 8, 6)
            a, k = tiub(P(0, 0, .76), P(0, 0, .95), .196, .17, 14); a[:, 0] *= .70; L.append((a, k, 0)); a, k = tiub(P(0, 0, .93), P(0, 0, .99), .176, .172, 14); a[:, 0] *= .70; L.append((a, k, 3 if tp else 8)); a, k = tiub(P(0, 0, 1.44), P(0, 0, 1.50), .088, .07, 10); L.append((a, k, 0))
            for s in (1, -1): bola((.105, s * .085, 1.27), (.03, .055, .05), 0, 6)
            if tp == 4: bola((-.01, -.015, 1.715), (.125, .125, .042), tp, 8); L.append((*tiub(P(0, 0, 1.665), P(0, 0, 1.70), .102, .108, 12), 3))
            elif tp == 0: bola((0, 0, 1.725), (.14, .125, .036), 0, 8); L.append((*tiub(P(0, 0, 1.66), P(0, 0, 1.715), .1, .115, 12), 0)); bola((.105, 0, 1.672), (.06, .075, .012), 3, 6)
            elif tp == 3: L.append((*tiub(P(0, 0, 1.68), P(0, 0, 1.92), .105, .115, 14), 3)); L.append((*tiub(P(0, 0, 1.919), P(0, 0, 1.922), .115, .001, 14), 3))
            else: bola((0, 0, 1.68), (.135, .118, .105), tp, 10)
    for s in () if kawad else (1, -1): lengan((0, s * .09, .9), (.09 * j * s + .03 * j, s * .095, .5), (.17 * j * s - .05 * j, s * .09, .09), .085, .062, .045, 1); bola((.17 * j * s - .05 * j + .05, s * .09, .05), (.13, .05, .05), 3, 6); lengan((0, s * .2, 1.4), (-.09 * j * s, s * .245, 1.13), (-.10 * j * s + .07, s * .23, .88), .052, .043, .033, 0); bola((-.10 * j * s + .08, s * .23, .82), (.04, .03, .06), 2, 6)
    z = [.86, .95, 1.08, 1.25, 1.40, 1.47]; r = [.165, .165, .145, .185, .19, .09]
    for i in range(5): a, k = tiub(P(0, 0, z[i]), P(0, 0, z[i + 1]), r[i], r[i + 1], 12); a[:, 0] *= .62; L.append((a, k, 0))
    if tudung: a, k = tiub(P(0, 0, .28), P(0, 0, .92), .24, .165, 12); a[:, 0] *= .75; L.append((a, k, 0)); bola((0, 0, 1.6), (.125, .11, .15), 3); a, k = tiub(P(0, 0, 1.36), P(0, 0, 1.56), .19, .11, 12); L.append((a, k, 3)); bola((.035, 0, 1.605), (.10, .078, .105), 2)
    else: L.append((*tiub(P(0, 0, 1.44), P(0, 0, 1.55), .055, .05, 8), 2)); bola((.01, 0, 1.62), (.098, .078, .118), 2); bola((-.018, 0, 1.66 if not kawad else 1.645), (.105 if not kawad else .098, .088 if not kawad else .083, .105 if not kawad else .085), 3)
    A_, I_, m = gabung(L); me = bpy.data.meshes.new(nama)
    for k in bahan or OM: me.materials.append(k)
    buat(me, A_, None, None, None, I_, m); me.shade_smooth(); return me
def warna(nama, c, r=.8, tint=False):
    m = bpy.data.materials.new(nama); m.use_nodes = True; p = [x for x in m.node_tree.nodes if x.type == 'BSDF_PRINCIPLED'][0]; p.inputs['Base Color'].default_value = rgb1(c); p.inputs['Roughness'].default_value = r
    if tint: m.node_tree.links.new(m.node_tree.nodes.new('ShaderNodeObjectInfo').outputs['Color'], p.inputs['Base Color'])
    return m
OM = [warna('kain', (1, 1, 1), .9, True), warna('seluar', (.035, .04, .06), .9), warna('kulitOrang', (.33, .18, .11), .55), warna('gelap', (.018, .015, .014), .7), warna('baretOrang', (.13, .008, .014), .85), warna('topiTentera', (.075, .095, .045), .8), warna('topiKuning', (.75, .48, .03), .4), warna('topiOren', (.80, .20, .02), .6), warna('sarung', (.82, .82, .80), .8)]
def celoreng():  # corak celoreng hutan pada pakaian seragam darat
    m = bpy.data.materials.new('celoreng'); m.use_nodes = True; N = m.node_tree.nodes; K = m.node_tree.links.new; p = [x for x in N if x.type == 'BSDF_PRINCIPLED'][0]; p.inputs['Roughness'].default_value = .92
    c = N.new('ShaderNodeTexCoord'); g = N.new('ShaderNodeMapping'); g.inputs['Scale'].default_value = (7, 7, 11); K(c.outputs['Object'], g.inputs['Vector']); t = N.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = 1.; t.inputs['Detail'].default_value = 1.5; K(g.outputs['Vector'], t.inputs['Vector']); r = N.new('ShaderNodeValToRGB'); e = r.color_ramp; e.interpolation = 'CONSTANT'
    e.elements[0].position = 0; e.elements[0].color = (.016, .020, .011, 1); e.elements[1].position = .40; e.elements[1].color = (.055, .075, .028, 1)
    for q, k in ((.50, (.125, .145, .062, 1)), (.60, (.085, .058, .032, 1))): e.elements.new(q).color = k
    K(t.outputs[0], r.inputs['Fac']); K(r.outputs['Color'], p.inputs['Base Color']); return m
CEL = [celoreng(), *OM[1:]]
for n_, g_, t_ in (('askar', 'dada', 4), ('askarTopi', 'dada', 5), ('askarSeragam', 'dada', 0), ('anggota', 'ayun', 0), ('anggotaBomba', 'ayun', 6), ('anggotaJPAM', 'ayun', 7), ('tabik', 'tabik', 3), ('tabikBomba', 'tabik', 6), ('pembawa', 'ayun', 4), ('pemain', 'main', 3)): G[n_] = [orang(n_, 9, kawad=(g_, t_), bahan=CEL if t_ in (4, 5) and g_ == 'dada' else None)]
G['kudaPolis'] = [orang('kuda' + str(i), 9, kawad=('kuda', 0), bahan=[*OM[:4], warna('bulu' + str(i), c, .55), *OM[5:]]) for i, c in enumerate(((.075, .032, .014), (.045, .020, .011), (.10, .045, .018)))]
G['penunggang'] = [orang('penunggang', 9, kawad=('motor', 0), bahan=OM)]
G['orang'] = [orang('orang0', 1), orang('orang1', 2, False, 1.), orang('orang2', 3, True), orang('orang3', 4, False, -1.), orang('orang4', 5, True)]

# ---------- templat dan salinan
YZ = np.array([[1, 0, 0, 0], [0, 0, -1, 0], [0, 1, 0, 0], [0, 0, 0, 1.]]); ZY = YZ.T
def tpl(n):
    if n not in G: G[n] = [jala(n, [(b['m'], *baca(b)) for b in M['templat'][n]])]; n in BULAT and licin(G[n][0], BULAT[n])
    return G[n]
SAL = []; KECIL = {'renek': 900, 'bunga': 900, 'penyekat': 1100, 'orang': 700, **{k: 1500 for k in ('askar', 'askarTopi', 'askarSeragam', 'anggota', 'anggotaBomba', 'anggotaJPAM', 'tabikBomba', 'pemain', 'pembawa', 'panjiM', 'panjiN', 'panjiC')}, 'bangku': 700, 'kubur': 900, 'lampuTaman': 1200, 'kon': 700, 'motor': 900, 'motorPolis': 1300, 'motorKuasa': 1300, 'penunggang': 1300, 'bantalRel': 1200, 'payung': 1300, 'mejaTaman': 700, 'kusyen': 500, 'tong': 500}
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pandangan.py')).read()); ids = opt('--v', '').split(',') if '--v' in A else [v['id'] for v in PANDANGAN]
KAM = np.array([(v.get('p') or next(q for q in M['tempat'] if q['id'] == v['id'])['p'])[::2] for v in PANDANGAN if v['id'] in ids], 'f8')  # benda kecil yang jauh dari semua kamera tidak dimuatkan
TINGGI = any((v.get('p') or next(q for q in M['tempat'] if q['id'] == v['id'])['p'])[1] > 120 for v in PANDANGAN if v['id'] in ids)
for n, c in sorted(M['inst'].items()):  # nama tersusun ikut abjad: Blender sisip di hujung senarai, bukan cari dari mula
    nf = n; n, _, lp = n.partition('@')
    if n not in M['templat'] and n not in G or lp and lp != ACARA: continue
    a = np.fromfile(f'{SRC}/i_{nf}.bin', 'f4').reshape(-1, 19); mm = a[:, :16].reshape(-1, 4, 4).transpose(0, 2, 1); mm = YZ @ mm @ ZY; g = tpl(n)
    dekat = np.sqrt(((a[:, None, [12, 14]] - KAM[None]) ** 2).sum(2)).min(1) < KECIL.get(n, 2600 if n in ('sedan', 'suv', 'pokok', 'palma') and not TINGGI else 1e9)
    for i in np.flatnonzero(dekat).tolist():
        h = (i * 7919) % 104729; o = bpy.data.objects.new(f'zz{nf}.{i:06d}x', g[h % len(g)]); o.matrix_world = Matrix(mm[i]) if n not in ('pokok', 'hutan', 'payungan') else Matrix(mm[i]) @ Matrix.Diagonal((.86 + (h % 37) / 37 * .34, .86 + (h % 41) / 41 * .34, .80 + (h % 53) / 53 * .42, 1.)); o.color = (*map(float, a[i, 16:]), 1.); col.objects.link(o); SAL.append((n, o))
log('salinan', len(SAL))

# ---------- trafik dan tren
def laluan(p):
    p = np.array([[*q, 0][:3] for q in p], 'f8'); s = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(p[:, :2], axis=0).T))]); return p, s
random.seed(4); LR = dict(blv=[-2.6, 1.1, 5.1], d4=[2.6, 6.4], d2=[2.4], lokal=[1.8], hw=[-3.6, .4, 4.4]); CW = [(.92, .92, .9), (.03, .03, .035), (.4, .42, .45), (.66, .68, .70), (.42, .02, .02), (.03, .07, .22), (.12, .125, .14)]
def letak(n, x, y, z, r, c=(1, 1, 1)): o = obj(n, tpl(n)[0], Matrix.Translation((x, -z, y)) @ Matrix.Rotation(r, 4, 'Z'), (*c, 1)); return o
def titik(L, d, o):
    p, s = L; i = min(len(s) - 2, max(0, int(np.searchsorted(s, d) - 1))); a, b = p[i], p[i + 1]; t = (d - s[i]) / max(1e-6, s[i + 1] - s[i]); dx, dz = b[0] - a[0], b[1] - a[1]; l = math.hypot(dx, dz) or 1; return a[0] + dx * t + dz / l * -o, a[1] + dz * t + dx / l * o, a[2] + (b[2] - a[2]) * t, math.atan2(-dz, dx)
nk = 0
for P in M['jalan']:
    if P.get('acara') and P['acara'] != ACARA: continue
    L = laluan(P['p']); l = L[1][-1]
    if l < 50: continue
    n = int(1.5 * (P['n'] or l / dict(hw=46, blv=48, d4=42).get(P['t'], 95))); sh = P['sehala']; guna = {}
    for i in range(n):
        bs = random.random() < .05 and P['t'] != 'lokal'; o = -6.7 if bs and P['t'] == 'blv' else random.choice(P['lorong'] if P.get('lorong') else [-6.6, -2.4, 2.4, 6.4] if sh and P['t'] == 'd4' else LR.get(P['t'], [1.8])); b = -1 if not sh and random.random() < .5 else 1; d = random.random() * l
        if any(abs(d - q) < 9 for q in guna.setdefault((o, b), [])): continue
        guna[(o, b)].append(d); x, z, y, r = titik(L, d if sh or b > 0 else l - d, o if sh else -b * o)
        if b < 0 and not sh: r += math.pi
        k = 'bas' if bs else random.choice(['sedan', 'suv']); letak(k, x, y + .33, z, r, random.choice(CW)); nk += 1
R_ = laluan(M['rel']['p'])
for i in range(6):
    for k in range(4): b = 1 if i % 2 else -1; x, z, y, r = titik(R_, (R_[1][-1] * i / 6 + 90 + k * 20) % R_[1][-1], b * 2.2); letak('tren', x, y - M['rel'].get('turun', 1.1) + .02, z, r)
ra = -.976; lap = lambda a, b: (3100 + a * math.cos(ra) + b * math.sin(ra), 150 - a * math.sin(ra) + b * math.cos(ra))
def kapal(n, a, h, rr, pitch=0.): x, z = lap(a, rr); o = obj(n, tpl(n)[0], Matrix.Translation((x, -z, h)) @ Matrix.Rotation(ra + math.pi, 4, 'Z') @ Matrix.Rotation(-pitch, 4, 'Y')); g = 'pesawatRoda' + (n[7:] if n[7:] in ('Kecil', 'Kargo') else ''); return [o] + ([obj(n, tpl(g)[0], o.matrix_world.copy())] if g in M['templat'] else [])
def asapJet(c, L=330., nx=150, K=28):
    # jejak asap: tiub beralun yang mengembang, tebal di tengah dan pudar di tepi serta di hujung
    x = np.linspace(0, 1, nx)[:, None]; a = np.linspace(0, 2 * np.pi, K, endpoint=False)[None]; g = sum(np.sin(x * f + a * m_ + ph) * w_ for f, m_, ph, w_ in ((38, 1, 0, .09), (67, 2, 1.3, .08), (121, 3, 2.1, .06), (19, 1, 4, .10))); r = (.7 + 6.3 * x ** .8) * (1 + g * np.minimum(1, x * 6)); q = np.broadcast_to(x, r.shape)
    A_ = np.stack([-11 - q * L, np.cos(a) * r, np.sin(a) * r + q * q * 5], -1).reshape(-1, 3); i = np.arange(nx - 1)[:, None] * K + np.arange(K)[None]; j = np.arange(nx - 1)[:, None] * K + (np.arange(K)[None] + 1) % K; I_ = np.concatenate([np.stack([i, j, j + K], -1).reshape(-1, 3), np.stack([i, j + K, i + K], -1).reshape(-1, 3)])
    b = bpy.data.materials.new('asap'); b.use_nodes = True; t = b.node_tree; t.nodes.clear(); n = N(t); p = n('ShaderNodeTexCoord').outputs['Object']; s = n('ShaderNodeSeparateXYZ', {0: p}); u = n.m('DIVIDE', n.m('SUBTRACT', -11., s.outputs[0]), L); lw = n('ShaderNodeLayerWeight', {'Blend': .5}).outputs['Facing']
    al = n.m('MULTIPLY', n.m('POWER', n.m('SUBTRACT', 1., lw), 1.5), n.m('MULTIPLY', n.rmp(u, .35, 1., 1., 0.), n.m('ADD', .62, n.m('MULTIPLY', n.noise(p, .22, 5., .62), .7)), clamp=True), clamp=True)
    d = n('ShaderNodeAddShader', {0: n('ShaderNodeBsdfDiffuse', {0: rgb1(c)}).outputs[0], 1: n('ShaderNodeEmission', {0: rgb1(c), 1: .5}).outputs[0]}); t.links.new(n('ShaderNodeMixShader', {0: al, 1: n('ShaderNodeBsdfTransparent').outputs[0], 2: d.outputs[0]}).outputs[0], n('ShaderNodeOutputMaterial').inputs[0])
    me = bpy.data.meshes.new('asap'); me.materials.append(b); buat(me, A_, None, None, None, I_, np.zeros(len(I_), 'i4')); me.shade_smooth(); return me
def lintasUdara(dx=0., dy=0., dz=0.):
    # kapal lintasan hormat; dx, dy, dz menganjak seluruh formasi untuk sudut kamera
    o = M['lintas']['o']; R = []
    for e in M['lintas']['L']:
        T_ = Matrix.Translation((o[0] + e['x'] + dx, -(o[1] + e['z'] + dz), e['y'] + dy)); R.append(obj(e['n'], tpl(e['n'])[0], T_ @ Matrix.Rotation(-.035, 4, 'Y') @ Matrix.Scale(e['s'], 4)))
        if e.get('asap'):
            k = 'asap%s' % e['asap']
            if k not in G: G[k] = [asapJet(e['asap'])]
            R.append(obj('asap', G[k][0], T_)); R[-1].visible_shadow = False
    return R
log('trafik', nk)

# ---------- langit
def dunia(sun, mode):
    w = bpy.data.worlds.new('langit'); S.world = w; w.use_nodes = True; t = w.node_tree; t.nodes.clear(); n = N(t); d = n('ShaderNodeTexCoord').outputs['Generated']; s = n('ShaderNodeSeparateXYZ', {0: d}); z = s.outputs[2]; el = math.asin(sun[2]); az = math.atan2(sun[0], sun[1])
    sk = n('ShaderNodeTexSky', sky_type='MULTIPLE_SCATTERING', sun_disc=False, sun_elevation=max(el, .02), sun_rotation=az, altitude=60., air_density=1., aerosol_density=.9 if mode == 'siang' else 1.6, ozone_density=1.6)
    zz = n.m('MAXIMUM', z, 0.); den = n.m('ADD', zz, .085); p = n('ShaderNodeCombineXYZ', {0: n.m('DIVIDE', s.outputs[0], den), 1: n.m('DIVIDE', s.outputs[1], den), 2: 3.7}).outputs[0]
    def awan(q): return n.noise(q, .78, 11., .56, .35)
    a = awan(p); b = awan(n.vm('ADD', p, (sun[0] * .22, sun[1] * .22, 0.))); big = n.noise(p, .19, 3.)
    cov = n.rmp(n.m('ADD', a, n.m('MULTIPLY', n.m('SUBTRACT', big, .5), .62)), .555, .69); cov = n.m('MULTIPLY', cov, n.rmp(z, .015, .17)); lit = n.m('ADD', n.m('MULTIPLY', n.m('SUBTRACT', a, b), 3.4), .62, clamp=True)
    c1, c2, k = dict(siang=((.62, .68, .78), (1., .985, .96), 15.5), senja=((.34, .27, .36), (1., .62, .38), 5.5), malam=((.2, .22, .3), (.4, .42, .5), .05))[mode]
    g = n.vm('DOT_PRODUCT', d, tuple(sun)); halo = n.m('MULTIPLY', n.m('POWER', n.m('MAXIMUM', g, 0.), 9.), .7)
    cl = n.vm('SCALE', n.mix(lit, rgb1(c1), rgb1(c2)), None); t.nodes[-1].inputs['Scale'].default_value = k; cl = n.vm('ADD', cl, n('ShaderNodeCombineColor', {0: n.m('MULTIPLY', halo, k * .5), 1: n.m('MULTIPLY', halo, k * .42), 2: n.m('MULTIPLY', halo, k * .3)}).outputs[0])
    sky = sk.outputs[0]
    if mode == 'malam': sky = n.vm('SCALE', sky, None); t.nodes[-1].inputs['Scale'].default_value = .004; sky = n.vm('ADD', sky, n.mix(n.rmp(zz, 0., .5), rgb1([.10, .085, .085]), rgb1([.012, .018, .042])))
    sky = n.mix(n.m('MULTIPLY', cov, .93), sky, cl); bg = n('ShaderNodeBackground', {'Color': sky, 'Strength': dict(siang=.105, senja=.16, malam=1.)[mode]}); t.links.new(bg.outputs[0], n('ShaderNodeOutputWorld').inputs[0]); w.cycles.sampling_method = 'MANUAL'; w.cycles.sample_map_resolution = 1024
sl = bpy.data.lights.new('matahari', 'SUN'); so = obj('matahari', sl); sl.angle = .0095
cam = bpy.data.cameras.new('kam'); co = obj('kam', cam); S.camera = co; cam.clip_end = 40000; cam.clip_start = .5; cam.sensor_width = 36
lampu = []
def malamLampu(p, on):
    if lampu: bpy.data.batch_remove(lampu)
    lampu.clear()
    if not on: return
    a = np.array([[x[0], x[1], x[2]] for x in M['lampu'] if x[3] == 'lampu']); d = np.hypot(a[:, 0] - p[0], a[:, 1] - p[1])
    if 'jln' not in bpy.data.lights: l = bpy.data.lights.new('jln', 'SPOT'); l.energy = 1500; l.color = (1, .72, .42); l.spot_size = 2.5; l.spot_blend = .8; l.shadow_soft_size = .3
    for i in np.argsort(d)[:90]:
        if d[i] > 420: break
        x, z, r = a[i]; lampu.append(obj(f'jln{i}x', bpy.data.lights['jln'], Matrix.Translation((x + math.cos(r) * 2.6, -(z - math.sin(r) * 2.6), 9.4))))

# ---------- rumput dekat kamera
rump = []
def rumputDekat(p, t, jar):
    if rump: bpy.data.batch_remove(rump)
    rump.clear()
    if jar <= 0: return
    from mathutils.bvhtree import BVHTree
    P, I, K, o = [], [], [], 0; c = np.array([p[0], -p[2]]); rr = jar + 30
    for k, V, F in TANAH:
        A = V[F]; q = (A[:, :, 0].min(1) < c[0] + rr) & (A[:, :, 0].max(1) > c[0] - rr) & (A[:, :, 1].min(1) < c[1] + rr) & (A[:, :, 1].max(1) > c[1] - rr)
        if q.any(): f = F[q]; u, iv = np.unique(f, return_inverse=True); P.append(V[u]); I.append(iv.reshape(-1, 3) + o); K += [k in ('rumput', 'semak')] * len(f); o += len(u)
    P, I = np.concatenate(P), np.concatenate(I); b = BVHTree.FromPolygons(P.tolist(), I.tolist()); K = np.array(K)
    if 'rumputan' not in G:
        G['rumputan'] = []; DR = daunMat('bilah', [.035, .075, .012], [.10, .155, .03], .35, .6)
        for v in range(4):
            r = np.random.default_rng(200 + v); n = 420; a = r.random((n, 2)) * 1.5 - .75; h = r.uniform(.05, .13, n); th = r.random(n) * 6.28; dx = np.stack([np.cos(th), np.sin(th)], 1); le = r.normal(size=(n, 2)) * .035; z0 = np.zeros((n, 1)); w = .006
            p0 = np.hstack([a - dx * w, z0]); p1 = np.hstack([a + dx * w, z0]); p2 = np.hstack([a + dx * w * .6 + le * .5, h[:, None] * .6]); p3 = np.hstack([a + le, h[:, None]]); Q = np.stack([p0, p1, p2, p3], 1).reshape(-1, 3); k = np.arange(n)[:, None] * 4; G['rumputan'].append(tumbuhan(f'rumputan{v}', [(Q, np.concatenate([k + [0, 1, 2], k + [0, 2, 3]]), 0)], [DR], r.random(n)))
    r = np.random.default_rng(3); dv = np.array([t[0] - p[0], -(t[2] - p[2])]); az = math.atan2(dv[1], dv[0]); m = 0; st = 1.1
    for i in range(int(jar / st)):
        q = (i + .6) * st; na = int(q * 1.5 / st) + 1
        for j in range(na):
            an = az + (j / na - .5) * 1.5 + r.normal() * .02; x, y = c[0] + math.cos(an) * q, c[1] + math.sin(an) * q; h = b.ray_cast(Vector((x, y, 60.)), Vector((0, 0, -1.)))
            if h[0] is None or not K[h[2]]: continue
            tepi = [b.ray_cast(Vector((x + ex, y + ey, 60.)), Vector((0, 0, -1.))) for ex, ey in ((.95, .95), (-.95, .95), (.95, -.95), (-.95, -.95))]
            if any(q_[0] is None or not K[q_[2]] or abs(q_[0].z - h[0].z) > .06 for q_ in tepi): continue
            rump.append(obj(f'rmp{m}x', G['rumputan'][m % 4], Matrix.Translation(h[0]) @ Matrix.Rotation(r.random() * 6.28, 4, 'Z') @ Matrix.Scale(r.uniform(.9, 1.35), 4))); m += 1
    log('rumput', m)

# ---------- pandangan
C = S.cycles; C.device = 'CPU'; C.samples = SPP; C.use_adaptive_sampling = True; C.adaptive_threshold = opt('--ad', .02); C.use_denoising = True; C.denoiser = 'OPENIMAGEDENOISE'; C.denoising_input_passes = 'RGB_ALBEDO_NORMAL'; C.max_bounces = 7; C.diffuse_bounces = 3; C.glossy_bounces = 4; C.transmission_bounces = 2; C.transparent_max_bounces = 12; C.sample_clamp_indirect = 6; C.sample_clamp_direct = 0; C.caustics_reflective = C.caustics_refractive = False; C.use_light_tree = True; C.blur_glossy = .6
S.render.use_persistent_data = True; S.render.resolution_x, S.render.resolution_y = W, H; S.render.resolution_percentage = 100; vl = S.view_layers[0]; vl.use_pass_mist = True; av = vl.aovs.add(); av.name = 'kaca'; av.type = 'VALUE'
S.render.image_settings.media_type = 'MULTI_LAYER_IMAGE'; S.render.image_settings.file_format = 'OPEN_EXR_MULTILAYER'; S.render.image_settings.color_depth = '16'
keadaan = None
for v in PANDANGAN:
    if v['id'] not in ids: continue
    t = next((q for q in M['tempat'] if q['id'] == v.get('dari', v['id'])), None); p, g = v.get('p') or t['p'], v.get('t') or t['t']; mode = v.get('m', 'siang'); el, az = v.get('mat', dict(siang=(40, 200), senja=(5, 262), malam=(30, 120))[mode]); el, az = math.radians(el), math.radians(az)
    sun = (math.sin(az) * math.cos(el), math.cos(az) * math.cos(el), math.sin(el)); k = (mode, sun)
    if k != keadaan:
        dunia(sun, mode); so.matrix_world = Vector(sun).to_track_quat('Z', 'Y').to_matrix().to_4x4(); sl.energy, sl.color = dict(siang=(4.3, (1., .93, .83)), senja=(2.6, (1., .56, .28)), malam=(.012, (.6, .7, 1.)))[mode]; keadaan = k
        for P, a, b in EMI: P.inputs['Emission Strength'].default_value = dict(siang=a, senja=a + (b - a) * .55, malam=b)[mode]
        for q in LMP: q.outputs[0].default_value = dict(siang=0., senja=.45, malam=1.)[mode]
    malamLampu((p[0], p[2]), mode != 'siang'); rumputDekat(p, g, v.get('rumput', 0)); ex = [o for q in v.get('kapal', []) for o in kapal(*q)] + (lintasUdara(*v['lintas']) if v.get('lintas') and M.get('lintas') and ACARA == 'p' else [])
    a, b = Vector((p[0], -p[2], p[1])), Vector((g[0], -g[2], g[1])); q = (b - a).to_track_quat('-Z', 'Y'); co.matrix_world = Matrix.Translation(a) @ q.to_matrix().to_4x4(); cam.lens = v.get('lens', 35); cam.shift_y = 0
    if v.get('tegak'):  # garis menegak kekal tegak, seperti lensa arkitek
        f = b - a; h = Vector((f.x, f.y, 0)); co.matrix_world = Matrix.Translation(a) @ h.to_track_quat('-Z', 'Y').to_matrix().to_4x4(); cam.shift_y = f.z / h.length * cam.lens / 36
    ms = S.world.mist_settings; ms.start = 0; ms.depth = 40000; ms.falloff = 'LINEAR'; S.render.filepath = f"{OUT}/{v['id']}.exr"; bpy.ops.render.render(write_still=True); json.dump(dict(mode=mode, sun=sun, ev=v.get('ev', 0.), haze=v.get('haze', 1.), p=p, t=g), open(f"{OUT}/{v['id']}.json", 'w')); log('siap', v['id'])
    if ex: bpy.data.batch_remove(ex)
