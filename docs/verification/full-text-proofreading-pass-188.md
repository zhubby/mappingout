# 第188輪：48技能名稱與場景、任務授技界限

本輪批准48個技能名稱、240個新字段綁定。
每個同文字段分別核對固定來源及角色。
沒有舊owner遷移；顯示文字保持。
版本維持1.4.10。

## 核心實作

| 英文名稱 | 繁體名稱 | 新字段 |
|---|---|---:|
| Ethereal Burden | 幻影負荷 | 5 |
| Expel Hexes | 降咒驅逐 | 5 |
| Expert's Dexterity | 專精者靈巧 | 5 |
| Extend Conditions | 病症延長 | 5 |
| Flame Burst | 火焰爆裂 | 5 |
| Flourish | 洗鍊的戰技 | 5 |
| Focused Anger | 集聚怒氣 | 5 |
| Fox's Promise | 狐貍誓言 | 5 |
| Frigid Armor | 冰凍護甲 | 5 |
| Frustration | 頓挫 | 5 |
| Gaze of Fury | 狂暴凝視 | 5 |
| Gift of Health | 體力贈予 | 5 |
| Glimmer of Light | 爍光 | 5 |
| Glyph of Energy | 能量符號 | 5 |
| Golden Lotus Strike | 金蓮狙殺 | 5 |
| Grasping Was Kuurong | 貪婪者古朗 | 5 |
| Harrier's Haste | 獵捕者之速 | 5 |
| Heal Area | 區域治癒 | 5 |
| Heal Party | 治癒隊伍 | 5 |
| Healer's Boon | 治癒者恩賜 | 5 |
| Healer's Covenant | 治癒者契約 | 5 |
| Heart of Shadow | 暗影之心 | 5 |
| Hidden Caltrops | 神秘蒺藜 | 5 |
| Icy Veins | 冰冷紋理 | 5 |
| Infuriating Heat | 怒火 | 5 |
| Jungle Strike | 密林狙殺 | 5 |
| Keystone Signet | 楔石紋章 | 5 |
| Lacerating Chop | 撕裂砍擊 | 5 |
| Leaping Mantis Sting | 螳螂之刺 | 5 |
| Life Bond | 生命連結 | 5 |
| Light of Dwayna | 薇娜之光 | 5 |
| Locust's Fury | 蝗蟲暴怒 | 5 |
| Malign Intervention | 惡性感染 | 5 |
| Melandru's Shot | 梅蘭朵射擊 | 5 |
| Mend Body and Soul | 魂體治癒 | 5 |
| Merciless Spear | 殘忍之矛 | 5 |
| Mind Blast | 心靈轟擊 | 5 |
| Mystic Twister | 祕法纏繞 | 5 |
| Natural Temper | 原始情緒 | 5 |
| Offering of Spirit | 生靈奉獻 | 5 |
| Order of Pain | 痛苦命令 | 5 |
| Order of Undeath | 不死命令 | 5 |
| Pain of Disenchantment | 覺醒苦痛 | 5 |
| Palm Strike | 劫殺掌 | 5 |
| Peace and Harmony | 平靜與和諧 | 5 |
| Pious Assault | 神性突襲 | 5 |
| Poisoned Heart | 毒害之心 | 5 |
| Power Flux | 強力流失 | 5 |

93個NPC技能列名稱與48個catalog技能標題分開。
48個skills記錄名稱與48個版本名稱各自綁定。
Heal Area在Protecting Ascalon只取僧侶任務Reward。
Heal Party在Sowing Seeds只取僧侶任務Reward。
兩項均不改成接受任務時授技。
Sowing Seeds攻略中的Hamnet技能不是本次Reward欄位。
Pious Assault在Take the Shortcut只取Notes神喚使職業列。
該表格指接受任務時解鎖三技，不是完成任務Reward。
Markis的Heal Area只取During The Wilds。
During Iron Mines of Moladune清單沒有此技能。
Jade Brotherhood Ritualist的Mend Body and Soul只取During Winds of Change。
一般Skills清單沒有此技能。
Am Fah Leader只於Capturing the Orrian Tome出現。
Shakor Firespear的探索區與Dasha Vestibule合作任務分開。
Geckokaru Earthwind與Dosakaru Fevertouch各三record分別綁定。
兩者固定來源均為Perdition Rock，不推同時數量。
Spindle Agonyvein三record不推成三隻同時存在。
來源列四個出現位置，且有時不出現。
Bansheh需完成Brains or Brawn。
兩項任務啟用時可能不出現，未啟用仍不出現的bug保持。
困難模式弓術上限20，不因Expert’s Dexterity推成22。

## 品質自查與來源界限

48頁英文技能身份前25行與中文來源全文已讀。
中文來源共49份：29個技能頁、19個一行模板、1個重新導向。
Flourish具有兩份中文技能頁，名稱欄均為洗鍊的戰技。
頁標題洗練的戰術不替代固定名稱欄。
洗鍊的劍術及簡體舊別名保持。
Peace and Harmony以固定英文標題重新導向證中文名稱。
240字段逐欄核對key、現譯與固定引用身份。
132份引用快照核對名稱小節及前後一行。
另讀Markis兩場景、兩僧侶任務前提及Reward。
另讀教學略過任務的接受時授技與神喚使Notes列。
另讀Jade Brotherhood一般及Winds of Change清單。
另讀Am Fah任務前提、多record頭目地點與出現限制。
另讀Bansheh任務及困難模式界限、Shakor兩場景。
共用模板無同名處只記引用依賴。
沒有宣稱132頁英文全文、技能機制或完整任務流程已審。
Expel Hexes及Light of Dwayna固定無attribute。
Fox’s Promise固定Dagger Mastery，不取中文舊致命攻擊。
Glyph of Energy固定Glyph；免除基本過載不當成移除既有過載。
Gaze of Fury與Spirit of Fury、Gaze of Fury (attack)分開。
Infuriating Heat與Spirit of Infuriating Heat分開。
Mend Body and Soul及Offering of Spirit與Togo專用技能分開。
Heal Area治療自己及鄰接生物，包含敵人。
Palm Strike固定Touch skill，視作Off-Hand Attack。
中文舊引導攻擊、能量及回充不替代固定英文。
Pious Assault固定Melee attack，不是Scythe Attack。
正文命中條件與Notes未命中仍移除加持差異另審。
Peace and Harmony正文與bug的新施加時長縮短差異另審。
Order of Undeath的爪牙攻擊命中才觸發體力損失。
Pain of Disenchantment的體力損失不改為傷害。
Mind Blast只採Exuro Flatus技能列。
Scorch Maulclaw死亡即過場而不可捕捉的Notes不擴張為取得來源。
中文舊數值、類型、別名與缺漏機制均不授予現行機制批准。
原scout的semanticReadingComplete=false保持。
Avatar of Dwayna整組7字段與Dark Aura整組5字段繼續排除。
第68、79、81、85、88、102及104輪歷史暫緩保持。

## 驗證

採納前身份及場景dry-run通過；全部計數由現行欄位實算。
語言編譯、覆蓋、型別、1,321項單元及正式構建通過。
全庫稽核通過：234份proof、11,374條記錄，沒有owner遷移。
src、scripts、tests、e2e、public及dist全樹原字節保持。
沒有新增瀏覽器執行；第157輪40例Chrome只作相同產物的既有證據。
不宣稱這40例逐項覆蓋本輪48個名稱。
507項數字診斷與accuracy-audit原字節保持。
2,026項未核實英文保持；provenance仍為pending。
textOrigins為31,098；adaptations為77,505。
根外程序只驗完整性，不授予獨立語義複審。

## 改進方向與累計進度

累計已審76,120字段，仍有57,760字段待審。
已審不同英文10,760段；仍有未審出現的不同英文32,075段。
全文逐文本校對未完成；繼續名稱身份與完整正文逐項比較。
Avatar of Dwayna及Dark Aura閉包待補不同實體的固定身份及直接中文名稱證據。
fullGoalComplete、independentPeerReview、humanApprovalGranted及inGameVerified均為false。
未提交、推送、發布、部署或升版。

[PROTOCOL]: Update this header on change, then check AGENTS.md
