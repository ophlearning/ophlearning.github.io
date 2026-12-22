// Fluid–gas exchange with two 30G needles — video checks (run: node check.js [--selftest]; later by videos/tools/check-all.js).
// 1. Number ledger: every number in the narration, key-point boxes and titles of a segment must be listed for that segment in LEDGER with its
//    source; every ledger source must be cited in that segment (src) or be 病例 / 結構 / 示意 / 院內常規 (病例 = spec.md「病例情境」, the
//    de-identified operation record; 結構 = clock hours, names such as SF6); every cited「作者 年份」must be in REFS and every reference must be
//    cited somewhere; a ledger number that is not used fails too. The printable sheets (print/) read this ledger as text (numcheck.js).
// 2. Physics and orientation of what is drawn (anim/views-fgx.js on the shared posterior model): left eye, the needles' entries on the pars
//    plana, the whole needle clear of the lens and the retina, gas above and fluid below, the end point, the head positions.
// 3. --selftest: each check is broken once on purpose and must then fail.
global.document = { createElement: () => ({}) };
const path = require('path'), MD = path.join(__dirname, '..', '..', 'models');
const G = global.GLOBE = require(path.join(MD, 'globe', 'globe.js')), P = global.POSTERIOR = require(path.join(MD, 'posterior', 'posterior.js'));
const FGX = require('./anim/views-fgx.js');
const { SEGS, REFS } = require('./anim/segments.js');

// ---------------------------------------------------------------- 1. ledger
const CLK = { '12': '結構', '6': '結構', '3': '結構', '9': '結構' };
const LEDGER = {
  'title': { '30': '病例' },
  '1-1': { '23': '病例', '0.1': '病例', '0.32': '病例' },
  '1-2': { '36': 'Rao 2013', '89': 'Rao 2013', '1000': 'Rao 2013', '23': 'Johnson 1997', '74': 'Johnson 1997', '78': 'Reid 2020' },
  '2-1': { '30': '病例', '2': 'Chen 2025', '5': 'Chen 2025', '6': 'Chen 2025', '20': 'Vaziri 2016', '14': 'Vaziri 2016', '3': '結構', '8': '結構' },
  '2-2': { '6': 'Chen 2025', '3': '結構' },
  '3-1': { '3.5': 'Chen 2025；Sanders 2021；Jang 2009', '3.0': 'Jang 2009', '7.6': 'Li 2025', '7.0': 'Li 2025' },
  '3-2': { '6': 'Chen 2025；Sanders 2021', '1': '示意' },
  '4-1': { '60': 'Chen 2025' },
  '4-2': { '10': 'Sanders 2021', '1': '病例', '2': '病例' },
  '5-1': { '3': 'Chen 2025', '5': 'Chen 2025', '2': 'Wu 2023', '1.05': 'Cundy 2023' },
  '5-2': { '43': 'Chen 1997', '25': 'Chen 1997', '88': 'Chen 1997', '24': 'Chen 1997', '14': 'Jang 2009', '6': 'Jang 2009' },
};
const CAT = new Set(['病例', '結構', '示意', '院內常規']);
const NUM = /\d+(?:\.\d+)?(?:-\d+(?![.\d]))?/g;
const strip = t => String(t).replace(/<[^>]+>/g, '');
const split = c => String(c).split('；').map(x => x.trim()).filter(Boolean);
const refOf = c => { const m = c.match(/^(.+) (\d{4})$/); return m ? REFS.find(r => r.startsWith(m[1] + ' ') && new RegExp('\\b' + m[2] + '[;:(]').test(r)) : null; };
function ledgerCheck(segs, ledger) {
  const out = [], bad = m => out.push(m), citedRefs = new Set();
  for (const s of segs) {
    if (s.chapterCard || s.layout === 'refs') continue;
    const L = ledger[s.id]; if (!L) { bad(`${s.id}: no ledger entry`); continue; }
    const text = [s.title || '', ...(s.lines || []), ...(s.keys || []).map(k => k[1])].map(strip).join('\n');
    const used = new Set(text.match(NUM) || []), cited = (s.src || []).flatMap(x => split(x[1]));
    for (const n of used) if (!(n in L)) bad(`${s.id}: number ${n} has no ledger source`);
    for (const n of Object.keys(L)) if (!used.has(n) && !(n in CLK && L[n] === '結構')) bad(`${s.id}: ledger number ${n} is not used`);
    for (const [n, src] of Object.entries(L)) for (const c of split(src)) if (!CAT.has(c) && !cited.includes(c)) bad(`${s.id}: ${n} → ${c} is not cited in src`);
    for (const c of cited) { const r = refOf(c); if (r) citedRefs.add(r); else bad(`${s.id}: ${c} not in REFS`); }
  }
  for (const r of REFS) if (!citedRefs.has(r)) bad(`REFS: 「${r.slice(0, 40)}…」 is not cited in any segment`);
  return out;
}

// ---------------------------------------------------------------- 2. physics and orientation. F = FGX (or a broken copy)
const narr = id => { const s = SEGS.find(x => x.id === id); return [s.title, ...s.lines].join(''); };
const up = (st, p) => -G.dot(P.gravity(st), p);                               // height of a point against gravity
const level = st => P.geom(st).lev.gas;                                        // height of the fluid surface
function physics(F) {
  const R = [], ok = (id, c, m) => R.push([id, !!c, m]);
  const { OUT, AIR, AIR12, ST } = F, needles = { OUT, AIR, AIR12 };
  // left eye: temporal = 3 o'clock = +x; the outer view faces the patient (12 up, temporal on the right)
  const M = G.enfaceMap(ST.pre.surgeon), t3 = M([10, 0, 0]), t12 = M([0, 10, 0]);
  ok('OS', F.EYE === 'OS' && Object.values(ST).every(s => s.eye === 'OS') && P.oraAt(3, 1) > P.oraAt(9, 1), 'left eye in every state; the longer (temporal) pars plana is at 3 o\'clock');
  ok('VIEW', t3[0] > 9 && t12[1] < -9, 'outer view: 12 o\'clock up, 3 o\'clock (temporal of OS) on the right');
  ok('AIRPLACE', AIR.tip[0] > 0 && AIR.tip[1] > 0 && AIR.h > 0 && AIR.h < 3 && narr('3-2').includes('顳上方'), 'air needle superotemporal of OS, as narrated');
  const said = +(narr('3-1').match(/角膜緣後 (\d+\.\d+) mm/) || [])[1];
  for (const [k, n] of Object.entries(needles)) {
    const ora = P.oraAt(n.h, 1), Gm = P.geom(ST.pre), f = P.makeCtx(Gm), e = F.entry(n);
    ok('PLANA', n.s === said && n.s > P.PLICATA_END + 0.3 && n.s < ora - 2, `${k}: enters ${n.s} mm behind the limbus (narrated ${said}), between pars plicata ${P.PLICATA_END.toFixed(2)} and ora ${ora.toFixed(2)}`);
    let lens = 99, inCav = false, broken = false; const L = F.inside(n);
    for (let i = 0; i <= 300; i++) { const c = f.at(F.back(n, L * (1 - i / 300))); lens = Math.min(lens, P.LENS.g(c.z, c.rho)); const v = f.cavity(c) < 0; if (v) inCav = true; else if (inCav) broken = true; }
    ok('LENS', lens > 2, `${k}: the whole needle stays ${lens.toFixed(1)} mm (> 2) from the lens`);
    const c = f.at(n.tip), w = P.wallOf(c.z, c.rho).d;
    ok('TIP', inCav && !broken && f.cavity(c) < 0 && w > 3, `${k}: the tip is in the vitreous cavity, ${w.toFixed(1)} mm (> 3) from the wall`);
    ok('REACH', L < F.N30.len, `${k}: ${L.toFixed(1)} mm inside the eye, within the needle's length`);
  }
  const r = p => Math.hypot(p[0], p[1]);
  ok('TURN', Math.abs(r(AIR.tip) - r(AIR12.tip)) < 1e-6 && AIR.tip[2] === AIR12.tip[2] && AIR.s === AIR12.s && AIR12.h === 12, 'AIR12 = the air needle turned round the optical axis to 12 o\'clock');
  // gravity: fluid needle low, air needle high; the end point; supine
  ok('LOW', up(ST.pre, F.entry(OUT)) < up(ST.pre, F.entry(AIR)) - 5 && [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12].every(h => up(ST.pre, P.P3(h, F.S_ENTRY, 0)) > up(ST.pre, F.entry(OUT))), 'sitting: the fluid needle is at the lowest clock hour, the air needle above it');
  ok('FILL', up(ST.fill, OUT.tip) < level(ST.fill) - 1 && up(ST.fill, AIR.tip) > level(ST.fill) + 1 && up(ST.fill, AIR12.tip) > level(ST.fill) + 1, 'during the exchange: fluid needle\'s tip in fluid, air needle\'s tip in gas');
  ok('END', Math.abs(up(ST.end, OUT.tip) - level(ST.end)) < 0.25 && ST.end.gas > 0.8 && ST.end.gas < 1, `end point: the surface is at the fluid needle's tip (gas ${Math.round(ST.end.gas * 100)} % of the cavity in the model)`);
  ok('SUPINE', up(ST.halfSup, OUT.tip) > level(ST.halfSup) && up(ST.half, OUT.tip) < level(ST.half) && ST.half.gas === ST.halfSup.gas, 'same amount of gas: supine the fluid needle\'s tip is already in gas, sitting it is still in fluid');
  const side = [1, 0, 0], low = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].reduce((a, h) => G.dot(side, P.P3(h, 3.5, 0)) > G.dot(side, P.P3(a, 3.5, 0)) ? h : a, 12);
  ok('SIDE', low === 3 && narr('2-2').includes('左眼的 3 點'), 'lying with the temporal side down: the lowest clock hour of OS is 3');
  // head position after surgery: the hole and the lens
  const hole = st => P.mhRet(P.geom(st), 0, 0, 1);
  ok('DOWN', up(ST.down, hole(ST.down)) > level(ST.down) + 5, 'face down: gas at the macular hole');
  ok('UP', up(ST.up, hole(ST.up)) < level(ST.up) - 1 && up(ST.up, [0, 0, P.LENS.zp]) > level(ST.up), 'supine: the hole in fluid, gas against the lens');
  ok('HOLE', F.HOLE.d * 1000 < 400 && F.HOLE.d < F.HOLE.base && Object.values(ST).every(s => s.mh === F.HOLE), 'a small residual hole (示意), the same in every state');
  return R;
}

// ---------------------------------------------------------------- run
const led = ledgerCheck(SEGS, LEDGER), phy = physics(FGX), fails = [...led, ...phy.filter(r => !r[1]).map(r => `${r[0]}: ${r[2]}`)];
phy.filter(r => r[1]).forEach(r => console.log(`PASS ${r[0]}: ${r[2]}`));
fails.forEach(m => console.log('FAIL ' + m));
if (process.argv.includes('--selftest')) {
  const clone = o => JSON.parse(JSON.stringify(o)), seg = (S, id) => S.find(s => s.id === id);
  const ledMuts = [
    ['a number dropped from the ledger', (S, L) => { delete L['1-2']['89']; }],
    ['a ledger number not used', (S, L) => { L['4-1']['0.75'] = 'Chen 2025'; }],
    ['a source not cited in src', (S, L) => { seg(S, '5-1').src = [[1, 'Kanclerz 2018'], [2, 'Chen 2025；Cundy 2023']]; }],
    ['a citation not in REFS', (S, L) => { seg(S, '4-1').src[1][1] = 'Sanders 2020'; }],
    ['a reference cited nowhere', (S, L) => { seg(S, '5-2').src = seg(S, '5-2').src.slice(0, 2); }],
  ];
  const mk = o => { const F = Object.assign({}, FGX, o); return F; };
  const states = f => Object.fromEntries(Object.entries(FGX.ST).map(([k, s]) => [k, f(Object.assign({}, s), k)]));
  const n = (h, rho, z, s) => Object.assign(FGX.needle(h, rho, z), s ? { s } : {});
  const phyMuts = [
    ['OS', { ST: states((s, k) => (k === 'end' ? Object.assign(s, { eye: 'OD' }) : s)) }],
    ['VIEW', { ST: states(s => Object.assign(s, { surgeon: 12 })) }],
    ['AIRPLACE', { AIR: n(10.5, 5.8, 1.5) }],
    ['PLANA', { OUT: n(6, 6.5, 1, 2.5) }],
    ['LENS', { OUT: n(6, 3.0, 4.5) }],
    ['TIP', { OUT: n(6, 9.8, -3) }],
    ['REACH', { OUT: n(6, 2, -9) }],
    ['TURN', { AIR12: n(12, 4.0, 1.5) }],
    ['LOW', { OUT: n(1.5, 6.5, 1), AIR: n(6, 5.8, 1.5) }],
    ['FILL', { ST: states((s, k) => (k === 'fill' ? Object.assign(s, { gas: 0.95 }) : s)) }],
    ['END', { ST: states((s, k) => (k === 'end' ? Object.assign(s, { gas: 0.7 }) : s)) }],
    ['SUPINE', { ST: states((s, k) => (k === 'halfSup' ? Object.assign(s, { head: { pose: 'sit' } }) : s)) }],
    ['DOWN', { ST: states((s, k) => (k === 'down' ? Object.assign(s, { head: { pose: 'supine' } }) : s)) }],
    ['UP', { ST: states((s, k) => (k === 'up' ? Object.assign(s, { head: { pose: 'facedown' } }) : s)) }],
    ['HOLE', { HOLE: { d: 0.6, base: 1.0 } }],
  ];
  let missed = 0;
  for (const [name, f] of ledMuts) { const S = clone(SEGS), L = clone(LEDGER); f(S, L); if (!ledgerCheck(S, L).length) { missed++; console.log('SELFTEST MISSED ' + name); } }
  for (const [id, o] of phyMuts) if (!physics(mk(o)).some(r => r[0] === id && !r[1])) { missed++; console.log('SELFTEST MISSED ' + id); }
  const tested = new Set(phyMuts.map(m => m[0]).concat('SIDE')), un = [...new Set(phy.map(r => r[0]))].filter(id => !tested.has(id));   // SIDE = the shared model's clock itself, nothing of this video to break
  if (un.length) { missed++; console.log('SELFTEST: no mutation for ' + un.join(', ')); }
  console.log(missed ? `selftest: ${missed} not caught` : `selftest: all ${ledMuts.length + phyMuts.length} mutations caught`);
  if (missed) process.exitCode = 1;
}
console.log(fails.length ? `check: ${fails.length} failure(s)` : `check: PASS (ledger ${SEGS.filter(s => !s.chapterCard && s.layout !== 'refs').length} segments, ${phy.length} physics checks)`);
if (fails.length) process.exitCode = 1;
if (typeof module !== 'undefined') module.exports = { LEDGER };
