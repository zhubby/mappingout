# 第268輪：十八NPC與十三取得身份

本輪閱讀十八段完整取得句與44欄。
44個新owner；44欄改文，沒有舊owner遷移。
catalog15欄、skills29欄；313份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Sakalo Yawpyawl (Witman's Folly) | 薩卡老堯普堯爾（威特曼的怪異建築） | 2 |
| Sala Chillbringer (Snake Dance) | 刺骨惡魔紗拉（蛇舞） | 4 |
| Salani Pippip (Witman's Folly) | 薩拉尼皮皮（威特曼的怪異建築） | 4 |
| Salke Fur Friend (Melandru's Hope) | Salke Fur Friend（梅蘭朵的盼望） | 2 |
| Samira Dhulnarim (Kessex Peak) | Samira Dhulnarim（凱席斯山峰） | 2 |
| Sapph Blacktracker (Snake Dance) | 黑暗追蹤者紗璞（蛇舞） | 4 |
| Sarlic the Judge (Abaddon's Mouth) | 判官沙立克（地獄隘口） | 2 |
| Sarss, Stormscale (Maishang Hills) | Sarss, Stormscale（麥尚山丘） | 2 |
| Sayad the Bloodless (Gates of Kryta) | 無血的沙亞（科瑞塔之門） | 2 |
| Scelus Prosum (Hell's Precipice) | 賽勒斯 普洛桑（地獄懸崖） | 2 |
| Scourgewind, Elder Guardian (Silent Surf) | Scourgewind, Elder Guardian（寂靜之浪） | 3 |
| Screamingclaw (Prophet's Path) | 嘯爪斯克林（先知之路） | 1 |
| Scribe Wensal (Nundu Bay) | Scribe Wensal（納度灣） | 4 |
| Seacrash, Elder Guardian (Maishang Hills) | Seacrash, Elder Guardian（麥尚山丘） | 2 |
| Seaguard Eli (Boreas Seabed) | Seaguard Eli（風神海床） | 2 |
| Seaguard Gita (Boreas Seabed) | 海洋守衛 基塔（風神海床） | 2 |
| Seaguard Hala (Boreas Seabed) | Seaguard Hala（風神海床） | 2 |
| Seed of Suffering (Domain of Fear) | Seed of Suffering（恐懼領地(恐懼之門外)） | 2 |

九個直接中文姓名與九個完整英文姓名分開。
賽勒斯 普洛桑、海洋守衛 基塔保留來源內部空格。
Sarss、Scourgewind與Seacrash保留英文逗號及完整稱號。
九個英文回退只限定本批證據範圍，不推斷全球缺名。
十三身份為五合作任務與八探索區。
地獄隘口、風神海床、科瑞塔之門、地獄懸崖、納度灣分列。
五任務各補16745/r29178與16746/r26757兩個直接引用。
風神海床另補13220/r21858 Mission模板，共十一引用。
風神海床探索區模板不能取代本批合作任務身份。
舊科瑞塔關所只作歷史別名；中央術語原字節保持。
26基礎技能15精英、11普通；44欄32精英、12普通。
Mist Form、Lightning Reflexes、Signet of Judgment按版本分綁。
三組實為3／2／3共8欄，首稿9欄誤記由v2更正並保留。
Mist Form的PvP有80%治療限制；兩版重施20秒。
Lightning Reflexes重施PvE30秒、PvP45秒；普通態勢。
Signet of Judgment傷害PvE15..75、PvP5..50；PvP半射程。
上述差異只分版本，不授數值或機制校對批准。
44改文欄保留舊譯搜尋，OpenCC按固定算法重算。

## 品質自查與待審界限

英文57窗口3175行：29新窗口1627行、28同文引用。
新讀18NPC全文806行、7技能窗口64行、四地點全文757行。
26技能Acquisition、前兩行與下一節均直接讀過，共435行。
中文43窗口339行：20新窗口103行、23同文引用。
955行原中文全文計畫保持，不宣稱全讀。
地獄隘口只30/97行、三部曲捕捉只29/578行。
三PvP頁全文111行、三base各前26行共78行另讀。
16745與16746任務模板全文152行另讀。
44欄key、現譯、owner、baseline、references及三hash已完整閱讀。
355名稱掃描分278同文組，由子代理實讀並保留索引與metadata。
34標題與31術語完整物件由子代理審讀。
主代理讀回18決策與九疑點，不冒稱直接逐筆讀355掃描。
主代理讀22警示陳述及88補充原行。
88行包含82英文身份欄與6中文旅者選行。
76證據物件不稱全欄實讀；旅者不稱全文閱讀。
51同文直接引用綁19歷史原件，originals為258／259／260。
267只供英文10650與中文12603兩直接窗口。
261至266未供重用，不從排除推斷其目前封存狀態。
歷史缺省旗標不當作false；不遞迴核歷史巢狀根外收據。
267根外v3程序讀回成功，原exit1與兩項精確轉態保留。
267補充報告及scout地圖兩行轉態不授獨立語義審核。
Sakalo與Salani四點五首領缺一，Sala與Sapph四共用點分開。
Salke怪物Charm Animal捕捉、Sarlic生成及Scelus約五分鐘待審。
Scribe順序、Seacrash復活、Seed過橋戰術均待審。
Seaguard敵方、據點非傭兵與其他傭兵身份分開。
Screamingclaw第9行map1-text錯貼Perdition Rock保持原件。
其正文與Locations支持先知之路；不採錯貼地圖名。
旅者尼伯山丘及五處探索者通道錯貼不採正名。
來源僅改readingReceipt、scope與status。
本批只審完整取得句NPC姓名與括號身份。
生成、捕捉、前置、時序、路線、模式、數值與玩法仍待審。
未獲獨立語義複審、人工批准或遊戲內核驗。

## 驗證

採納前繁中紅測在Sakalo舊譯失敗。
語言編譯、覆蓋、型別、1330單元與正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
15個catalog與26個skills實體，44欄逐項顯示。
skills核sVersion、卡片模式與取得行索引。
每語言44顯示、99搜尋、82幾何核對。
繁英合計88顯示、198搜尋、164幾何核對。
四張320原圖直接檢視，兩資料集均定位Sakalo。
44綁定以HTTP原字節比對public與dist，六包一致。
Service Worker停用，個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage與provenance。
public與dist只改繁中catalog、skills及重算sw.js。
其他語言及英文資料包保持原字節。
離線清單與啟動預快取按固定算法重算。
507診斷與2026未核實英文保持。

## 總進度

累計審讀82862字段；仍有51018字段待審。
已審不同英文12328段，未審出現仍有30502段。
兩種不同英文集合有重疊，不相加推算總數。
累計314份proof與12947條記錄。
texts29526、adaptations84245。
四旗標均false，完整逐句校對未完成。
未提交、推送、發布或部署。
[PROTOCOL]: Update this header on change, then check AGENTS.md
