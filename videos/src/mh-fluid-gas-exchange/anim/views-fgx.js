// ============================================================================
// Fluid–gas exchange with two 30G needles in a vitrectomised, phakic left eye — states and the needle overlay shared by the printable sheets
// (print/video.js), the checks (../check.js) and later the video (draw.js). Loaded after globe/globe.js and posterior/posterior.js.
//
// The posterior model has no trocar-less instrument, so the two needles are drawn here, from 3D points of the same eye (mm, x+ = 3 o'clock,
// y+ = 12 o'clock, z+ = anterior): entry = P.P3(h, s, 0) on the outer surface s mm behind the limbus, tip = a point in the vitreous cavity.
// 病例 (spec.md「病例情境」): OS, two 30G needles, phakic, a small residual macular hole. 文獻: 3.5 mm behind the limbus (Chen 2025, Sanders 2021;
// phakic in Jang 2009); sitting, the fluid needle at 6 o'clock and the air needle in an upper quadrant (Chen 2025, Sanders 2021).
// 示意: the sitting position itself, 1:30 for the air needle, the tips' places and depth, the hole's size and shape, the gas fractions.
// In the 12–6 section the air needle (1:30) is turned round the optical axis to 12 o'clock (same distance from the limbus, same depth): AIR12.
// ============================================================================
const FGX = (() => {
  const P = POSTERIOR, G = GLOBE;
  const EYE = 'OS';
  const S_ENTRY = 3.5;                                       // mm behind the limbus (Chen 2025; Sanders 2021; Jang 2009, phakic)
  const N30 = { od: 0.31, len: 12.7, hubL: 4.2, hubW: 2.0 }; // 30G needle: outer diameter; half-inch length (Sanders 2021); hub 示意
  // rho = the tip's distance from the optical axis on the needle's own meridian, z = its depth (示意)
  const needle = (h, rho, z) => { const d = G.clockDir(h); return { h, s: S_ENTRY, tip: [d[0] * rho, d[1] * rho, z] }; };
  const OUT = needle(6, 6.5, 1.0);                           // fluid out: lowest place when sitting
  const AIR = needle(1.5, 5.8, 1.5);                         // air in: superotemporal of OS
  const AIR12 = needle(12, 5.8, 1.5);                        // the same needle turned to 12 o'clock for the 12–6 section
  const entry = n => P.P3(n.h, n.s, 0);
  // points along the needle: u = 0 tip, 1 entry, > 1 outside; back(n, L) = the point L mm from the tip toward the hub
  const axis = n => G.unit(G.sub(entry(n), n.tip));
  const back = (n, L) => G.add(n.tip, axis(n).map(v => v * L));
  const inside = n => G.len(G.sub(entry(n), n.tip));         // length inside the eye
  const hub = n => [back(n, N30.len), back(n, N30.len + N30.hubL)];

  const HOLE = { d: 0.25, base: 0.5 };                       // residual small hole (示意: the record gives no size)
  const base = { eye: EYE, surgeon: 6, pvd: 1, vit: { cut: 1, shave: 1 }, mh: HOLE };
  const S = o => Object.assign({}, base, o);
  const END = +P.fracAbove(P.gravity(S({ head: { pose: 'sit' } })), G.dot(OUT.tip, [0, 1, 0])).toFixed(3);   // sitting: the part of the cavity above the fluid needle's tip
  const ST = {
    pre: S({ head: { pose: 'sit' } }),                       // fluid-filled, sitting
    half: S({ head: { pose: 'sit' }, gas: 0.5 }),
    halfSup: S({ head: { pose: 'supine' }, gas: 0.5 }),
    fill: S({ head: { pose: 'sit' }, gas: 0.55 }),
    end: S({ head: { pose: 'sit' }, gas: END }),             // the surface has reached the fluid needle's tip
    down: S({ head: { pose: 'facedown' }, gas: END }),
    up: S({ head: { pose: 'supine' }, gas: END }),
  };
  return { EYE, S_ENTRY, N30, OUT, AIR, AIR12, needle, entry, axis, back, inside, hub, HOLE, S, ST, END };
})();
if (typeof module !== 'undefined') module.exports = FGX;
