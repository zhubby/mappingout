# 第271輪：十八NPC與十三取得身份

本輪閱讀十八段完整取得句與46欄。
46個新owner；46欄改文，沒有舊owner遷移。
catalog10欄、skills36欄；316份舊proof原字節保持。
版本維持1.4.10。

## 核心實作

| 固定英文 | 繁體文字 | 新欄位 |
|---|---|---:|
| Splinterquake (Sage Lands) | Splinterquake（賢者領地） | 3 |
| Splintertrunk (Ettin's Back) | 碎裂之枝（雙頭怪隱匿地） | 4 |
| Squaw Nimblecrest (North Kryta Province) | Squaw Nimblecrest（科瑞塔北部） | 4 |
| Ssaresh Rattler (Maishang Hills) | Ssaresh Rattler（麥尚山丘） | 2 |
| Ssuns, Blessed of Dwayna (Archipelagos) | 薇娜的祝福 桑斯（群島） | 2 |
| Ssyn Coiled Grasp (Archipelagos) | Ssyn Coiled Grasp（群島） | 2 |
| Stik Barkripper (Ettin's Back) | 剝皮者斯提克（雙頭怪隱匿地） | 2 |
| Stone Judge (Arborstone) | Stone Judge（亭石） | 2 |
| Stoofed Chargehoof (Prophet's Path) | Stoofed Chargehoof（先知之路） | 2 |
| Storm of Anguish (Domain of Fear) | Storm of Anguish（恐懼領地(恐懼之門外)） | 3 |
| Strongroot Tanglebranch (Morostav Trail) | Strongroot Tanglebranch（摩洛神秘通道） | 3 |
| Stsou Swiftscale (Maishang Hills) | Stsou Swiftscale（麥尚山丘） | 3 |
| Sul SandStorm (Salt Flats) | Sul SandStorm（鹽灘） | 2 |
| Sun, the Quivering (Wajjun Bazaar) | 顫動者 孫（瓦江市場） | 2 |
| Sunreach Warmaker (Morostav Trail) | Sunreach Warmaker（摩洛神秘通道） | 2 |
| Swoop Needlegrip (North Kryta Province) | Swoop Needlegrip（科瑞塔北部） | 3 |
| Syr Honorcrest (Mineral Springs) | 光榮鬃毛西勒（礦物泉源） | 2 |
| Taag Relicbinder (Special Ops: Flame Temple Corridor) | Taag Relicbinder（Special Ops: Flame Temple Corridor） | 3 |

五個直接中文姓名與十三個完整英文姓名分列。
Sun改為顫動者 孫，依13152/r18839直接模板。
不把Sun直譯太陽；兩個中文姓名保留空格。
英文回退只限固定證據，不推斷全球缺名。
十八括號為16探索、1合作任務與1支線任務。
十三不同身份為11探索、1合作任務與1支線。
亭石局部定名綁12597、16745與16746三引用。
兩個局部terms共四引用；中央terms原字節保持。
亭石合作任務、探索區與據點分開。
威力打擊是技能名，不當作Stone Judge姓名。
Special Ops: Flame Temple Corridor保留完整英文支線名。
77420/r2697859的Secondary不作地點或合作任務。
恐懼領地保持中央恐懼之門外後綴。
先知之路不採探索者通道，賢者領地不採荒原。
雙頭怪隱匿地不採旅者的第字。
32基礎技能含10精英與22普通；46欄各23精英與普通。
四PvP組共11欄，含4個實際PvP取得欄。
Read the Wind、Escape、Mind Freeze及Primal Rage分綁。
傷害、能量、結束條件及承傷差異只供分版。
46改文欄保留舊譯搜尋；OpenCC按固定算法重算。

## 品質自查與待審界限

英文63窗口3020行：29新994行、34同文引用。
新讀18NPC全文583行、10技能窗口137行及亭石全文274行。
32技能完整Acquisition、前兩行與下一節691行直接讀。
中文30窗口394行：7新27行、23同文引用。
29完整窗口與16128一選行分列；951行原計畫保持。
365名稱掃描、269文本組、全metadata、22標題及31terms主讀。
46完整欄位含key、現譯、owner、baseline、references與三hash已讀。
四PvP全文154行、四base前30行120行另讀。
十三地點各前20行260行另讀，不稱十三全文。
五補充中文全文155行另讀；前三短模板與新窗口重疊。
重疊閱讀不增算新窗口數量。
22警示主讀；不冒稱所有證據物件逐欄實讀。
兩Splinter警示及候選理由在採納前更正。
Splinterquake原頁沒有共用點敘述，不採草稿推斷。
Splintertrunk三點與另外三首領共用，原草稿兩首領不採。
錯誤草稿原件保存；有效警示為source-warnings-v2.json。
57直接引用綁20原件；258／260固定副本供引用。
259固定副本只保存狀態，不稱有效引用。
261至266不供重用，不推斷現行封存狀態。
270根外程序exit0且seal前後一致，只授程序完整性。
代理核查57直接引用與來源完整性，不授語義複審。
本批只審取得整句NPC姓名與括號身份。
Squaw及Swoop生成點、Ssaresh及Stsou任務排除待審。
Stone Judge與Danika時序、Sun任務鏈分支仍待審。
Taag兩場景與職業等級、Rush未閉合括號仍待審。
生成、捕捉、前置、路線、時序、模式、數值與玩法仍待審。
未獲獨立語義複審、人工批准或遊戲內核驗。

## 驗證

採納前繁中紅測在Ssaresh舊譯失敗。
語言編譯、覆蓋、型別、1330單元與正式構建通過。
Chrome繁英兩例通過，無跳過或重試。
10個catalog與32個skills實體，46欄逐項顯示。
skills核sVersion、卡片模式與取得行索引。
每語46顯示、84搜尋、84幾何核對。
繁英合計92顯示、168搜尋、168幾何核對。
四張320原圖直接檢視，取得行沒有橫向裁切。
46綁定以HTTP原字節比對public與dist，六包一致。
Service Worker停用，個人寫入與pageerror零。
src、scripts、tests與e2e保持原字節。
data只改新proof、模組地圖、aliases、coverage與provenance。
public與dist只改繁中catalog、skills及重算sw.js。
其他語言與英文資料包保持原字節。
離線清單與啟動預快取按固定算法重算。
507診斷與2026未核實英文保持。

## 總進度

累計審讀82996字段；仍有50884字段待審。
已審不同英文12382段，未審出現仍有30448段。
兩種不同英文集合有重疊，不相加推算總數。
累計317份proof與13001條記錄。
texts29472、adaptations84379。
四旗標均false，完整逐句校對未完成。
未提交、推送、發布或部署。
[PROTOCOL]: Update this header on change, then check AGENTS.md
