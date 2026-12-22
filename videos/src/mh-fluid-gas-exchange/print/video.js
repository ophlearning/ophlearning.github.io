// Printable OR-wall sheets of the fluid–gas exchange (videos/tools/print, README there): which video, which model files, the states the sheet
// data files draw. States and needles come from anim/views-fgx.js (FGX), the same file the checks and the video use. The section is the
// model's head view (phead): the 12–6 meridian turned so that gravity points down — sitting: right = anterior, up = 12 o'clock. The outer view is
// the microscope view with st.surgeon 6 = the examiner facing the patient: up = 12 o'clock, OS temporal (3 o'clock) on the right.
PRINT.video({
  id: 'mh-fluid-gas-exchange',
  title: '黃斑裂孔術後的 fluid–gas exchange：兩支 30G 針',
  surgery: ['黃斑裂孔術後　殘留小孔', 'Fluid–gas exchange：30G 針 ×2', '左眼 OS、有晶體、topical'],
  steps: 8,
  models: ['globe/globe.js', 'posterior/posterior.js'],
  scripts: ['anim/segments.js', 'anim/views-fgx.js'],
  setup() {
    const P = POSTERIOR, G = GLOBE, ST = FGX.ST;
    const WIN = {
      sit: { x: -13.2, y: -13.0, w: 34, h: 26 },              // whole eye, sitting, with room for the needles in front of it
      eye: { x: -13.3, y: -13.3, w: 26.6, h: 26.6 },          // whole eye
      front: { x: -11.6, y: -10, w: 26, h: 20 },              // outer view with the 3 o'clock side
      mac: { x: -1.35, y: 9.95, w: 2.7, h: 1.9 },             // 9–3 section through the foveola
    };
    const P3 = (V, p) => V.P(V.r.plane ? G.toPlane(V.r.plane, p) : V.r.map ? V.r.map.proj(p) : V.r.M ? V.r.M(p) : V.r.proj(p));
    const f2 = v => (+v).toFixed(2);
    const seg = (a, b, col, w) => `<path d="M${f2(a[0])} ${f2(a[1])}L${f2(b[0])} ${f2(b[1])}" stroke="${col}" stroke-width="${f2(w)}" stroke-linecap="round" fill="none"/>`;
    // a 30G needle: black shaft with a white halo, hub with a black rim (grey = fluid out, white = air in); from the front only the part outside the eye
    const needle = (n, o = {}) => V => { const a = P3(V, V.r.M ? FGX.entry(n) : n.tip), b = P3(V, FGX.back(n, FGX.N30.len)), [h0, h1] = FGX.hub(n).map(p => P3(V, p)), w = Math.max(0.55, FGX.N30.od * V.k), hw = FGX.N30.hubW * V.k * 0.8;
      return seg(a, b, '#fff', w + 0.8) + seg(a, b, '#000', w) + seg(h0, h1, '#000', hw + 0.5) + seg(h0, h1, o.air ? '#fff' : '#9a9a9a', hw); };
    const ring = (p, r, o = {}) => p ? `<circle cx="${f2(p[0])}" cy="${f2(p[1])}" r="${r}" fill="none" stroke="#fff" stroke-width="${(o.w || 0.5) + 0.7}"/><circle cx="${f2(p[0])}" cy="${f2(p[1])}" r="${r}" fill="none" stroke="#000" stroke-width="${o.w || 0.5}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>` : '';
    const arw = (a, b, w = 0.7) => `<path d="${PRINT.pth([a, b])}" stroke="#fff" stroke-width="${w + 1.2}" stroke-linecap="round"/>` + PRINT.arrow(a, b, { w, head: 2 });
    const lb = (zh, en, side, y, a, o = {}) => V => PRINT.lab(zh, en, side === 'L' ? 1.3 : V.w - 1.3, y < 0 ? V.h + y : y, a == null ? null : typeof a === 'function' ? a(V) : typeof a === 'string' ? V.A[a] : V.P(a), { side, ...o });
    const tag = (s, side = 'L', y = 3.6) => V => [].concat(s).map((t, i) => PRINT.txt(side === 'L' ? 1.3 : V.w - 1.3, (y < 0 ? V.h + y : y) + i * 3.8, t, { pt: 9.5, bold: true, anchor: side === 'L' ? 'start' : 'end' })).join('');
    const all = (...fs) => V => fs.map(f => f(V)).join('');
    const level = V => V.A.gasLineA ? PRINT.cut([V.A.gasLineA, V.A.gasLineB], { w: 0.5 }) : '';     // the fluid surface
    const sites = [FGX.OUT, FGX.AIR];
    // a cotton swab from a (tip) to b: white with a black rim, thin stick
    const seg2 = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), c = [0, 1].map(i => a[i] + (b[i] - a[i]) / L * 3);
      return seg(a, b, '#000', 1.0) + seg(a, c, '#000', 3.4) + seg(a, c, '#fff', 2.7); };
    // clock hours round the outer view (OS: 3 = temporal T, 9 = nasal N)
    const clock = V => [[12, '12'], [3, '3 T'], [9, 'N 9']].map(([h, t]) => { const p = P3(V, P.P3(h, 0.9, 0)), d = G.clockDir(h);
      return PRINT.txt(p[0] + d[0] * 0.8, p[1] - d[1] * 0.6 + (h === 12 ? 0 : 1.2), t, { pt: 9.5, bold: true, anchor: h === 12 ? 'middle' : h === 3 ? 'start' : 'end' }); }).join('');
    return { P, G, ST, WIN, P3, needle, ring, arw, lb, tag, all, level, sites, seg2, clock };
  },
});
