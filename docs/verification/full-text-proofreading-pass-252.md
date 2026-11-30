# 第252輪：十八首領與十六地點身份

本輪閱讀十八段完整英文與46欄。
46個新owner；46欄改文、零欄原譯保持。
catalog11欄與skills35欄；沒有舊owner遷移。
297份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Fawl Driftstalker (Snake Dance) | 漂流惡魔帕窩爾（蛇舞） | 3 |
| Faze Magekiller (Cathedral of Flames) | Faze Magekiller（火焰大教堂） | 3 |
| Featherclaw (Snake Dance) | 利爪培得（蛇舞） | 3 |
| Featherfist (Prophet's Path) | Featherfist（先知之路） | 1 |
| Fendar Stonestance (Iron Horse Mine) | Fendar Stonestance（鐵馬礦山） | 2 |
| Fenrir (Norrhart Domains) | 芬瑞（諾恩之心領地） | 3 |
| Ferk Mallet (Ring of Fire) | 巨鎚坡克（火環群島） | 2 |
| Flame Djinn (Catacombs of Kathandrax) | Flame Djinn（卡山卓司墓穴） | 3 |
| Flame of Fervor (Domain of Fear) | Flame of Fervor（恐懼領地） | 2 |
| Flamemaster Maultooth (Warband of Brothers) | Flamemaster Maultooth（戰爭軍團之友） | 4 |
| Flange Sullenrage (Diviner's Ascent) | Flange Sullenrage（預言者之坡） | 3 |
| Flash Darkspine (Ettin's Back) | 黑脊普拉希（雙頭怪隱匿地） | 1 |
| Flaw Rootplague (Ettin's Back) | 瘟疫源弗洛（雙頭怪隱匿地） | 2 |
| Flint Fleshcleaver (Grenth's Footprint) | 切肉者弗林特（古蘭斯的足跡） | 2 |
| Fluum Banzo (Divinity Coast) | Fluum Banzo（神聖海岸） | 3 |
| Flyt Stormbeak (Nebo Terrace) | Flyt Stormbeak（尼伯山丘） | 3 |
| Foalcrest Darkwish (Mourning Veil Falls) | Foalcrest Darkwish（哀傷之幕瀑布） | 3 |
| Fondalz the Spiteful (Poisoned Outcrops) | Fondalz the Spiteful（劇毒地表） | 3 |

漂流惡魔帕窩爾、利爪培得、芬瑞、巨鎚坡克採直接中文姓名。
黑脊普拉希、瘟疫源弗洛與切肉者弗林特採直接中文姓名。
其餘十一位首領保留完整英文姓名。
恐懼領地去除入口後綴；舊後綴保留局部別名。
中央術語保持；舊整句保留搜尋。
兩合作任務、兩地監、一任務與十一探索區域分開。
神聖海岸與火環群島採合作任務地圖。
兩任務不混據點後綴；火環群島地域另列。
Maultooth位於戰爭軍團之友任務，不混火焰大教堂地監。
Flame Djinn只核卡山卓司墓穴首領，排除熔爐類首領。
Haste中文頁命名技能，不提供NPC中文姓名。
46改文欄保留舊譯搜尋別名，OpenCC字形重算。

## 品質自查與待審界限

33技能完整取得章節、前兩行與下一節已讀。
12新技能窗口直接閱讀；21同文技能窗口引用前輪。
十八首領與十六地點身份已核。
26個NPC及地點全文直接閱讀；八同文地點全文引用。
67英文窗口3268行與49中文窗口1274行已核讀。
34新中文窗口直接閱讀；15同文中文窗口引用前輪。
46非空中文頁全文與三摘錄分開。
最初5862行中文計畫保留；不宣稱全部已讀。
44同文引用核固定雜湊、窗口與快照，沒有缺頁。
46欄key、原譯、owner、引用及hash已讀。
452條中文匹配、33標題命中及34術語已讀。
掃描第181筆截斷後已補讀。
恐懼領地8990/r2631206為探索區域。
中文16128/r26235第495行br後為入口說明。
Maultooth71968/r2413773第11行與技能4341、2434核任務身份。
Flame22570/r2687955第18、21、35行核兩場景身份。
旅者18160錯誤錨文字不覆蓋直接模板416與408。
Fawl、Featherclaw、Fendar及五首領共用出現點待審。
Faze鑰匙任務及敵對時序、Fenrir職業及技能書待審。
Ferk同行怪物與雷達伏敵、Flame戰術及異常待審。
Maultooth擊殺結束及英雄限制、Flange出現保持待審。
Foalcrest隊伍巡邏及Trading Blows另一場景待審。
Diviner任務、Fear前置與15%減速及捕捉資格待審。
Grenth巡邏敵對、Iron任務戰術及八人路線待審。
Mourning任務蛋與伏敵、Poison任務與數量待審。
Divinity獎勵、淨化、跟隨、對話、bonus及異常待審。
Ring前置、塔效果、bonus交付及Eidolon條件待審。
兩份來源引用已固定複製；原雜湊保持。
記憶體投影前態失敗原件及修正版保留。
前輪Locate Jinzo桑泉谷一欄保持原譯與零owner。
只批准十八段完整取得句的NPC姓名與地點身份。
職業、前置、玩法、出現、捕捉、模式、數值及獎勵待審。

## 驗證

採納前繁中紅測在Fawl Driftstalker舊譯失敗。
語言編譯、覆蓋、型別、1330單元及正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
十一個catalog與33個skills實體，46欄逐項顯示。
skills核sVersion、卡片模式與取得行索引。
繁英共92次顯示、174次搜尋、176次寬度核對。
四張320原圖直接檢視，均定位Fawl取得列。
46個綁定以HTTP原字節比對public與dist。
六個HTTP資料包與當前產物一致。
Service Worker停用；個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage及provenance。
public與dist只改繁中catalog、skills及重算sw.js。
其他語言包及英文資料包保持原字節。
離線資源清單與啟動預快取依固定算法重算。
507數字診斷與2026未核實英文字段保持。
provenance仍pending；textOrigins29814、adaptations83529。
前態錨定251封存及根外五份原件。
十一階段收據連續綁定執行前後輸入。
根外程序只驗完整性，不提供獨立語義複審。

## 改進方向與累計進度

累計已審82146字段，仍有51734字段待審。
已審不同英文12040段；仍有未審出現的不同英文30790段。
兩集合有重疊，不能互補相減。
後續繼續正文與取得條件；來源疑點另案核實。
全文校對未完成；四旗標均false。
fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified保持false。
版本1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
