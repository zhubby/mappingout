# 第七十六輪：固定位置、怒氣格數與持盾格擋

本輪逐句校對 40 組英文、100 個字段。
範圍涵蓋 42 個技能版本及 42 頁固定修訂。
新增 91 個精確 owner，全部修訂原繁中草稿。
9 個既有 owner 保留原譯，沒有遷移。
累計 64,752 個已審字段，69,128 個字段待審。
全文逐句校對保持未完成。
維持 1.4.10，沒有提交、推送、發布或部署。

## 逐句決策

Ineptitude 對各受降咒敵人分別判定下次攻擊。
不改成任一敵人攻擊時同時傷害全部敵人。
Notes 的攻擊前施加目盲保持。
Smiter's Boon PvP 的神恩治療加成加倍。
四秒與 PvE 三十秒分開。
Elemental Lord 只提高元素屬性。
Aura of Holy Might 在失去神喚使加持時觸發。
失去全部加持的特殊排除保持在 Notes。
Focused Anger 增加怒氣取得量。
不改成固定怒氣或攻速。
Amity 以施法者為相鄰中心。
Sum of All Fears 同時降低三種速度。
Natural Temper 在窗口內檢查沒有加持。

Migraine PvP 的負號與兩個舊 owner 保持。
技能啟用時間增加 100%，不增加冷卻。
Conjure Phantasm 的負五為衰減刻度。
Save Yourselves 排除自身，只涵蓋隊員。
正文省略音量所及的差異保持在 Notes。
Protector's Defense 的兩版期限分開。
相鄰盟友受益，自身也受益的異常另列。
移動結束與傳送例外保持在 Notes。
Guided Weapon 不可格擋，不表示必定命中。
Blurred Vision 的相鄰中心是目標敵人。
Mark of Death 減少治療恢復的體力。
Tiger Stance 提高攻速，不提高傷害。
Soldier's Stance PvP 要求戰吼或聖歌。
Feigned Neutrality 的三個舊 owner 保持。
Critical Defenses 的格擋與續期條件分開。

Symbol of Wrath 使用目標初始位置。
2026 年修訂後的動畫異常保持在 Notes。
Savannah Heat 的每秒傷害隨生效秒數增加。
兩版共同採納，四個舊 owner 原譯保持。
Mark of Fury 將怒氣給予命中目標的盟友。
strikes 譯為怒氣格數，不譯為攻擊次數。
Bed of Coals 使用相鄰範圍，不譯為附近。
地床與擊倒燃燒的前後句保持分開。
Breath of Fire 與 Snow Storm 綁定初始位置。
Kirin's Wrath 綁定施法者初始位置。
Radiation Field 的負號與衰減刻度保持。
Searing Heat 的 near 連結 Nearby，譯為附近。
Unsteady Ground 使用大地傷害。
Ray of Judgment 保留目標與該位置相鄰敵人。
不加入追蹤移動目標的宣稱。
逐秒燃燒更新的 Notes 保持。

Wastrel's Demise 只採納期限與降咒名稱。
後句遞增傷害與提早結束不合併。
Enduring Toxin 的結束時移動續期另列。
Price of Pride 只在下次精英技能觸發。
Mantra of Resolve PvP 保留五秒窗口。
能量不足仍保護該次後結束的 Notes 保持。
Illusion of Haste 依簡述移除初始殘癈。
不授予全期限的殘癈免疫。
Gust 同時提高自身與目標盟友的移速。
Pensive Guardian 的加持條件屬攻擊敵人。
Shield Bash 要求持盾，限下次近戰攻擊技能。
額外停用十五秒不改成總冷卻十五秒。
不可格擋時仍擊倒及停用的 Notes 保持。
Shields Up 的護甲只抵抗投射攻擊。
受者包括自身及音量所及的隊員。

## 採納與資料身份

新增 skill-complete-context-pass-76.json。
40 條記錄綁定 91 個新字段位置。
原有 122 份校對檔原字節保持。
累計 123 份校對檔、8,769 條記錄。
已審不同英文為 8,273 段。
仍有未審出現的不同英文 34,680 段。
兩集合有重疊，不能互補計數。
五套資料的同文閉包逐欄核對。
只有技能繁中包的 91 個新字段改文。
9 個所選既有字段保持原譯。
原始資料、英文包、基線與其餘四套繁中包保持。
數值、ID、頻率與正文模板保持。
provenance 改變 91 個適配來源，其中 89 個新增。
39 個舊整句來源移除，沒有新增整句來源。
只有技能資料集的來源元資料改變。
13,685 份歷史及 187 份修改前副本保持。
523 項原數字診斷與 2,026 個未核實英文內容保持。
新增三項 Illusion of Haste 數字順序提示。
33% 與期限換序，數值及負號一致。
數字診斷合計 526 項，不宣稱稽核檔原字節保持。

## 測試範圍

語言編譯、測試型別及正式構建通過。
單 worker 完整單元 1,308 項、35 個文件通過。
原有時間上限保持，零失敗或待執行。
Chrome 本輪 16 個雙語專項案例全部通過。
16 例涵蓋全部 100 個字段及 42 個版本。
347 是正式登錄清單數，不是執行或通過數。
本輪沒有執行完整 347 例回歸或 Edge。
第75輪保留為歷史，不計為本輪執行。

完成 400 次雙語包字段讀回。
42 版本完成 168 次查詢，100 次命中、68 次排除。
完成 900 次文字幾何與數值讀回。
寬度為 1,440、390 及 320 像素。
504 份 HTTP 本文與正式產物原字節核對。
繁中原文切換及還原逐次斷言。
零個人資料寫入只涵蓋本輪 16 例。
16 個繁中完整英文原標籤查詢命中。
26 個純英文條件全文查詢排除。
英文頁排除未載入的中文字段。
本輪沒有修改搜尋實作。

24 張正式 320px 原圖逐張直接檢視。
截圖每組只含最後一個版本。
不宣稱全部 42 版本直接視覺審查。
100 字段另有三寬度幾何證據。
相鄰正文、分類及其他效果保持原覆蓋狀態。
Illusion of Haste 的上方完整正文不納本輪。
所選效果字段區分初始移除與後續期限。
Snow Storm 上方「寒冷傷害」不納本輪。
所選效果使用「冰冷傷害」。

## 失敗與界限

修改前八個繁中紅測均預期失敗。
紅測日誌、trace 與輸入身份保留。
準備階段同期安裝四個測試輸入。
完成身份與型別、紅測及清單前後身份相等。
preparation-handoff.json 保留完整核對。
來源摘要以 regex 與逐行邊界獨立重建。
主代理逐句採納與完整身份稽核完成。
沒有完成獨立複審。
independentPeerReview、humanApprovalGranted、inGameVerified 均為 false。
來源差異沒有轉成機制確認。
Defy Pain PvE 的五個負號字段繼續待審。
封存入口為 releases/proofreading-pass-76/final-verification.json。
全文逐句校對保持未完成。

[PROTOCOL]: Update this header on change, then check AGENTS.md
