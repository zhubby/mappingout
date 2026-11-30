# 第205輪：任務redirect誤綁與NPC完整英文回退

五個任務曾共用錯誤名稱「科瑞塔戰爭主線任務」。
解析器把含fragment的redirect截斷至總頁名稱。
本輪排除此候選，並剝除雙語標籤的對應英文前綴。
另將Ayassah Hess六個名稱字段回退完整英文。
版本維持1.4.10。

## 核心實作

| 英文身份 | 修復顯示 | 狀態 |
|---|---|---|
| A Little Help From Above | 從上面的一點幫助 | 待審術語草稿 |
| Mustering a Response | 響應招集 | 待審術語草稿 |
| Riverside Assassination | 河畔刺殺 | 待審術語草稿 |
| Temple of the Intolerable | 無法容忍的神殿 | 待審術語草稿 |
| The Battle for Lion's Arch | 為了獅子拱門而戰 | 待審術語草稿 |
| Ayassah Hess | Ayassah Hess | 六個新字段名稱校對 |

顯示共改40字段：19catalog、7quests與14skills。
其中34字段只修復術語草稿，沒有授予校對owner。
Ayassah Hess四catalog及兩skills字段新增owner。
The Battle for Lion’s Arch的32個舊owner保持原字節。
這32個provenance項只改名稱references至固定中文章節。
既有英文哈希、證據哈希、譯文與理由保持。
舊譯及雙語label保留為歷史搜尋。
不以錯誤名稱證明NPC或任務身份。

## 品質自查與來源界限

全庫術語重算只改五項；其他術語及衝突保持。
普通無fragment的文章redirect仍可提供名稱。
含fragment且沒有直接譯名的redirect不產生總頁候選。
英文前綴必須與interwiki身份精確匹配才剝除。
中文章節來源為頁17412/rev28842；五個heading已讀。
Ayassah Hess頁76567/rev1949697及三份引用全文已讀。
三份引用為Mantra of Recovery、Dunes of Despair與Chaos Storm。
這些頁分別列出Ayassah Hess與Goss Aleessh。
兩者同為Forgotten幻術師頭目，仍是不同NPC。
中文模板12936/rev18424誤指Goss的苟斯艾歷士。
Goss模板6625/rev10437及英文頁52770/rev2710228另核。
全庫中文wikitext的Ayassah Hess命中未提供另一直接對譯。
原始中文模板保持作為錯誤來源證據。
六字段逐一綁定現行英文及引用哈希。
完整正文、掉落及生成條件沒有新增校對。
Riverside Assassination缺固定File頁255348/rev2046669。
Mustering a Response缺固定File頁261158/rev2100286。
只讀固定修訂請求收到Wiki HTTP403，未寫入來源。
兩組任務保持未審；其他三個任務也不在本輪授予owner。
其他歷史暫緩、缺頁及混合身份保持。

## 驗證

舊解析器七項回歸全部以字面AssertionError重現失敗。
修復後同一七項回歸與新增持久回歸通過。
首次影響原型混比undefined與JSON省略欄位而退出1。
另存v2按實際JSON格式比較後通過，沒有放寬語義門禁。
一次只讀盤點因Python字串轉義SyntaxError退出，未採納。
語言編譯、覆蓋、型別、1328項單元與正式構建通過。
單元仍為36文件，新增七項固定來源及語法邊界回歸。
Chrome六例通過，retry為0；不宣稱Edge或全套E2E已跑。
繁英各驗五個任務標題、一個NPC標題與兩技能來源索引。
六例合計48份HTTP正文，逐份對照public及dist原字節。
首跑兩例通過、四例僅因總HTTP請求計數錯誤失敗。
首跑全部名稱、查詢、窄屏及原字節觀察均已完成。
保留首跑六例與16原圖；v2按每頁三請求及各路徑精確次數核對。
各家族全量核對本輪72個名稱字段的繁英包。
技能來源title由包與source查詢核對，沒有專用可見節點。
技能完整取得段落與任務正文不隨名稱修復獲准。
畫面名稱或技能標題於320px讀回，留存16張原圖。
各頁personal store的add、put、delete及clear監測未見寫入。
這項監測不等同全部個人資料API的完整無寫入證明。
src與e2e全樹保持；原始資料、英文包及基線保持。
dist只改三包與sw身份，離線資源清單原字節保持。
原audit誤要求路徑清單變動而退出1；輸入未變。
保留原audit與失敗收據；audit-v2只刪除此錯誤預期。
只讀diff展示曾把n參數誤傳字串而退出，改用fromfile後讀回。
507數字診斷、2026未核實英文及accuracy-audit保持。
provenance仍為pending；textOrigins30439、adaptations80621。
251份proof及12033記錄；沒有owner遷移。
根外程序只驗完整性，不算獨立語義複審。

## 改進方向與累計進度

累計已審79236字段，仍有54644字段待審。
已審不同英文11419段；仍有未審出現的不同英文31416段。
後續補固定File來源，再逐欄審讀任務名稱與正文。
全文逐文本校對仍未完成。
fullGoalComplete、independentPeerReview、humanApprovalGranted及inGameVerified均false。
版本維持1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
