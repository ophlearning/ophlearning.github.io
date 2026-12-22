// 手術步驟圖: one cell per checklist item (8). Left = the model's section with gravity down (phead; sitting: right = anterior, up = 12 o'clock),
// right = the eye from the front (pscope, examiner facing the patient, OS temporal on the right). Cells 2 and 8 compare two head positions;
// cell 1 = the hole now and the instruments (示意). States and needles: anim/views-fgx.js. The air needle enters at 1:30; in the 12–6
// section it is turned to 12 o'clock (FGX.AIR12).
{
  const { OUT, AIR, AIR12 } = FGX, O = needle(OUT), A12 = needle(AIR12, { air: 1 }), A = needle(AIR, { air: 1 });
  const T = (x, y, s, o = {}) => PRINT.txt(x, y, s, { pt: 9.5, ...o });
  const wall = (V, h, s, d) => P3(V, P.P3(h, s, d));
  const at = (n, L) => V => P3(V, FGX.back(n, L));                         // a point L mm from the tip toward the hub
  const icon = st => V => P.headIcon(st, V.w - 9.4, V.h - 9.6, 8.4);       // head position, bottom right
  const HP = P.headPlane(ST.pre), ZOOM = { x: -1.0, y: 0.4, w: 14.0, h: 14.0 };   // the 6 o'clock pars plana of the sitting section
  const SIT = { x: -13.0, y: -13.0, w: 37, h: 26 };                         // whole eye, sitting: the needles' hubs clear of the gravity arrow
  const DOWN = { x: -16, y: -21, w: 32, h: 34.6 }, UP = { x: -16, y: -13.6, w: 32, h: 34.6 };   // room for the text on the hole's side
  const hole = st => V => P3(V, P.mhRet(P.geom(st), 0, 0, 1));
  // 1: how the two needles are set up (示意): the gas syringe on the air needle, the fluid needle open over a sterile cup
  const line = (x0, x1, y) => `<path d="M${x0} ${y}H${x1}" stroke="#000" stroke-width="0.6" stroke-linecap="round"/>`;
  const hubR = (x, y, fill) => `<rect x="${x}" y="${y - 1.1}" width="4" height="2.2" rx="0.6" fill="${fill}" stroke="#000" stroke-width="0.35"/>`;
  const syringe = y => line(2, 9, y) + hubR(9, y, '#fff') + `<rect x="13" y="${y - 2.6}" width="15" height="5.2" fill="#fff" stroke="#000" stroke-width="0.45"/><rect x="25.6" y="${y - 2.4}" width="1.3" height="4.8" fill="#000"/><path d="M26.6 ${y}H34M34 ${y - 2.4}V${y + 2.4}" stroke="#000" stroke-width="0.8"/>`;
  const cup = y => line(2, 9, y) + hubR(9, y, '#9a9a9a') + `<path d="M15.4 ${y + 1}c0.8 1.2 1 2 0 2s-0.8 -0.8 0 -2Z" fill="#fff" stroke="#000" stroke-width="0.35"/><path d="M9.6 ${y + 4.4}L11 ${y + 9.4}H20.4L21.8 ${y + 4.4}" fill="none" stroke="#000" stroke-width="0.5"/><path d="M10.3 ${y + 7}H21.1" stroke="#000" stroke-width="0.35"/>`;
  PRINT.sheet({
    type: 'steps', title: '手術步驟圖', sub: '左＝切面（重力朝下）　右＝從前面看左眼；號碼＝跟刀清單',
    sources: ['Chen 2025', 'Sanders 2021', 'Jang 2009'], grid: [3, 3],
    ledger: { '3': '結構', '6': '結構', '9': '結構', '12': '結構' },
    legend: { rows: [], orient: [
      '<b>切面</b>：經 12–6 點；坐著時右＝前。黑箭頭＝重力；白＝氣體，淡色＝液體',
      '<b>外眼</b>：面對病人，左眼 3 點 temporal（T）在右',
      '<b>灰針座＝出液、白針座＝進氣</b>。進氣針畫在 1 點半，切面裡轉到 12 點畫',
      '示意：坐姿、鐘點、針的角度與深度、洞、氣體量',
      '紀錄只寫 30G 針 ×2 與 fluid–air exchange；<b>姿勢、進針位置、分工、氣體種類、終點、頭位：依主刀</b>'] },
    steps: [
      { hd: '左眼 OS 還剩小孔；備 30G 針 ×2', views: [
        { kind: 'psec', hp: 3, state: ST.pre, win: WIN.mac, step: 0.005, draw: all(tag('黃斑：洞泡在液體裡'), lb('殘留小孔', '示意', 'L', -3, 'mh')) },
        { kind: 'none', win: { x: 0, y: 0, w: 1 }, draw: V => T(1.3, 4.4, '進氣：接氣體針筒', { bold: true }) + syringe(10) + T(1.3, 17.6, 'gas 還是 air？問主刀') + T(1.3, 24.6, '出液：接無菌容器', { bold: true }) + cup(29) }] },
      { hd: '姿勢決定低處在哪（依主刀）', views: [
        { kind: 'phead', state: ST.half, win: SIT, draw: all(O, level, tag('坐著：低處＝6 點'), V => P.headIcon(ST.half, V.w - 8.8, 8.6, 7.6), lb('針尖在液體裡', '', 'L', -2, at(OUT, 0))) },
        { kind: 'phead', state: ST.halfSup, win: { x: -17, y: -19, w: 34, h: 34 }, draw: all(O, level, tag('仰躺：低處＝後極'), icon(ST.halfSup), lb('針尖碰到氣體', '', 'L', -2, at(OUT, 0))) }] },
      { hd: '進針：角膜緣後 3.5 mm（文獻）', views: [
        { kind: 'psec', plane: HP, state: ST.pre, win: ZOOM, draw: V => PRINT.dim(wall(V, 6, 0, -1.0), wall(V, 6, 3.5, -1.0)) + lb('3.5 mm', '', 'R', -3, V2 => wall(V2, 6, 1.75, -1.0))(V),
          labels: [['水晶體', 'lens', [8.0, 2.2], { side: 'L' }], ['pars plana', '', V => wall(V, 6, 4.0, 0.75), { side: 'L' }]] },
        { kind: 'pscope', state: ST.pre, win: WIN.front, draw: all(clock, V => sites.map(n => PRINT.dim(wall(V, n.h, 0, 0), wall(V, n.h, 3.5, 0)) + PRINT.dot(wall(V, n.h, 3.5, 0), 0.8)).join(''), lb('3.5 mm', '', 'L', -3, V => wall(V, 6, 3.5, 0))) }] },
      { hd: '低處的針＝出液；針尖留在低處', views: [
        { kind: 'phead', state: ST.pre, win: SIT, draw: all(O, lb('針尖', 'tip', 'L', -2, at(OUT, 0)), lb('不朝水晶體', '', 'L', 4.4, [7.2, -1.5])) },
        { kind: 'pscope', state: ST.pre, win: WIN.front, draw: all(clock, O, lb('出液', '6 點', 'R', -3, at(OUT, 15))) }] },
      { hd: '高處的針＝進氣；看到針尖才打氣', views: [
        { kind: 'phead', state: ST.pre, win: SIT, draw: all(O, A12, V => ring(P3(V, OUT.tip), 1.5, { w: 0.5 }) + ring(P3(V, AIR12.tip), 1.5, { w: 0.5 }), tag('圈＝針尖：都要看到', 'L', -2)) },
        { kind: 'pscope', state: ST.pre, win: WIN.front, draw: all(clock, O, A, lb('進氣', '顳上', 'R', 4.2, at(AIR, 10)), lb('出液', '', 'R', -3, at(OUT, 15))) }] },
      { hd: '慢慢推氣，液面往下降；手摸眼壓', views: [
        { kind: 'phead', state: ST.fill, win: SIT, draw: all(level, O, A12, lb('氣體', 'gas', 'L', 4.4, [-5, -5]), lb('液體', 'fluid', 'L', -2, [-4.5, 5]), V => { const p = V.P([-7, 1.6]), q = V.P([-7, 6.2]); return arw(p, q); }) },
        { kind: 'pscope', state: ST.fill, win: WIN.front, draw: all(clock, O, A, lb('慢慢推', '', 'R', 4.2, at(AIR, 10)), lb('液體滴出', '', 'R', -3, at(OUT, 15)), tag('助手扶針', 'L', -3)) }] },
      { hd: '出液針冒空氣＝換完；拔針、壓針道', views: [
        { kind: 'phead', state: ST.end, win: SIT, draw: all(level, O, A12, V => ring(P3(V, OUT.tip), 1.5, { w: 0.5 }), lb('液面降到針尖', '', 'L', -2, at(OUT, 0))) },
        { kind: 'pscope', state: ST.end, win: WIN.front, draw: all(clock, V => { const a = P3(V, FGX.entry(OUT)), b = P3(V, FGX.entry(AIR)); return seg2(a, [a[0] + 7, a[1] + 5]) + seg2(b, [b[0] + 7, b[1] - 5]); }, tag('棉棒壓住針道'), tag(['查眼壓', '查視力'], 'L', -6.8)) }] },
      { hd: '術後：臉朝下頂住洞，避免仰躺', views: [
        { kind: 'phead', state: ST.down, win: DOWN, draw: all(level, tag(['臉朝下：', '洞在氣體裡']), icon(ST.down), V => ring(hole(ST.down)(V), 1.5)) },
        { kind: 'phead', state: ST.up, win: UP, draw: all(level, tag('仰躺：避免', 'L', -5.8), tag('洞泡在液體裡', 'L', -2), icon(ST.up), V => ring(hole(ST.up)(V), 1.5)) }] },
    ],
  });
}
