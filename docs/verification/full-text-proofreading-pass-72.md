# 第七十二輪：攻擊觸發、病症主體與結束事件

本輪逐句校對 40 組英文、83 個字段。
範圍涵蓋 40 個技能版本及 40 頁固定修訂。
新增 75 個精確 owner，全部修訂原繁中草稿。
8 個既有 owner 保留原譯，沒有遷移。
累計 64,429 個已審字段，69,451 個字段待審。
全文逐句校對保持未完成。
維持 1.4.10，沒有提交、推送、發布或部署。

## 逐句決策

Frigid Armor 譯為不會被點燃。
不表示移除既有燃燒；Notes 的異常保持。
物理傷害護甲與燃燒效果分開。
Storm Djinn Haste 的移速與下一句移動耗能分開。
Well of Suffering 保留負號及衰減刻度。
Holy Wrath 保留下一組攻擊傷害次數、66% 反傷與單次上限。
三個既有 owner 保持，新同文字段採同譯。
Defender Zeal 的命中者是敵人，能量受者是你。
不限定敵人必須命中施法者。
Unseen Fury 只禁止目盲敵人格擋。
Icy Veins 的附近傷害在目標死亡時觸發。

Blazing Finale 的 PvE 與 PvP 燃燒數列分開。
結束事件以非靈盟友為中心，範圍為相鄰。
Finale of Restoration 正文與 Notes 為治療。
簡述 gain 差異保持，不轉成遊戲內核驗。
Energizing Finale 的能量受者為該盟友。
Mark of Rodgort 的每名敵人限受此降咒者。
不擴張成全場所有敵人。
Mirrored Stance 在敵人進入態勢時複製。
Notes 的敵人屬性與初始效果界限保持。
Scribe Insight 的紋章能量由使用者取得。
Critical Eye 的額外機率以百分點相加。
保留原數列與百分比符號。
Way of the Fox 同時保留時間窗口與攻擊次數。
Shadow of Haste 保留正常移速基準。
Spinal Shivers 同時要求技能使用中與冰凍傷害。
敵人被中斷；施法者失去能量或降咒結束。
Wielder Zeal 由武裝魔法施法者取得能量。

Healer Boon 原文用句點切出期限片段。
本輪只譯 10…46…55 秒，不擅補相鄰兩項 50% 效果。
Avatar of Grenth 區分黑暗與暗影傷害。
體力偷取不改為治療。
Nightmare Weapon 使用既有名稱夢魘武裝。
下三次攻擊的效果屬下一句。
Kinetic Armor 的護甲與下一句施法更新事件分開。
Call of Protection 的基礎傷害減免由動物夥伴取得。
Symbiotic Bond 將寵物承傷的一半轉移給主人。
Notes 的護甲後、其他減傷前計算界限保持。
Life Siphon 的兩個舊 owner 保留格用詞與負號數列。
Trapper Focus 的不容易中斷不改為完全免疫。
求生屬性、加號與零值保持。
Troll Unguent 與 Healing Breeze 使用再生刻度。
Tryptophan Signet 同時降低移動速度與攻擊速度。
Shadow Walk 的無效果窗口不合併暗影步或停用效果。
Never Surrender PvE 的三個舊 owner 保持。
低血條件、音量範圍及施放時判斷的 Notes 分開。

Mending Refrain PvE 目標限非靈盟友。
PvP 的再生受者是自身。
Cacophony 由使用戰嚎或聖歌的敵人承受傷害。
Vow of Strength 與兩版 Hundred Blades 在攻擊時觸發。
不擅加命中條件；砍擊傷害與武器本身分開。
Armor of Sanctity 的病症條件屬傷害來源敵人。
Heal as One 的偷取體力者是動物夥伴。
不把受者改為主人或加入初始復活句。

## 採納與資料身份

新增 skill-complete-context-pass-72.json。
40 條記錄綁定 75 個新字段位置。
原有 118 份校對檔原字節保持。
累計 119 份校對檔、8,609 條記錄。
已審不同英文為 8,123 段。
仍有未審出現的不同英文 34,840 段。
本輪新增 37 段已審不同英文。
三組同文已有舊 owner，不重複計數。
兩集合有重疊，不能互補計數。
五套資料的同文閉包逐欄核對。
只有技能繁中包的 75 個新字段改文。
8 個所選既有字段保持原譯。
原始資料、英文包、基線與其餘四套繁中包保持。
數值、ID、頻率與正文模板保持。
provenance 新增 75 個適配來源。
40 個舊整句來源移除，沒有新增整句來源。
只有技能資料集的來源元資料改變。
523 項數字診斷與 2,026 個未核實英文原字節保持。
12,266 份歷史及 183 份修改前副本保持。

## 測試範圍

語言編譯、測試型別及正式構建通過。
1,308 項單元測試、35 個文件通過。
單元測試完成後才執行正式構建。
Chrome 本輪 16 個雙語專項案例全部通過。
16 例涵蓋全部 83 個字段及 40 個版本。
283 是正式登錄清單數，不是執行或通過數。
本輪沒有執行完整 283 例回歸或 Edge。
第71輪保留為歷史，不計為本輪執行。

完成 332 次雙語包字段讀回。
40 版本完成 160 次查詢，84 次命中、76 次排除。
完成 747 次文字幾何與數值讀回。
寬度為 1,440、390 及 320 像素。
480 份 HTTP 本文與正式產物原字節核對。
繁中原文切換及還原逐次斷言。
零個人資料寫入只涵蓋本輪 16 例。
4 個繁中完整英文原標籤查詢命中。
36 個純英文條件全文查詢排除。
英文頁排除未載入的中文字段。
本輪沒有修改搜尋實作。

24 張正式 320px 原圖逐張直接檢視。
所選文字沒有水平裁切。
截圖每組只含最後一個版本。
不宣稱全部 40 版本直接視覺審查。
83 字段另有三寬度幾何證據。
相鄰正文、分類及其他效果保持原覆蓋狀態。
Critical Eye 的「暴擊率%」標籤仍為舊草稿。
Shadow Walk 的「沒有任何反應」正文不納本輪。
Heal as One 上方「在受到攻擊時會竊取」舊正文不納本輪。

## 失敗與界限

修改前八個繁中紅測均預期失敗。
失敗位於真實 HTTP 繁中字段比較的第93行。
八例執行前後產品與測試七樹保持。
執行期間新增本輪 preflight.py 稽核腳本。
完整追蹤輸入有此一項變化，原執行記錄保留。
紅測日誌、trace 與輸入身份保留。
來源摘要以 regex 與逐行邊界獨立重建。
主代理逐句採納與完整身份稽核完成。
子代理任務正文經閘道遺失，沒有完成獨立複審。
independentPeerReview、humanApprovalGranted、inGameVerified 均為 false。
來源差異沒有轉成機制確認。
Defy Pain PvE 的五個負號字段繼續待審。
封存入口為 releases/proofreading-pass-72/final-verification.json。
全文逐句校對保持未完成。

[PROTOCOL]: Update this header on change, then check AGENTS.md
