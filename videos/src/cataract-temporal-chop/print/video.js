// Printable OR-wall sheets of the temporal phaco-chop video (videos/tools/print, README there). The globe model is a right eye; clock hours are
// the examiner's, so placing the surgeon and the main incision at 3 o'clock draws this OS case at its true place; only the names nasal /
// temporal differ, and the sheets name them for OS. States have the same names in anim/draw.js.
PRINT.video({
  id: 'cataract-temporal-chop',
  title: '白內障：temporal 進路、phaco chop',
  surgery: ['白內障　temporal 進路、phaco chop', 'side port → 2-plane 主切口 → CCC → chop → ZCB00 → hydration 封口', '左眼 OS、術者坐 temporal（3 點）　模型示意圖'],
  steps: 8,
  models: ['globe/globe.js', 'globe/cataract.js'],
  scripts: ['anim/segments.js', 'anim/params.js'],
  setup() {
    const K = CATARACT, G = GLOBE, L0 = K.LENS, SG = CASE.surgeon, MH = CASE.main.h;
    const MAIN = { ...CASE.main, cut: 1 }, SIDE = { ...CASE.side, cut: 1 };
    const HP = (MH + 6) % 12, HP_SIDE = (CASE.side.h + 6) % 12;      // sections: left = main incision (temporal) / side port
    const XH = ((MH - 3) % 12 + 12) % 12;                             // cross-section seen from the incision: right = 12 (superior)
    const CCC = { ...CASE.ccc, cut: 1, prog: 1, fold: 1, out: 1 };
    const BASE = { main: MAIN, side: SIDE, ccc: CCC };
    const CLEAN = { cortex: new Array(12).fill(0), sub: 0 };
    const tnM = K.tunnelOf(MAIN);
    // phaco chop: no groove (dep 0); cracks along the main-incision meridian, then across it after the turn
    const nucC = (o = {}) => ({ groove: { h: MH, dep: 0 }, ...(o.crack ? { crack: o.crack } : {}), rot: o.rot || 0, ...(o.crack2 ? { groove2: { dep: 0 }, crack2: o.crack2 } : {}), quads: o.quads || [] });
    const at3 = (h, r, z) => { const d = G.clockDir(h); return [d[0] * r, d[1] * r, z]; };
    const PHACO = (p, o = {}) => ({ kind: 'phaco', via: 'main', p, bevel: o.bevel || 'down', occl: o.occl ?? 1 });
    const CHOP = (p, dir) => ({ kind: 'chopper', via: 'side', p, ...(dir ? { tipDir: dir } : {}) });
    // a wall point (clock h, s mm behind the limbus, d mm deep) as 3D, and any 3D point in a view of either kind (section plane / microscope map)
    const W3 = (s, d = 0, h = MH) => { const f = G.surfAt(s), t = h === MH ? tnM : K.tunnelOf({ ...MAIN, h }); return t.to3([f.rho - f.nr * d, f.z - f.nz * d]); };
    const P3 = (V, p) => V.P(V.r.pl ? G.toPlane(V.r.pl, p) : V.r.M(p));
    const path3 = pts => V => pts.map(p => P3(V, p));
    const tunnel = cfg => V => { const tn = K.tunnelOf(cfg), q = []; for (let k = 0; k <= 40; k++) q.push(P3(V, tn.to3(tn.at(k / 40)))); return q; };
    const mouth = cfg => V => { const ext = K.tunnelOf(cfg).ext, d = G.clockDir(cfg.h), lat = [d[1], -d[0]];
      return [-1, 1].map(sg => P3(V, [ext[0] * d[0] + sg * cfg.w / 2 * lat[0], ext[0] * d[1] + sg * cfg.w / 2 * lat[1], ext[1]])); };
    const thin = (q, da = '1.1 0.8', w = 0.3) => `<path d="${PRINT.pth(q)}" fill="none" stroke="#000" stroke-width="${w}" stroke-dasharray="${da}"/>`;
    const tool = st => V => { const c = K.norm(st), rod = (a, b, w) => `<path d="${PRINT.pth([a, b])}" stroke="#000" stroke-width="${(w + 0.45).toFixed(2)}" stroke-linecap="round"/><path d="${PRINT.pth([a, b])}" stroke="#d6d6d6" stroke-width="${w.toFixed(2)}" stroke-linecap="round"/>`;
      return (c.inst || []).map(i => { const g = K.instGeom(c, i), s = g.segs.map(q => rod(P3(V, q.a), P3(V, q.b), Math.max(0.35, 2 * q.r * V.k))).join('');
        return s + (g.blade ? rod(P3(V, g.tip), P3(V, [g.tip[0] + g.axis[0] * g.blade.L, g.tip[1] + g.axis[1] * g.blade.L, g.tip[2] + g.axis[2] * g.blade.L]), 0.5) : ''); }).join(''); };
    const arw = (a, b) => `<path d="${PRINT.pth([a, b])}" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>` + PRINT.arrow(a, b, { w: 0.6, head: 1.8 });
    const arc = (V, h0, h1, r) => { const q = []; for (let k = 0; k <= 30; k++) { const d = G.clockDir(h0 + (h1 - h0) * k / 30); q.push(V.P(V.r.M([d[0] * r, d[1] * r, 0]))); }
      return `<path d="${PRINT.pth(q)}" fill="none" stroke="#fff" stroke-width="1.8"/><path d="${PRINT.pth(q.slice(0, -2))}" fill="none" stroke="#000" stroke-width="0.6"/>` + PRINT.arrow(q[q.length - 3], q[q.length - 1], { w: 0.6, head: 1.8 }); };
    const lb = (zh, en, side, y, a, o = {}) => V => PRINT.lab(zh, en, side === 'L' ? 1.3 : V.w - 1.3, y, typeof a === 'function' ? a(V) : typeof a === 'string' ? V.A[a] : V.P(a), { side, ...o });
    const all = (...fs) => V => fs.map(f => f(V)).join('');
    const circle = (V, r, n = 96) => { const q = []; for (let k = 0; k <= n; k++) { const a = 2 * Math.PI * k / n; q.push(V.P(V.r.M([r * Math.sin(a), r * Math.cos(a), 0]))); } return q; };
    return { K, G, L0, SG, MH, MAIN, SIDE, HP, HP_SIDE, XH, CCC, BASE, CLEAN, tnM, nucC, at3, PHACO, CHOP, W3, P3, path3, tunnel, mouth, thin, tool, arw, arc, lb, all, circle };
  },
});
