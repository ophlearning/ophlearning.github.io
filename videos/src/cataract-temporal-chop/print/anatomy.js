// 關鍵解剖與數字速查: (1) the section through the main incision with its two planes, (2) the surgeon's orientation map of this OS eye from the
// temporal seat, (3) the two chops' working zones on one section, and two tables. Each table row names the ledger chapter of ../check.js.
{
  const DONE = { cat: { ...BASE } }, OPEN = { cat: { ...BASE, nuc: nucC() } };
  const lp = (zh, en, side, yp, a) => V => PRINT.lab(zh, en, side === 'L' ? 1.3 : V.w - 2.6, Math.max(4.5, yp * V.h), typeof a === 'function' ? a(V) : V.A[a], { side });
  const limb = h => V => P3(V, W3(0, 0, h));
  PRINT.sheet({
    type: 'anatomy', title: '關鍵解剖與數字速查', sub: '文獻數值附出處；這台的做法照手術紀錄，沒寫的依主刀',
    sources: ['Schallhorn 2008', 'Vasavada 2005', 'Lohmror 2021', 'Ifantides 2020', 'Wong 2000', 'Storr-Paulsen 2008', 'Vajpayee 2000', 'Masket 2013', 'ESCRS 2007', 'Hollick 1999'],
    ledger: { '9': '結構', '12': '結構', '6': '結構' },
    figH: 62,
    figures: [
      { w: 84, kind: 'csec', hp: HP, state: { cat: { main: MAIN, side: SIDE } }, win: { x: -7.8, y: -13.0, w: 5.8 }, overlays: [{ inc: tunnel(MAIN) }], scale: { mm: 1 },
        draw: all(lp('外口（角膜緣內）', '', 'L', 0.10, V => P3(V, tnM.to3(tnM.ext))), lp('第一平面：往下', '', 'L', 0.30, V => tunnel(MAIN)(V)[5]), lp('第二平面：往前走', '', 'R', 0.10, V => tunnel(MAIN)(V)[26]),
          lp('內口', 'inner', 'R', 0.62, V => P3(V, tnM.to3(tnM.int))), lp('鞏膜', 'sclera', 'L', 0.90, V => P3(V, W3(1.6, 0.35)))) },
      { w: 94, kind: 'csec', hp: HP, state: OPEN, win: { x: -5.6, y: -12.6, w: 11.2 },
        draw: all(lp('撕囊口', 'CCC', 'L', 0.08, V => P3(V, at3(3, CASE.ccc.r, 9.54))), lp('Vertical：撕囊口裡往下', '', 'R', 0.08, V => P3(V, at3(9, 1.2, 9.2))), lp('Horizontal：前囊底下到 equator', '', 'R', 0.93, V => P3(V, at3(9, 3.15, 8.0))),
          lp('核', 'nucleus', 'L', 0.93, V => P3(V, at3(3, 1.6, 7.0)))) },
      { w: 86, kind: 'cscope', surgeon: SG, state: DONE, win: { x: -8.6, y: -8.6, w: 17.2, h: 17.2 }, overlays: [{ inc: mouth(MAIN), w: 0.9 }, { inc: mouth(SIDE), w: 0.9 }],
        draw: all(lp('nasal（9 點）', '', 'R', 0.08, limb(9)), lp('inferior（6 點）', '', 'L', 0.40, limb(6)), lp('superior（12 點）', '', 'R', 0.40, limb(12)), lp('側切口（示意）', '', 'L', 0.72, 'sideExt'), lp('主切口：temporal 3 點', '', 'R', 0.92, 'mainExt')) },
    ],
    bottom: '78mm 1fr 44mm',
    tables: [
      { head: '這台的做法（手術紀錄；沒寫的依主刀）', rows: [
        ['眼別、術者', 'OS；temporal（3 點）', '1-1'], ['主切口', '2.65 mm keratome、2-plane', '2-2'], ['Side port', '15° 刀；鐘點依主刀', '2-1'],
        ['分核', 'phaco chop（Veritas）；參數依主刀', '3-1'], ['IOL', 'ZCB00 +18.5 D，非 toric', '4-1'], ['關閉', '不縫，hydration', '4-2']] },
      { head: '文獻的數字', src: true, rows: [
        ['Temporal 切口長（OCT）', '平均 1.81 mm', '2-3'],
        ['切口旁水腫（RCT 240 眼）', '三平面 37.5%；兩平面 10%', '2-3'],
        ['Temporal 切口的手術散光', '平均 0.18 D', '1-2'],
        ['CCC', '5.0–5.5 mm，蓋住 optic', '4-1'],
        ['超音波時間（RCT）', 'chop 1.2 分；divide and conquer 2.4 分', '3-1'],
        ['內皮損失（RCT）', '到 12 個月，兩種分核法一樣', '3-1'],
        ['前囊撕裂（各 20 眼）', 'chop 3 眼；stop and chop 1 眼', '3-3'],
        ['壓後唇（RCT）', '傳統 hydration 63% 漏', '4-2'],
        ['加外力（接近揉眼）', 'hydration 67% 漏；縫線 23.8%', '4-2'],
        ['ESCRS（RCT）', '沒打 cefuroxime：4.92 倍；CCI：5.88 倍', '4-3']] },
    ],
    legend: { rows: ['inc'], orient: ['<b>左、中圖</b>：3–9 點的切面，左＝temporal（主切口）　上＝前', '<b>右圖 術者視角</b>：OS、坐 temporal；下＝3 點', '兩種 chop 的位置、第一平面的深度：示意'] },
  });
}
