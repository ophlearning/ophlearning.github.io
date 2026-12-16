// Printable OR-wall sheets of the macular-hole PPV (videos/tools/print, README there): which video, which model files, and the states the sheet
// data files (checklist.js, steps.js, anatomy.js) draw. The states use the posterior model's optional macular hole (st.mh, posterior/CARD.md
// 「黃斑裂孔」): right eye OD of the case (spec.md「病例情境」, the operation record the site owner pasted 2026-12-16): phakic, 23G three ports with
// the infusion inferotemporal (7:30 for OD), dye on the ILM, a 360° ILM peel left on the hole's edge, trimmed and inverted over the hole, PFO
// (the model's pfcl), fluid–air exchange, focal laser round a small tear at 9 o'clock under air, room air left in the eye.
// 示意 (spec.md): the hole's size and shape, the peel's radius, the sheet's trimmed length, the tear's size and shape, the PVD, the instruments'
// places, the PFO bubble's size, where the surgeon sits (12) and the inverter (on).
PRINT.video({
  id: 'mh-ppv-inverted-flap',
  title: '黃斑裂孔的 23G PPV＋360° inverted ILM flap＋空氣',
  surgery: ['黃斑裂孔　23G PPV', '360° inverted ILM flap＋空氣', '右眼 OD、有晶體、術者坐 12 點'],
  steps: 10,
  models: ['globe/globe.js', 'posterior/posterior.js'],
  scripts: ['anim/segments.js'],
  setup() {
    const P = POSTERIOR, G = GLOBE;
    // ---------------------------------------------------------------- states (right eye of the case)
    const TEAR = { h: 9, w: 0.9, L: 0.9, flap: 70 };                    // small tear at 9 o'clock (病例: place; size and shape 示意)
    const FLIP = { stain: 1, peel: 1, L: 0.6, ang: 176 };               // trimmed to 0.6 mm (示意), inverted over the hole
    const base = { eye: 'OD', troc: true };
    const S = o => Object.assign({}, base, o);
    // instruments: right hand through 10:30 (superotemporal for OD; surgeon at 12, the patient's right side), light pipe through 1:30 (示意)
    const G0 = P.geom(S({ mh: {} })), inward = (p, e) => { const u = P.G.unit(p); return P.G.sub(p, u.map(v => v * e)); };
    const atMac = (r, phi, e) => inward(P.mhRet(G0, r, phi, 1), e);     // a point e mm in front of the retina, r mm from the foveola
    const PHI9 = Math.PI;                                                // chart direction of 9 o'clock (OD temporal)
    const LIGHT = { kind: 'light', port: 'sn', tip: atMac(2.6, -0.6, 3.2) };
    const ST = {
      pre: { eye: 'OD', mh: {} },                                                        // before: the hole, the hyaloid still attached (示意)
      setup: S({ mh: {} }),
      core: S({ mh: {}, pvd: 1, vit: { cut: 0.7 }, inst: [{ kind: 'vitrector', port: 'st', tip: [-1.2, 1.0, -4.5] }, { kind: 'light', port: 'sn', tip: [1.5, 0.8, -5] }] }),
      stain: S({ mh: { stain: 1 }, pvd: 1, vit: { cut: 1 }, tear: TEAR, inst: [{ kind: 'needle', port: 'st', tip: atMac(0.6, PHI9, 1.4) }, LIGHT] }),
      peel: S({ mh: { stain: 1, peel: 0.6 }, pvd: 1, vit: { cut: 1 }, tear: TEAR, inst: [{ kind: 'forceps', port: 'st', tip: atMac(1.05, PHI9, 0.3) }, LIGHT] }),
      peeled: S({ mh: { stain: 1, peel: 1 }, pvd: 1, vit: { cut: 1 }, tear: TEAR }),
      trim: S({ mh: { stain: 1, peel: 1, L: 0.6 }, pvd: 1, vit: { cut: 1 }, tear: TEAR, inst: [{ kind: 'vitrector', port: 'st', tip: atMac(1.1, PHI9, 0.5) }, LIGHT] }),
      flip: S({ mh: FLIP, pvd: 1, vit: { cut: 1 }, tear: TEAR }),
      pfo: S({ mh: FLIP, pvd: 1, vit: { cut: 1 }, tear: TEAR, pfcl: 0.004 }),
      fax: S({ mh: FLIP, pvd: 1, vit: { cut: 1 }, tear: TEAR, pfcl: 0.004, gas: 0.85 }),
      air: S({ mh: FLIP, pvd: 1, vit: { cut: 1 }, tear: TEAR, gas: 1 }),
      laser: S({ mh: FLIP, pvd: 1, vit: { cut: 1 }, tear: TEAR, gas: 1, laser: 1, look: { h: 9, deg: 34 }, inst: [{ kind: 'laser', port: 'sn', tip: { h: 9, s: 10.6, e: 2.2 } }] }),
      closed: { eye: 'OD', mh: FLIP, pvd: 1, vit: { cut: 1 }, tear: TEAR, gas: 1, laser: 1, troc: P.trocarsFor('OD').map(t => Object.assign({}, t, { out: 1, cj: -2 })) },
    };
    // ---------------------------------------------------------------- windows (model mm)
    const WIN = {
      mac: { x: -2.15, y: 9.55, w: 4.3, h: 3.0 },            // 9–3 section through the foveola: hole, ILM, peel border (± 1.8 mm)
      eye: { x: -13.6, y: -13.6, w: 27.2, h: 27.3 },          // whole eye, 9–3 section
      wideMac: { x: -4.6, y: -3.3, w: 9.2, h: 6.6 },          // wide view round the pole (magnified)
      wide: { x: -21, y: -22, w: 42, h: 44 },
      port: { x: -3.2, y: -1.95, w: 6.4 },
    };
    // ---------------------------------------------------------------- print drawings (figure mm)
    const P3 = (V, p) => V.P(V.r.plane ? G.toPlane(V.r.plane, p) : V.r.map ? V.r.map.proj(p) : V.r.M ? V.r.M(p) : V.r.proj(p));
    const ring = (p, r, o = {}) => p ? `<circle cx="${p[0].toFixed(2)}" cy="${p[1].toFixed(2)}" r="${r}" fill="none" stroke="#fff" stroke-width="${(o.w || 0.5) + 0.7}"/><circle cx="${p[0].toFixed(2)}" cy="${p[1].toFixed(2)}" r="${r}" fill="none" stroke="#000" stroke-width="${o.w || 0.5}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>` : '';
    const NAME = { 12: '12', 3: 'N 3', 6: '6', 9: '9 T' };
    const clocks = (hrs = [12, 3, 6, 9]) => V => hrs.map(h => { const c = V.A.centre, a = V.A['clock' + h], d = [a[0] - c[0], a[1] - c[1]], L = Math.hypot(...d), u = [d[0] / L, d[1] / L];
      return PRINT.txt(a[0], a[1] + (u[1] > 0.5 ? 2.4 : u[1] < -0.5 ? 0 : 1.2), NAME[h], { pt: 9.5, bold: true, anchor: u[0] > 0.5 ? 'start' : u[0] < -0.5 ? 'end' : 'middle' }); }).join('');
    const lb = (zh, en, side, y, a, o = {}) => V => PRINT.lab(zh, en, side === 'L' ? 1.3 : V.w - 1.3, y, a == null ? null : typeof a === 'function' ? a(V) : typeof a === 'string' ? V.A[a] : V.P(a), { side, ...o });
    const tag = (s, side = 'L', y = 3.6) => V => [].concat(s).map((t, i) => PRINT.txt(side === 'L' ? 1.3 : V.w - 1.3, y + i * 3.6, t, { pt: 9.5, bold: true, anchor: side === 'L' ? 'start' : 'end' })).join('');
    const all = (...fs) => V => fs.map(f => f(V)).join('');
    return { P, G, ST, WIN, TEAR, FLIP, P3, ring, clocks, lb, tag, all, atMac, PHI9 };
  },
});
