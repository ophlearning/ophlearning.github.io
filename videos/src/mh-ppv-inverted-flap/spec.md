# 高度近視黃斑裂孔的 23G PPV＋360° inverted ILM flap＋空氣：三張列印單（規格書）

2026-12-16 訂。眼球後段模型（`videos/models/posterior/`）的第二類手術：黃斑裂孔（macular hole, MH）。這次站長只要求三張列印單（跟刀清單、手術步驟圖、關鍵解剖與數字速查），影片之後再說；照 `pk-tectonic-descemetocele` 先出單子的做法：規格書、旁白草稿（`anim/segments.js`，帳本要用）、帳本（`check.js`）、模型模組、三張單。

## 目標與觀眾
- 觀眾：跟這類刀的眼科住院醫師（站長本人是這台的住院醫師），之後給其他住院醫師；單子貼在開刀房牆上、跟刀時抬頭看，也當刀後複習。
- 看完要能做到：
  1. 說得出每一步在做什麼、為什麼：core vitrectomy 與 PVD、染 ILM、360° 剝 ILM 但留在洞邊、修剪後翻過來蓋住洞、用 PFO／OVD 穩住 flap、氣液交換、周邊裂孔雷射、空氣留在眼內。
  2. 知道哪裡最容易出錯：flap 被吸走或翻回去、周邊醫源性裂孔、有晶體眼器械碰水晶體。
  3. 跟刀時自己的事：方位（右眼、術者坐 12 點）、infusion 在 inferotemporal、術後頭位與白內障。

## 病例情境（依站長 2026-12-16 貼上的手術紀錄；去識別）
- 隱私：網站 repo 是公開的。單子、網站、這份規格書都不寫病人姓名、病歷號、生日、年齡、性別、電話、院內人員、主治代號與醫院名稱，也不寫手術日期與時間。手術紀錄原文只留在對話裡。
- 站長貼上的手術紀錄（去識別、照原文的術式與順序）：
  - 診斷：右眼 macular hole；術中發現 9 點周邊視網膜小裂孔（small retinal tear at peripheral retina 9 o'clock）。
  - 眼睛狀態：右眼 OD、phakic、high myopia（> −6.0 D）、顯微鏡下沒有 epiretinal proliferation。
  - 麻醉：retrobulbar。
  - 步驟（照紀錄的編號順序）：povidone-iodine 消毒鋪單 → 23G 無縫線三孔、infusion 在 inferotemporal → PPV → 360° inverted ILM flap（染色 VIEW；輔助 Amvisc、PFO）→ fluid–air exchange → endolaser focal，圍住 9 點的裂孔 → 不用自體血塊 → room air tamponade → 拔三孔 → Cravit、Atropine 1%、Tobradex 眼膏、2 × 2 吋紗布包眼。
  - 併發症：無。
- 紀錄裡有、但單子不用的：雷射參數（紀錄寫「150/200/300 × 348 spots」，單位沒寫）、紀錄上的其他編號。
- 紀錄沒寫、單子標「依主刀」或「示意」的：洞的大小（沒有 OCT 數值；畫成 large MH 的示意大小）、眼軸（模型是正常眼軸，高度近視只用文字說）、PVD 是術中做出來還是本來就有、剝除範圍的大小、flap 修剪的長度、Amvisc 與 PFO 實際怎麼用與順序、9 點裂孔的形狀、術後頭位與天數。

## 單子的內容
- **跟刀清單**：術前方位與架設 → 術中每一步（號碼＝步驟圖）→ 術後。每一項的數字在帳本有出處；紀錄寫的做法標「病例」、沒寫的標「依主刀」。
- **手術步驟圖**：每一步左＝切面（機轉：經黃斑的 9–3 點切面放大，或周邊、trocar 隧道），右＝術者視角（廣角或顯微鏡俯視；右眼、術者坐 12 點、inverter 開：下＝12 點、temporal 9 點在右），同一個狀態。
- **關鍵解剖與數字速查**：眼底圖（右眼：MH、剝除範圍、9 點裂孔、trocar）、黃斑放大切面（洞的寬度、ILM、flap）、兩張表（病例與依主刀；文獻）。

## 模型（`posterior/` 加選用的 `st.mh`）
- 沒給 `st.mh` 時畫面逐字不變（RRD 影片的參考圖比對 0.000%）。
- 黃斑裂孔：以 foveola 為中心的全層缺損，寬度示意（large MH）；洞緣增厚（示意）。
- ILM：畫在視網膜內表面的一條線；染色、剝除（留下洞邊一圈 flap）、修剪、翻轉蓋住洞，在切面、眼底圖、廣角是同一個 3D 位置。
- PFO 小泡：沿用模型的 `pfcl`（仰躺時沉到後極，液面是平的，示意）；空氣沿用 `gas`；9 點裂孔沿用 `tear`（小、示意）與 `laser`。
- 模型卡加一節「黃斑裂孔」，`check.js` 加檢查。

## 文獻
- 細節與 PMID 見 `lit-notes.md`（小助手查，PubMed 摘要或全文）。沒有出處的說「依主刀」或標「示意」。

## 沒問但 Claude 自己決定的事（交單子時一起列）
- 資料夾與網站 id：`mh-ppv-inverted-flap`。
- 手術紀錄就是確認過的病例摘要（站長自己貼的實際紀錄），所以沒有另外再問一次摘要。
- 術者坐 12 點、inverter 開（同 RRD 影片）；紀錄沒寫，標示意。
- 步驟順序照紀錄的編號：氣液交換在雷射之前（雷射在空氣下打）。
- 洞的大小畫成 large MH 的示意值；高度近視的長眼軸不改模型。
- 旁白草稿（`anim/segments.js`，13 段）先寫成「只有文字」的第一版，給帳本與單子用；畫面與時間軸等做影片時再加。
- 雷射參數不上單子（紀錄沒寫單位），單子寫「參數依院內常規」。
- 染劑照紀錄寫「VIEW」，成分寫「依院內藥品」：文獻查不到這個品名（`lit-notes.md` 第 10 節）；Amvisc 也只寫名字，不寫 cohesive 或 dispersive（查不到原文）。
- 剝除範圍：原始技術的轉述是「繞著洞剝約 2 DD」，沒說是直徑還是半徑；單子只寫「約 2 DD」。模型把它讀成直徑（半徑 1.8 mm，推算），寫在模型卡。
- PFO 何時吸掉、Amvisc 打在哪：紀錄沒寫，單子寫「依主刀」；步驟圖第 8 格畫的是 PFO 還在、正在換空氣的狀態（示意）。
- 「有晶體放在角膜緣後 4 mm」與「開 infusion 前看到套管尖端」沿用 RRD 影片查過的文獻（Duker 2021、Treviño-Herrera 2023）。
- 單子上的染色 ILM 不分彩色或灰階都印成黑線、染色區印成灰（列印工具的「黑色＝手術動作」慣例），圖例照這樣寫。

## 驗收項目
1. 眼別（OD）、術者方位（坐 12 點、temporal 9 點在右）、infusion 在 inferotemporal（7 點半）在單子與模型一致：模型 `check.js` 檢查。
2. MH 在切面、眼底圖、廣角都在 foveola；ILM 剝除範圍、flap 的位置在各視角同一處；flap 翻轉後蓋住洞：模型 `check.js` 檢查。
3. 單子上每個數字在帳本或單子的 ledger 有出處：`node videos/tools/print/print.js videos/src/mh-ppv-inverted-flap --gray` 全部 PASS（三張）。
4. `node videos/tools/check-all.js videos/src/rrd-ppv-c3f8` 仍全部 PASS（參考圖 0.000%）。
5. 不出現病人識別資料、手術日期、院內人員、主治代號與醫院名稱（commit 前 grep）。

## 進度
- 完成條件：三張單 `print.js --gray` 全部 PASS（最後一行 `all 3 sheet(s) passed`），RRD 影片的 `check-all` 全部 PASS，彩色與灰階全頁看過，PDF 與 PNG 傳給站長。
- 卡住時：同一處檢查失敗修 3 輪還不過就停，記下卡在哪、試過什麼，先做另一張單，最後一起回報。
- 2026-12-16　完成：規格書；文獻（`lit-notes.md`，58 篇，PubMed）；模型的黃斑裂孔模組（模型 `check.js` 53 條、181 個判斷全過，selftest 74 個故意改錯全抓到）；旁白草稿與帳本（`check.js` PASS，selftest 4 個全抓到）；三張單 `print.js --gray` 全部 PASS（跟刀清單 52、步驟圖 40、解剖速查 70 項）；RRD 影片 `check-all` 全部 PASS、RRD 三張單仍 PASS；彩色與灰階全頁看過，密的格子放大看過；隱私比對（紀錄裡的姓名、病歷號、日期、院內人員）在檔案與 PDF 都沒有出現。
- 驗收 1–5 都過。下一步：做影片時從旁白草稿開始；站長給 OP note 以外的資料（OCT 洞大小、PFO 與 Amvisc 的用法）時再校正單子。
