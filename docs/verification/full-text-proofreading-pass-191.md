# 第191輪：48技能名稱與等級、友敵與任務授技界限

本輪批准48個技能名稱、192個新字段綁定。
每個同文字段分別核對固定來源及角色。
沒有舊owner遷移；顯示文字保持。
版本維持1.4.10。

## 核心實作

| 英文名稱 | 繁體名稱 | 新字段 |
|---|---|---:|
| Dryder's Defenses | 蛛化精靈防禦 | 4 |
| Dwayna's Kiss | 薇娜之吻 | 4 |
| Empowerment | 活化 | 4 |
| Energizing Wind | 能量之風 | 4 |
| Ethereal Light | 神癒聖光 | 4 |
| Explosive Growth | 爆發增長 | 4 |
| Extinguish | 熄滅 | 4 |
| Fertile Season | 豐收季節 | 4 |
| Fierce Blow | 兇猛打擊 | 4 |
| Forked Arrow | 雙箭 | 4 |
| Furious Axe | 狂怒之斧 | 4 |
| Galrath Slash | 加拉斯之斬 | 4 |
| Gaze of Contempt | 輕蔑凝視 | 4 |
| Ghostmirror Light | 靈鏡之光 | 4 |
| Glowstone | 灼熱之石 | 4 |
| Glyph of Restoration | 復原符號 | 4 |
| Golden Phoenix Strike | 火鳳凰狙殺 | 4 |
| Guilt | 內疚 | 4 |
| Harrier's Grasp | 獵捕者之爪 | 4 |
| Healing Whisper | 治癒低語 | 4 |
| Icy Prism | 冰冷稜柱 | 4 |
| Illusion of Haste | 迅速幻象 | 4 |
| Impale | 刺刑 | 4 |
| Infuse Health | 生之禮讚 | 4 |
| Iron Palm | 鐵掌 | 4 |
| Jaizhenju Strike | 絕纏衝擊 | 4 |
| Lightning Hammer | 閃電之鎚 | 4 |
| Maiming Strike | 傷殘之擊 | 4 |
| Meekness | 溫順 | 4 |
| Mirror of Disenchantment | 反加持之鏡 | 4 |
| Mokele Smash | 莫克雷猛擊 | 4 |
| Natural Stride | 原始闊步 | 4 |
| Overload | 超載 | 4 |
| Penetrating Blow | 破甲攻擊 | 4 |
| Penetrating Chop | 貫穿砍擊 | 4 |
| Pounce | 突襲 | 4 |
| Protector's Defense | 保護者態勢 | 4 |
| Recovery | 痊癒 | 4 |
| Rending Aura | 撕裂靈氣 | 4 |
| Savage Pounce | 野性突襲 | 4 |
| Scourge Enchantment | 災禍加持 | 4 |
| Screaming Shot | 咆哮射擊 | 4 |
| Shadowsong | 闇影共鳴 | 4 |
| Shadowy Burden | 暗影負荷 | 4 |
| Shard Storm | 冰風暴 | 4 |
| Sharpen Daggers | 銳利匕首 | 4 |
| Shroud of Distress | 危難遮蔽 | 4 |
| Signet of Clumsiness | 笨拙紋章 | 4 |

91個NPC技能列名稱各自綁定；本輪沒有catalog技能標題。
48個skills記錄名稱與48個版本名稱各自綁定。
Mallus Funo同一record的兩個Guilt欄位分別綁定。
skills/0取一般Skills第18行。
skills/5取During The Titan Source (Hard mode)第25行。
Ulhar兩字段只取Level 12的Fertile Season第25行。
不推Thunderhead Keep的Level 28也使用該技能。
混列地點與技能只核准名稱，不核准整體NPC配置。
Aurora的Pounce及Savage Pounce只取Henchman第45及46行。
不擴張至Boreas Seabed合作任務的敵方配置。
Eli的Protector’s Defense只取Foe第56行。
Trivia記載舊傭兵技能已移除，不改成現行傭兵技能。
Earth Tormentor的Rending Aura只取During Deathbringer Company第38行。
該節有section-stub；名稱核准不補全技能配置。
A Cure for Ralena的Illusion of Haste取幻術師Reward。
Replacement Healers的Infuse Health取僧侶Reward。
Into the Breach的Penetrating Blow取戰士Reward。
Shalev’s Task的Shard Storm取元素使Reward。
Dual Strike的Shroud of Distress取接受時Early benefits。
該任務限Assassin主職，secondary=n。
Casses兩record綁定Ring of Fire；來源指出不一定出現。
Fureyst兩record綁定Sacnoth Valley；出現需要Proof of Triumph。
兩組record數量均不推成同時頭目數。
Warrior’s Construct合作任務與探索區身份分開。
合作任務與Assassin’s Construct共用出現點。
探索區受Redemption for the Lost及合作任務完成前提限制。
Assassin’s Construct兩record綁定Sunjiang District合作任務及Silent Surf。
Chung兩record綁定Bukdek Byway與The Undercity。
前者限Eliminate the Am Fah；後者排除Chasing Zenmai部分階段。
Wing的Chasing Zenmai任務記錄阻止出現。
Deactivating P.O.X.友方及死亡捕捉條件分開。

## 品質自查與來源界限

48頁英文技能身份前25行與48份中文來源全文已讀。
中文來源為11個技能頁及37個一行模板。
192字段逐欄核對key、現譯與固定引用身份。
131份引用快照核對名稱小節及前後一行。
另讀五任務前提、Mallus兩清單、Ulhar兩等級及Aurora、Eli友敵清單。
另讀Earth Tormentor指定任務、五份地點前提及Wing捕捉限制。
共用模板無同名處只記引用依賴。
沒有宣稱131頁全文、技能機制、NPC整體配置或完整任務流程已審。
Explosive Growth技能與Explosive Growth (NPC)分開。
Shadowsong技能與Spirit of Shadowsong及Shadowsong (attack)分開。
Recovery正文病症更快結束與anomaly按百分比縮短持續時間另審。
Forked Arrow、Gaze of Contempt與Mirror of Disenchantment固定無attribute。
Impale固定Skill，Iron Palm固定Touch Skill。
Protector’s Defense固定Skill，不因中文態勢名稱改成Stance。
Lightning Hammer固定Spell，不因名稱改成鎚術攻擊。
Glowstone的傷害用Earth Magic，回能比例用Energy Storage。
Ghostmirror Light正文heal與簡述Health gain差異另審。
Infuse Health以一半目前體力計算，不改成犧牲或最大體力。
Icy Prism有水系降咒才傷害其他附近敵人，不追加原目標。
Sharpen Daggers中文舊致命攻擊觸發、施展及持續時間不批准。
Pei低於25%才使用Shroud of Distress是NPC行為。
技能生效條件仍為自身低於50%體力。
Overload中文舊僅施法加傷及回充3不替代英文使用技能及回充5。
Signet of Clumsiness中文舊回充、傷害與無範圍不替代英文現行條件。
首個即席決策產生器在寫入前缺少ast匯入；補正後才建立腳本。
另有兩次即席預檢誤要求下游工具持有覆蓋常數；依實際引用關係補正。
沒有生產輸入失敗或重試；產生器及預檢修復均保留記錄。
中文舊數值、屬性、類型及缺漏機制均不授予現行機制批准。
原scout的semanticReadingComplete=false保持。
Avatar of Dwayna整組7字段與Dark Aura整組5字段繼續排除。
第68、79、81、85、88、102及104輪歷史暫緩保持。

## 驗證

採納前身份及任務dry-run通過；全部計數由現行欄位實算。
語言編譯、覆蓋、型別、1,321項單元及正式構建通過。
全庫稽核通過：237份proof、11,518條記錄，沒有owner遷移。
src、scripts、tests、e2e、public及dist全樹原字節保持。
沒有新增瀏覽器執行；第157輪40例Chrome只作相同產物的既有證據。
不宣稱這40例逐項覆蓋本輪48個名稱。
507項數字診斷與accuracy-audit原字節保持。
2,026項未核實英文保持；provenance仍為pending。
textOrigins為30,954；adaptations為78,157。
根外程序只驗完整性，不授予獨立語義複審。
必要封存與讀回另存實際執行結果。

## 改進方向與累計進度

累計已審76,772字段，仍有57,108字段待審。
已審不同英文10,904段；仍有未審出現的不同英文31,931段。
全文逐文本校對未完成；繼續名稱身份與完整正文逐項比較。
Avatar of Dwayna及Dark Aura閉包待補不同實體的固定身份及直接中文名稱證據。
fullGoalComplete、independentPeerReview、humanApprovalGranted及inGameVerified均為false。
未提交、推送、發布、部署或升版。

[PROTOCOL]: Update this header on change, then check AGENTS.md
