# 第278輪：兩NPC與兩取得身份

本輪閱讀兩段完整取得句與7欄。
7個新owner；7欄改文，沒有舊owner遷移。
skills7欄；323份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Zwack Ramble (Vulture Drifts) | Zwack Ramble（禿鷹沙丘） | 4 |
| Zyd Pointedbeak (Stingray Strand) | Zyd Pointedbeak（魟魚湖濱） | 3 |

兩姓名完整保留英文，回退只限固定證據。
不推斷全球缺名；地點依既有固定中文術語。
中央terms及局部terms完全保持，新增引用0。
任務terms及來源衝突陣列為空。
六基礎技能全為普通技能，七欄只核取得身份。
Illusion of Haste兩版共2欄，含1實際PvP。
7改文欄保留舊譯搜尋；OpenCC按固定算法重算。

## 品質自查與待審界限

英文11窗口295行，直接讀，沒有歷史引用。
2NPC全文63行；6完整Acquisition149行。
1PvP全文31行；base1574前30行另讀。
2地點選段52行；182行全文原計畫保留。
不稱已讀兩地點全文。
中文6全文77行，沒有空頁。
預讀與當前快照逐列相等，不重複增算。
44掃描完整物件及原文、4標題與4完整terms主讀。
兩英文姓名標點正規化補查無額外命中。
7完整欄位含key、現譯、owner、baseline、references與三hash已讀。
八警示與兩候選理由主讀，不冒稱全部evidence物件已讀。
277根外exit0且seal一致，只授程序完整性。
代理程序核查不代替直接閱讀，不授語義複審。
Zwack與Krunk Waddle共用兩個生成點。
Zyd與另外五首領共點，固定英文沒有點數。
Zyd困難模式20 Smiting Prayers待審。
中文魟魚湖濱4631/r6606舊首領表缺Zyd。
該缺列不否定固定英文身份。
Stingray Strand Crafter子字串不是本批NPC姓名。
Illusion of Haste的PvE初始移除Crippled、回復5。
PvP無初始移除、回復8；版本身份不授效果數值批准。
生成、捕捉、前置、路線、時序、模式、數值、效果與玩法待審。
未獲獨立語義複審、人工批准或遊戲內核驗。

## 驗證

繁中紅測抓到首筆Zwack舊譯差異，採納前輸入不變。
語言編譯、覆蓋、型別、1330單元與正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
6個skills實體，7欄逐項顯示；沒有catalog顯示宣稱。
skills核sVersion、卡片模式與取得行索引。
每語7顯示、6搜尋、12幾何核對。
繁英合計14顯示、12搜尋、24幾何核對。
幾何依6實體的兩種寬度計算，與搜尋數分開。
兩張skills的322×1100原圖直接檢視，取得行無橫向裁切。
7綁定以HTTP原字節比對public與dist，六包一致。
六包HTTP預載不代表catalog畫面驗收。
Service Worker停用，個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage與provenance。
public只改繁中skills；dist只改繁中skills及重算sw.js。
catalog與其他語言資料包保持原字節。
離線清單與啟動預快取按固定算法重算。
507診斷與2026未核實英文保持。

## 後續改進

累計審讀83281字段；仍有50599字段待審。
已審不同英文12492段，未審出現仍有30338段。
兩種不同英文集合有重疊，不相加推算總數。
累計324份proof與13111條記錄。
texts29362、adaptations84664。
四旗標均false，完整逐句校對未完成。
繼續完整逐句校對，來源條件與身份批准分開。
未提交、推送、發布或部署。
[PROTOCOL]: Update this header on change, then check AGENTS.md
