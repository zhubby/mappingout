# 第251輪：十八首領與十七地點身份

本輪閱讀十八段完整英文與40欄。
40個新owner；40欄改文、零欄原譯保持。
catalog9欄與skills31欄；沒有舊owner遷移。
296份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Ennsa Stoneweaver (Altrumm Ruins) | Ennsa Stoneweaver（奧楚蘭廢墟） | 2 |
| Enraged Phantom (Tunnels of the Forsaken) | Enraged Phantom（Tunnels of the Forsaken） | 4 |
| Ensign Charehli (Issnur Isles) | Ensign Charehli（伊斯諾島） | 3 |
| Erzek Runebreaker (Lornar's Pass) | Erzek Runebreaker（洛拿斯通道） | 3 |
| Eshau Longspear (Arkjok Ward) | Eshau Longspear（阿爾科監禁區） | 2 |
| Eshekibeh Longneck (Wilderness of Bahdza) | Eshekibeh Longneck（巴薩荒野） | 2 |
| Eshim Mindclouder (Sunward Marches) | Eshim Mindclouder（向陽邊境） | 4 |
| Esnhal Hardwood (Frozen Forest) | 硬木艾斯那（冰凍森林） | 2 |
| Essam Festerskull (Riverside Province) | Essam Festerskull（河畔地帶） | 2 |
| Euhh Snickersnak (Sage Lands) | Euhh Snickersnak（賢者領地） | 2 |
| Exuro Flatus (Domain of Secrets) | Exuro Flatus（奧秘領地） | 2 |
| Fahralon the Zealous (Domain of Pain) | Fahralon the Zealous（苦痛領地） | 2 |
| Falaharn Mistwarden (Morostav Trail) | Falaharn Mistwarden（摩洛神秘通道） | 2 |
| Falls the Fishfinder (Tangle Root) | Falls the Fishfinder（糾結之根） | 2 |
| Fareed the Unworthy (Sanctum Cay) | Fareed the Unworthy（神聖沙灘） | 1 |
| Fariq Earthturner (Sanctum Cay) | Fariq Earthturner（神聖沙灘） | 1 |
| Fauul the Windburner (Watchtower Coast) | Fauul the Windburner（瞭望塔海岸） | 2 |
| Fawa Torncalf (The Wilds) | Fawa Torncalf（荒原） | 2 |

硬木艾斯那採直接中文姓名。
其餘十七位首領保留完整英文姓名。
Tunnels of the Forsaken缺直接中文名稱，保留完整英文。
苦痛領地與奧秘領地去除入口後綴。
兩領地名稱只改局部canonical survey；舊後綴保留別名。
中央術語保持；舊整句保留搜尋。
三合作任務、一地監、一挑戰任務與十二探索區域分開。
河畔地帶、神聖沙灘與荒原採合作任務地圖。
奧楚蘭廢墟採挑戰任務，不混用據點。
40改文欄保留舊譯搜尋別名，OpenCC字形重算。

## 品質自查與待審界限

24技能完整取得章節、前兩行與下一節已讀。
八新技能窗口直接閱讀；16同文技能窗口引用前輪。
十八首領與十七地點身份已核。
29個NPC及地點全文直接閱讀；六同文地點全文引用。
59英文窗口3426行與38中文窗口1084行已核讀。
24新中文窗口直接閱讀；14同文中文窗口引用前輪。
36非空中文頁全文與兩摘錄分開。
最初5195行中文計畫保留；不宣稱全部已讀。
36同文引用核固定雜湊、窗口與快照，沒有缺頁。
40欄key、原譯、owner、引用及hash已讀。
323條中文匹配、26標題命中及35術語已讀。
Tunnels固定320333/r2740981為毀滅後Reforgedmode地監。
Enraged Phantom固定320412/r2740996。
地監第3層、鑰匙、任務出現與異常保持待審。
奧楚蘭廢墟12683/r2664717為挑戰任務。
挑戰任務計時與首領出現時序保持待審。
兩領地入口後綴不作探索區域正式名稱。
旅者18160的Sage與Tangle錯誤錨文字保留。
直接模板402與414支持賢者領地及糾結之根。
共用出現點、任務排除、路線與捕捉時點保持待審。
三份來源引用已固定複製；原雜湊保持。
初始survey輸出修正前原件保留。
前輪Locate Jinzo桑泉谷一欄保持原譯與零owner。
只批准十八段完整取得句的NPC姓名與地點身份。
職業、前置、玩法、出現、捕捉、模式、數值及獎勵待審。

## 驗證

首次紅測漏語系篩選；繁中與英文失敗原件另存。
執行範圍修正後繁中紅測在Ennsa舊譯失敗。
語言編譯、覆蓋、型別、1330單元及正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
八個catalog與24個skills實體，40欄逐項顯示。
skills核sVersion、卡片模式與取得行索引。
繁英共80次顯示、162次搜尋、128次寬度核對。
四張320原圖直接檢視，均定位Ennsa取得列。
40個綁定以HTTP原字節比對public與dist。
六個HTTP資料包與當前產物一致。
Service Worker停用；個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage及provenance。
public與dist只改繁中catalog、skills及重算sw.js。
其他語言包及英文資料包保持原字節。
離線資源清單與啟動預快取依固定算法重算。
507數字診斷與2026未核實英文字段保持。
provenance仍pending；textOrigins29832、adaptations83483。
前態錨定250封存及根外五份原件。
十一階段收據連續綁定執行前後輸入。
根外程序只驗完整性，不提供獨立語義複審。

## 改進方向與累計進度

累計已審82100字段，仍有51780字段待審。
已審不同英文12022段；仍有未審出現的不同英文30808段。
兩集合有重疊，不能互補相減。
後續繼續正文與取得條件；來源疑點另案核實。
全文校對未完成；四旗標均false。
fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified保持false。
版本1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
