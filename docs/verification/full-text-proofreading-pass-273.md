# 第273輪：十八NPC與七任務取得身份

本輪閱讀十八段完整取得句與44欄。
44個新owner；44欄改文，沒有舊owner遷移。
catalog18欄、skills26欄；318份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| The Afflicted Cho (Dragon's Throat) | The Afflicted Cho（龍喉 (挑戰任務)） | 2 |
| The Afflicted Hsin Jun (Unwaking Waters) | The Afflicted Hsin Jun（沉睡之水） | 3 |
| The Afflicted Huu (Dragon's Throat) | The Afflicted Huu（龍喉 (挑戰任務)） | 3 |
| The Afflicted Jingme (Unwaking Waters) | The Afflicted Jingme（沉睡之水） | 2 |
| The Afflicted Lau (Unwaking Waters) | The Afflicted Lau（沉睡之水） | 2 |
| The Afflicted Meeka (Dragon's Throat) | The Afflicted Meeka（龍喉 (挑戰任務)） | 3 |
| The Afflicted Mei (Dragon's Throat) | The Afflicted Mei（龍喉 (挑戰任務)） | 3 |
| The Afflicted Pana (Unwaking Waters) | The Afflicted Pana（沉睡之水） | 2 |
| The Afflicted Rasa (Dragon's Throat) | The Afflicted Rasa（龍喉 (挑戰任務)） | 2 |
| The Afflicted Shen (Unwaking Waters) | The Afflicted Shen（沉睡之水） | 2 |
| The Afflicted Susei (Dragon's Throat) | The Afflicted Susei（龍喉 (挑戰任務)） | 2 |
| The Afflicted Tamaya (Dragon's Throat) | The Afflicted Tamaya（龍喉 (挑戰任務)） | 3 |
| The Afflicted Thu (Vizunah Square) | The Afflicted Thu（薇茹廣場） | 2 |
| The Afflicted Xi (Dragon's Throat) | The Afflicted Xi（龍喉 (挑戰任務)） | 2 |
| The Ancient (Arborstone) | The Ancient（亭石） | 2 |
| The Drought (Rilohn Refuge) | The Drought（里歐恩難民營） | 3 |
| The Inquisitor (Iron Mines of Moladune) | The Inquisitor（莫拉登礦山） | 4 |
| The Judge (Thunderhead Keep) | 審判者（雷雲要塞） | 2 |

審判者依5502/r7961直接模板；十七姓名完整保留英文。
英文回退只限固定證據，不推斷全球缺名。
Thu、Xi及Susei不套星期四、習慣或水星。
The Ancient Forest與Sarlic the Judge不是本批NPC。
十八段為8挑戰任務及10合作任務。
七不同身份為1挑戰任務及6合作任務。
龍喉挑戰任務與同名據點分開。
沉睡之水合作任務與探索區及兩據點分開。
薇茹廣場合作任務不當本地或外地據點。
薇如廣場舊字變體單列，不覆寫中央terms。
亭石依12597第1行、16745第53行及16746第16行。
里歐恩難民營依16745第33行及16746第64行。
沉睡之水依13230第1行、16745第20行及16746第51行。
三個局部terms共八引用；中央terms原字節保持。
16基礎技能含12精英4普通；44欄40精英4普通。
三PvP組共12欄，含4個實際PvP取得欄。
Stolen Speed、Shadow Form及Enraged Smash分版。
44改文欄保留舊譯搜尋；OpenCC按固定算法重算。

## 品質自查與待審界限

英文41窗口2238行：30新1389行、11同文引用。
新讀18NPC全文524行、8技能窗口95行及四任務全文770行。
NPC預讀依快照綁定目前scope，不增算重複閱讀。
16技能完整Acquisition、前兩行與下一節269行直接讀。
中文24窗口241行：11新78行、13同文引用。
22全文窗口及2選段分列；388行全文原計畫保留。
莫拉登礦山47選行、雷雲要塞22選行不稱全文。
222名稱掃描及全部metadata、20標題、25terms主讀。
44完整欄位含key、現譯、owner、baseline、references與三hash已讀。
三PvP全文103行及三base前30行90行另讀。
七任務身份各前20行140行另讀，不稱七頁新全文。
四補充中文全文154行與引用窗口重疊，不增算新窗口。
24警示主讀，不冒稱所有證據物件逐欄實讀。
PvP說明曾把adrenaline寫成士氣，v2改用英文原詞。
原收據保留，候選文字與綁定不變。
24直接引用綁11原件；259固定副本供引用。
258及260只保存狀態；261至266不供重用。
不推斷261至266現行封存狀態。
272根外exit0且seal一致，只授程序完整性。
代理完整性核查不代替主讀，不授語義複審。
Jingme技能待核、Mei立即消失及Cho生成條件待審。
龍喉計時、重生、首領加時與leash verify待審。
Drought非demonic與任務頁demon稱呼差異待審。
Inquisitor逃跑、Judge兩地等級及徽章verify待審。
生成、捕捉、前置、路線、時序、模式、數值與玩法仍待審。
未獲獨立語義複審、人工批准或遊戲內核驗。

## 驗證

採納前繁中紅測須抓到舊譯差異。
語言編譯、覆蓋、型別、1330單元與正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
12個catalog與16個skills實體，44欄逐項顯示。
skills核sVersion、卡片模式與取得行索引。
每語44顯示、108搜尋、56幾何核對。
繁英合計88顯示、216搜尋、112幾何核對。
幾何依28實體的兩種寬度計算，與搜尋數分開。
四張320原圖直接檢視，取得行沒有橫向裁切。
44綁定以HTTP原字節比對public與dist，六包一致。
Service Worker停用，個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage與provenance。
public與dist只改繁中catalog、skills及重算sw.js。
其他語言與英文資料包保持原字節。
離線清單與啟動預快取按固定算法重算。
507診斷與2026未核實英文保持。

## 總進度

累計審讀83093字段；仍有50787字段待審。
已審不同英文12418段，未審出現仍有30412段。
兩種不同英文集合有重疊，不相加推算總數。
累計319份proof與13037條記錄。
texts29436、adaptations84476。
四旗標均false，完整逐句校對未完成。
未提交、推送、發布或部署。
[PROTOCOL]: Update this header on change, then check AGENTS.md
