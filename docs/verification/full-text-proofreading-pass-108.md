# 第一百零八輪：已審殘廢字形原位補正

本輪只將已審譯文的「殘癈」統一為「殘廢」。
依據是zh-TW-editorial的Crippled用詞與查詢別名。
舊固定Fandom採「殘癈」，其證據保持。
五頁固定wikitext已完整閱讀。
五套同文閉包精確涵蓋九個skills字段。
全部字段已有owner；本輪新增owner為0。
四份現行proof的五條記錄原位重審。
只改text與reason；英文、bindings、索引及身份保持。
其餘150份proof原字節保持。
第107輪及全部歷史封存原件保持。
24份採納前副本保留四proof與四fixture原字節。

Crippling Dagger保留一般一半施放距離與移動前提。
Crippling Victory保留體力比較及相鄰敵人傷害。
Illusion of Haste保留初始移除，不增加全期限免疫。
其結束與重施Notes保持。
Harrier PvE保留攻擊；PvP保留近戰攻擊。
兩版本各保留持續窗口與每次病症期限。

| 完整英文 | 字段 | 補正後繁中 |
| --- | ---: | --- |
| Half Range Spell. Projectile: deals 15…51…60 earth damage. Inflicts Crippled condition (3…13…15 seconds) if target foe is moving. | 1 | 咒文魔法，施放距離為一般的一半。投射物：造成15…51…60點土系傷害。若目標敵人正在移動，施加持續3…13…15秒的殘廢。 |
| Scythe Attack. (3…7…8 seconds) Cripples target foe. If your health is greater than target foe's, all adjacent foes take 10…26…30 earth damage. | 1 | 鐮刀攻擊。使目標敵人殘廢，持續3…7…8秒。若你的體力高於目標敵人，對所有相鄰敵人造成10…26…30點土系傷害。 |
| For 5…10…11 seconds you are no longer Crippled, and you move 33% faster | 3 | 移除你的殘廢病症，並使你的移動速度提高 33%，持續 5…10…11 秒。 |
| For 5…17…20 seconds, attacks against moving foes also Cripple that foe for 2…8…9 seconds | 2 | 持續 5…17…20 秒，對移動中敵人發動的攻擊也會使該敵人殘廢 2…8…9 秒。 |
| For 5…17…20 seconds, melee attacks against moving foes also Cripple those foes for 2…8…9 seconds | 2 | 持續 5…17…20 秒，對移動中敵人發動的近戰攻擊也會使該敵人殘廢 2…8…9 秒。 |

## 驗證與界限

九個字段皆只改殘廢字形，條件與數列保持。
實際numericIssues比較五組補正前後結果，提示精確相同。
Illusion三字段保留既有quantity-order提示。
509項數字診斷與2,026項未核實英文數量保持。
只有三條既有數字診斷的chinese字形同步。
其他診斷結構與內容精確保持。
provenance只更新九項agent-proofread的譯文雜湊與reason。
kind、審查狀態、英文與證據雜湊保持。
adaptation與text origin沒有新增或刪除。
只有skills資料包元資料改變。
四份舊fixture按完整文字精確替換，舊機器譯文負查詢保持。
原始資料、英文包、基線、來源快照與產品程式保持。
歷史暫緩68、79、81、85、88、102、104及未選定閉包保持。
正式版本保持1.4.10。

五份受影響spec的型別檢查通過。
語言編譯、構建與1,317項單元通過，共36文件。
三個紅測均在舊字形與新預期比較處失敗，retry為0。
首次準備腳本讀錯aliases外層；原件與根因保留。
該失敗沒有改動產品；修訂後準備通過。
紅測分析器首次未移除ANSI色碼，字形字串比對失敗。
修訂分析器移除色碼後確認三例皆為精確舊字形失敗。
原分析器、失敗收據與紅測原件保持。
首個preflight要求覆蓋報告原字節保持，因產生時間更新而失敗。
修訂門禁逐項保持全部內容，只允許generatedAt落在實際coverage執行期間。
原失敗收據保持；修訂後全庫門禁通過。
採納後Chrome六例通過，retry均為0。
803是登錄清單數；其餘797例與Edge未跑。
完成60份HTTP本文與public、dist原字節比較。
完成36次包字段及30次完整文字查詢。
其中正查詢20次、舊字形排除10次。
完成21次可見文字與63次幾何讀回。
完成63次效果數值及7次繁中還原。
三種寬度為1440、390與320px。
兩個簡述不直接顯示，只由HTTP與查詢驗收。
七個效果字段完成繁中、英文原文與英文介面展示。
15個320px原圖逐張直接檢視，共6個不同雜湊。
原圖只含Illusion與Harrier PvP選定效果。
Harrier PvE只有自動文字、數值及幾何讀回。
零個人資料寫入只涵蓋本輪六例。

累計66,868字段已審，67,012字段待審。
校對檔仍為154份、10,115條記錄。
已審不同英文9,557段，未審出現的不同英文33,334段。
兩集合有重疊，不能互補計數。
全文逐句校對仍未完成。
主代理原位採納與身份稽核完成。
獨立複審、人工批准及遊戲內核驗均為false。
獨立程序讀回只證明身份，不提供語義批准。
未提交、推送、發布或部署。
證據入口：releases/proofreading-pass-108/final-verification.json。

[PROTOCOL]: Update this header on change, then check AGENTS.md
