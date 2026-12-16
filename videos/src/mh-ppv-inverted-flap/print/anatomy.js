// 關鍵解剖與數字速查: three figures of the case — the fundus chart (OD, examiner's drawing) after the flap and the laser: the hole, the peel
// border, the 9 o'clock tear with its laser, the disc; the hole in the 9–3 section before surgery, magnified, with where its width is measured
// (narrowest, 1-1) and its base; the same section after the flap is inverted (peel border on both sides, the flap over the hole) — and two
// tables. Every table row names the ledger segment of ../check.js its numbers come from (third element); the layout takes the source from
// that ledger entry and stops with an error when a number of the row is not in that segment. The hole's size, the peel's radius and the
// flap's length are 示意 (spec.md); the sheet writes「約 2 DD」, not a radius in mm (CARD.md「黃斑裂孔」).
{
  const CHART = Object.assign({}, ST.flip, { laser: 1 });                       // the case after the flap and the laser (no instruments)
  const G0 = P.geom(ST.pre), MH = G0.mh;                                          // the hole before surgery
  const tMin = 0.7;                                                                // depth fraction (0 RPE, 1 inner surface) where the hole is narrowest (MH.rh)
  const edge = (t, phi) => P.mhRet(G0, MH.rh(t), phi, t);                          // a point of the hole's wall at depth t
  const sides = all(tag('9 T'), tag('3 N', 'R'));
  const dimAt = (a, b) => V => PRINT.dim(P3(V, a), P3(V, b));
  PRINT.sheet({
    type: 'anatomy', title: '關鍵解剖與數字速查', sub: '本例：右眼 OD、高度近視、有晶體；文獻數值附出處，做法依主刀與院內常規',
    sources: ['Ghoraba 2023', 'Michalewska 2010', 'Marques 2020', 'Giannuzzi 2026', 'Silva 2021', 'Nakano 2011', 'Yu 2021', 'Lai 2020',
      'Hasegawa 2009', 'Cundy 2023', 'Cheng 2001'],
    ledger: { '3': '結構', '9': '結構', '12': '結構', '6': '結構' },
    figH: 60,
    figures: [
      { w: 78, kind: 'pfundus', state: CHART, win: { x: -37, y: -37, w: 74, h: 74 },
        draw: all(clocks(), V => ring(V.A.tear, 2.2, { w: 0.6 }),
          lb('黃斑裂孔', 'MH', 'R', 4.6, 'mh'), lb('剝 ILM', '約 2 DD', 'R', 11.5, 'peel'), V => lb('視盤', 'disc', 'R', V.h - 9, 'disc')(V),
          V => lb('9 點小裂孔', '雷射圍住', 'L', V.h - 2.6, 'tear')(V)) },
      { w: 100, kind: 'psec', hp: 3, state: ST.pre, win: { x: -1.0, y: 10.06, w: 2.0, h: 1.2 }, step: 0.003,
        draw: all(sides, dimAt(edge(tMin, Math.PI), edge(tMin, 0)), dimAt(edge(0, Math.PI), edge(0, 0)),
          lb('ILM', '', 'L', 10, V => P3(V, P.mhRet(G0, 0.85, Math.PI, 1))), lb('洞緣增厚', 'cuff', 'R', 10, 'cuffR'),
          lb('最窄處', '量這裡：> 400 µm＝large', 'R', 17, V => P3(V, edge(tMin, 0))),
          V => lb('全層裂孔', 'FTMH', 'L', V.h - 3, 'mh')(V), V => lb('底部', 'base（RPE 側）', 'R', V.h - 3, V2 => P3(V2, edge(0, 0)))(V)) },
      { w: 86, kind: 'psec', hp: 3, state: ST.flip, win: { x: -2.15, y: 9.35, w: 4.3, h: 3.0 }, step: 0.006,
        draw: all(sides, V => lb('翻過來的 ILM', '蓋住洞', 'L', V.h - 3, 'sheetL')(V), V => lb('剝除邊界', '', 'R', V.h - 3, 'peelR')(V)) },
    ],
    bottom: '74mm 1fr 44mm',
    tables: [
      { head: '本例（手術紀錄）', rows: [
        ['麻醉', 'retrobulbar', '2-1'],
        ['Trocar', '23G 三孔；infusion 7 點半', '2-1'],
        ['染色', 'VIEW（成分依院內藥品）', '4-1'],
        ['輔助', 'Amvisc、PFO（用法依主刀）', '5-2'],
        ['周邊', '9 點小裂孔 → focal laser', '3-1'],
        ['氣體', 'room air', '7-1'],
        ['術後', 'Cravit、Atropine 1%、Tobradex、2×2 紗布', '7-1']] },
      { head: '文獻的數字', src: true, rows: [
        ['Flap（> 400 µm 的 RCT）', '閉合 98% vs 88%', '1-2'],
        ['近視、沒有 RD：flap vs 只剝', '閉合 RR 1.35', '1-2'],
        ['ILM 厚度（轉述）', 'fovea 0.5–2.0 µm，旁邊 2.0–3.0 µm', '4-1'],
        ['剝除範圍（轉述）', '約 2 DD', '4-2'],
        ['23G 醫源性周邊裂孔', '1.1%；stage 3–4 MH 6.6%', '3-1'],
        ['換空氣時 flap 移位（轉述）', '約 14%', '5-2'],
        ['Air vs 20% SF6（idiopathic）', '閉合 92.3% vs 90.1%', '7-1'],
        ['臉朝下（Cochrane）', 'RR 1.05，證據確定性低', '7-2'],
        ['有晶體 → nuclear sclerosis', '2 年 100% 進展', '7-2']] },
    ],
    legend: { rows: [], orient: [
      '<b>左 眼底圖</b>：右眼 OD，檢查者畫法：12 點在上、9 點 temporal 在左；周邊被拉寬',
      '<b>中、右 切面</b>：經 9–3 點穿過 fovea；上＝玻璃體側、左＝9 點 temporal',
      '黑線＝染色的 ILM（含翻過來的）；灰色範圍＝染色區',
      '示意：洞大小與形狀、剝除半徑、修剪長度、9 點裂孔大小'] },
  });
}
