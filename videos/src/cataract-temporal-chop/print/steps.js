// 手術步驟圖: one cell per checklist item. Left = the model's meridional section 3–9 through the main incision (mechanism; left = temporal),
// right = the surgeon's view (microscope, OS, surgeon at temporal: 3 o'clock at the bottom), the same state. Cell 5 compares horizontal and
// vertical chop in two sections; cell 6 left = the cross-section seen from the incision (right = superior). Instrument angles and depths,
// crack width, OVD, IOL shape, hydration area and the side port's hour: 示意.
{
  const S = (o = {}) => ({ cat: o });
  const W_TUN = { x: -7.6, y: -13.0, w: 5.2 }, W_HALF = { x: -7.6, y: -14.0, w: 10.6, h: 9.2 }, W_LENS = { x: -6.6, y: -13.6, w: 11.4, h: 9.4 }, W_EYE = { x: -8.2, y: -8.2, w: 16.4, h: 16.4 };
  const W_LSC = { x: -5.6, y: -5.0, w: 11.2, h: 11.8 }, W_XC = { x: -4.6, y: -11.6, w: 9.2, h: 7.6 };
  const Ls = { side: 'L' }, Rs = { side: 'R' };
  const limb = h => V => P3(V, W3(0, 0, h));
  const S1 = S({}), S2 = S({ side: SIDE, main: MAIN, inst: [{ kind: 'keratome', adv: 1.05 }] }), S2B = S({ side: SIDE, main: MAIN });
  const S3 = S({ ...BASE, ovd: 1, hydro: { h: 9, prog: 0.55 }, inst: [{ kind: 'cannula', via: 'main', at: { h: 9, r: 2.95, lift: -0.03 }, bend: true }] });
  // 4 the phaco buried in the nucleus (vacuum holds it); 5 horizontal / vertical chop; 6 split, turned; 7 IOL in the bag; 8 hydration
  const TIP = at3(9, 0.35, 8.25), OUT = [G.clockDir(9)[0] * 0.8, G.clockDir(9)[1] * 0.8, -0.6];
  const S4 = S({ ...BASE, nuc: nucC(), inst: [PHACO(TIP)] });
  const S5H = S({ ...BASE, nuc: nucC(), inst: [PHACO(TIP), CHOP(at3(9, 3.1, 8.0), OUT)] });
  const S5V = S({ ...BASE, nuc: nucC(), inst: [PHACO(TIP), CHOP(at3(9, 1.35, 8.0))] });
  const S6 = S({ ...BASE, nuc: nucC({ crack: { prog: 1, sep: 0.7 } }) });
  const S7 = S({ ...BASE, bag: { ...CLEAN, collapse: 1 }, ovdBag: 1, ovdOut: { behind: 1, front: 1 }, ovd: 0, iol: { rot: -50 } });
  const S8 = S({ ...S7.cat, seal: { gape: 0, hydr: 1 }, inst: [{ kind: 'hcan', side: 1, f: 0.3 }] });
  const pull = V => { const a = V.A.tip1, b = V.A.tip0; const d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...d) || 1; return arw([a[0] + d[0] / l * 1.5, a[1] + d[1] / l * 1.5], [b[0] - d[0] / l * 2.5, b[1] - d[1] / l * 2.5]); };
  const updown = V => { const a = V.A.tip0, b = V.A.tip1; return arw([a[0] - 3, a[1] + 4], [a[0] - 3, a[1] - 3]) + arw([b[0] + 3, b[1] - 4], [b[0] + 3, b[1] + 3]); };
  const apart = V => { const c = V.P([0, -8.2]); return arw([c[0] - 2, c[1]], [c[0] - 9, c[1]]) + arw([c[0] + 2, c[1]], [c[0] + 9, c[1]]); };
  const e2 = K.enface({ st: S2B, id: 'p2', surgeon: SG }).A, c2 = [(e2.mainExt[0] + e2.mainInt[0]) / 2, (e2.mainExt[1] + e2.mainInt[1]) / 2], W_MOUTH = { x: c2[0] - 3.4, y: c2[1] - 3.4, w: 6.8, h: 6.8 };
  const press = V => { const t = P3(V, W3(-0.05)); return arw([t[0], t[1] - 9], [t[0], t[1] - 1.4]); };
  PRINT.sheet({
    type: 'steps', title: '手術步驟圖', sub: '左＝模型的切面（機轉）　右＝術者視角（顯微鏡），同一個狀態',
    sources: ['Vasavada 2005', 'Ifantides 2020', 'Hollick 1999', 'Lohmror 2021'], grid: [3, 3],
    ledger: { '360': '結構', '9': '結構' },
    legend: { rows: ['inc'], orient: [
      '<b>左 切面</b>（3–9 點的子午切面）：上＝前、左＝temporal（主切口）', '<b>右 術者視角</b>：左眼 OS、坐 temporal；下＝temporal（3 點）　上＝nasal　右＝superior',
      'Horizontal｜Vertical 那格兩張都是切面；「往左右分」的左圖是從切口看的橫切面，右＝superior', '器械的角度與深度、裂縫寬、OVD、IOL 形狀、變白範圍、side port 鐘點：示意'] },
    steps: [
      { hd: '核對：OS、坐 temporal（3 點）', views: [
        { kind: 'csec', hp: HP, state: S1, win: W_TUN, labelOpts: { sides: true },
          draw: all(lb('角膜', 'cornea', 'R', 30, V => P3(V, W3(-1.9, 0.3))), lb('角膜緣', 'limbus', 'L', 8, V => P3(V, W3(0))), lb('鞏膜', 'sclera', 'L', 36, V => P3(V, W3(1.5, 0.3)))) },
        { kind: 'cscope', surgeon: SG, state: S1, win: W_EYE, labelOpts: { sides: true },
          draw: all(lb('nasal', '9 點', 'R', 6, limb(9)), V => PRINT.txt(V.w * 0.02, V.h * 0.52, 'inferior', { anchor: 'start', bold: 1 }) + PRINT.txt(V.w * 0.98, V.h * 0.52, 'superior', { anchor: 'end', bold: 1 }), lb('temporal', '3 點', 'L', 37, limb(3))) }] },
      { hd: 'Side port → 2-plane 主切口 2.65 mm → AmVisc', views: [
        { kind: 'csec', hp: HP, state: S2B, win: W_TUN, overlays: [{ inc: tunnel(MAIN) }], scale: { mm: 1 }, labelOpts: { sides: true },
          draw: all(lb('第二平面', '', 'R', 6, V => tunnel(MAIN)(V)[26]), lb('第一平面', '', 'L', 12, V => tunnel(MAIN)(V)[5]), lb('內口', 'inner', 'R', 30, V => P3(V, tnM.to3(tnM.int)))) },
        { kind: 'cscope', surgeon: SG, state: S2, win: W_EYE, overlays: [{ inc: mouth(MAIN), w: 0.9 }, { inc: mouth(SIDE), w: 0.9 }], labelOpts: { sides: true },
          draw: all(tool(S2), lb('側切口', 'side port', 'L', 19, 'sideExt'), lb('keratome', '', 'R', 37, V => P3(V, W3(0.8)))) }] },
      { hd: 'CCC 5.0–5.5 mm → hydrodissection → 轉得動', views: [
        { kind: 'csec', hp: HP, state: S3, win: W_LENS, labelOpts: { sides: true },
          draw: all(tool(S3), lb('cannula', '', 'L', 6, V => V.A.tip0), lb('BSS 在囊與皮質間', '', 'R', 38, V => V.A.fluidEq)) },
        { kind: 'cscope', surgeon: SG, state: S3, win: W_LSC, overlays: [{ cut: V => circle(V, CASE.ccc.r) }], labelOpts: { sides: true },
          draw: all(tool(S3), V => arc(V, 11.0, 13.0, 3.6), lb('CCC', '', 'L', 6, V => V.P(V.r.M(at3(8, CASE.ccc.r, 0)))), lb('推核：轉得動', '', 'R', 37, V => V.P(V.r.M(at3(1, 3.6, 0))))) }] },
      { hd: 'Phaco 埋進核 → 停超音波、留 vacuum 咬住', views: [
        { kind: 'csec', hp: HP, state: S4, win: W_LENS, labelOpts: { sides: true },
          draw: all(tool(S4), lb('phaco 埋進核', '', 'R', 6, V => V.A.tip0), lb('核', 'nucleus', 'R', 36, [1.6, -7.2])) },
        { kind: 'cscope', surgeon: SG, state: S4, win: W_LSC, labelOpts: { sides: true },
          draw: all(tool(S4), lb('phaco 經主切口', '', 'R', 37, V => { const a = V.A.tip0; return [a[0], a[1] + 12]; }), lb('咬在中央', '', 'L', 6, V => V.A.tip0)) }] },
      { hd: 'Horizontal（左）｜Vertical（右）：依主刀', views: [
        { kind: 'csec', hp: HP, state: S5H, win: W_LENS, labelOpts: { sides: true },
          draw: all(tool(S5H), pull, lb('勾 equator', '', 'R', 38, V => V.A.tip1), lb('在前囊底下', '', 'R', 5, V => P3(V, at3(9, 2.75, 9.35)))) },
        { kind: 'csec', hp: HP, state: S5V, win: W_LENS, labelOpts: { sides: true },
          draw: all(tool(S5V), updown, lb('在撕囊口裡往下', '', 'R', 5, V => V.A.tip1), lb('phaco 往上抬', '', 'L', 38, V => V.A.tip0)) }] },
      { hd: '往左右分 → 轉 90° 再 chop → 拉到中央', views: [
        { kind: 'csec', hp: XH, off: 0, cut: true, state: S6, win: W_XC, step: 0.02, labelOpts: { sides: true },
          draw: all(apart, lb('裂縫到底', 'crack', 'R', 5, V => V.P([0, -8.9])), lb('後囊', 'capsule', 'L', 32, V => V.P([-0.6, -5.45]))) },
        { kind: 'cscope', surgeon: SG, state: S6, win: W_LSC, labelOpts: { sides: true },
          draw: all(V => arc(V, 11.0, 14.0, 3.6), lb('裂縫', 'crack', 'L', 6, V => V.P(V.r.M(at3(9, 1.6, 0)))), lb('轉 90°', 'rotate', 'R', 37, V => V.P(V.r.M(at3(1.5, 3.6, 0))))) }] },
      { hd: 'I/A＋polish → ZCB00 in the bag、置中', views: [
        { kind: 'csec', hp: HP, state: S7, win: W_LENS, labelOpts: { sides: true },
          draw: all(lb('IOL in the bag', '', 'R', 38, 'iolC'), lb('撕囊口蓋住 optic', '', 'R', 5, V => [V.A.iolC[0] + CASE.ccc.r * V.k, V.A.iolC[1] - 0.12 * V.k])) },
        { kind: 'cscope', surgeon: SG, state: S7, win: W_LSC, overlays: [{ cut: V => circle(V, CASE.ccc.r) }], labelOpts: { sides: true },
          draw: all(lb('CCC 360° 蓋住 optic', '', 'L', 6, V => V.P(V.r.M(at3(8, CASE.ccc.r, 0)))), lb('optic 置中', '', 'R', 37, V => V.P(V.r.M([0, 0, 0])))) }] },
      { hd: '不縫：hydration → 壓後唇測漏 → cefuroxime', views: [
        { kind: 'csec', hp: HP, state: S(S7.cat), win: W_TUN, overlays: [{ inc: tunnel(MAIN) }], labelOpts: { sides: true },
          draw: all(press, lb('壓後唇', 'press', 'L', 6, V => { const t = P3(V, W3(-0.05)); return [t[0], t[1] - 6]; }), lb('內口要閉合', '', 'R', 30, V => P3(V, tnM.to3(tnM.int)))) },
        { kind: 'cscope', surgeon: SG, state: S8, win: W_MOUTH, overlays: [{ inc: mouth(MAIN), w: 0.9 }], labelOpts: { sides: true },
          draw: all(tool(S8), lb('兩側壁打水、變白', '', 'L', 6, V => mouth(MAIN)(V)[0]), lb('主切口', 'main', 'R', 37, V => mouth(MAIN)(V)[1])) }] },
    ],
  });
}
