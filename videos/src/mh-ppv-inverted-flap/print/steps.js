// 手術步驟圖: one cell per checklist item (numbers = checklist numbers); left = the model's section (mechanism), right = the surgeon's view
// (wide-angle system with the inverter on, or the microscope), the same state (print/video.js ST). Right eye OD, surgeon at 12 (示意).
// Cells 1, 4–7: the macula magnified — the 9–3 section through the foveola (left = 9 o'clock, temporal) and the wide view round the pole.
// Cells 2 and 10: the infusion trocar's tunnel (7:30) and the eye under the microscope. Cell 3 and 8: the whole eye. Cell 9: the 9 o'clock
// periphery. 示意 (spec.md): the hole's size, the peel's radius, the trimmed length, the tear's size, the instruments' and upper trocars'
// places, the PFO amount; when PFO and Amvisc go in and come out is 依主刀 (segments 5-2, 6-1).
{
  const WIDE_N = { x: -21, y: -26, w: 42, h: 52 };                      // whole wide-angle field with room for the clock numbers
  const WIDE_W = { x: -21, y: -22, w: 42, h: 44 };                      // whole wide-angle field, no clock numbers
  const SCOPE = { x: -12.5, y: -10, w: 25, h: 20 };
  const IT = P.troc(P.geom(ST.setup)).find(t => t.inf), PORT_PL = G.planes.across(IT.h, IT.s);   // the infusion port (7:30) and its tunnel plane
  const mac = (st, o = {}) => ({ kind: 'psec', hp: 3, state: st, win: WIN.mac, step: 0.008, ...o });
  const wmac = (st, o = {}) => ({ kind: 'pwide', state: st, win: WIN.wideMac, ...o });
  const sides = all(tag('9 T'), tag('3 N', 'R'));                       // the 9–3 section: left = 9 o'clock (temporal for OD)
  // a 1 mm scale bar bottom right (text 9.5 pt; data-struct scale)
  const bar1 = V => { const x1 = V.w - 2, x0 = x1 - V.k, y = V.h - 2;
    return `<path d="M${x0.toFixed(2)} ${y}H${x1.toFixed(2)}M${x0.toFixed(2)} ${y - 0.8}v1.6M${x1.toFixed(2)} ${y - 0.8}v1.6" stroke="#000" stroke-width="0.5"/>` + PRINT.txt((x0 + x1) / 2, y - 1.2, '1 mm', { pt: 9.5, anchor: 'middle', struct: 'scale' }); };
  const at3 = p => V => P3(V, p);
  const POLE = { x: -7.5, y: -5.25, w: 15, h: 10.5 };                   // wide view round the pole with the disc (OD, inverter on: disc on the left)
  // a point of the air–fluid meniscus on the retina in the fluid–air exchange (the gas level where it meets the wall, 9–3 section)
  const MEN = (() => { const S = P.section({ st: ST.fax, plane: G.planes.meridian(3), win: WIN.eye, noTissue: true }); return G.onPlane(S.plane, ...S.A.gasLineA); })();
  PRINT.sheet({
    type: 'steps', title: '手術步驟圖', sub: '左＝切面（機轉）　右＝術者視角，同一個狀態；號碼＝跟刀清單',
    sources: ['Michalewska 2010', 'Silva 2021', 'Lai 2020'], grid: [3, 4],
    ledger: { '3': '結構', '9': '結構', '12': '結構' },
    legend: { rows: [], orient: [
      '<b>左 切面</b>：放大圖經 9–3 點、穿過 fovea',
      '<b>右 術者視角</b>：inverter 開，下＝12 點、temporal 在右',
      '黑線＝染色的 ILM（含翻起的）；灰色範圍＝染色區',
      '示意：洞大小、剝除範圍、修剪長度、器械、PFO 量'] },
    steps: [
      { hd: '術前：OD 全層黃斑裂孔（大小示意）', views: [                                                              // 1-1
        mac(ST.pre, { draw: all(sides, bar1), labelOpts: { y0: 8 }, labels: [['裂孔', 'MH', 'mh'], ['洞緣', 'cuff', 'cuffR'], ['ILM', '', 'ilmL']] }),
        { kind: 'pwide', state: ST.pre, win: POLE, draw: all(tag('inverter 開'), V => tag('← N', 'L', V.h - 1.6)(V), V => tag('T →', 'R', V.h - 1.6)(V), V => ring(V.A.mh, 1.4, { w: 0.6 })),
          labelOpts: { y0: 5, y1: 21 }, labels: [['裂孔', 'MH', 'mh', { side: 'R' }], ['視盤', 'disc', 'disc', { side: 'L' }]] }] },
      { hd: 'Trocar：23G 三孔，infusion 在 7 點半', views: [                                                           // 2-1
        { kind: 'psec', plane: PORT_PL, state: ST.setup, win: WIN.port, labelOpts: { y0: 6 },
          labels: [['套管', 'cannula', 'troc_it'], ['尖端在玻璃體腔', '', 'cannulaTip_it']] },
        { kind: 'pscope', state: ST.setup, win: SCOPE, draw: tag('顯微鏡'), labelOpts: { y0: 5 },
          labels: [['infusion', '7 點半', 'troc_it'], ['器械', '10 點半', 'troc_st', { side: 'R' }], ['光纖', '1 點半', 'troc_sn', { side: 'L' }]] }] },
      { hd: 'Core vitrectomy → PVD → 環周看周邊', views: [                                                            // 3-1
        { kind: 'psec', hp: 3, state: ST.core, win: WIN.eye, labels: [['水晶體', 'lens', 'lens'], ['後玻璃體', 'hyaloid', 'hyaloid']] },
        { kind: 'pwide', state: ST.core, win: WIDE_W, draw: tag(['inverter', '開']),
          labels: [['vitrector', '', 'inst0'], ['光纖', '', 'inst1']] }] },
      { hd: '染色：ILM 染出來（染劑依院內藥品）', views: [                                                            // 4-1
        mac(ST.stain, { draw: sides, labelOpts: { y0: 8 }, labels: [['染色的 ILM', 'dyed ILM', 'stainR'], ['裂孔', 'MH', 'mh']] }),
        wmac(ST.stain, { draw: tag('黃斑放大'), labels: [['染色範圍', '', 'stain'], ['打染劑', '', 'inst0']] })] },
      { hd: '360° 剝 ILM：約 2 DD，剝到洞緣就停', views: [                                                            // 4-2
        mac(ST.peel, { draw: sides, labelOpts: { y0: 8 }, labels: [['夾起的 ILM', '', 'sheetL'], ['forceps', '', 'inst0'], ['還連著洞緣', '', 'mhR']] }),
        wmac(ST.peel, { draw: tag('黃斑放大'), labels: [['剝除邊界', 'peel border', 'peel'], ['ILM forceps', '', 'inst0']] })] },
      { hd: '修短連在洞緣的 ILM（長度依主刀）', views: [                                                              // 5-1
        mac(ST.trim, { draw: sides, labelOpts: { y0: 8 }, labels: [['修短的 ILM', '', 'sheetTipL'], ['vitrector', '', 'inst0']] }),
        wmac(ST.trim, { draw: tag('黃斑放大'), labels: [['剝完的範圍', '約 2 DD', 'peel'], ['vitrector', '', 'inst0']] })] },
      { hd: '翻過來蓋住洞；PFO 壓住（Amvisc 依主刀）', views: [                                                        // 5-1, 5-2
        mac(ST.pfo, { draw: sides, labelOpts: { y0: 8 }, labels: [['翻過來的 ILM', '', 'sheetL'], ['PFO', '', at3(atMac(1.5, 0, 0.12))]] }),
        wmac(ST.pfo, { draw: tag('黃斑放大'), labels: [['flap 蓋住洞', '', 'sheet'], ['PFO', '', at3(atMac(1.9, 0.8, 0.1))]] })] },
      { hd: 'Fluid–air exchange（PFO 何時吸除依主刀）', views: [                                                       // 6-1
        { kind: 'psec', hp: 3, state: ST.fax, win: WIN.eye, labels: [['空氣', 'air', V => V.P([0, -2])], ['液面', '', 'gasLineA'], ['剩下的液體', '', V => V.P([0, 10.2])]] },
        { kind: 'pwide', state: ST.fax, win: WIDE_W, draw: tag(['inverter', '開']), labels: [['液面', '示意', at3(MEN), { side: 'L' }], ['flap', '', 'mh', { side: 'R' }]] }] },
      { hd: '空氣下 endolaser：9 點裂孔周圍 focal', views: [                                                          // 6-2
        { kind: 'psec', hp: 9, state: ST.laser, win: { x: 4, y: -9, w: 12 }, labels: [['小裂孔', '9 點', 'tearMid'], ['雷射光纖', '', 'inst0']] },
        { kind: 'pwide', state: ST.laser, win: WIDE_W, draw: tag(['inverter 開', '看向 9 點']),
          labels: [['9 點裂孔', '', 'tear'], ['雷射光纖', '1 點半', 'inst0']] }] },
      { hd: '留 room air；拔 trocar、每個傷口查漏', views: [                                                           // 7-1
        { kind: 'psec', plane: PORT_PL, state: ST.closed, win: WIN.port, labelOpts: { y0: 6 }, labels: [['隧道合起來', '', 'troc_it']] },
        { kind: 'pscope', state: ST.closed, win: { x: -13, y: -10.5, w: 26, h: 21 },
          draw: all(tag('顯微鏡'), V => ['it', 'st', 'sn'].map(id => ring(V.A['cj_' + id] || V.A['troc_' + id], 1.5, { w: 0.5, dash: '0.8 0.6' })).join('')) }] },
    ],
  });
}
