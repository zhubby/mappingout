# 第183輪：48技能名稱與友敵、場景、等級界限

本輪批准48個技能名稱、336個新字段綁定。
每個同文字段分別核對固定來源及角色。
沒有舊owner遷移；顯示文字保持。
版本維持1.4.10。

## 核心實作

| 英文名稱 | 繁體名稱 | 新字段 |
|---|---|---:|
| Call of Haste | 敏捷呼喊 | 7 |
| Cautery Signet | 淨潔紋章 | 7 |
| Conjure Flame | 召喚火焰 | 7 |
| Crippling Slash | 致殘斬擊 | 7 |
| Cruel Spear | 殘酷之矛 | 7 |
| Cultist's Fervor | 異教儀式 | 7 |
| Defiant Was Xinrae | 反抗軍欣雷 | 7 |
| Divine Boon | 神之恩賜 | 7 |
| Dragon Slash | 龍斬 | 7 |
| Ether Renewal | 魔力復原 | 7 |
| Famine | 飢荒 | 7 |
| Favorable Winds | 順風 | 7 |
| Ferocious Strike | 兇猛衝擊 | 7 |
| Fevered Dreams | 惡夢傳染 | 7 |
| Glass Arrows | 玻璃箭 | 7 |
| Gust | 噴發 | 7 |
| Imagined Burden | 意念負荷 | 7 |
| Incendiary Arrows | 燃燒之箭 | 7 |
| Lava Font | 熔岩 | 7 |
| Lightning Bolt | 雷光之箭 | 7 |
| Magehunter Strike | 獵魔者攻擊 | 7 |
| Mantis Touch | 螳螂觸殺 | 7 |
| Marauder's Shot | 掠奪者射擊 | 7 |
| Marksman's Wager | 弓手的賭注 | 7 |
| Mighty Throw | 強力投擲 | 7 |
| Mind Shock | 心靈震暴 | 7 |
| Order of the Vampire | 吸血鬼命令 | 7 |
| Plague Sending | 散播疫病 | 7 |
| Punishing Shot | 懲罰之箭 | 7 |
| Purge Signet | 淨化紋章 | 7 |
| Quickening Zephyr | 活力微風 | 7 |
| Ray of Judgment | 制裁目光 | 7 |
| Reaper's Sweep | 收割者掃蕩 | 7 |
| Rending Sweep | 撕裂掃蕩 | 7 |
| Restore Condition | 回復病症 | 7 |
| Resurrect | 復活 | 7 |
| Reversal of Damage | 傷害反轉 | 7 |
| Sandstorm | 沙塵暴 | 7 |
| Seeking Blade | 追擊刀 | 7 |
| Shadow Shroud | 暗影遮蔽 | 7 |
| Shared Burden | 共享負荷 | 7 |
| Shield Guardian | 守護者之盾 | 7 |
| Shield of Deflection | 迴避之盾 | 7 |
| Signet of Rejuvenation | 回春紋章 | 7 |
| Sliver Armor | 裂片護甲 | 7 |
| Soothing Memories | 柔順記憶 | 7 |
| Soul Leech | 搾取靈魂 | 7 |
| Spirit Shackles | 精神束縛 | 7 |

177個NPC技能列名稱與52個catalog技能標題分開。
48個skills記錄名稱與48個版本名稱各自綁定。
11個任務名稱分為2個Early benefits、7個Reward及2個環境表Related skill。
A Mesmer’s Burden的acceptance reward明列Imagined Burden，Early benefits另列同名。
Mesmerizing the Enemy的completion reward與Reward均明列Imagined Burden。
Seeking a Cure明列接受任務時授予Resurrect；In Memory of Paulus只取Reward。
其餘五任務的技能名稱只批准Reward欄，不擴張完整授技流程。
The Deep表格把Effect與Related skill分欄。
Imagined Burden對應Aspect of Lethargy；Shadow Shroud對應Aspect of Shadows。
兩字段均為Related skill，不能命名環境效果本身。
Aurora的Call of Haste只取Henchman；Favorable Winds只取Foe。
Seaguard Eli的Dragon Slash只取Foe；Seaguard Hala的Shared Burden只取Henchman。
Trivia的舊技能增減不授予額外現行角色。
Argo的Sandstorm與Sliver Armor只取Foe。
Sseer的Defiant Was Xinrae只取Raisu Palace合作任務第二套技能列。
Gigas Expii的Quickening Zephyr分一般列與The Titan Source (Hard mode)指定任務列。
Earth Tormentor的Rending Sweep只取一般Skills列。
Jade Brotherhood Ritualist的Soothing Memories保留一般與During Winds of Change兩列。
Oni的Shadow Shroud只列等級25、28及30使用；不擴張至其他等級。
重複record不作NPC同時出現數量的推論。

## 品質自查與來源界限

讀取48頁英文技能身份前25行。
48份中文來源全文已讀：30個技能頁與18個一行模板。
336字段逐欄核對key、現譯與完整固定引用身份。
188份引用快照核對名稱小節及前後一行。
另讀Sseer場景分節與The Deep表頭及兩列。
共用模板無同名處只記引用依賴。
沒有宣稱188頁英文全文、技能機制或完整任務流程已審。
Cautery Signet、Purge Signet與Resurrect固定英文無attribute。
Rending Sweep固定type字面為Scythe attack；Mantis Touch固定為Skill。
Mantis Touch的counts as off-hand attack不改寫技能類型。
Gust中文舊Spell與土水降咒擊倒機制不替代英文Enchantment Spell。
Incendiary Arrows中文舊Preparation與中斷機制不替代英文Bow Attack。
Shield of Deflection中文舊Healing Prayers不替代英文Protection Prayers。
Shield of Deflection的迴避譯名不把block改為dodge機制。
Dragon Slash與Turai Ossa版本、Shared Burden與Gwen版本分開。
Resurrect僧侶技能與Resurrection機制、monster及Gargoyle版本分開。
Famine、Favorable Winds及Quickening Zephyr技能與Spirit of召喚靈分開。
Defiant Was Xinrae骨灰技能與人物身份分開。
Spirit Shackles中文命中才失能與英文每次攻擊觸發分開另審。
Divine Boon、Ether Renewal與Sliver Armor的效果先後不因名稱審讀而批准。
中文舊數值、簡體別名與缺漏機制均不授予現行機制批准。
身份抽取初版誤含成長表attribute，原件保留；重跑只縮小抽取範圍至infobox。
原始scout的semanticReadingComplete=false保持。
Avatar of Dwayna前輪7字段暫緩與第68、79、81、85、88、102及104輪歷史暫緩保持。

## 驗證

語言編譯、覆蓋、型別、1,321項單元及正式構建通過。
全庫稽核通過：229份proof、11,135條記錄，沒有owner遷移。
src、scripts、tests、e2e、public及dist全樹原字節保持。
沒有新增瀏覽器執行；第157輪40例Chrome只作相同產物的既有證據。
不宣稱這40例逐項覆蓋本輪48個名稱。
507項數字診斷與accuracy-audit原字節保持。
2,026項未核實英文保持；provenance仍為pending。
textOrigins為31,337；adaptations為76,162。
根外程序只驗完整性，不授予獨立語義複審。

## 改進方向與累計進度

累計已審74,777字段，仍有59,103字段待審。
已審不同英文10,521段；仍有未審出現的不同英文32,314段。
全文逐文本校對未完成；繼續名稱身份與完整正文逐項比較。
Avatar of Dwayna閉包待補NPC固定身份與直接中文名稱證據。
fullGoalComplete、independentPeerReview、humanApprovalGranted及inGameVerified均為false。
未提交、推送、發布、部署或升版。

[PROTOCOL]: Update this header on change, then check AGENTS.md
