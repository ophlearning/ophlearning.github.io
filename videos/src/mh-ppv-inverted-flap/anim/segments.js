// ============================================================================
// Macular hole in a highly myopic, phakic right eye: 23G PPV + 360° inverted ILM flap + room air — text of every segment (first version
// 2026-12-16: narration draft only, written before the three printable sheets so that every number on them has a checked source; the drawing
// and timeline come when the video is made). Every number comes from lit-notes.md (PubMed-verified) or is marked 病例 / 結構 / 示意 / 院內常規;
// check.js holds the ledger.
// Case (the operation record the site owner pasted 2026-12-16, de-identified in spec.md「病例情境」): OD, high myopia (> −6 D), phakic, no
// epiretinal proliferation; retrobulbar; 23G three ports, infusion inferotemporal; 360° inverted ILM flap, dye "VIEW", Amvisc and PFO;
// fluid–air exchange; focal endolaser round a small peripheral tear at 9 o'clock; room air. What the record does not say (where the surgeon
// sits, the other two ports, when PFO and Amvisc go in and come out, the laser settings, the hole's size) is 依主刀 or 示意.
// ============================================================================
const VIDEO = {
  name: '黃斑裂孔的 23G PPV＋360° inverted ILM flap＋空氣',
  title: ['高度近視的黃斑裂孔', '23G PPV＋360° inverted ILM flap'],
  subtitle: '看懂每一步：剝、留、翻、壓、換空氣',
  line: '右眼 OD，高度近視、有晶體，最後留空氣',
  note: ['右眼示意動畫，不是手術錄影；比例不精確。', '染劑、PFO 與 Amvisc 的用法、雷射參數，依主刀決定與院內常規。'],
};
const CHAPTERS = ['片頭', '這個洞與計畫', '架設', '玻璃體與周邊', '染色與 360° 剝 ILM', '修剪、翻蓋、壓住', '換空氣與雷射', '收尾與術後', '參考文獻'];

const SEGS = [
// ---------------------------------------------------------------- 片頭
{ id: 'title', ch: 0, layout: 'title', lead: 1.2,
  lines: ['這支影片預習一台右眼的黃斑裂孔手術：\n23G PPV，加上 360° inverted ILM flap。',
          '病人高度近視、水晶體還在，\n最後在眼內留空氣。',
          '步驟細節，以主刀當天的做法為準。'] },

// ---------------------------------------------------------------- 1 這個洞與計畫
{ id: 'c1', chapterCard: 1 },
{ id: '1-1', ch: 1, title: '這個洞', layout: 'dual',
  lines: ['右眼 OD 的全層黃斑裂孔；屈光度超過 −6 D 的高度近視，\n水晶體還在，黃斑前沒有增生膜。',
          '全層裂孔是 fovea 中央的視網膜從 ILM 到 RPE 整層斷開；\n國際分類依 OCT 量的洞大小分組。',
          'Cochrane 的定義：洞最窄處的寬度大於 400 µm，叫 large macular hole。',
          '高度近視的洞：眼軸超過 30 mm、\n有 posterior staphyloma 的，術後視力較差。'],
  keys: [[0, '<b>OD</b>、高度近視（> −6 D）、<b>有晶體</b>、沒有增生膜。'],
         [2, 'Large MH：最窄處 <b>> 400 µm</b>（OCT）。'],
         [3, '眼軸 > 30 mm、staphyloma → 視力預後較差。']],
  src: [[1, 'Duker 2013'], [2, 'Ghoraba 2023'], [3, 'Alkabes 2014']] },
{ id: '1-2', ch: 1, title: '為什麼翻一片 ILM 蓋上去', layout: 'dual',
  lines: ['Inverted ILM flap 是 Michalewska 在 2010 年提出的：\n剝 ILM 時留一圈連在洞緣，再翻過來蓋住洞。',
          '她的隨機試驗只收大於 400 µm 的洞：\nflap 組閉合 98%，標準三孔 PPV 加空氣的對照組 88%。',
          '高度近視、沒有 RD 的洞，統合分析裡\nflap 閉合的相對風險是只剝 ILM 的 1.35 倍。',
          '但這類單一研究的樣本都小，差距不一定顯著。'],
  keys: [[0, '留一圈 ILM 連在洞緣，<b>翻過來蓋住洞</b>。'],
         [1, '> 400 µm：閉合 <b>98% vs 88%</b>。'],
         [2, '近視、沒有 RD：RR <b>1.35</b>。']],
  src: [[0, 'Michalewska 2010'], [1, 'Michalewska 2010'], [2, 'Marques 2020'], [3, 'Bové Álvarez 2020']] },

// ---------------------------------------------------------------- 2 架設
{ id: 'c2', chapterCard: 2 },
{ id: '2-1', ch: 2, title: '麻醉、消毒、三個 trocar', layout: 'dual',
  lines: ['Retrobulbar 麻醉，povidone-iodine 消毒、鋪單、上開瞼器。',
          '23G 無縫線三孔：infusion 放在 inferotemporal，\n右眼是 7 點半。',
          '另外兩孔在上方，給器械和光纖；術者坐 12 點時，\n常是 10 點半與 1 點半，位置依主刀決定。',
          '有水晶體的眼，屍眼研究把 trocar 放在角膜緣後 4 mm。',
          'Infusion 打開之前，先看到套管尖端在玻璃體腔；\n手術中也要不時再確認。'],
  keys: [[1, '23G 三孔；<b>infusion 在 inferotemporal</b>（OD 7 點半）。'],
         [3, '有晶體：角膜緣後 <b>4 mm</b>。'],
         [4, '開 infusion 前：<b>看到套管尖端</b>在玻璃體腔。']],
  src: [[3, 'Duker 2021'], [4, 'Treviño-Herrera 2023']] },

// ---------------------------------------------------------------- 3 玻璃體與周邊
{ id: 'c3', chapterCard: 3 },
{ id: '3-1', ch: 3, title: 'Core vitrectomy、PVD、看周邊', layout: 'dual',
  lines: ['先切中央的玻璃體，再把後玻璃體從視網膜上分開，\n做出 PVD。',
          '做 PVD、切周邊玻璃體，都可能扯出周邊裂孔：\n23G 做 MH 或 ERM，醫源性裂孔 1.1%，20G 是 8.5%。',
          '23G 做 stage 3–4 的 MH，一個系列是 6.6%：\n一半在上方，一半是做 PVD 時扯出來的。',
          '所以切完要環周看一圈周邊；\n有裂孔或 lattice，就打雷射。',
          '這台在 9 點的周邊，找到一個小裂孔。'],
  keys: [[0, 'Core vitrectomy → <b>PVD</b>。'],
         [1, '23G 醫源性周邊裂孔 <b>1.1%</b>（20G 8.5%）；stage 3–4 MH 系列 <b>6.6%</b>。'],
         [3, '<b>環周看周邊</b>：有裂孔或 lattice → 雷射。'],
         [4, '本例：<b>9 點</b>周邊小裂孔。']],
  src: [[1, 'Nakano 2011'], [2, 'Yu 2021'], [3, 'Lai 2020']] },

// ---------------------------------------------------------------- 4 染色與 360° 剝 ILM
{ id: 'c4', chapterCard: 4 },
{ id: '4-1', ch: 4, title: '先把 ILM 染出來', layout: 'dual',
  lines: ['ILM 是視網膜最內面透明的基底膜，很薄：\nfovea 0.5–2.0 µm，旁邊 2.0–3.0 µm。',
          '看不見就剝不乾淨，所以先染色。\n這台紀錄寫的染劑是 VIEW，成分依院內藥品。',
          '以 BBG 為例：臨床濃度 0.025%，\n建議接觸不到 60 秒，打進去後馬上洗掉。',
          '染劑在裸露的視網膜上停越久越毒；\n重複染色要盡量少。'],
  keys: [[0, 'ILM：fovea <b>0.5–2.0 µm</b>，旁邊 2.0–3.0 µm。'],
         [1, '染劑：紀錄寫 <b>VIEW</b>（成分依院內藥品）。'],
         [2, 'BBG <b>0.025%</b>、接觸 <b>< 60 秒</b>、馬上洗掉。']],
  src: [[0, 'Giannuzzi 2026'], [2, 'Giannuzzi 2026'], [3, 'Giannuzzi 2026']] },
{ id: '4-2', ch: 4, title: '360° 剝 ILM，留一圈連在洞緣', layout: 'dual',
  lines: ['ILM forceps 在洞外夾起染成藍色的 ILM，\n繞著洞剝一整圈。',
          '原始技術的轉述：繞著洞剝約 2 DD 的範圍。',
          '和一般剝 ILM 不同的地方：剝到洞緣就停，\n讓一圈 ILM 還連在洞的邊上。',
          '剝 ILM 的地方，OCT 上可能出現神經纖維層的小凹陷，叫 DONFL；\n只剝顳側的 temporal flap，凹陷較少。'],
  keys: [[1, '剝的範圍：約 <b>2 DD</b>（轉述）。'],
         [2, '<b>不剝到洞緣</b>：一圈 ILM 連在洞的邊上。'],
         [3, 'DONFL：temporal flap 較少。']],
  src: [[1, 'Silva 2021'], [3, 'Michalewska 2015']] },

// ---------------------------------------------------------------- 5 修剪、翻蓋、壓住
{ id: 'c5', chapterCard: 5 },
{ id: '5-1', ch: 5, title: '修短、翻過來蓋住洞', layout: 'dual',
  lines: ['連在洞緣的那圈 ILM 先修短；\n修短的長度和方法，依主刀。',
          '再一片一片翻過來，讓原本朝向玻璃體的那面朝下，\n蓋在洞上。',
          '同一個團隊的追蹤：約 14–16% 的洞是只靠這層 ILM 封住，\n叫 flap closure；這組洞較大，術後視力較差。',
          '失敗、要再開刀的眼，常看到 flap 翻回原位，\n沒有蓋在洞上。'],
  keys: [[1, '<b>翻過來</b>蓋在洞上。'],
         [2, 'Flap closure：約 <b>14–16%</b>，洞較大。'],
         [3, '失敗常見：flap <b>翻回原位</b>。']],
  src: [[2, 'Bonińska 2018'], [3, 'Michalewska 2018']] },
{ id: '5-2', ch: 5, title: 'PFO 與 Amvisc：壓住 flap', layout: 'dual',
  lines: ['翻好的 flap 很輕，換空氣時容易被吹走或翻回去：\n原始文章約 14% 的 flap 在氣液交換時移位（轉述）。',
          '這台用 PFO 和 Amvisc 幫忙：\nPFO 比水重，沉在後極，把 flap 壓平。',
          'SPOT 做法（Lai 等人）：在 PFO 底下、flap 上面打 0.05–0.1 mL 的 OVD，\nPFO 在液體狀態下完全吸掉，才做氣液交換。',
          '這台 Amvisc 打在哪、PFO 何時吸掉，依主刀；\n綜論說這些輔助材料的效用還沒完全確立。'],
  keys: [[0, '換空氣時 flap 移位：約 <b>14%</b>（轉述）。'],
         [1, '<b>PFO</b> 沉在後極壓住 flap。'],
         [2, 'SPOT：PFO 下打 <b>0.05–0.1 mL</b> OVD；<b>PFO 吸乾淨才換空氣</b>。']],
  src: [[0, 'Lai 2020'], [1, 'Lai 2020'], [2, 'Lai 2020'], [3, 'Silva 2021']] },

// ---------------------------------------------------------------- 6 換空氣與雷射
{ id: 'c6', chapterCard: 6 },
{ id: '6-1', ch: 6, title: '氣液交換', layout: 'dual',
  lines: ['Fluid–air exchange：空氣從 infusion 進來，\n液體從後極吸出去。',
          'PFO 在這之前或這時吸乾淨；\n吸的位置與順序，依主刀。'],
  keys: [[0, '<b>Fluid–air exchange</b>：空氣進、液體出。'],
         [1, 'PFO <b>吸乾淨</b>；順序依主刀。']] },
{ id: '6-2', ch: 6, title: '9 點裂孔：空氣下打雷射', layout: 'dual',
  lines: ['9 點周邊的小裂孔，在空氣下用 endolaser，\n沿著裂孔周圍打一圈 focal laser。',
          '雷射參數依院內常規。',
          '有晶體的眼，光纖和雷射頭伸到周邊時，\n要小心不碰到水晶體後面。'],
  keys: [[0, '<b>9 點</b>裂孔：周圍一圈 <b>focal endolaser</b>（空氣下）。'],
         [2, '伸到周邊：<b>不碰水晶體</b>。']],
  src: [[2, 'Duker 2021']] },

// ---------------------------------------------------------------- 7 收尾與術後
{ id: 'c7', chapterCard: 7 },
{ id: '7-1', ch: 7, title: '留空氣、拔 trocar', layout: 'dual',
  lines: ['這台最後留 room air，不用長效氣體。',
          'Idiopathic MH 剝 ILM 後，room air 和 20% SF6 的首次閉合相近：\n92.3% 對 90.1%；趴的天數 3.83 對 7.44 天。',
          '但統合分析的證據確定性很低，\n大於 520 µm 的分層資料偏向長效氣體。',
          '拔掉三個 trocar、確認傷口不漏；\n術後點 Cravit、Atropine 1%、Tobradex 藥膏，2×2 紗布包。'],
  keys: [[0, 'Tamponade：<b>room air</b>。'],
         [1, 'Air vs 20% SF6：<b>92.3% vs 90.1%</b>（idiopathic）。'],
         [3, 'Cravit、Atropine 1%、Tobradex；<b>2×2 紗布</b>。']],
  src: [[1, 'Hasegawa 2009'], [2, 'Al-Burak 2026']] },
{ id: '7-2', ch: 7, title: '術後：頭位與白內障', layout: 'dual',
  lines: ['臉朝下的頭位：Cochrane 8 個 RCT，閉合的相對風險 1.05，\n證據確定性低；天數依主刀醫囑。',
          '有晶體眼做完 vitrectomy，nuclear sclerosis 幾乎都會進展：\n2 年 100%。',
          '有用氣體的眼，進展比沒用的多約 60%。',
          '合併 foveoschisis 的高度近視洞，較常關不起來，\n之後也可能 RD。'],
  keys: [[0, 'Face-down：RR <b>1.05</b>，證據確定性低；天數依醫囑。'],
         [1, '有晶體：nuclear sclerosis <b>2 年 100%</b> 進展。'],
         [3, '合併 foveoschisis：較常不閉合、可能 RD。']],
  src: [[0, 'Cundy 2023'], [1, 'Cheng 2001'], [2, 'Thompson 2004'], [3, 'Alkabes 2014']] },

{ id: 'c8', chapterCard: 8 },
{ id: 'refs', ch: 8, title: '參考文獻', layout: 'refs', dur: 30, lines: [] },
];

// Reference list (rendered on the last card), in order of first use; full details and what was read in lit-notes.md. Duker 2021 and
// Treviño-Herrera 2023 are the rrd-ppv-c3f8 video's (its lit-notes.md).
const REFS = [
  'Duker JS, Kaiser PK, Binder S, de Smet MD, Gaudric A, Reichel E, et al. The International Vitreomacular Traction Study Group classification of vitreomacular adhesion, traction, and macular hole. Ophthalmology 2013;120(12):2611-2619.',
  'Ghoraba H, Rittiphairoj T, Akhavanrezayat A, Karaca I, Matsumiya W, Pham B, et al. Pars plana vitrectomy with internal limiting membrane flap versus pars plana vitrectomy with conventional internal limiting membrane peeling for large macular hole. Cochrane Database Syst Rev 2023;8(8):CD015031.',
  'Alkabes M, Pichi F, Nucci P, Massaro D, Dutra Medeiros M, Corcostegui B, et al. Anatomical and visual outcomes in high myopic macular hole (HM-MH) without retinal detachment: a review. Graefes Arch Clin Exp Ophthalmol 2014;252(2):191-9.',
  'Michalewska Z, Michalewski J, Adelman RA, Nawrocki J. Inverted internal limiting membrane flap technique for large macular holes. Ophthalmology 2010;117(10):2018-25.',
  'Marques RE, Sousa DC, Leal I, Faria MY, Marques-Neves C. Complete ILM peeling versus inverted flap technique for macular hole surgery: a meta-analysis. Ophthalmic Surg Lasers Imaging Retina 2020;51(3):187-A2.',
  'Bové Álvarez M, Sabaté S, Gómez-Resa M, García-Arumí J. Anatomical and visual outcomes of inverted internal limiting membrane flap technique versus internal limiting membrane peeling in myopic macular hole without retinal detachment: a preliminary retrospective study. Retina 2020;40(2):233-240.',
  'Duker JS, et al. Lens and peripheral retinal relationships during vitrectomy: comparison of 23-, 25-, and 27-gauge vitrectomy and curved endolaser probes. J Vitreoretin Dis 2021;5(4):333-6.',
  'Treviño-Herrera AB, et al. Suprachoroidal silicone oil as an intraoperative complication during pars plana vitrectomy: a case report. Int J Surg Case Rep 2023;108:108441.',
  'Nakano T, Uemura A, Sakamoto T. Incidence of iatrogenic peripheral retinal breaks in 23-gauge vitrectomy for macular diseases. Retina 2011;31(10):1997-2001.',
  'Yu Y, Qi B, Liang X, Wang Z, Wang J, Liu W. Intraoperative iatrogenic retinal breaks in 23-gauge vitrectomy for stage 3 and stage 4 idiopathic macular holes. Br J Ophthalmol 2021;105(1):93-96.',
  'Lai CC, Wu AL, Chou HD, Teh WM, Chen KJ, Chen YP, et al. Sub-perfluoro-n-octane injection of ocular viscoelastic device assisted inverted internal limiting membrane flap for macular hole retinal detachment surgery: a novel technique. BMC Ophthalmol 2020;20(1):116.',
  'Giannuzzi F, Hu L, Cusato M, Carlà MM, Crincoli E, Maragno F, et al. Chromovitrectomy: current evidence, emerging technologies, and practical applications in vitreoretinal surgery. Graefes Arch Clin Exp Ophthalmol 2026;264(10):2963-2978.',
  'Silva N, Ferreira A, Nawrocka Vel Michalewska ZA, Meireles A. Inverted internal limiting membrane flap technique: is it the best option for macular holes? Clin Ophthalmol 2021;15:3295-3303.',
  'Michalewska Z, Michalewski J, Dulczewska-Cichecka K, Adelman RA, Nawrocki J. Temporal inverted internal limiting membrane flap technique versus classic inverted internal limiting membrane flap technique: a comparative study. Retina 2015;35(9):1844-50.',
  'Bonińska K, Nawrocki J, Michalewska Z. Mechanism of "flap closure" after the inverted internal limiting membrane flap technique. Retina 2018;38(11):2184-2189.',
  'Michalewska Z, Nawrocki J. Repeat surgery in failed primary vitrectomy for macular holes operated with the inverted ILM flap technique. Ophthalmic Surg Lasers Imaging Retina 2018;49(8):611-618.',
  'Hasegawa Y, Hata Y, Mochizuki Y, Arita R, Kawahara S, Kita T, et al. Equivalent tamponade by room air as compared with SF6 after macular hole surgery. Graefes Arch Clin Exp Ophthalmol 2009;247(11):1455-9.',
  'Al-Burak SA, Butt F, Voznyy V, Gigani MSH, Abu Serhan H. Gas versus air tamponade in surgery for full-thickness macular hole: a systematic review and meta-analysis. Ophthalmol Retina 2026; doi:10.1016/j.oret.2026.09.016 (online ahead of print).',
  'Cundy O, Lange CA, Bunce C, Bainbridge JW, Solebo AL. Face-down positioning or posturing after macular hole surgery. Cochrane Database Syst Rev 2023;11(11):CD008228.',
  'Cheng L, Azen SP, El-Bradey MH, Scholz BM, Chaidhawangul S, Toyoguchi M, et al. Duration of vitrectomy and postoperative cataract in the vitrectomy for macular hole study. Am J Ophthalmol 2001;132(6):881-7.',
  'Thompson JT. The role of patient age and intraocular gas use in cataract progression after vitrectomy for macular holes and epiretinal membranes. Am J Ophthalmol 2004;137(2):250-7.',
];

if (typeof module !== 'undefined') module.exports = { VIDEO, SEGS, CHAPTERS, REFS };
