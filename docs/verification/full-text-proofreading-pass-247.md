# 第247輪：首部曲六首領與四項直接中文姓名

本輪閱讀六段完整英文與30欄。
30個新owner；30欄改文、零欄原譯保持。
catalog2欄與skills28欄；沒有舊owner遷移。
292份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Corbin the Upright (Riverside Province) | 傲然的寇爾比（河畔地帶） | 5 |
| Didn Hopestealer (Snake Dance) | 希望竊賊迪得恩（蛇舞） | 5 |
| Digo Murkstalker (Iron Mines of Moladune) | 黑暗潛行者戴高（莫拉登礦山） | 5 |
| Garr the Merciful (Aurora Glade) | 仁慈的加爾（歐若拉林地） | 5 |
| Gilroy the Stoic (Twin Serpent Lakes) | Gilroy the Stoic（雙頭蛇湖泊） | 5 |
| Ramm the Benevolent (Bloodstone Fen) | Ramm the Benevolent（血石沼澤） | 5 |

Corbin、Didn、Digo與Garr採直接中文姓名。
Corbin大小寫兩模板均支持傲然的寇爾比。
Gilroy與Ramm缺直接中文姓名，保留完整英文。
河畔地帶、莫拉登礦山、歐若拉林地與血石沼澤均為任務。
不混用四個同名據點。
蛇舞與雙頭蛇湖泊為探索區域。
30改文欄保留舊譯搜尋別名，OpenCC字形重算。

## 品質自查與待審界限

八技能完整取得章節、前兩行與下一節已讀。
一新技能窗口直接閱讀；七同文技能窗口引用前輪。
六首領與六地點全文已讀。
20英文窗口1428行與31中文窗口435行已核讀。
31中文窗口均直接閱讀。
20英文快照均核固定雜湊，沒有缺頁。
30欄key、原譯、owner、引用及兩hash已讀。
168條中文匹配與25個標題命中已讀。
六位首領的隨機出現、共用點與捕捉條件保持待審。
Gilroy第32行普通與科瑞塔戰爭出現點差異待審。
河畔第219行Seekers與中文Guards差異待審。
莫拉登第173行傭兵灌注與中文4926/r27266第42行衝突待審。
血石第54至58行Druid卡住與失敗提示例外待審。
歐若拉第80行Less對話與存活保持待審。
歐若拉第209行Demagogue非首領與捕捉限制待審。
前輪Locate Jinzo桑泉谷一欄保持原譯與零owner。
只批准六段完整取得句的NPC姓名與地點身份。
職業、前置、玩法、數值、模式與獎勵待審。

## 驗證

採納前繁中紅測在Didn Hopestealer舊譯失敗。
語言編譯、覆蓋、型別、1330單元及正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
一個catalog與八個skills實體，30欄逐項顯示。
skills核sVersion、卡片模式與取得行索引。
繁英共60次顯示、48次搜尋、36次寬度核對。
四張320原圖直接檢視；catalog定位Didn，skills定位Corbin取得列。
30個綁定以HTTP原字節比對public與dist。
六個HTTP資料包與當前產物一致。
Service Worker停用；個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage及provenance。
public與dist只改繁中catalog、skills及重算sw.js。
其他語言包及英文資料包保持原字節。
離線資源清單與啟動預快取依固定算法重算。
507數字診斷與2026未核實英文字段保持。
provenance仍pending；textOrigins29892、adaptations83253。
前態錨定246封存及根外五份原件。
十一階段收據連續綁定執行前後輸入。
根外程序只驗完整性，不提供獨立語義複審。

## 改進方向與累計進度

累計已審81870字段，仍有52010字段待審。
已審不同英文11962段；仍有未審出現的不同英文30868段。
兩集合有重疊，不能互補相減。
後續繼續正文與取得條件；來源疑點另案核實。
全文校對未完成；四旗標均false。
fullGoalComplete、independentPeerReview、humanApprovalGranted、inGameVerified保持false。
版本1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
