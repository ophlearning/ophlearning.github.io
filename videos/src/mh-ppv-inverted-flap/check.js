// Macular hole, 23G PPV + 360° inverted ILM flap + air — video checks (run: node check.js; later by videos/tools/check-all.js).
// 1. Number ledger: every number in the narration, key-point boxes and titles of a segment must be listed for that segment in LEDGER with
//    its source; every ledger source must be cited in that segment (src) or be 病例 / 結構 / 示意 / 院內常規 (病例 = spec.md「病例情境」,
//    the operation record the site owner pasted 2026-12-16; 結構 = clock hours, list numbers, names such as SF6; 示意 = where the surgeon
//    sits and the two upper ports, which the record does not say); every cited「作者 年份」must be in REFS; a ledger number that is not used
//    fails too. The printable sheets (print/) read this ledger as text (videos/tools/print/numcheck.js).
//    (First version 2026-12-16: text only, before the sheets. The on-screen text of draw.js is added to the same check when the video is made.)
const { SEGS, REFS } = require('./anim/segments.js');
const CLK = { '12': '結構', '6': '結構', '3': '結構', '9': '結構' };
const LEDGER = {
  'title': { '23': '病例', '360': '病例' },
  '1-1': { '6': '病例', '400': 'Ghoraba 2023', '30': 'Alkabes 2014' },
  '1-2': { '2010': 'Michalewska 2010', '400': 'Michalewska 2010', '98': 'Michalewska 2010', '88': 'Michalewska 2010', '1.35': 'Marques 2020' },
  '2-1': { '23': '病例', '7': '病例', '12': '示意', '10': '示意', '1': '示意', '4': 'Duker 2021' },
  '3-1': { '23': 'Nakano 2011', '1.1': 'Nakano 2011', '20': 'Nakano 2011', '8.5': 'Nakano 2011', '3': 'Yu 2021', '4': 'Yu 2021', '6.6': 'Yu 2021', '9': '病例' },
  '4-1': { '0.5': 'Giannuzzi 2026', '2.0': 'Giannuzzi 2026', '3.0': 'Giannuzzi 2026', '0.025': 'Giannuzzi 2026', '60': 'Giannuzzi 2026' },
  '4-2': { '360': '病例', '2': 'Silva 2021' },
  '5-1': { '14': 'Bonińska 2018', '16': 'Bonińska 2018' },
  '5-2': { '14': 'Lai 2020', '0.05': 'Lai 2020', '0.1': 'Lai 2020' },
  '6-1': {},
  '6-2': { '9': '病例' },
  '7-1': { '20': 'Hasegawa 2009', '6': '結構', '92.3': 'Hasegawa 2009', '90.1': 'Hasegawa 2009', '3.83': 'Hasegawa 2009', '7.44': 'Hasegawa 2009',
           '520': 'Al-Burak 2026', '1': '病例', '2': '病例' },
  '7-2': { '8': 'Cundy 2023', '1.05': 'Cundy 2023', '2': 'Cheng 2001', '100': 'Cheng 2001', '60': 'Thompson 2004' },
};
const CAT = new Set(['病例', '結構', '示意', '院內常規']);
const NUM = /\d+(?:\.\d+)?(?:-\d+(?![.\d]))?/g;
const strip = t => String(t).replace(/<[^>]+>/g, '');
const inRefs = c => { const m = c.match(/^(.+) (\d{4})$/); return !!m && REFS.some(r => r.startsWith(m[1] + ' ') && new RegExp('\\b' + m[2] + '[;:(]').test(r)); };
function check(segs, ledger) {
  const out = [], bad = m => out.push(m);
  for (const s of segs) {
    if (s.chapterCard || s.layout === 'refs') continue;
    const L = ledger[s.id]; if (!L) { bad(`${s.id}: no ledger entry`); continue; }
    const text = [s.title || '', ...(s.lines || []), ...(s.keys || []).map(k => k[1])].map(strip).join('\n');
    const used = new Set((text.match(NUM) || []));
    for (const n of used) if (!(n in L)) bad(`${s.id}: number ${n} has no ledger source`);
    for (const n of Object.keys(L)) if (!used.has(n) && !(n in CLK && L[n] === '結構')) bad(`${s.id}: ledger number ${n} is not used`);
    const cited = (s.src || []).map(x => x[1]).join('；');
    for (const [n, src] of Object.entries(L)) if (!CAT.has(src) && !cited.includes(src)) bad(`${s.id}: ${n} → ${src} is not cited in src`);
    for (const c of cited.split('；').map(x => x.trim()).filter(x => x && x !== '本片各章來源')) if (!inRefs(c)) bad(`${s.id}: ${c} not in REFS`);
  }
  return out;
}
const fails = check(SEGS, LEDGER);
fails.forEach(m => console.log('FAIL ' + m));
// self-test: each kind of mistake once — a number without a source, an unused ledger number, a source not cited, a citation not in REFS
if (process.argv.includes('--selftest')) {
  const clone = o => JSON.parse(JSON.stringify(o)), seg = id => S => S.find(s => s.id === id);
  const muts = [
    ['number 1.35 dropped from the ledger', (S, L) => { delete L['1-2']['1.35']; }],
    ['ledger number not used', (S, L) => { L['4-1']['0.75'] = 'Giannuzzi 2026'; }],
    ['source not cited in src', (S, L) => { seg('7-1')(S).src = [[2, 'Al-Burak 2026']]; }],
    ['citation not in REFS', (S, L) => { seg('5-1')(S).src = [[2, 'Bonińska 2019'], [3, 'Michalewska 2018']]; L['5-1'] = { '14': 'Bonińska 2019', '16': 'Bonińska 2019' }; }],
  ];
  let missed = 0;
  for (const [name, f] of muts) { const S = clone(SEGS), L = clone(LEDGER); f(S, L); const n = check(S, L).length; if (!n) { missed++; console.log('SELFTEST MISSED ' + name); } }
  console.log(missed ? `selftest: ${missed} mutation(s) not caught` : `selftest: all ${muts.length} mutations caught`);
  if (missed) process.exitCode = 1;
}
console.log(fails.length ? `ledger: ${fails.length} failure(s)` : `ledger: PASS (${SEGS.filter(s => !s.chapterCard && s.layout !== 'refs').length} segments)`);
if (typeof module !== 'undefined') module.exports = { LEDGER };
if (fails.length) process.exitCode = 1;
