# 第212輪：陣營技能商人的完整取得條件

本輪核對五段英文與151個新owner。
catalog100、skills51分別綁定。
91欄改文，60欄現譯保持，沒有舊owner遷移。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 字段 |
|---|---|---:|
| Kurzick Bureaucrat (House zu Heltzer and Kurzick-allied guild halls) | 庫茲柯理事（鳳荷議院，以及與庫茲柯結盟的公會大廳） | 30 |
| Luxon Scavenger (Cavalon and Luxon-allied guild halls) | Luxon Scavenger（卡瓦隆，以及與勒克森結盟的公會大廳） | 30 |
| Kurzick | 庫茲柯 | 30 |
| Luxon | 勒克森 | 30 |
| guild hall | 公會大廳 | 31 |

兩條完整取得句各30欄；NPC、兩種所在地與and逐項核對。
allied只修飾guild halls；不把結盟條件套到鳳荷議院或卡瓦隆。
不增加角色入盟、交易價格、等級或服務資格。
Kurzick Bureaucrat使用固定中文庫茲柯理事。
Luxon Scavenger依第16輪身份結論保持完整英文。
撤回清道夫機譯；固定中文模板參數不證明NPC中文名。
guild hall31欄統一為固定中文模板支持的公會大廳。
其中30欄屬Kurzick-allied guild halls的地點片段。
另1欄屬Signet of Capture的一般Core技能訓練師。
後者不附陣營條件；本輪不批准其整段取得說明。
Kurzick與Luxon各30欄現譯保持。
這60欄是結盟條件連結片段，不是獨立地點名稱。
完整條件由同一acquisition/text承載。
areas、zoneIds、地圖身份與NPC本身的同盟所在地不變。
91個舊譯追加至對應欄位搜尋別名；既有值保持。

## 品質自查與來源界限

十個技能固定頁的完整Acquisition章節已讀。
讀取每節前兩行與下一節標題，沒有宣稱全部技能機制已審。
Signet of Capture1005/rev2710463的完整Acquisition章節已讀。
Kurzick Bureaucrat26945/rev2695172及Luxon Scavenger26944/rev2695173全文已讀。
這兩頁只用於NPC身份與結盟地點核對；不批准對話與數值。
151欄的key、現譯、owner與全部固定引用已逐項讀取。
13份英文快照與六份中文快照均以雜湊核對。
五份中文名稱模板全文已讀。
旅者歷程18160/rev37960只讀庫茲柯理事五個命中及前後一行。
第16輪NPC身份與第18輪同盟條件報告已讀；未改其封存與校對檔。
全部舊proof、來源、全域術語與歷史排除保持。

## 驗證

採納前紅測在完整庫茲柯取得句失敗，準確抓到舊文字。
首次綠測兩例失敗：地圖投影缺另一語系的取得欄位索引。
沿用既有aliasGroups加入雙語取得欄位，L3與L2同步更新。
新增兩個worker複製後的PvE、PvP取得標題、正文、地點及舊別名回歸。
兩例修正前失敗、修正後通過；原始失敗trace與日誌完整保留。
型別、1330單元、構建及v2完整瀏覽器重新驗收通過。
恢復後繁中與英文兩例Chrome通過。
20個地圖條目與10個技能各兩句，兩語系共120次完整顯示斷言。
兩個代表條目的新舊中英取得句共24次搜尋通過。
技能頁使用source分項查詢；目標保持selected。
30實體兩語系共120次1440與320寬度檢查通過。
四張320寬原圖均直接檢視，完整取得條件可讀。
HTTP原字節比對public與dist，核對全部151個綁定。
91個片段綁定只驗資料包，不冒充畫面直接顯示。
Service Worker停用；各頁檢查個人資料寫入，pageerror為零。
語言編譯、覆蓋、型別、1330項單元與正式構建通過。
單元維持36文件；新增兩個地圖取得搜尋回歸，scripts與e2e兩樹保持。
257份舊proof原字節保持；沒有owner位置或binding遷移。
data僅改新proof、proof地圖、aliases、coverage與provenance五件。
public只改繁中catalog與skills；dist另更新搜尋修復產生的JS、入口、離線資源清單與sw.js。
507數字診斷、2026未核實英文與accuracy-audit保持。
provenance仍為pending；textOrigins30228、adaptations81586。
v2稽核漏列重建後offline-assets.json，失敗原件保留。
v3重算完整資源清單、啟動預快取及Service Worker快取版本，全部符合。
原執行器沿用第211輪passNumber，十五份原收據未改。
以執行器來源、固定選文、日誌路徑及前後雜湊核實第212輪歸屬。
新增執行器修正後續編號；封存保留原值及歸屬證據。
根外程序只驗完整性，不提供獨立語義複審。

## 改進方向與累計進度

累計已審80201字段，仍有53679字段待審。
已審不同英文11629段；仍有未審出現的不同英文31205段。
兩集合有重疊；未審出現數不是相減所得。
後續繼續完整取得條件、名稱與正文校對。
全文逐文本校對仍未完成。
fullGoalComplete、independentPeerReview、humanApprovalGranted及inGameVerified均false。
版本維持1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
