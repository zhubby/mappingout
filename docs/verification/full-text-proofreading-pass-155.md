# 第155輪：優越之習名稱來源與完整影響修復

本輪修正Air of Superiority中央名稱誤綁。
新增8個校對owner，原位重審2個舊owner，共改10個字段。
版本維持1.4.10；全文逐文本校對未完成。

## 核心實作

固定中文頁17181/r37721第110行，以skill icon提供「優越之習」。
同一行的「隨機效果列表」是導覽標籤，不是技能名。
提取器以單一技能圖示與單一英文效果導覽綁定身份。
缺少圖示、同列多個圖示或多個英文連結時，不推導名稱。
所有一般連結提取都排除「隨機效果列表」導覽標籤。
同一套固定Fandom與Huiji來源，提取前後只有此技能的結果改變。
5,246個術語及77組衝突保持；其他中央術語原字節值保持。

| 範圍 | 字段 | 決策 |
|---|---:|---|
| 技能名稱、目錄標題與任務授技 | 5 | 完整同文改為優越之習 |
| 合成取得列 | 2 | 優越之習 — 通往啟示的道路；不是實際頭目 |
| 目錄獎勵整句 | 1 | 100點阿蘇拉聲譽、技能及Kerrsh's Staff英文回退 |
| Glyph of Sacrifice完整Notes | 1 | 固定名稱取代英文回退；攻略與異常中斷說法均保留 |
| Ursan Blessing完整Notes | 1 | 固定名稱、靈、護甲、縛靈儀式與型態逐句重審 |

Glyph of Sacrifice與Ursan Blessing沿用原owner，沒有遷移或重複批准。
三個新語義記錄綁定8個新字段；總記錄增加3條。
錯誤標籤從繁體字段與搜尋別名移除，沒有升格為歷史名稱。

## 來源與設計自查

主代理讀取Air of Superiority、The Path to Revelations、Glyph of Sacrifice與Ursan Blessing固定英文全文。
中文17181僅讀第110與112行名稱身份；17339與17905短頁全文已讀。
中文來源只授予名稱，不導入舊效果、數值與取得條件。
完整Notes保留Ursan Blessing的待研究、來源異常與技能列交換限制。
法杖缺少獨立固定中文身份，完整名稱保留英文。
本輪19項語義角色逐項核對；其他未審正文與歷史暫緩保持。

## 驗證

四項新增回歸先在舊程式全部失敗，其餘16項通過。
修正後20項名稱回歸、型別、1,321項單元及正式構建通過。
10例Chrome通過：三模組繁英名稱、兩段完整Notes、雙語搜尋與錯誤標籤陰性搜尋。
驗收核對HTTP原字節、真實worker、零個人寫入、1440/390/320像素寬度。
保存17張窄屏截圖；主代理實際檢視範圍另見visual-reading.json。
未執行其餘既有瀏覽器清單或Edge。
11份成功驗證收據與一份預期失敗收據保留；文件更新另記收據。
198份其他舊proof檔原字節保持；兩份舊檔各只改一個原owner。
src、e2e、五套原始資料與英文投影原字節保持。
維護程式只改名稱提取器與模組地圖；測試只改既有名稱回歸與地圖。
public只改catalog、quests與skills繁體包；dist另更新Service Worker版本。
506項數字診斷、2,026項未核實英文與accuracy-audit原字節保持。
textOrigins為31,822；adaptations為70,118；provenance仍為pending。
根外完整性讀回不等同獨立語義複審。

## 累計進度與後續

累計已審68,722個字段，仍有65,158個待審字段。
已審不同英文10,082段；仍有未審出現的不同英文32,809段。
累計201份proof檔與10,640條記錄。
後續繼續逐段審讀技能與任務長文；來源缺漏與歷史暫緩保持。
fullGoalComplete、independentPeerReview、humanApprovalGranted與inGameVerified均為false。
未提交、推送、發布、部署或升版。

[PROTOCOL]: Update this header on change, then check AGENTS.md
