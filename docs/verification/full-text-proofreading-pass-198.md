# 第198輪：48技能名稱與召喚靈、同名武器與舊機制界限

本輪批准48個技能名稱、96個新字段綁定。
每個同文字段分別核對固定來源及角色。
沒有舊owner遷移；顯示文字保持。
版本維持1.4.10。

## 核心實作

| 英文名稱 | 繁體名稱 | 新字段 |
|---|---|---:|
| Rending Touch | 撕裂碰觸 | 2 |
| Resilient Was Xiko | 恢復者新科 | 2 |
| Resilient Weapon | 活力武裝 | 2 |
| Return | 影返 | 2 |
| Revealed Enchantment | 加持顯露 | 2 |
| Revealed Hex | 降咒顯露 | 2 |
| Revive Animal | 復活動物 | 2 |
| Rip Enchantment | 撕裂加持 | 2 |
| Riposte | 還擊 | 2 |
| Rising Bile | 憤怒高漲 | 2 |
| Roaring Winds | 怒吼之風 | 2 |
| Sand Shards | 沙塵裂片 | 2 |
| Scourge Sacrifice | 災禍犧牲 | 2 |
| Searing Heat | 灼熱氣息 | 2 |
| Shadow Walk | 暗影微步 | 2 |
| Shadow of Haste | 暗影之心 | 2 |
| Shield Stance | 舉盾態勢 | 2 |
| Shivers of Dread | 恐懼惡寒 | 2 |
| Signet of Aggression | 侵略紋章 | 2 |
| Signet of Creation | 創造紋章 | 2 |
| Signet of Disenchantment | 覺醒紋章 | 2 |
| Signet of Malice | 怨恨紋章 | 2 |
| Signet of Shadows | 暗影紋章 | 2 |
| Signet of Stamina | 耐力紋章 | 2 |
| Signet of Synergy | 協力紋章 | 2 |
| Signet of Twilight | 薄暮紋章 | 2 |
| Silverwing Slash | 銀翼斬 | 2 |
| Slayer's Spear | 殺戮者之矛 | 2 |
| Smite | 懲戒 | 2 |
| Soldier's Defense | 士兵防禦 | 2 |
| Song of Concentration | 專注之歌 | 2 |
| Spirit Siphon | 靈能吸收 | 2 |
| Spirit Walk | 神靈漫步 | 2 |
| Spirit to Flesh | 生靈之血 | 2 |
| Stone Striker | 石之打擊 | 2 |
| Storm Djinn's Haste | 風靈之速 | 2 |
| Succor | 援助 | 2 |
| Swap | 交替 | 2 |
| Swirling Aura | 旋渦靈氣 | 2 |
| Symbiosis | 共生 | 2 |
| Symbiotic Bond | 共生連結 | 2 |
| Symbolic Celerity | 迅捷標誌 | 2 |
| Symbolic Posture | 紋章姿態 | 2 |
| Symbolic Strike | 象徵之斬 | 2 |
| Teinai's Prison | 邸內監禁 | 2 |
| Tranquility | 寧靜 | 2 |
| Unseen Fury | 目盲狂怒 | 2 |
| Vengeance | 復仇意志 | 2 |

96個字段均為skills記錄及核心版本名稱，各自綁定固定技能頁。
沒有NPC技能列、任務字段或同名實體字段。
Roaring Winds、Symbiosis及Tranquility技能與各自召喚靈分開。
Spirit Siphon核心版本與Master Riyo版本分開。
Vengeance技能與Anniversary Daggers同名武器分開。
具有PvP分支的名稱只綁定本輪核心版本。

## 品質自查與來源界限

48頁英文技能身份前25行與48份中文來源全文已讀。
中文來源為9個技能頁及39個一行模板。
96字段逐欄核對key、現譯與固定引用身份。
48份引用快照核對名稱小節及前後一行。
沒有宣稱48頁全文或技能完整機制已審。
Rending Touch：固定Touch spell及Mysticism；先造成冰傷再失一Dervish加持，成功移除才除敵人一加持並獲2怒氣。
Resilient Was Xiko：固定Item Spell；持灰時每一降咒或病症提供3體力再生，放下才除1至4病症，不移除降咒。
Resilient Weapon：固定Weapon Spell；目標盟友有病症或降咒時才獲體力再生及24甲。Hero Usage行為另審。
Return：固定Spell；致殘施法者鄰接敵人後才傳至另一盟友，不致殘目的地敵人，不能自選。
Revealed Enchantment：固定Spell及duplicate；移除敵人加持才回能及複製20秒，中文正文舊能量3至13不批准；怪物技能例外另審。
Revealed Hex：固定Spell及duplicate；移除盟友降咒才回能及複製20秒；中文空正文不當成無效果，怪物技能例外另審。
Revive Animal：固定Skill，不是Pet Attack；復活區域全部盟方寵物，不限自己寵物；正文in the area與aoe nearby差異另審，中文舊施展6、回充20及體力上限77不批准。
Rip Enchantment：固定Spell；成功移除目標敵人一加持才施出血，不憑aoe adjacent宣稱範圍除加持。
Riposte：固定Skill及怒氣4；持劍時八秒內格擋下次近戰攻擊並反傷，不是Stance。
Rising Bile：固定Hex Spell；結束才按實際經過秒數造成範圍傷害，不是逐秒傷害；目標死亡及重施備註另審。
Roaring Winds：固定Nature Ritual；與Spirit of Roaring Winds分開，範圍生物Chant及Shout增加能量成本；怒氣技能的額外影響另審。
Sand Shards：固定Flash Enchantment Spell；鐮刀命中才傷其他鄰接敵人，次數與30秒時效分開。
Scourge Sacrifice：固定Hex Spell；目標及鄰接敵人犧牲體力變兩倍，不變成一般承傷兩倍。
Searing Heat：固定Spell；五秒逐秒傷害在目標初始位置，結束才施三秒燃燒，不跟隨移動。
Shadow Walk：固定無attribute、Stance；傳至敵人後回原位，攻擊技能停用1秒、態勢及加持停用10秒，不與Shadow of Haste合併。
Shadow of Haste：固定Stance；快15%且結束回原位，與Shadow Walk不同。
Shield Stance：固定Stance及Tactics；需持盾才75%格擋；每Strength階減2傷且上限15，不按Tactics算減傷。
Shivers of Dread：固定Hex Spell及duplicate；敵人用技能期間受冰傷才中斷，付能量者是自己，無法付才結束。
Signet of Aggression：固定無attribute、Signet；自己處於Shout或Chant效果才獲2怒氣。
Signet of Creation：固定Signet；每個自己控制且在聽距的召喚生物回4能量，總上限3至12分開。
Signet of Disenchantment：固定無attribute、Signet；自己失全部能量，敵人失一加持，中文舊回充45不批准。
Signet of Malice：固定無attribute、Signet；按敵人病症數移除自己的病症，不是把病症轉移。
Signet of Shadows：固定Signet；敵人已盲目才額外傷害，不自行施盲目。
Signet of Stamina：固定Signet；增加最大體力，成功攻擊命中才結束，不是開始揮擊即結束；Illusionary Weaponry備註另審。
Signet of Synergy：固定Signet；治療另一盟友，自己無加持才也自療，不能自選。
Signet of Twilight：固定無attribute、Signet；按目標敵人降咒數移除其加持，病症不計。
Silverwing Slash：固定Sword Attack及怒氣7、duplicate；命中加傷，不合併其他同效果技能。
Slayer's Spear：固定Spear Attack；命中加傷，敵人當前體力多於自己才重傷，不比較最大體力比例。
Smite：固定Spell，不被正文attack sic改成攻擊技能；目標正在攻擊才額外聖傷。
Soldier's Defense：固定Stance；自己處於Shout或Chant才格擋，每次格擋獲1怒氣。
Song of Concentration：固定無attribute、Chant及怒氣8；聽距每盟友的下一技能不能中斷，不是整段十秒任意技能免中斷。
Spirit Siphon：固定Spell；最近自己的靈失全部能量，自己取得其30至60%；不要求盟方靈，與Master Riyo版分開。
Spirit Walk：固定無attribute、Spell；傳至目標靈，不是與靈交換位置；無後搖anomaly另審。
Spirit to Flesh：固定Touch spell；摧毀碰觸盟靈才治療附近盟友，不以自己的靈為唯一前提。
Stone Striker：固定Enchantment Spell；自己造成及承受的元素或物理傷害轉地傷，不把所有傷害類型都轉換。
Storm Djinn's Haste：固定Enchantment Spell；快25%，只有移動中的每秒才失1能量。
Succor：固定無attribute、維持Enchantment Spell；另一盟友獲體力與能量再生，該盟友每施Spell由自己付1能量，不能自選。
Swap：固定無attribute、Spell；與目標summoned creature交換位置，不縮成只限靈；無後搖anomaly另審。
Swirling Aura：固定Enchantment Spell；50%格擋限投射物，施放時Overcast才也加持聽距隊員，不擴成全部盟友。
Symbiosis：固定Nature Ritual；與Spirit of Symbiosis分開，非靈生物依自身加持數增加最大體力；中文舊施展5、精靈字樣與數值不批准。
Symbiotic Bond：固定Shout；寵物一半所有傷害轉給自己，不限物理傷害；中文物理限制及舊時效264不批准。
Symbolic Celerity：固定Enchantment Spell；全部紋章改用Fast Casting屬性，中文舊加快施展機制、10能量及回充20不批准。
Symbolic Posture：固定Stance；只下一個紋章回充快20至80%，不改成回充時間減少，中文舊時效與68上限不批准。
Symbolic Strike：固定無attribute、Melee Attack及怒氣4；每裝備紋章加12傷且總上限70，中文種類技能不替代英文近戰攻擊。
Teinai's Prison：固定Hex Spell；敵人慢66%，有破甲才額外體力衰減。
Tranquility：固定Nature Ritual；與召喚靈及PvP版分開，正文cast by與簡述on creatures主體差異另審；第81輪暫緩不由名稱採納解除。
Unseen Fury：固定Stance；鄰接敵人盲目，自己只不能被盲目敵人格擋；兩時效分開，與PvP版分開。
Vengeance：固定無attribute、Enchantment Spell；死去隊員全體力全能量復活，三十秒加傷25%，結束即死；與同名匕首分開，死亡計數備註另審。
其他中文舊數值、完整正文與機制仍另審。
原scout的semanticReadingComplete=false保持。
Avatar of Dwayna整組7字段與Dark Aura整組5字段繼續排除。
第68、79、81、85、88、102及104輪歷史暫緩保持。

## 驗證

採納前48身份及96字段dry-run通過；全部計數由現行欄位實算。
語言編譯、覆蓋、型別、1,321項單元及正式構建通過。
全庫稽核通過：244份proof、11,854條記錄，沒有owner遷移。
src、scripts、tests、e2e、public及dist全樹原字節保持。
沒有新增瀏覽器執行；第157輪40例Chrome只作相同產物的既有證據。
不宣稱這40例逐項覆蓋本輪48個名稱。
507項數字診斷與accuracy-audit原字節保持。
2,026項未核實英文保持；provenance仍為pending。
textOrigins為30,618；adaptations為79,011。
根外程序只驗完整性，不授予獨立語義複審。
報告產生器語法預檢失敗與缺檔執行記錄保留；修復後才生成文件工具。
全庫輸入在上述兩項文件工具預檢失敗時保持。
另一次靜態預檢發現稽核結果鍵保留Pass196，已改為Pass197。
該預檢失敗後編排仍啟動validate；記錄及修正前原件保留。
名稱採納與語言編譯已成功後修正顯示鍵；未改翻譯文字。
更正在audit執行前完成；後續相依命令先核對退出碼。

## 改進方向與累計進度

累計已審77,626字段，仍有56,254字段待審。
已審不同英文11,240段；仍有未審出現的不同英文31,595段。
全文逐文本校對未完成；繼續名稱身份與完整正文逐項比較。
Avatar of Dwayna及Dark Aura閉包待補不同實體的固定身份及直接中文名稱證據。
fullGoalComplete、independentPeerReview、humanApprovalGranted及inGameVerified均為false。
未提交、推送、發布、部署或升版。

首趟單元收據記錄三工具在執行期間變更。
首趟測試、構建、稽核與工具原件保留於scout/initial-validation。
原始工具恢復前四階段收據的位元組；修復版另檔固定。
固定輸入後重跑1,321項單元、構建與全庫稽核，均通過且輸入未變。
採納、語言編譯、覆蓋及型別四份成功收據保留，沒有重做採納。

[PROTOCOL]: Update this header on change, then check AGENTS.md
