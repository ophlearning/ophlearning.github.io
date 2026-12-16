// 跟刀清單: the operation record's steps in order (病例: spec.md「病例情境」), with what to watch for; each number is in the video's ledger
// (check.js) or this sheet's ledger, each source in the footer. Numbers = steps.js. What the record does not say (where the surgeon sits, the
// upper ports, when PFO and Amvisc go in and out, how the flap is trimmed, the laser settings, head position) is 依主刀 / 示意 / 院內常規.
PRINT.sheet({
  type: 'checklist', title: '跟刀清單', sub: '跟刀前看一次；號碼＝手術步驟圖的號碼；細節依主刀',
  sources: ['Ghoraba 2023', 'Duker 2021', 'Nakano 2011', 'Yu 2021', 'Giannuzzi 2026', 'Silva 2021', 'Lai 2020', 'Cheng 2001'],
  ledger: {},
  items: [
    { sec: '術前', act: '<b>右眼 OD</b> 全層黃斑裂孔；高度近視（> −6 D）、<b>有晶體</b>；retrobulbar、povidone-iodine',
      note: '洞大小 [ ] µm（OCT 最窄處；> 400 µm＝large）' },
    { sec: '架設', act: '<b>23G</b> 三孔：<b>infusion 在 inferotemporal（7 點半）</b>；器械 10 點半、光纖 1 點半（示意）',
      note: '有晶體：角膜緣後 4 mm；開 infusion 前<b>看到套管尖端</b>' },
    { sec: '術中', act: 'Core vitrectomy → <b>PVD</b> → <b>環周看周邊</b>',
      note: '23G 醫源性周邊裂孔 1.1–6.6%；本例 <b>9 點</b>小裂孔' },
    { act: '<b>染色</b>：紀錄寫 VIEW（成分依院內藥品），打完洗掉',
      note: '以 BBG 為例：0.025%、接觸 < 60 秒' },
    { act: '<b>ILM forceps</b> 360° 剝 ILM，約 2 DD（轉述）',
      note: '<b>剝到洞緣就停</b>：一圈 ILM 連在洞緣' },
    { act: '連在洞緣的 ILM <b>修短</b>',
      note: '器械與長度依主刀；不要整圈切斷' },
    { act: '一片片<b>翻過來蓋住洞</b>；<b>PFO</b>（加 <b>Amvisc</b>）壓住 flap',
      note: 'PFO、Amvisc 打在哪、何時吸掉：依主刀' },
    { act: '<b>Fluid–air exchange</b>：空氣進、液體與 PFO 吸出',
      note: '換空氣時 flap 移位約 14%（轉述）→ 看 flap 還在洞上' },
    { act: '空氣下 <b>endolaser</b>：<b>9 點</b>裂孔周圍 focal',
      note: '參數依院內常規；有晶體：器械不碰水晶體' },
    { sec: '收尾與術後', act: '留 <b>room air</b>；拔三個 trocar、查漏；Cravit、Atropine 1%、Tobradex 藥膏、2×2 紗布',
      note: '頭位天數依醫囑；有晶體：白內障 2 年 100% 進展' },
  ],
});
