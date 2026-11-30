# 第185輪：48技能名稱與友敵、章節與等級界限

本輪批准48個技能名稱、288個新字段綁定。
每個同文字段分別核對固定來源及角色。
沒有舊owner遷移；顯示文字保持。
版本維持1.4.10。

## 核心實作

| 英文名稱 | 繁體名稱 | 新字段 |
|---|---|---:|
| Enchanter's Conundrum | 附魔者之謎 | 6 |
| Enfeebling Blood | 血之衰弱 | 6 |
| Enraged Lunge | 暴怒衝刺 | 6 |
| Equinox | 晝夜 | 6 |
| Ether Prism | 精神稜鏡 | 6 |
| Feast of Corruption | 墮落饗宴 | 6 |
| Flashing Blades | 閃光劍刃 | 6 |
| Fragility | 脆弱 | 6 |
| Gale | 狂風 | 6 |
| Golden Fox Strike | 金狐狸狙殺 | 6 |
| Grenth's Grasp | 古蘭斯之爪 | 6 |
| Headbutt | 頭鎚 | 6 |
| Heal as One | 治癒合一 | 6 |
| Healing Burst | 爆發治癒 | 6 |
| Heart of Fury | 憤怒之心 | 6 |
| Heart of Holy Flame | 聖火之心 | 6 |
| Heaven's Delight | 天堂喜悅 | 6 |
| Hex Breaker | 破咒頌歌 | 6 |
| Hex Eater Vortex | 食咒渦流 | 6 |
| Icy Shackles | 冰冷束縛 | 6 |
| Ineptitude | 愚蠢 | 6 |
| Jaundiced Gaze | 嫉恨凝視 | 6 |
| Judge's Insight | 神之洞察 | 6 |
| Lacerate | 撕裂 | 6 |
| Leech Signet | 搾取紋章 | 6 |
| Light of Deliverance | 拯救聖光 | 6 |
| Lightning Touch | 閃電之觸 | 6 |
| Lyssa's Assault | 麗莎之突襲 | 6 |
| Lyssa's Aura | 麗莎靈氣 | 6 |
| Magebane Shot | 馬格班射擊 | 6 |
| Mantra of Flame | 火焰頌歌 | 6 |
| Mark of Fury | 狂暴印記 | 6 |
| Mirror of Ice | 冰鏡 | 6 |
| Mistrust | 疑惑 | 6 |
| Moebius Strike | 莫比斯狙殺 | 6 |
| Nine Tail Strike | 九尾狙殺 | 6 |
| Oppressive Gaze | 沉重的凝視 | 6 |
| Pin Down | 射足 | 6 |
| Prepared Shot | 完備射擊 | 6 |
| Primal Rage | 盛怒 | 6 |
| Psychic Distraction | 心靈錯亂 | 6 |
| Ravenous Gaze | 貪婪凝視 | 6 |
| Restore Life | 生命回復 | 6 |
| Ride the Lightning | 閃電傳送 | 6 |
| Ritual Lord | 祭祀之主 | 6 |
| Shame | 羞愧 | 6 |
| Shock | 電擊 | 6 |
| Shock Arrow | 電擊之箭 | 6 |

140個NPC技能列名稱與50個catalog技能標題分開。
48個skills記錄名稱與48個版本名稱各自綁定。
2個任務名稱均只取Reward。
Fragility對應The Stone Summit Champion獎勵。
Mantra of Flame對應Trying Times獎勵，其completion reward也明列同名。
不擴張至完整任務流程或接受任務時授技。
Aurora的Heal as One只取Henchman，不授予Foe身份。
Wind Rider的Shame只列Eye of the North，不併入Prophecies技能列。
Mallus Funo的Shame分一般列與The Titan Source (Hard mode)指定任務列。
Ulhar的Pin Down只列Level 12；Level 28清單沒有此技能。
兩個record分別綁定，不能因同名擴張至28級版本。
Ranger’s Construct、Elemental’s Construct及Mesmer’s Construct的探索區與合作任務分開。
三者探索區均排除Redemption for the Lost。
Equinox、Lightning Touch、Mirror of Ice及Psychic Distraction依各自NPC技能列綁定。
Ryver的探索區排除Song and Stone及Wardens On the March，合作任務另列。
Waeng只在Assist the Guards任務出現。
Chung在Bukdek Byway只於Eliminate the Am Fah出現。
The Undercity另有Chasing Zenmai部分階段排除。
Whispering Ritual Lord的Ritual Lord是技能，NPC名稱與技能分開。
The Dragon Hunter生效時該NPC不出現。
Spindle、Moles、Rull及Old Red Claw的重複record不作同時出現數量推論。

## 品質自查與來源界限

讀取48頁英文技能身份前25行。
48份中文來源全文已讀：33個技能頁與15個一行模板。
288字段逐欄核對key、現譯與完整固定引用身份。
160份引用快照核對名稱小節及前後一行。
另讀友敵、章節、兩等級、指定困難任務及出現條件分節。
另讀兩任務Reward及重複record的固定來源窗口。
共用模板無同名處只記引用依賴。
沒有宣稱160頁英文全文、技能機制或完整任務流程已審。
Magebane Shot固定英文無attribute，中文亦為無屬性。
Headbutt固定type字面為touch skill。
Lightning Touch與Shock固定type字面為Touch skill；Restore Life為Touch spell。
Jaundiced Gaze固定type字面為Enchantment spell。
Hex Breaker及Mantra of Flame中文名稱含頌歌，固定類型仍為Stance。
Shock Arrow固定Spell，不因Arrow名稱改成Bow Attack。
Grenth’s Grasp技能與同名scythe分開，不沿用冰凍武器舊條件。
Equinox及Lacerate技能與Spirit of召喚靈分開。
Lacerate中文舊求生屬性不替代英文Beast Mastery。
Mirror of Ice中文舊加持及加傷機制不替代英文Hex Spell與減速。
Lyssa’s Aura中文舊偷能機制不替代英文能量再生及重新施加。
Primal Rage中文舊怒氣4、雙倍承傷與英文能量5、成長承傷比例分開。
英文Notes的double damage措辭亦不替代正文150%至125%成長比例。
Healing Burst的神恩回復與停用懲戒祈禱保持另審。
Ride the Lightning中文舊25%機率說法不替代25%護甲穿透。
Moebius Strike及Nine Tail Strike的接續類型與舊即刻攻擊稱呼分開。
中文舊數值、類型、別名與缺漏機制均不授予現行機制批准。
候選、欄位及引用頁計數從本輪scout實算；原始scout的semanticReadingComplete=false保持。
Avatar of Dwayna前輪7字段暫緩與第68、79、81、85、88、102及104輪歷史暫緩保持。

## 驗證

語言編譯、覆蓋、型別、1,321項單元及正式構建通過。
全庫稽核通過：231份proof、11,231條記錄，沒有owner遷移。
src、scripts、tests、e2e、public及dist全樹原字節保持。
沒有新增瀏覽器執行；第157輪40例Chrome只作相同產物的既有證據。
不宣稱這40例逐項覆蓋本輪48個名稱。
507項數字診斷與accuracy-audit原字節保持。
2,026項未核實英文保持；provenance仍為pending。
textOrigins為31,241；adaptations為76,753。
根外程序只驗完整性，不授予獨立語義複審。

## 改進方向與累計進度

累計已審75,368字段，仍有58,512字段待審。
已審不同英文10,617段；仍有未審出現的不同英文32,218段。
全文逐文本校對未完成；繼續名稱身份與完整正文逐項比較。
Avatar of Dwayna閉包待補NPC固定身份與直接中文名稱證據。
fullGoalComplete、independentPeerReview、humanApprovalGranted及inGameVerified均為false。
未提交、推送、發布、部署或升版。

[PROTOCOL]: Update this header on change, then check AGENTS.md
