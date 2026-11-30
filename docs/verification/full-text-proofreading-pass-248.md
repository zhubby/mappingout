# 第248輪：極地之眼六首領與五地點身份

本輪閱讀六段完整英文與30欄。
30個新owner；30欄改文、零欄原譯保持。
catalog6欄與skills24欄；沒有舊owner遷移。
293份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Elder Nephilim (Rragar's Menagerie) | Elder Nephilim（拉喀的牢籠） | 5 |
| Fragment of Antiquities (Sepulchre of Dragrimmar) | Fragment of Antiquities（爪格林瑪墳墓） | 5 |
| Gallow Nooseknitter (Riven Earth) | Gallow Nooseknitter（撕裂大地） | 5 |
| Grelk Icelash (Darkrime Delves) | Grelk Icelash（黑霜洞穴） | 5 |
| Havok-kin (Darkrime Delves) | Havok-kin（黑霜洞穴） | 5 |
| Horai Wingshielder (Dalada Uplands) | Horai Wingshielder（達拉達山地） | 5 |

六位首領缺直接中文姓名，均保留完整英文。
Elder Nephilim保持固定英文姓名。
Fragment of Antiquities與Remnant of Antiquities分開。
Havok-kin與Havok Soulwail分開。
拉喀的牢籠、黑霜洞穴與爪格林瑪墳墓為地監。
達拉達山地與撕裂大地為探索區域。
30改文欄保留舊譯搜尋別名，OpenCC字形重算。

## 品質自查與待審界限

十八技能完整取得章節、前兩行與下一節已讀。
六新技能窗口直接閱讀；十二同文技能窗口引用前輪。
六首領與五地點全文已讀。
八個NPC及地點窗口直接閱讀；三同文地點窗口引用前輪。
29英文窗口1226行與三中文窗口131行已核讀。
三中文大型頁只讀名稱行、上下文、節名與表頭。
大型中文頁不聲明全文已讀；最初4620行計畫保留。
29英文快照均核固定雜湊，沒有缺頁。
30欄key、原譯、owner、引用及兩hash已讀。
22條中文匹配與零個標題命中已讀。
拉喀的牢籠固定67860/r2718921；黑霜洞穴63690/r2718926。
爪格林瑪墳墓63756/r2718929；達拉達山地68859/r2732610。
撕裂大地固定68869/r2706482。
中文16127/r26239第36、172、244、256、432行直接支持五地名。
中文15491/r28123的Elder分類不改寫固定英文boss=y。
黑霜第126行任務門檻與第131行地圖不確定保持待審。
墳墓第110行任務門檻與第111行錯殺計數異常待審。
Havok第11、32行模式數量與樓層保持待審。
Gallow第11行蜘蛛出現與第31行重進路線保持待審。
Elder第14行樓層與Grelk第15行通關必殺保持待審。
來源範圍修正前原件與修正腳本完整保留。
前輪Locate Jinzo桑泉谷一欄保持原譯與零owner。
只批准六段完整取得句的NPC姓名與地點身份。
職業、前置、玩法、出現、捕捉、模式、數值及獎勵待審。

## 驗證

採納前繁中紅測在Elder Nephilim舊譯失敗。
語言編譯、覆蓋、型別、1330單元及正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
五個catalog與十八個skills實體，30欄逐項顯示。
skills核sVersion、卡片模式與取得行索引。
繁英共60次顯示、72次搜尋、92次寬度核對。
四張320原圖直接檢視，均定位Elder Nephilim取得列。
30個綁定以HTTP原字節比對public與dist。
六個HTTP資料包與當前產物一致。
Service Worker停用；個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage及provenance。
public與dist只改繁中catalog、skills及重算sw.js。
其他語言包及英文資料包保持原字節。
離線資源清單與啟動預快取依固定算法重算。
507數字診斷與2026未核實英文字段保持。
provenance仍pending；textOrigins29886、adaptations83283。
前態錨定247封存及根外五份原件。
十一階段收據連續綁定執行前後輸入。
根外程序只驗完整性，不提供獨立語義複審。

## 改進方向與累計進度

累計已審81900字段，仍有51980字段待審。
已審不同英文11968段；仍有未審出現的不同英文30862段。
兩集合有重疊，不能互補相減。
後續繼續正文與取得條件；來源疑點另案核實。
全文校對未完成；四旗標均false。
fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified保持false。
版本1.4.10；未提交、推送、發布或部署。

語言編譯首次誤用不存在的命令，退出1且輸入未變。
失敗原日誌與收據保存在command-repair-originals。
正確i18n:compile重跑通過；固定工具原字節保持。
文件補記首次對既有收據獨占寫入而失敗。
失敗收據、日誌與當時文件存於document-repair-originals。
只從已存文件前態重跑；語料與測試結果保持。

[PROTOCOL]: Update this header on change, then check AGENTS.md
