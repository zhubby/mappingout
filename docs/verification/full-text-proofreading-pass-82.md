# 第八十二輪：召喚等級、病症移除與能量受益

本輪逐句校對40組英文、62個字段。
範圍涵蓋39版本及39頁固定修訂。
新增59個精確owner，全部修訂原繁中草稿。
3個既有owner保持原譯，沒有遷移。
累計65,225個已審字段，68,655個字段待審。
全文逐句校對保持未完成。
維持1.4.10，沒有提交、推送、發布或部署。

## 逐句決策

主代理比較39頁固定正文、簡述及Notes。
每列只採納選定的完整句。
未選相鄰句及Notes維持原覆蓋狀態。

| 技能 | 新字段 | 舊字段保持 | 決策與界限 |
| --- | ---: | ---: | --- |
| Putrid Flesh | 1 | 0 | 附近以被摧毀的指定不死僕從為中心；前句摧毀條件保持，不改為施法者附近。 |
| Wastrel's Collapse | 1 | 0 | 停用的是施法者的非匕首攻擊技能；其他類型技能不納入，前句暗影步及擊倒條件保持。 |
| Wild Throw | 1 | 0 | 停用的是施法者的非矛攻擊技能；不可格擋、命中與結束態勢留在前句。 |
| Bloodsong | 2 | 0 | Bloodsong PvE的靈等級與生命期限分開；生命竊取使靈本身受益的Notes保持。 |
| Bloodsong (PvP) | 2 | 0 | Bloodsong PvP使用獨立等級範圍，不套用PvE等級；生命期限及Notes受益者保持。 |
| Thunderclap | 1 | 0 | Thunderclap範圍以目標為中心；Notes傷害後才施加碎甲及虛弱，不把中斷與病症加入本句。 |
| Well of the Profane | 2 | 0 | 最近屍體或犧牲為二選一；忠於其位置，不補造犧牲分支地點；入井移除與非指定加持異常保持。 |
| Animate Vampiric Horror | 1 | 0 | 沿用既有完整正文的吸血骸骨名稱；不是啟動關卡，傷害使控制者獲得體力屬後句。 |
| Animate Bone Fiend | 1 | 0 | 沿用既有完整正文的惡魔骸骨名稱；等級不是數量，遠程攻擊與護甲Notes不加入本句。 |
| Animate Bone Horror | 1 | 0 | 沿用既有完整正文的恐懼骸骨名稱；最近屍體不是指定屍體，近戰與阻擋Notes保持。 |
| Animate Flesh Golem | 1 | 0 | 沿用既有完整正文與術語證據的鮮血高崙；等級不是關卡，屍體數、共存上限與罕見bug保持。 |
| Animate Bone Minions | 1 | 0 | 沿用既有完整正文的骸骨爪牙名稱；固定兩隻與成長等級分開，Notes召喚觸發兩次保持。 |
| Well of Silence | 3 | 0 | target與nearest分開；正文沒有指定新位置，不從其他井補造位置，井內戰嚎與聖歌限制屬後句。 |
| Well of Weariness | 3 | 0 | 指定屍體或犧牲為二選一；不改成最近屍體，持續時間不修飾犧牲代價。 |
| Flame Djinn's Haste | 2 | 0 | 正文以命中為條件，簡述使用造成傷害；忠於回充速度，不換算為冷卻時間縮短百分比。 |
| Crystal Wave | 1 | 0 | 病症不是一般負面狀態；Notes指出negative冗詞與額外傷害非獨立傷害包，均保留。 |
| Searing Flames | 1 | 0 | 判斷的是施放當時已燃燒；未燃燒者施加燃燒屬後句，Glyph of Immolation先施加的Notes保持。 |
| Oppressive Gaze | 1 | 0 | 任一病症即可，不限疾病；中毒與虛弱兩項同期限，Notes遮蓋及傷害類型差異保持。 |
| Chilblains | 2 | 0 | 區域以你的目標為中心；施法者自身中毒屬前句，不把目標區域改為施法者附近。 |
| Well of Silence | 1 | 0 | 限制戰嚎與聖歌，不擴大為所有技能；負號及衰減刻度保持。 |
| Chilling Victory | 1 | 0 | 命中且體力較低才觸發；比較體力不是百分比，範圍以各個符合條件的敵人為中心。 |
| Reap Impurities | 1 | 0 | 正文範圍以失去病症的敵人為中心；Notes指出實際中心是施法者的bug，差異保留，不授予機制核驗。 |
| "To the Limit!" | 1 | 0 | 上限修飾敵人數；獲得怒氣的主體是施法者，體力上限與期限屬後句。 |
| Leader's Zeal | 2 | 0 | 每名盟友收益與能量總上限分開；不改為盟友取得能量。 |
| Ether Nightmare | 2 | 0 | 忠於正文按能量損失計算；Notes指出不依實際損失的bug保持，不改為每秒失去體力或能量。 |
| Energy Surge | 3 | 1 | 沿用Energy Surge既有owner；目標每失去一能量受到七點傷害，附近敵人承受該傷害量的百分之七十五。 |
| Mend Ailment | 1 | 0 | 前句先移除一項病症；治療按剩餘病症數計算，不按已移除或原有全部病症計算。 |
| Shameful Fear | 1 | 0 | 逐秒檢查是否移動；前句增加敵人移速及十秒總期限不加入本句。 |
| Expunge Enchantments | 2 | 0 | 額外剝除依實際停用的技能數；目標是接觸的敵人，不把施法者技能停用改為敵方技能停用。 |
| Feast of Souls | 1 | 0 | 隊伍成員不是所有盟友；Notes先治療後摧毀與復活者不獲治療保持，不改成摧毀後才治療。 |
| Envenom Enchantments | 1 | 0 | 中毒期限按剩餘加持數計算，不按前句已移除的加持數，也不改為額外傷害。 |
| Primal Echoes | 1 | 0 | 自然儀式同時影響敵我；紋章消耗不是額外十能量，Notes費用修正先後與專精減免保持。 |
| Quickening Zephyr | 2 | 0 | 回充速度與基本能量費用分開；敵我均受影響，Notes啟動與結束時點、銀行家捨入及疊加保持。 |
| Favorable Winds | 1 | 0 | 箭矢飛行速度不是攻擊速度；自然儀式影響敵我，Notes彈道與疊加順序保持。 |
| Infuse Condition | 1 | 0 | 只轉移至自己的最近僕從；Notes不獲得但會失去病症與非血肉僕從仍接收的bug保持。 |
| Dark Bond | 3 | 0 | Notes限定施法者控制的僕從，不含其他盟友僕從；代承傷害不是額外增加百分之七十五傷害。 |
| Faintheartedness | 2 | 2 | 沿用Faintheartedness兩個既有owner；Notes攻擊減緩百分之五十與預期輸出減少百分之三十三保持，不改為移動減速。 |
| Churning Earth | 2 | 0 | 範圍固定於目標初始位置；Notes加速敵人的擊倒與困難模式用途保持，不把區域跟隨目標。 |
| Fox Fangs (PvP) | 1 | 0 | PvP使用獨立傷害範圍；不可格擋不保證命中，前句須接續起手攻擊保持。 |
| Fox Fangs | 1 | 0 | PvE使用獨立傷害範圍；不可格擋不等於不會失準，Notes不造成重傷與NPC使用保持。 |

Putrid Flesh以指定僕從為範圍中心。
Wastrel's Collapse只停用非匕首攻擊技能。
Wild Throw只停用非矛攻擊技能。
Bloodsong的PvE與PvP等級分開。
Bloodsong生命竊取由靈本身受益。
五種Animate句區分數量與等級。
僕從名稱沿用既有完整正文。
鮮血高崙沿用既有正文與術語證據。
各Well句分開nearest與target。
不補造犧牲分支未述的井位置。
Flame Djinn's Haste保留回充速度提高50%。
不換算成冷卻時間縮短50%。
Crystal Wave移除的是病症。
Oppressive Gaze不限疾病一種病症。
Chilblains以目標周圍區域為範圍。
Chilling Victory保留命中與體力比較條件。
Reap Impurities正文以失去病症的敵人為中心。
Notes指出實際中心為施法者，差異保留。
Ether Nightmare正文按實際能量損失計算。
Notes指出實際衰減不依損失量，差異保留。
上述bug文字不授予遊戲內機制確認。
Mend Ailment按移除後剩餘病症計算治療。
Feast of Souls治療所有隊伍成員。
Notes先治療後摧毀與復活者無治療保持。
自然儀式的敵我生物與靈排除分開。
Infuse Condition與Dark Bond限定自己的僕從。
Fox Fangs的不可格擋不保證命中。

## 採納與資料身份

新增skill-complete-context-pass-82.json。
40條記錄綁定59個新字段位置。
原有128份校對檔原字節保持。
累計129份校對檔、9,006條記錄。
已審不同英文為8,490段。
仍有未審出現的不同英文34,443段。
兩集合有重疊，不能互補計數。
五套資料的同文閉包逐欄核對。
只有技能繁中包59個新字段改文。
Energy Surge一個及Faintheartedness兩個owner保持。
原始資料、英文包及五套基線保持。
其餘四套繁中包保持。
數值、ID、頻率與正文模板保持。
provenance改變59個適配來源。
其中54個新增，5個機器重譯來源改為代理審讀。
這5個來源原先不是校對owner，沒有owner遷移。
Chilblains兩個、Expunge Enchantments兩個及Envenom Enchantments一個來源重寫。
37個舊整句來源移除，沒有新增整句來源。
只有技能資料集的來源元資料改變。
524項數字診斷整份原字節保持。
2,026項未核實英文整份原字節保持。
沒有新增、移除或改文數字提示。
15,871份歷史及193份修改前副本保持。

## 測試範圍

語言編譯、測試型別與正式構建通過。
單worker完整單元1,308項、35個文件通過。
原有時間上限保持，零失敗或待執行。
Chrome本輪16個雙語專項案例全部通過。
涵蓋全部62字段及39版本。
443是正式登錄清單數，不是通過數。
本輪沒有執行完整443例回歸或Edge。
其餘427例沒有在本輪重跑。
前輪結果保留為歷史，不計為本輪執行。

完成248次雙語包字段讀回。
完成156次查詢，87次命中、69次排除。
完成558次文字幾何與數值讀回。
寬度為1,440、390及320像素。
468份HTTP本文與正式產物原字節核對。
繁中原文切換及還原逐次斷言。
零個人資料寫入只涵蓋本輪16例。
9個繁中完整英文原標籤查詢命中。
30個純英文條件全文查詢排除。
英文頁排除未載入的中文字段。
本輪沒有修改搜尋實作。

24張正式320px原圖逐張直接檢視。
截圖每組只含最後一個版本。
不宣稱全部39版本直接視覺審查。
62字段另有三寬度幾何證據。
相鄰正文、分類與其他效果保持原覆蓋狀態。

## 草稿更正與界限

修改前八個繁中紅測均預期失敗。
失敗位於HTTP繁中字段比較的第93行。
紅測執行前後全部追蹤輸入保持。
紅測日誌、trace與輸入身份保留。
來源摘要以regex與逐行邊界獨立重建。
測試安裝使用獨立階段，沒有與準備重疊。
型別及紅測的前後身份相等。
installation-handoff.json保留完整核對。
原始附件及收集摘要均綁定pass82。

計數替換誤觸兩份門禁草稿的版本常數。
主代理在正式採納與門禁執行前發現。
產品始終維持1.4.10。
原草稿保留在preparation-drafts目錄。
draft-code-review.json綁定更正前後雜湊。
更正只恢復版本斷言，沒有改產品或案例。
正式來源門禁通過後才啟動正式瀏覽器。

主代理逐句採納與完整身份稽核完成。
沒有完成獨立複審。
independentPeerReview、humanApprovalGranted、inGameVerified均為false。
本輪沒有新增暫緩句。
Tranquility兩版本及其時間與範圍差異保持。
Defy Pain PvE五個負號字段繼續待審。
Time Ward三字段暫緩及原owner保持。
封存入口為releases/proofreading-pass-82/final-verification.json。
全文逐句校對保持未完成。

[PROTOCOL]: Update this header on change, then check AGENTS.md
