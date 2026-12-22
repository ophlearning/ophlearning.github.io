# 白內障：temporal 進路、phaco chop（規格書）

- **完成條件**：三張列印單 `print.js --gray` 最後一行 `all 3 sheet(s) passed` 且彩色、灰階全頁看過；mp4 出片（`check-all` 全過、從 mp4 抽格看過畫面、有聲音）；檔案 commit 並 push。
- **卡住時**：同一處修 3 輪還不過就停那一處，寫下卡在哪、試過什麼，先做另一台（`mh-fluid-gas-exchange`）；不改既有檢查、門檻或測試。

2026-12-22 訂。CCC、hydrodissection、divide and conquer、I/A、IOL 植入已有白內障系列 ①–③ 詳細教過（`videos/src/cataract-series/spec.md`），這支只補系列沒有的：左眼坐 temporal 的方位、2-plane clear corneal 切口、phaco chop、不縫的 hydration 收尾。

## 病例情境（2026-12-22 確認；手術紀錄去識別後照錄）
「OS，age-related cataract，topical，沒用 LenSx；approach temporal：15° 刀做 side port → 2.65 mm keratome 做 2-plane clear corneal 主切口 → AmVisc → 撕囊鉗 CCC（沒用 27G 針；前囊用鉗子取出，沒有裂開）→ irrigation cannula 做 hydrodissection → phaco chop（J&J Veritas）→ I/A＋polish → 重撐前房（紀錄寫 vitreous substitute material）→ AMO ZCB00 +18.5 D in the bag（非 toric）→ 傷口不縫、hydration 封口 → 前房 cefuroxime 1% → Tobradex 藥膏、紗布、眼罩。後囊沒破，無併發症；沒用 iris retractor、ICG、CTR。」
- 紀錄沒寫、畫面與單子標「依主刀」或「示意」：術者坐 temporal（由 approach 推論；左眼 temporal＝3 點）、side port 鐘點、CCC 大小、chop 的方式（horizontal 或 vertical）、機器參數、AmVisc 用量、chopper 的型式、OVD 有沒有吸乾淨、有沒有壓傷口測漏。
- **隱私**：repo 是公開的。這裡不寫病人資料、手術日期、院內人員姓名與醫院名稱，也不寫包盤代號。

## 範圍
一支約 5 分鐘：坐到 temporal → 兩個切口 → phaco chop → 放 IOL、不縫的收尾 → 練習清單。系列已教過的步驟各用一句帶過，連回 ①–③。

## 模型與畫法
- 共用模型 `globe/globe.js`、`globe/cataract.js` 都不改。主切口用模型已有的 `arch: 'bi'`（兩平面）、長 1.8 mm。
- 眼球模型是右眼，但鐘點是檢查者的鐘點：術者與主切口放 3 點就是這台 OS 的真實位置，只有 nasal／temporal 名稱相反（OS：3 點＝temporal）。術者視角：下＝3 點 temporal、上＝9 點 nasal、右＝12 點 superior、左＝6 點 inferior。
- Side port 放在術者左手側，離主切口 66°（5.2 點，示意；同系列案例 A 的夾角）。
- Phaco chop 沒有刻槽：模型的 `nuc.groove.dep` 設 0，直接用 `crack`、`rot`、`crack2`、`quads`。
- 兩種 chop 都畫：horizontal（chopper 經前囊底下到核的 equator）、vertical（chopper 在撕囊口裡往下插）。器械的角度與深度：示意。

## 文獻（2026-12-22 PubMed 查證，逐篇讀過摘要；標「全文」的讀過 PMC 全文）
| 文獻 | PMID | DOI | 用到的內容 |
|---|---|---|---|
| Cillino 1997 JCRS 23:267（RCT 80 人） | 9113580 | 10.1016/s0886-3350(97)80352-5 | 5.2 mm：temporal 的 SIA 往 WTR、superior 往 ATR |
| Lohmror 2021 IJO 69:1769（RCT，每組 30 眼） | 34146026 | 10.4103/ijo.IJO_3239_20 | temporal clear corneal；壓後唇：conventional hydration 漏 19 眼（63%）、改良法各 2 眼（7%）；SIA 0.18 ± 0.14 D |
| Vasavada 2005 IJO 53:249（RCT 240 眼） | 16333173 | 10.4103/0301-4738.18906 | 明顯的術中角膜水腫：單平面 6.25%、兩平面 10%、三平面 37.5%；長度 2 mm 以上、器械退出前沒從 paracentesis 補 OVD 是危險因子 |
| Schallhorn 2008 JCRS 34:1561（20 眼 OCT） | 18721720 | 10.1016/j.jcrs.2008.05.026 | temporal clear corneal（單平面、3.0 mm 刀）長 1.81 ± 0.27 mm |
| Ifantides 2020 Ophthalmol Ther 9:321（全文） | 32301058 | 10.1007/s40123-020-00249-7 | horizontal 與 vertical chop 的定義、先確認核轉得動、吸掉表層皮質、埋進核再停超音波留 vacuum；裂不開的兩個原因（chopper 太淺、occlusion 斷掉）；zonule 的壓力 |
| Wong 2000 JCRS 26:1374（RCT） | — | 10.1016/s0886-3350(00)00538-1 | phaco time：chop 1.2 vs D&C 2.4 分鐘（系列 ② 已用） |
| Storr-Paulsen 2008 JCRS 34:996（RCT 60 眼） | 18499008 | 10.1016/j.jcrs.2008.02.013 | chop 的 phaco power 較少，但 3、12 個月的內皮損失兩組相同 |
| Vajpayee 2000 JCRS 26:1638（RCT 40 眼） | 11084272 | 10.1016/s0886-3350(00)00544-7 | 前囊撕裂：phaco chop 3 眼、stop and chop 1 眼（各 20 眼），差異不顯著 |
| Kim 2012 OSLI 43:169 | 22201524 | 10.3928/15428877-20111222-01 | 傳統 vertical chop 用尖的 chopper；核要完全被 phaco tip 咬住 |
| Scarfone 2026 Medicina 62:298（綜論） | — | — | 核塊拉到中央、離後囊遠再乳化（系列 ② 已用） |
| Hollick 1999 AJO 128:271 | 10511019 | 10.1016/s0002-9394(99)00157-9 | CCC 5.0–5.5 mm（系列 ① 已用） |
| Mifflin 2012 JCRS 38:933（66 眼） | 22624890 | 10.1016/j.jcrs.2012.04.019 | conventional hydration＝打主切口的兩側壁，看得到基質變白 |
| Masket 2013 JCRS 39:511 | 23434217 | 10.1016/j.jcrs.2012.10.046 | 1 oz 外力（接近揉眼）：hydration 的主切口漏 67%、縫線組 23.8%（兩個分開的研究） |
| ESCRS 2007 JCRS 33:978 | 17531690 | 10.1016/j.jcrs.2007.02.032 | 沒打 cefuroxime 4.92 倍；CCI 對 scleral tunnel 5.88 倍 |
- 查不到、沒寫數字的：兩平面各自的深度、chopper 該插多深、這台的機器參數、一般老年人 hydration 要打多少。

## 示意與依主刀
Side port 鐘點、切口第一平面的深度、chopper 與 phaco 的角度與深度、核裂開的寬度、hydration 變白的範圍、OVD 與 IOL 的形狀：示意。哪一種 chop、哪支 chopper、機器參數、漏水時縫不縫：依主刀。院內主要是 horizontal chopper，平頭與圓頭都有（2026-12-22 使用者說的院內常態，不是這台的紀錄）；所以 horizontal 先教、畫得比較細，vertical 只教怎麼分辨。

## 驗收項目
- [ ] 三張列印單 PASS（`print.js --gray`），彩色與灰階全頁看過，傳 PDF 與 PNG。
- [ ] 術前速讀包（`brief.js`）。
- [ ] `check-all` 全部通過；每章一張總覽。
- [ ] mp4：抽格看過畫面、確認有聲音。
- [ ] 沒有 YouTube 授權時，`publish/` 放好草稿，不改網站影片清單。

## 進度
- 2026-12-22：病例情境確認、文獻查證、旁白定稿（`anim/segments.js`）。
