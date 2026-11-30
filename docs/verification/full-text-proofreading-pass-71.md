# 第七十一輪：下次事件、致命傷害與體力取得

本輪逐句校對 40 組完整英文、82 個字段。
範圍涵蓋 41 個技能版本及 41 頁固定修訂。
新增 73 個精確 owner，全部修訂原繁中草稿。
9 個既有 owner 保留原譯，沒有遷移。

累計 64,354 個已審字段。
仍有 69,526 個字段待審。
全文逐句校對保持未完成。
維持 1.4.10，沒有提交、推送、發布或部署。

## 逐句決策

Ancestors Rage 的一秒是無效果延遲窗口。
結束時傷害屬下一句。
Eremite Zeal 是啟動效果之後十秒無效果。
不是十秒後才失效。
Scavenger Focus 每次攻擊命中病症敵人都取得能量。
不是只有第一次命中才觸發。
Never Surrender PvP 的三個舊 owner 保持。
Angelic Protection 先受傷，再治療每秒超額傷害。
沒有把來源改寫為傷害上限或免死。

Maelstrom 與 Fire Storm 保留固定位置及相鄰範圍。
每秒傷害與十秒窗口分開。
Watchful Healing 使用再生刻度。
Spirit Light Weapon 的兩個舊 owner 保持。
正文與 Notes 是體力取得，簡述 healing 差異保持。
Glimmering Mark 分開每秒傷害與相鄰敵人。
Web of Disruption 的既有 owner 專名保持。
起止中斷屬相鄰句，不擅加入所選窗口句。
Shameful Fear 是敵人加速，不是減速。
Phantom Pain 保留負號及體力衰減刻度。
Chilling Winds 的受降咒敵人限定為受本降咒者。
僅下一項水系降咒延長。

Crippling Anthem 的每名盟友各有下一次攻擊技能。
Anthem of Flame 與 Guidance 限隊員。
Song of Concentration 僅下一個技能免於中斷。
不改成整段窗口完全免疫。
Go for the Eyes PvE 與 PvP 保留不同數列。
額外致命機率明記以百分點相加。
每名盟友各一次，不改成每次攻擊。
Notes 的實際命中觸發與多擊界限獨立保留。

Aria of Zeal 與 Zealous Anthem 的能量受者為使用者。
Chorus of Restoration 由戰嚎或聖歌觸發治療。
Aria of Restoration 限隊員取得體力。
正文 gain 不擅改為 healing。
Angelic Bond 的下一次致命傷害無效後治療。
其他盟友結束與非傷害觸發異常保留於 Notes。
Judge Intervention 反傷限一名附近敵人。
Divine Intervention 正文稱傷害無效並治療。
Notes 稱實際不防傷，兩者差異保持。
沒有授予遊戲機制確認。

Intensity 以一次元素法術傷害作為比例基礎。
其他敵人排除原目標。
Notes 的無目標法術與單一傷害包界限保持。
Mark of Protection 的轉換治療有單次上限。
Notes 稱體力取得，與正文 healing 差異保持。
Backfire 由施法敵人承受傷害。
Soul Leech 保留最多可偷取的體力。
Healing Seed 的目標排除自身。
目標與其相鄰盟友取得體力，不改為治療。

Shadow Sanctuary 的三個既有 owner 保持。
Vampiric Spirit 的再生與前句偷取體力分開。
Storm Embrace 的移速與後句更新事件分開。
Extend Enchantments 依 Notes 限下一項施加在你身上的加持。
不限你施放的加持，也不延長對其他盟友的加持。
Painful Bond 的傷害由降咒造成。
不是把靈攻擊自身的傷害加成。
To the Limit 增加最大體力，不等同恢復體力。
Smooth Criminal 停用敵人的隨機法術並複製。
Spiteful Spirit 的相鄰盟友屬該敵人。

## 採納與資料身份

新增 `skill-complete-context-pass-71.json`。
40 條記錄綁定 73 個新字段位置。
原有 117 份校對檔原字節保持。
累計 118 份校對檔、8,569 條記錄。
已審不同英文為 8,086 段。
仍有未審出現的不同英文 34,880 段。
本輪新增 36 段已審不同英文。
四組同文已有舊 owner，不重複增加不同英文數。
兩集合有重疊，不能互補計數。
五套資料的同文閉包逐欄核對。

只有技能繁中包的 73 個新字段改文。
9 個所選既有字段保持原譯。
原始資料、英文包及全部基線原字節保持。
其餘四套繁中包原字節保持。
數值、ID、頻率與正文模板保持。
provenance 改變 73 個適配來源。
其中 70 項為新增適配來源。
38 個舊整句來源移除，沒有新增整句來源。
只有技能資料集的來源元資料改變。
523 項數字診斷原字節保持。
2,026 個未核實英文保持。

## 測試範圍

語言編譯、正式型別及正式構建通過。
1,308 項單元測試、35 個文件通過。
單元測試完成後才執行正式構建。
Chrome 本輪 16 個雙語專項案例全部通過。
16 例涵蓋全部 82 個所選字段及 41 個版本。
267 是正式登錄清單數，不是執行或通過數。
本輪沒有執行完整 267 例回歸。
第70輪結果保留為歷史，不計為本輪執行。
本輪沒有重跑 Edge。

82 字段完成 328 次雙語包讀回。
41 版本完成繁英 164 次查詢。
其中 86 次命中、78 次排除。
完成 738 次文字幾何與數值讀回。
寬度為 1,440、390 及 320 像素。
492 份 HTTP 本文與正式產物原字節核對。
繁中原文切換及還原逐次斷言。
新增 16 例沒有個人資料寫入。
零寫入結論只涵蓋本輪執行的 16 例。

4 個版本的完整英文句也是原標籤。
繁中頁的 4 次英文原標籤查詢均命中。
37 個純英文條件全文查詢明確排除。
英文頁面排除未載入的中文效果字段。
本輪沒有修改搜尋實作。

24 張正式 320px 原圖逐張直接檢視。
所選字段文字沒有水平裁切。
截圖每組只含最後一個版本。
不宣稱全部 41 版本直接視覺審查。
全部 82 字段另有三寬度幾何證據。
相鄰正文與其他效果仍按原覆蓋狀態呈現。
Storm Embrace 上方「重新整理」舊草稿不納本輪。
Aria of Restoration 的效果分類不納本輪。

## 失敗與界限

修改前八個繁中紅測均預期失敗。
失敗均位於真實 HTTP 繁中字段比較。
八例執行前後產品輸入保持。
紅測日誌、trace 與輸入身份保留。
來源摘要以 regex 與逐行邊界獨立重建。
採納前只讀稽核核對 31,047 個輸入身份。
11,915 份歷史及 182 份修改前副本保持。

第一次正式稽核因磁碟滿而中斷。
執行記錄未建立，子程序退出碼未知。
空日誌與失敗說明原件保留。
11,037 個忽略的 Rust 快取檔逐一核對後搬至暫存碟。
原路徑保留連結，產品輸入與封存證據保持。
重跑使用獨立 stage，退出碼為 0，輸入身份保持。

主代理逐句採納與完整身份稽核完成。
獨立複審沒有完成。
independentPeerReview、humanApprovalGranted、inGameVerified 均保持 false。
來源差異沒有轉成機制確認。
Defy Pain PvE 的五個負號字段繼續待審。

封存入口為 `releases/proofreading-pass-71/final-verification.json`。
全文逐句校對保持未完成。

[PROTOCOL]: Update this header on change, then check AGENTS.md
