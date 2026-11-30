# 第208輪：楊木大門的庫茲柯字形修復

Aspenwood Gate (Kurzick)修正為「楊木大門(庫茲柯)」。
四個新owner分別綁定名稱、區域標題及兩處出口。
其他47個候選名稱保持待審，沒有舊owner遷移。
版本維持1.4.10。

## 核心實作

| catalog字段 | 修復前 | 修復後 |
|---|---|---|
| records/zone:2:199/name | 楊木大門(庳茲柯) | 楊木大門(庫茲柯) |
| records/zone:2:199/area/title | 楊木大門(庳茲柯) | 楊木大門(庫茲柯) |
| records/zone:2:198/area/exits/0 | 楊木大門(庳茲柯) | 楊木大門(庫茲柯) |
| records/zone:2:200/area/exits/0 | 楊木大門(庳茲柯) | 楊木大門(庫茲柯) |

根因是固定中文名稱模板本身的字形錯誤。
模板14868/rev21848原文確實寫「楊木大門(庳茲柯)」。
Kurzick模板13008/rev18513寫「庫茲柯」。
Jade Flats (Kurzick)模板13382/rev19206也使用「庫茲柯」。
三份一行模板均已全文讀取，原文及雜湊保存在source-contexts.json。
逐字段覆寫只修正括號內陣營名，沒有改寫原模板或全域術語。
既有編譯器保留原錯字作名稱搜尋別名。
英文、固定修訂與evidenceHash全部保持。
provenance仍引用原名稱模板；reason明記另外兩份固定中文對照。
這些來源只佐證本次編輯決策，不表示官方、人工或遊戲內批准。

## 品質自查與閱讀界限

英文7153/rev2129293完整38行已讀，身份是Echovald Forest據點。
Fort Aspenwood (Kurzick)與Ferndale的全部同名窗口及前後一行已讀。
四字段的key、現譯、owner與全部引用身份已逐一核對。
Vanquisher是第四個引用依賴，沒有直接同名命中，未讀全文。
三個直接名稱頁與一個依賴頁分開記錄。
名稱在五套英文包的同文閉包正好是四字段。
校對檔綁定四份各自的英文與證據雜湊。
原48名稱盤點、48身份閱讀及149字段閱讀的歷史界限保留。
其餘47名稱沒有採納；採納前原159頁整批引用窗口未讀完。
驗證期間已補讀剩餘64字段及全部159頁名稱窗口，另存下一輪只讀準備。
這些後續閱讀沒有增加本輪四字段以外的owner。
Vael與Charr Reinforcements的缺File快照保持待補。

## 驗證

修改前Chrome繁中紅測在標題處預期失敗。
實際標題仍是「楊木大門(庳茲柯)」，失敗原件完整保留。
首次綠測為繁中通過、英文失敗；英文名同時命中鄰接區域出口摘要。
原測試誤設只能一筆結果；保留原件後，v2精確核對三個合理名稱及目標選中。
最終兩例Chrome繁英測試通過，Playwright沒有自動重試或跳過。
四字段在HTTP繁英包共16次讀回均吻合；六份HTTP正文對照public及dist原字節。
繁中及英文畫面各驗新名、舊錯字與英文名搜尋，共六次命中同一據點。
1440px與320px各驗繁英標題，四張原始截圖保留。
區域標題與兩處結構出口字段未直接呈現，只驗資料包。
介面另顯示獨立description及details摘要；繁中仍有阿斯本伍德門等舊音譯。
這些摘要與「退出」用詞另輪修復，不宣稱四字段已覆蓋所有可見提及。
兩個綠測與一個紅測均沒有捕捉到個人IndexedDB寫入。
Service Worker註冊在測試中停用；本輪不授予離線更新生命週期驗收。
語言編譯、覆蓋、型別、1328項單元與正式構建通過。
單元維持36文件；產品程式與既有測試沒有變更。
全庫稽核核對254份proof、12085條記錄與79513個owner。
253份舊proof、歷史失敗及既有封存原字節保持。
src、scripts、tests與e2e四樹保持。
data只改新proof、proof地圖、coverage與provenance四件。
public只改繁中catalog包；dist只改對應包與Service Worker版本。
catalog包僅四個fields值及一個nameSources.kind變更，所有別名保持。
其餘繁英包、英文基線與accuracy-audit保持。
507數字診斷及2026未核實英文保持。
provenance為pending；textOrigins30387、adaptations80898。
根外程序只驗完整性，不提供獨立語義複審。

採納前控制器曾誤讀finally中的未完成testErrors，得到IndexError。
該次在任何採納stage前停止，沒有產品輸入變動。
稽核v2改讀Playwright完成後的原始結果；紅測與舊工具原件保留。

第207輪中止記錄另附範圍澄清，原封存不改。
該一行日誌是工具可見RTK終止訊息的轉錄，並非子程序原始stream。
第207輪八份正式stage日誌及根外runner日誌仍是直接擷取原件。

## 改進方向與累計進度

累計已審79513字段，仍有54367字段待審。
已審不同英文11470段；仍有未審出現的不同英文31364段。
後續繼續候選名稱與完整正文校對，並補缺失File快照。
全文逐文本校對仍未完成。
fullGoalComplete、independentPeerReview、humanApprovalGranted及inGameVerified均false。
版本維持1.4.10；未提交、推送、發布或部署。

[PROTOCOL]: Update this header on change, then check AGENTS.md
