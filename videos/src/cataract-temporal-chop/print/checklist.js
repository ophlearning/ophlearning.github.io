// 跟刀清單: the case of the OP note (spec.md 病例情境) in surgical order; the chop and the sutureless closure in detail, the steps the cataract
// series ①–③ teaches in one line each. Numbers = the step numbers of steps.js.
PRINT.sheet({
  type: 'checklist', title: '跟刀清單', sub: '跟刀前看一次；號碼＝手術步驟圖的號碼', split: 4,
  ledger: { '360': '結構' },
  sources: ['Vasavada 2005', 'Ifantides 2020', 'Hollick 1999', 'Lohmror 2021', 'ESCRS 2007'],
  items: [
    { sec: '術前', act: '核對 <b>OS</b>、<b>ZCB00 +18.5 D</b>（非 toric）；<b>topical</b>；坐 <b>temporal（3 點）</b>。備：張眼器、15° 刀、2.65 keratome、撕囊鉗、cannula、<b>chopper</b>、植入器',
      note: 'Chopper、主刀專用器械：和刀房確認' },
    { sec: '切口', act: '<b>15° 刀</b> side port（左手側）→ <b>2.65 mm keratome</b>，<b>2-plane</b> clear corneal → <b>AmVisc</b>',
      note: '切口旁水腫：三平面 37.5%、兩平面 10%（Vasavada 2005）' },
    { sec: 'CCC 與 hydrodissection（詳見系列 ①②）', act: '撕囊鉗 <b>CCC 5.0–5.5 mm</b> → <b>hydrodissection</b> → 推核，確認<b>轉得動</b>',
      note: '轉不動就先不 chop（Ifantides 2020）' },
    { sec: 'Phaco chop', act: '吸掉表層皮質 → phaco <b>埋進核</b> → <b>停超音波、腳踏 2 段</b>，用 vacuum <b>咬住</b>',
      note: '沒咬住就裂不開（Ifantides 2020）' },
    { act: '<b>Horizontal</b>：chopper 走<b>前囊底下</b>勾 equator → 往 phaco 拉；<b>Vertical</b>：在<b>撕囊口裡</b>往下插',
      note: '院內主要是 horizontal chopper（平頭、圓頭）；紀錄沒寫這台用哪一種，依主刀' },
    { act: '兩支<b>往左右分</b> → <b>轉 90°</b> 再 chop → 核塊<b>拉到中央</b>再乳化',
      note: '裂不開：chopper 太淺就放深，沒咬住就重新埋；不硬推（Ifantides 2020）' },
    { sec: 'IOL 與關閉', act: '<b>I/A＋polish</b>、後囊完整 → 重撐前房 → <b>ZCB00 in the bag</b>、置中 → 吸掉 OVD',
      note: 'CCC 360° 蓋住 optic（Hollick 1999）' },
    { act: '<b>不縫</b>：切口兩側 <b>hydration</b> → <b>壓後唇測漏</b>（依主刀）→ 前房 <b>cefuroxime 1 mg/0.1 mL</b> → Tobradex、紗布、眼罩',
      note: '傳統 hydration，壓後唇 63% 漏（Lohmror 2021）；會漏就補打' },
  ],
});
