// 關鍵解剖與數字速查: the needle's way in (sitting 12–6 section round the 6 o'clock pars plana: 3.5 mm, pars plicata, pars plana, ora, lens), the two
// entry points from the front (OS), and the fundus chart (hole, disc, orientation) — and two tables. Every table row names the ledger segment of
// ../check.js its numbers come from (third element).
{
  const { OUT, AIR } = FGX, HP = P.headPlane(ST.pre), wall = (V, h, s, d) => P3(V, P.P3(h, s, d));
  const NAMES = { 12: '12', 3: '3 T', 6: '6', 9: 'N 9' };
  const chartClocks = V => [12, 3, 6, 9].map(h => { const c = V.P([0, 0]), a = V.A['clock' + h], d = [a[0] - c[0], a[1] - c[1]], L = Math.hypot(...d), u = [d[0] / L, d[1] / L];
    return PRINT.txt(a[0], a[1] + (u[1] > 0.5 ? 2.4 : u[1] < -0.5 ? 0 : 1.2), NAMES[h], { pt: 9.5, bold: true, anchor: u[0] > 0.5 ? 'start' : u[0] < -0.5 ? 'end' : 'middle' }); }).join('');
  PRINT.sheet({
    type: 'anatomy', title: '關鍵解剖與數字速查', sub: '本例：左眼 OS、玻璃體已切除、有晶體；文獻數值附出處，做法依主刀',
    sources: ['Rao 2013', 'Johnson 1997', 'Reid 2020', 'Chen 2025', 'Vaziri 2016', 'Sanders 2021', 'Jang 2009', 'Li 2025', 'Wu 2023', 'Cundy 2023', 'Chen 1997'],
    ledger: { '3': '結構', '6': '結構', '9': '結構', '12': '結構' },
    figH: 58,
    figures: [
      { w: 104, kind: 'psec', plane: HP, state: ST.pre, win: { x: -1.5, y: 0.6, w: 21, h: 11.7 },
        draw: all(needle(OUT), V => PRINT.dim(wall(V, 6, 0, -1.1), wall(V, 6, 3.5, -1.1)), V => lb('角膜緣後 3.5 mm', '', 'R', 34, V2 => wall(V2, 6, 1.75, -1.1))(V), lb('pars plicata', '', 'L', 23, V => wall(V, 6, 2.2, 0.9))),
        labels: [['水晶體', 'lens', [5.9, 3.0], { side: 'L' }], ['角膜緣', 'limbus', V => wall(V, 6, 0, 0), { side: 'R' }], ['pars plana', '', V => wall(V, 6, 4.4, 0.75), { side: 'L' }], ['ora', '', V => wall(V, 6, P.oraAt(6, 1), 0.7), { side: 'L' }]],
        labelOpts: { gap: 5.2 } },
      { w: 84, kind: 'pscope', state: ST.pre, win: { x: -14, y: -13.6, w: 28, h: 28 },
        draw: all(clock, needle(OUT), needle(AIR, { air: 1 }), lb('進氣', '高處（示意：顳上）', 'R', 4.4, V => P3(V, FGX.back(AIR, 10))), lb('出液', '低處：坐著 6 點', 'L', -2.4, V => P3(V, FGX.back(OUT, 10)))) },
      { w: 74, kind: 'pfundus', state: ST.pre, win: { x: -37, y: -37, w: 74, h: 74 },
        draw: all(chartClocks, lb('殘留小孔', '示意', 'R', 4.6, 'mh'), lb('視盤', 'disc', 'L', -2.6, 'disc')) },
    ],
    bottom: '76mm 1fr 42mm',
    tables: [
      { head: '本例（手術紀錄）', rows: [
        ['先前', '23G PPV；之後洞變小、沒關', '1-1'],
        ['視力', '0.1 → 0.32', '1-1'],
        ['另有', 'ERM → 處理方式問主刀', '1-2'],
        ['麻醉、消毒', 'topical、povidone-iodine', '2-2'],
        ['針', '30G ×2；位置、分工依主刀', '2-1；4-2'],
        ['氣體', '標題寫 gas、步驟寫 air → 問主刀', '2-1'],
        ['術後', 'Cravit、Atropine 1%、Tobradex、2×2 紗布', '4-2'],
        ['頭位、天數', '依主刀', '5-1']] },
      { head: '文獻的數字', src: true, rows: [
        ['門診換氣，洞關閉（長效氣體）', '89%；沒關的都 > 1000 µm', '1-2'],
        ['較早的門診換氣系列', '74%', '1-2'],
        ['第一次沒關，再手術', '關閉 78%', '1-2'],
        ['進針：角膜緣後（兩針法）', '3.5 mm', '3-1'],
        ['沒有晶體時（RD 的兩針法）', '3.0 mm', '3-1'],
        ['角膜緣 → ora（華人）', '顳側 7.6、鼻側 7.0 mm', '3-1'],
        ['液體流出的速度', '每分鐘 ≤ 60 滴', '4-1'],
        ['多久吸收', '空氣 2–5 天；長效氣體 2–6 週', '2-1'],
        ['不膨脹濃度', '20% SF6、14% C3F8', '2-1'],
        ['趴幾天', '空氣 3–5 天；長效氣體 2 週', '5-1'],
        ['趴 vs 不趴（初次手術）', 'RR 1.05，證據確定性低', '5-1'],
        ['打氣後眼壓 > 25 mmHg', '43%；其中 88% 在 24 小時內', '5-2'],
        ['有晶體：白內障加重（RD）', '14 眼中 6 眼', '5-2']] },
    ],
    legend: { rows: [], orient: [
      '<b>左 切面</b>：坐著，經 6 點；右＝前、下＝6 點',
      '<b>中 外眼</b>：面對病人，3 點 temporal（T）在右',
      '<b>右 眼底圖</b>：12 點在上、3 點 temporal 在右；周邊被拉寬',
      '示意：姿勢、鐘點、針的角度與深度、洞大小'] },
  });
}
