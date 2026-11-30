# 第190輪：48技能名稱與困難任務、授技及同名生物界限

本輪批准48個技能名稱、220個新字段綁定。
每個同文字段分別核對固定來源及角色。
沒有舊owner遷移；顯示文字保持。
版本維持1.4.10。

## 核心實作

| 英文名稱 | 繁體名稱 | 新字段 |
|---|---|---:|
| Symbols of Inspiration | 靈感標誌 | 5 |
| Tease | 嘲弄 | 5 |
| Teinai's Crystals | 邸內水晶 | 5 |
| Toxic Chill | 劇毒嚴寒 | 5 |
| Trapper's Focus | 設陷者的專注 | 5 |
| Trapper's Speed | 設陷者之速 | 5 |
| Triple Chop | 三重砍擊 | 5 |
| Unsteady Ground | 地動山搖 | 5 |
| Verata's Aura | 芙瑞達的靈氣 | 5 |
| Visions of Regret | 懊悔幻想 | 5 |
| Vocal Minority | 沉靜 | 5 |
| Vow of Piety | 虔誠誓言 | 5 |
| Wanderlust | 流浪 | 5 |
| Ward Against Elements | 元素結界 | 5 |
| Ward Against Foes | 束縛結界 | 5 |
| Wastrel's Collapse | 偷襲 | 5 |
| Way of Perfection | 全道 | 5 |
| Weapon of Remedy | 治療武裝 | 5 |
| Well of Darkness | 暗夜之池 | 5 |
| Well of Power | 魔力之池 | 5 |
| Well of Suffering | 痛苦之池 | 5 |
| Whirling Axe | 狂風斧 | 5 |
| Wielder's Boon | 奮戰恩賜 | 5 |
| Wielder's Remedy | 指揮者療法 | 5 |
| Wielder's Strike | 指揮者之擊 | 5 |
| Wielder's Zeal | 指揮者狂熱 | 5 |
| Windborne Speed | 風之速 | 5 |
| Xinrae's Weapon | 欣雷武裝 | 5 |
| "Make Your Time!" | 「把握時間！」 | 4 |
| "To the Limit!" | 「給我力量!」 | 4 |
| Animate Bone Horror | 操縱恐懼骸骨 | 4 |
| Arcing Shot | 弧光射擊 | 4 |
| Auspicious Incantation | 幸運咒語 | 4 |
| Binding Chains | 束縛鎖鍊 | 4 |
| Blazing Finale | 熾燃樂章 | 4 |
| Blinding Powder | 致盲粉 | 4 |
| Blood Drinker | 鮮血飲者 | 4 |
| Blood of the Master | 主人之血 | 4 |
| Boon of Creation | 創物者恩賜 | 4 |
| Brutal Weapon | 殘暴武裝 | 4 |
| Counterattack | 反擊 | 4 |
| Critical Agility | 薄暮之速 | 4 |
| Crystal Wave | 水晶波動 | 4 |
| Deadly Paradox | 暗殺者之舞 | 4 |
| Death's Retreat | 致命撤退 | 4 |
| Disenchantment | 削弱 | 4 |
| Disrupting Dagger | 飛散匕首 | 4 |
| Dragon's Stomp | 地龍踩踏 | 4 |

89個NPC技能列名稱與30個catalog技能標題分開。
48個skills記錄名稱與48個版本名稱各自綁定。
Desnas Hubor同一record的兩個Verata’s Aura欄位分別綁定。
skills/2只取一般Skills第27行。
skills/5只取During Defend Denravi (Hard mode)第33行。
Avarr附近的Bone Fiends不是minions，不能由技能名推成可控制。
Ward Against Elements在Scorched Earth (Prophecies quest)只取元素使Reward。
Ward Against Foes在A Heart of Ice只取元素使Reward。
Animate Bone Horror在The Stolen Artifact只取死靈任務Reward。
同技能在The Necromancer’s Novice取接受時Early benefits。
後者限死靈主職，secondary=n；攻略內爪牙用途不替代授技欄位。
Brutal Weapon在Minions Gone Wild取接受時Early benefits。
該任務限Ritualist主職，secondary=n。
Blood Drinker技能與Blood Drinker (NPC)生物分開。
Dark Fang的生物身份與其Skills技能icon分開。
Kaswa掉落的Blood Drinker Pelt不混入。
Waeng只於Assist the Guards出現。
Rahse Windcatcher兩record各自綁定Mourning Veil Falls。
Old Red Claw三record各自綁定Snake Dance。
其三個spawn位置與Raptorhawk及Featherclaw共用，不推三隻同時存在。
Ferk Mallet兩record各自綁定Ring of Fire。
來源伴隨兩普通ettins，不改成兩頭目。
Wing的Chasing Zenmai任務記錄會阻止出現。
Deactivating P.O.X.友方、死亡捕捉及轉敵後引誘條件分開。

## 品質自查與來源界限

48頁英文技能身份前25行與48份中文來源全文已讀。
中文來源為15個技能頁及33個一行模板。
220字段逐欄核對key、現譯與固定引用身份。
124份引用快照核對名稱小節及前後一行。
另讀Desnas兩清單、五任務前提及授技或獎勵。
另讀Rahse、Old Red Claw與Ferk地點、Avarr例外及Waeng任務。
另讀Captain Alsin武裝清單、item spell Notes與Wing捕捉限制。
共用模板無同名處只記引用依賴。
沒有宣稱124頁英文全文、技能機制或完整任務流程已審。
Wanderlust與Spirit of Wanderlust及Wanderlust (attack)分開。
Disenchantment與Togo、召喚靈及攻擊技能分開。
Animate Bone Horror技能與Bone Horror爪牙分開。
Wastrel’s Collapse固定無attribute及Skill。
Critical Agility固定Sunspear rank及pve-only=y。
其護甲依Sunspear rank，持續依Critical Strikes，不混用。
Tease固定Spell，不取中文舊Hex Spell、碰觸與增加回充機制。
Whirling Axe固定Axe Attack，不取中文舊Skill。
Disrupting Dagger固定Spell，不因名稱改成Dagger Attack。
兩個Shout保留英文雙引號及固定中文驚嘆號字形。
「把握時間！」正文party members與bug全部allies差異另審。
三個Well的屍體或犧牲66%體力替代成本分開。
Blood of the Master正文、簡述與Notes的爪牙歸屬差異另審。
Way of Perfection正文Health gain與簡述heal差異另審。
Boon of Creation正文Health gain與causes、成長表Healing用字差異另審。
Captain Alsin缺item spell的Notes只論Renewing Memories。
不移作武裝魔法不存在的證據。
Wielder’s Remedy的Notes將武裝法術寫作item spells；用字不改變名稱身份。
第3組跨組註記在採納前修正；原腳本及JSON保留。
中文舊數值、屬性、類型、別名與缺漏機制均不授予現行機制批准。
原scout的semanticReadingComplete=false保持。
Avatar of Dwayna整組7字段與Dark Aura整組5字段繼續排除。
第68、79、81、85、88、102及104輪歷史暫緩保持。

## 驗證

採納前身份及任務dry-run通過；全部計數由現行欄位實算。
語言編譯、覆蓋、型別、1,321項單元及正式構建通過。
全庫稽核通過：236份proof、11,470條記錄，沒有owner遷移。
src、scripts、tests、e2e、public及dist全樹原字節保持。
沒有新增瀏覽器執行；第157輪40例Chrome只作相同產物的既有證據。
不宣稱這40例逐項覆蓋本輪48個名稱。
507項數字診斷與accuracy-audit原字節保持。
2,026項未核實英文保持；provenance仍為pending。
textOrigins為31,002；adaptations為77,965。
根外程序只驗完整性，不授予獨立語義複審。

## 改進方向與累計進度

累計已審76,580字段，仍有57,300字段待審。
已審不同英文10,856段；仍有未審出現的不同英文31,979段。
全文逐文本校對未完成；繼續名稱身份與完整正文逐項比較。
Avatar of Dwayna及Dark Aura閉包待補不同實體的固定身份及直接中文名稱證據。
fullGoalComplete、independentPeerReview、humanApprovalGranted及inGameVerified均為false。
未提交、推送、發布、部署或升版。

[PROTOCOL]: Update this header on change, then check AGENTS.md
