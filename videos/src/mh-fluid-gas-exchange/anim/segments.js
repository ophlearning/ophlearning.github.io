// ============================================================================
// Fluid–gas exchange with two 30G needles for a small residual macular hole after vitrectomy — text of every segment (first version
// 2026-12-22: written before the three printable sheets so that every number on them has a checked source). Every number comes from
// lit-notes.md or is marked 病例 / 結構 / 示意 / 院內常規; check.js holds the ledger.
// Case (spec.md「病例情境」, de-identified operation record): OS; full-thickness macular hole, earlier 23G PPV with fluid–gas exchange, the hole
// became smaller but a small hole is left; phakic; an ERM is also noted; topical; 30G needle ×2; the record's title says fluid–GAS exchange, the
// step says fluid–AIR exchange. Not in the record, so 依主刀 or 示意: the gas and its concentration, where the needles go in, which one lets air
// in, the position, the end point, how the pressure was checked, the head position afterwards.
// ============================================================================
const VIDEO = {
  name: '黃斑裂孔術後的 fluid–gas exchange：兩支 30G 針',
  title: ['黃斑裂孔術後，還剩一個小孔', 'Fluid–gas exchange：兩支 30G 針'],
  subtitle: '一支進氣、一支出液：低處放液體，高處放氣體',
  line: '左眼 OS，玻璃體已切除、有晶體，topical',
  note: ['左眼示意動畫，不是手術錄影；比例不精確。', '姿勢、進針位置、氣體種類與終點：紀錄沒寫，依主刀。'],
};
const CHAPTERS = ['片頭', '為什麼再換一次氣', '準備', '放兩支針', '換氣與收尾', '術後', '參考文獻'];

const SEGS = [
// ---------------------------------------------------------------- 片頭
{ id: 'title', ch: 0, layout: 'title', lead: 1.2,
  lines: ['左眼的黃斑裂孔先前開過刀，還剩一個小孔。\n這支影片預習 fluid–gas exchange。',
          '用兩支 30G 針：一支讓氣體進去，一支讓液體出來。',
          '紀錄沒寫的細節，依主刀當天的做法。'] },

// ---------------------------------------------------------------- 1 為什麼再換一次氣
{ id: 'c1', chapterCard: 1 },
{ id: '1-1', ch: 1, title: '還剩一個小孔', layout: 'dual',
  lines: ['左眼 OS，先前做過 23G vitrectomy；水晶體還在。',
          '之後洞變小了，但還沒關；\n視力從 0.1 進步到 0.32。',
          '現在洞泡在液體裡。再放一次氣體，用表面張力蓋住洞口；\n洞保持乾的，細胞才好長過去補起來。'],
  keys: [[0, '<b>左眼 OS</b>、玻璃體已切除、<b>有晶體</b>。'],
         [1, '洞變小、還沒關；視力 <b>0.1 → 0.32</b>。'],
         [2, '氣體<b>蓋住洞口、擋住液體</b>。']],
  src: [[2, 'Vaziri 2016；Wu 2023']] },
{ id: '1-2', ch: 1, title: '再換一次氣，有多少機會', layout: 'dual',
  lines: ['開過刀、洞還沒關，可以點麻藥、在門診只換氣：\n36 眼的系列，89% 關閉。',
          '沒關的，洞都大於 1000 µm；\n洞已經變小，是比較有利的條件。',
          '但那篇用的是長效氣體；另一篇建議選看不到 ERM 的病人。\n本例有 ERM，要問主刀。'],
  keys: [[0, '門診換氣：<b>89%</b> 關閉（36 眼）；較早的 23 眼 74%。\n再開刀的統合分析：78%。'],
         [1, '沒關的：洞都 <b>> 1000 µm</b>。'],
         [2, '本例<b>有 ERM</b> → 問主刀。']],
  src: [[0, 'Rao 2013；Johnson 1997；Reid 2020'], [1, 'Rao 2013'], [2, 'Rao 2013；Ohana 1998']] },

// ---------------------------------------------------------------- 2 準備
{ id: 'c2', chapterCard: 2 },
{ id: '2-1', ch: 2, title: '先問：gas 還是 air？', layout: 'dual',
  lines: ['紀錄的標題寫 gas，步驟寫 air；用哪一種，先問主刀。',
          '空氣約 2–5 天吸收，長效氣體約 2–6 週，\n而且要先調成不膨脹的濃度。',
          '備好兩支 30G 針、裝過濾空氣的針筒、\n接液體的無菌容器，還有棉棒。'],
  keys: [[0, '紀錄兩個字都有：<b>gas？air？</b> → 先問主刀。'],
         [1, '空氣 <b>2–5 天</b>；長效氣體 <b>2–6 週</b>。\n不膨脹濃度：<b>20% SF6、14% C3F8</b>。'],
         [2, '<b>30G 針 ×2</b>、過濾空氣、接液容器、棉棒。\n主刀專用器械：和刀房確認。']],
  src: [[1, 'Chen 2025；Vaziri 2016'], [2, 'Chen 2025；Sanders 2021；Jang 2009']] },
{ id: '2-2', ch: 2, title: '姿勢決定液體在哪裡', layout: 'dual',
  lines: ['點麻藥、消毒、鋪單。氣體往高處浮，液體往低處沉：\n出液的針放低處，進氣的針放高處。',
          '坐著，最低的是 6 點；\n側躺、顳側朝下，最低的是左眼的 3 點。',
          '頭擺正仰躺，最低的是後極：\n針尖會先碰到氣體，後面的液體出不來。',
          '這台的姿勢紀錄沒寫，畫面用坐姿示範。'],
  keys: [[0, '<b>低處出液、高處進氣</b>。'],
         [1, '坐著：低處＝<b>6 點</b>；顳側朝下：低處＝<b>3 點</b>（OS）。'],
         [2, '頭擺正仰躺：低處＝<b>後極</b>，針尖先碰到氣體。']],
  src: [[0, 'Sanders 2021'], [1, 'Chen 2025；Jang 2009']] },

// ---------------------------------------------------------------- 3 放兩支針
{ id: 'c3', chapterCard: 3 },
{ id: '3-1', ch: 3, title: '有晶體：角膜緣後 3.5 mm', layout: 'dual',
  lines: ['從 pars plana 進針：太前面碰到水晶體，太後面碰到視網膜。',
          '三篇兩針法都量角膜緣後 3.5 mm；\n這台量幾 mm，依主刀。'],
  keys: [[0, '從 <b>pars plana</b> 進針。\nOra：顳側 7.6、鼻側 7.0 mm（華人）。'],
         [1, '角膜緣後 <b>3.5 mm</b>；其中一篇：沒有晶體 3.0 mm。']],
  src: [[0, 'Li 2025'], [1, 'Chen 2025；Sanders 2021；Jang 2009']] },
{ id: '3-2', ch: 3, title: '低處出液，高處進氣', layout: 'dual',
  lines: ['低處那支出液，坐著就是 6 點。\n針往眼球後方走，不朝水晶體；針尖留在低處。',
          '高處那支進氣，例如顳上方，左眼約 1 點半。\n先放哪一支，依主刀。',
          '兩支針尖都看到在玻璃體腔裡，才開始打氣；\n不然氣體可能跑到視網膜下或 suprachoroidal space。'],
  keys: [[0, '<b>出液</b>：低處（坐著 6 點）；針尖留在低處。'],
         [1, '<b>進氣</b>：高處，例如顳上（約 1 點半，示意）。'],
         [2, '<b>看到針尖在玻璃體腔</b>，才打氣。']],
  src: [[0, 'Chen 2025；Sanders 2021'], [1, 'Chen 2025；Sanders 2021'], [2, 'Jang 2009']] },

// ---------------------------------------------------------------- 4 換氣與收尾
{ id: 'c4', chapterCard: 4 },
{ id: '4-1', ch: 4, title: '慢慢推氣，手摸眼壓', layout: 'dual',
  lines: ['進氣針慢慢推，液體從低處的針流出來，液面往下降。',
          '推太快眼壓高，流太快眼球軟：\n全程用手指摸眼球。',
          '一個人兩手各拿一支，不容易拿穩；\n助手可以幫忙扶針、接液體。'],
  keys: [[0, '<b>慢慢推氣</b>，液體從低處流出。\n一篇的速度：每分鐘 <b>≤ 60 滴</b>。'],
         [1, '全程<b>手指摸眼壓</b>。'],
         [2, '助手：<b>扶針、接液體</b>。']],
  src: [[0, 'Chen 2025；Sanders 2021'], [1, 'Sanders 2021'], [2, 'Sanders 2021']] },
{ id: '4-2', ch: 4, title: '出液針冒空氣，就是換完', layout: 'dual',
  lines: ['液面降到出液針的針尖，針裡開始出空氣：換完了。\n針尖越低，換得越乾淨。',
          '拔針的順序依主刀；拔掉後用棉棒壓住針道，避免漏氣。',
          '確認眼壓，也確認病人至少看得到手動。',
          '最後點 Cravit、Atropine 1%、Tobradex 藥膏，紗布包眼。'],
  keys: [[0, '終點：<b>出液針冒空氣</b>。'],
         [1, '拔針後<b>棉棒壓住針道</b>。'],
         [2, '查<b>眼壓</b>、視力<b>至少手動</b>；一篇在 10 分鐘後再量。'],
         [3, 'Cravit、Atropine 1%、Tobradex；2×2 紗布。']],
  src: [[0, 'Chen 2025；Sanders 2021'], [1, 'Jang 2009'], [2, 'Chen 2025；Sanders 2021']] },

// ---------------------------------------------------------------- 5 術後
{ id: 'c5', chapterCard: 5 },
{ id: '5-1', ch: 5, title: '頭位：讓氣體頂住洞', layout: 'dual',
  lines: ['臉朝下，氣體浮到後極，正好頂住黃斑的洞。',
          '仰躺，洞又泡回液體裡，氣體還貼著水晶體：要避免。',
          '趴幾天依主刀：用空氣的一篇 3–5 天，\n用長效氣體的一篇 2 週。'],
  keys: [[0, '<b>臉朝下</b>：氣體頂住洞。'],
         [1, '有氣體時<b>避免仰躺</b>。'],
         [2, '天數<b>依主刀</b>：文獻 3–5 天到 2 週。\n初次手術：趴的 RR 1.05，證據確定性低。']],
  src: [[1, 'Kanclerz 2018'], [2, 'Chen 2025；Wu 2023；Cundy 2023']] },
{ id: '5-2', ch: 5, title: '術後要注意什麼', layout: 'dual',
  lines: ['打氣後眼壓會升高：一個系列 43% 曾超過 25 mmHg，\n多半在 24 小時內。',
          '有晶體的眼，兩針法的 14 眼裡有 6 眼白內障加重；\n也有 endophthalmitis 和 RD 的報告。',
          '氣體完全吸收前，不搭飛機；\n要全身麻醉，先說眼內有氣體，不能用笑氣。',
          '眼睛痛、變紅、視力變差，馬上回來。'],
  keys: [[0, '眼壓 > 25 mmHg：<b>43%</b>，其中 88% 在 24 小時內。'],
         [1, '有晶體：14 眼中 <b>6 眼白內障加重</b>。'],
         [2, '氣體吸收前：<b>不搭飛機、不用笑氣</b>。'],
         [3, '<b>痛、紅、視力變差</b> → 馬上回來。']],
  src: [[0, 'Chen 1997'], [1, 'Jang 2009；Rao 2013'], [2, 'Houston 2012；Hart 2002']] },

{ id: 'c6', chapterCard: 6 },
{ id: 'refs', ch: 6, title: '參考文獻', layout: 'refs', dur: 24, lines: [] },
];

// Reference list (rendered on the last card), in order of first use; PMID, DOI and what was read in lit-notes.md.
const REFS = [
  'Vaziri K, et al. Tamponade in the surgical management of retinal detachment. Clin Ophthalmol 2016;10:471-6.',
  'Wu TT, Peng KL. Treatment of persistent flap closure with fluid gas exchange after inverted internal limiting membrane flap technique for idiopathic macular hole. Medicine (Baltimore) 2023;102(44):e35809.',
  'Rao X, Wang NK, Chen YP, Hwang YS, Chuang LH, Liu IC, et al. Outcomes of outpatient fluid-gas exchange for open macular hole after vitrectomy. Am J Ophthalmol 2013;156(2):326-333.e1.',
  'Johnson RN, McDonald HR, Schatz H, Ai E. Outpatient postoperative fluid-gas exchange after early failed vitrectomy surgery for macular hole. Ophthalmology 1997;104(12):2009-13.',
  'Reid GA, McDonagh N, Wright DM, Yek JTO, Essex RW, Lois N. First failed macular hole surgery or reopening of a previously closed hole: do we gain by reoperating? A systematic review and meta-analysis. Retina 2020;40(1):1-15.',
  'Ohana E, Blumenkranz MS. Treatment of reopened macular hole after vitrectomy by laser and outpatient fluid-gas exchange. Ophthalmology 1998;105(8):1398-403.',
  'Chen J, Mai S, Wang Y, Yu Y, Tian M, Yu X. Modified two-needle technique of air/fluid exchange for in-office treatment of unhealed macular hole. Int J Retina Vitreous 2025;11(1):77.',
  'Sanders RN, Uwaydat SH. Simultaneous injection-aspiration technique of air/fluid exchange for in-office treatment of post-operative vitreous cavity hemorrhage. Int J Retina Vitreous 2021;7(1):12.',
  'Jang JH, Kim YC, Kim KS. The efficacy of fluid-gas exchange for the treatment of postvitrectomy retinal detachment. Korean J Ophthalmol 2009;23(4):253-8.',
  'Li JX, et al. Customized sclerotomy improves macular access in Chinese eyes with axial length ≥ 28 mm. BMC Ophthalmol 2025;25(1):686.',
  'Kanclerz P, Grzybowski A. Complications associated with the use of expandable gases in vitrectomy. J Ophthalmol 2018;2018:8606494.',
  'Cundy O, Lange CA, Bunce C, Bainbridge JW, Solebo AL. Face-down positioning or posturing after macular hole surgery. Cochrane Database Syst Rev 2023;11(11):CD008228.',
  'Chen PP, Thompson JT. Risk factors for elevated intraocular pressure after the use of intraocular gases in vitreoretinal surgery. Ophthalmic Surg Lasers 1997;28(1):37-42.',
  'Houston S, et al. Commercial air travel after intraocular gas injection. Aviat Space Environ Med 2012;83(8):809-10.',
  'Hart RH, et al. Loss of vision caused by expansion of intraocular perfluoropropane (C3F8) gas during nitrous oxide anesthesia. Am J Ophthalmol 2002;134(5):761-3.',
];

if (typeof module !== 'undefined') module.exports = { VIDEO, SEGS, CHAPTERS, REFS };
