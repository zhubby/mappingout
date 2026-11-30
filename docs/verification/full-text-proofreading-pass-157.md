# 第157輪：技能備註的施法主體與觸發時序

本輪逐句校對20段完整Notes，新增20個字段綁定。
Restoration PvP以父技能6337與版本207631分開核對。
版本維持1.4.10；全文逐文本校對未完成。

## 核心實作

| 固定英文頁 | 字段 | 校對範圍 |
|---|---:|---|
| Melandru's Assault | 1 | 目標為範圍中心；來源bug區段說明寵物沒有實際攻擊鄰近敵人，而以獨立傷害包對目標及附近敵人造成固定5至20傷害，不是加傷 |
| "Can't Touch This!" | 1 | 兩種敵方技能例外與友方接觸技能不消耗次數均保留 |
| Recall | 1 | 維持者是施法者，不是目標；分開目標死亡、解除加持與施法者死亡 |
| Deathly Swarm | 1 | 非投射魔法仍有延遲；依啟動後1、2、3秒逐次命中，後兩次的範圍中心分別是第一與第二個目標，不是都以首個目標為中心 |
| Retribution | 1 | 反傷不減原攻擊傷害，為神聖傷害，向上取整至少1 |
| Boon Signet | 1 | 無期限不代表不能被下一技能消耗；治療祈禱復活魔法會結束效果且無額外治療，補回原譯漏掉的結束 |
| Weapons of Three Forges | 1 | 未指定盟友故不觸發指揮者療法的除病症，不是移除條件 |
| "I Am Unstoppable!" | 1 | 既有殘廢會被移除；Frigid Armor是病症免疫類比的例外 |
| Battle Rage | 1 | 僅增加攻擊基本怒氣，不增加額外攻擊效果授予的怒氣 |
| Vengeance | 1 | 敵人除加持會殺死己方隊員，掩護加持用來保護復仇意志；不是從敵人身上移除加持 |
| Mirrored Stance | 1 | 使用敵人屬性階，僅複製受降咒期間新啟用的態勢，取最近一次；不是敵人施法時才複製 |
| Power Block | 1 | PvE限定或無對應屬性時只停用該技，不擴及其他稱號及無屬性技能 |
| Well of the Profane | 1 | 每次進入才移除加持，不是持續剝除池內新取得的加持 |
| Berserker Stance | 1 | 來源apparently的觀察性不確定保留，不把完成啟動與技能生效的時序宣稱為遊戲實測 |
| Restoration (PvP) | 1 | 間接復活可繞過凍土，但不能在凍土之靈範圍內施放，兩條限制並存 |
| Signet of Stamina | 1 | 跑圖時不攻擊可保留體力加成；無期限及無維持消耗分開 |
| Frenzied Defense | 1 | secondary warriors是副職戰士，不是二級角色；唯一性限定無屬性且提供格擋的技能 |
| Ancestors' Rage | 1 | 此技能是被施放於目標，暗影步位於目標自己的佇列，不是目標先使用此技能 |
| Healer's Covenant | 1 | 5與10是基礎能量成本，20至80%及10至40%是減少比例；不是能量損失病症 |
| Aura of Displacement | 1 | 主職暗殺者與PvP專用角色是兩個條件，不是僅初級PvP刺客 |

Vengeance修正掩護加持的因果。
敵人移除復仇意志會使己方隊員死亡。
Aura of Displacement將靈本身列為不可指定的對象。
Ancestors' Rage分開施法者與目標的技能佇列。
Deathly Swarm保留1、2、3秒及前一次目標的範圍中心。
Boon Signet補回使用復活魔法時會結束效果的條件。

## 品質自查與來源界限

主代理讀取20頁固定英文全文及54份中文名稱頁。
中文來源只支持名稱；舊效果、數值及取得條件不導入。
缺固定名稱身份的技能、模式、銘文與符文保持英文。
Berserker Stance的apparently保留為來源觀察的不確定。
Well of the Profane只確認固定頁內論壇來源連結，未另訪論壇。
來源異常與錯誤註記保留，不改寫成遊戲內實證。
99項語義角色逐項核對；202份舊proof原字節保持。
完整Notes不代表整頁其他字段均已審。
第68、79、81、85、88、102及104輪歷史暫緩保持。

## 驗證

型別、1,321項單元及正式構建通過。
40例Chrome通過：20版本各驗繁體與英文。
繁體案例另驗英文原文切換，完整正文逐字核對。
每例核對HTTP原字節、真實worker與零個人寫入。
檢查1440、390及320像素寬度；保存60張截圖。
主代理實際檢視範圍記於visual-reading.json，其餘未宣稱逐張檢視。
未執行其餘既有瀏覽器清單或Edge。
507項數字診斷及accuracy-audit原字節保持。
2,026項未核實英文保持；provenance仍為pending。
textOrigins為31,792；adaptations為70,149。
src、scripts、tests、e2e、原始五包與英文投影原字節保持。
public只改skills繁體包；dist另改Service Worker版本。
根外完整性讀回不等同獨立語義複審。

## 改進方向與累計進度

累計已審68,764字段，仍有65,116字段待審。
已審不同英文10,122段；仍有未審出現的不同英文32,769段。
累計203份proof檔、10,680條記錄；本輪沒有owner遷移。
後續繼續逐段閱讀技能、任務及目錄長文；來源矛盾保持明示。
fullGoalComplete、independentPeerReview、humanApprovalGranted與inGameVerified均為false。
未提交、推送、發布、部署或升版。

[PROTOCOL]: Update this header on change, then check AGENTS.md
