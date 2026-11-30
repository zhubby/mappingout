# 第209輪：地點摘要與47個名稱

修正楊木大門及鄰接地區的四段可見摘要。
47個名稱維持現譯，新增213個欄位owner。
其中catalog107、quests31、skills75，沒有舊owner遷移。
版本維持1.4.10。

## 核心實作

| catalog字段 | 修復前 | 修復後 |
|---|---|---|
| records/zone:2:199/description | 據點 · 阿斯本伍德門 (庫茲柯) · 科凡德森林 | 據點 · 楊木大門(庫茲柯) · 科凡德森林 |
| records/zone:2:198/details/3 | 出口：阿斯本伍德門 (庫茲柯) / 鳳荷議院 / 路嘉帝斯溫室 / 聖者安捷卡的祭壇 | 出口：楊木大門(庫茲柯) / 鳳荷議院 / 路嘉帝斯溫室 / 聖者安捷卡的祭壇 |
| records/zone:2:200/details/3 | 出口：阿斯彭伍德門 (庫茲柯) | 出口：楊木大門(庫茲柯) |
| records/zone:2:199/details/3 | 退出：楊木要塞 (庫茲柯) / 蕨谷 | 出口：楊木要塞(庫茲柯) / 蕨谷 |

第208輪修正名稱、區域標題與結構出口。
介面另顯示獨立description與details，這四個字段此前沒有owner。
本輪逐段核對完整摘要；四段各自的英文同文閉包只有一個字段。
四條舊摘要加入既有legacy-search-aliases的對應字段。
既有投影將它們合併成實體搜尋別名，產品程式不需變更。
舊音譯與「退出」不再顯示，仍可用完整舊摘要搜尋目標。
原中文模板、全域術語與固定英文修訂保持。

## 品質自查與閱讀界限

47名稱209字段逐欄核對身份、角色、現譯、owner與引用。
51段英文的完整同文閉包共213字段，四改文、209保持。
英文身份頁前40行或較短全文與中文名稱窗口已讀。
原48名稱159頁的整批窗口已讀；剔除前輪Aspenwood後，47名稱使用157引用頁。
來源窗口、前後文與未命中的依賴頁分開保留。
九頁在原整批名稱中沒有直接命中；身份驗證不等於讀完依賴全文。
摘要另讀Aspenwood 7153/rev2129293全文38行。
Fort Aspenwood 10465/rev2681487與Ferndale 10649/rev2678203讀前20行及同名窗口。
Vanquisher 15894/rev2738774只作依賴，沒有全文閱讀。
摘要九個中文一行模板均已全文讀取。
Aspenwood模板14868/rev21848的「庳茲柯」依第208輪決策修正為「庫茲柯」。
Kurzick 13008/rev18513及Jade Flats 13382/rev19206保留對照證據。
其餘摘要名稱分別依Fort Aspenwood、Ferndale、House zu Heltzer、Lutgardis Conservatory、Saint Anjeka’s Shrine與Echovald Forest模板。

The Shadow Nexus按Challenge Mission核對五個字段。
其中兩項是catalog及skills取得地點，quests字段是挑戰任務標題。
早期identityObservation中「仍待逐欄核對」保留為歷史原件；正式reason記錄完成後角色。
Frostmaw’s Burrows是地城；Kole’s Gauntlet是Soul Reaping聚能器。
Scar Eater與Time Eater的boss身份和同名unique focus分開。
Illyana’s Mirror與Staff保留固定中文的不同音譯。
Wissper身份頁24(28)不套用其他頁24(30)。
Elementalist’s Path保留「(一章副職業轉換支線)」後綴。
兩項Path在Hero’s Challenge屬替代前置。
Halcyon Job在Befriending the Luxons表格的Quest欄核對。
Saint Anjeka’s Shrine在acquisition/areas按地點核對。
Vael與Charr Reinforcements缺失File快照及其他歷史排除保持。
本輪名稱校對不批准包含這些名稱的完整正文或數值機制。

## 驗證

修改前Chrome繁中紅測在據點摘要處預期失敗。
實際仍顯示阿斯本伍德門；紅測原件保留。
採納後兩例Chrome繁英通過，workers1、retries0，沒有跳過。
三個zone的四段摘要在繁英畫面各驗一次。
每段以當前語言摘要、舊摘要及地區英文名搜尋，共24次目標命中。
完整摘要按當前語言搜尋；舊摘要別名與地區名稱跨語言搜尋。
搜尋只要求目標命中並選中，不假設其他合理結果不存在。
採納前讀程式後調整v2測試查詢；原始工具保持，沒有先執行錯誤假設。
三個zone各驗1440px與320px幾何，共12次。
六張320px繁英原圖直接檢視，保留原始雜湊。
107個catalog綁定在兩個測試各驗繁英HTTP包。
所有捕捉到的catalog正文均逐字節對照public與dist。
quests31與skills75沒有在Chrome載入，只經全庫資料核對。
測試未捕捉到個人IndexedDB寫入，沒有pageerror。
Service Worker註冊在測試中停用；不授予離線更新生命週期驗收。
語言編譯、覆蓋、型別、1328項單元與正式構建通過。
單元維持36文件；產品程式與既有測試沒有變更。
全庫稽核核對255份proof、12136條記錄及79726個owner。
254份舊proof與全部歷史原字節保持。
src、scripts、tests與e2e四樹保持。
data只改新proof、proof地圖、aliases、coverage與provenance五件。
public只改繁中catalog；包內只改四字段及四條legacyAliases。
全部nameSources保持；dist只改對應包與Service Worker版本。
其餘繁英包、英文基線、offline-assets與accuracy-audit保持。
507數字診斷及2026未核實英文保持。
provenance保持pending；textOrigins30336、adaptations81111。
根外程序只驗完整性，不提供獨立語義複審。

## 改進方向與累計進度

累計已審79726字段，仍有54154字段待審。
已審不同英文11521段，仍有未審出現的不同英文31313段。
兩集合有重疊；未審出現數不是相減所得。
後續繼續名稱、完整正文與缺失來源校對。
全文逐文本校對仍未完成。
fullGoalComplete、independentPeerReview、humanApprovalGranted及inGameVerified均false。
版本維持1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
