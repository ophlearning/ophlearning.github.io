// Case parameters of the temporal phaco-chop video (shared by the print sheets, the drawing and ../check.js).
// Case (spec.md 病例情境): OS, surgeon at temporal. The globe model is a right eye, but clock hours are the examiner's, so the incision at 3 o'clock
// sits at the true place of this OS; only the names nasal / temporal differ (OS: 3 o'clock = temporal, 9 = nasal).
const CASE = {
  surgeon: 3,                                                      // temporal of OS (病例: approach temporal)
  main: { h: 3, w: 2.65, s: -0.3, L: 1.8, arch: 'bi' },             // w: 2.65 keratome (病例); bi: 2-plane (病例); L ≈ 1.81 mm on OCT (Schallhorn 2008); s 示意
  side: { h: 5.2, w: 1.0, s: -0.3, L: 1.0, arch: 'single' },        // the surgeon's left hand (66° from the main incision like series case A); 位置示意（依主刀）
  ccc: { r: 2.625, h0: 6, dir: -1 },                                // 5.25 mm (Hollick 1999: 5.0–5.5); start and direction 示意
};
if (typeof module !== 'undefined') module.exports = { CASE };
