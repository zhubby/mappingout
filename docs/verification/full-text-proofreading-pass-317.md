# 第317輪：Ether Signet 完整技能正文

本輪校對 Ether Signet 的兩個完整正文欄。
欄位是 `description` 與 `descriptionTemplate`。
每欄各新增一個固定英文 owner，原譯完整保留供搜尋。
`conciseDescription` 是另一個正文，本輪保持待審。

| 欄位 | 英文固定修訂 | 繁中校對 |
| --- | --- | --- |
| `description` | Ether Signet 1643/r2683795 | 紋章。若你的能量低於 5…9…10 點，便獲得 10…18…20 點能量。 |
| `descriptionTemplate` | Ether Signet 1643/r2683795 | 紋章。若你的能量低於 `[[MO:growth:0:var1]]` 點，便獲得 `[[MO:growth:0:var2]]` 點能量。 |

英文固定正文按低於第一組能量門檻的條件觸發。
技能成長表把 `var1` 定義為門檻 5…9…10。
`var2` 定義為獲得量 10…18…20。
繁中舊頁 15344/r23366 支持「低於門檻後獲得能量」。
舊頁只列出成長至 9 與 18；本輪完整數值依英文固定正文。
模板:Signet 918/r6187 支持「紋章」。
模板:Energy 4530/r6120 支持「能量」。
`SkillDescription` 優先顯示 `descriptionTemplate`。
因此兩欄都校對，並在等級 0、12、15 測試實際畫面。

首次繁中瀏覽器測試重現舊句錯誤。
等級 0 畫面把門檻 5 與獲得量 10 寫成比較子句。
保存紅測輸出後，新增兩個固定英文 owner 並重新編譯。
舊的完整繁中句仍可在技能搜尋中找到。
新句也能搜尋，兩者都定位到同一 PvE/PvP 共用版本。

繁英正式 Web 預覽各一項測試通過。
每種語言均核對 HTTP 語言包、固定資料包位元組和正式建置產物。
等級 0、12、15 的動態值分別為門檻 5/9/10、獲得 10/18/20。
繁中原文切換顯示固定英文，無瀏覽器錯誤或個人資料寫入。
322px 手機寬度沒有水平溢出；繁英原圖各一張。

語言完整性、資料驗證和 TypeScript 建置通過。
全套 1,331 項測試通過；正式 Vite 建置通過。
proofreading 覆蓋為 84,767 欄已審、49,102 欄待審。
已審 13,091 種英文；仍有 29,734 種英文未審。
2,026 個英文欄仍待來源核實；507 項數值提示仍待檢視。
全文校對仍未完成，代理審讀不是人工批准或遊戲內驗證。
未提交、推送、發布或部署。

本輪紅綠測、HTTP讀回、搜尋、畫面與截圖證據封存於：
`/Volumes/TUF/CodexVerification/mappingout/mappingout-proofreading-pass-317/`。

fullGoalComplete=false
independentPeerReview=false
humanApprovalGranted=false
inGameVerified=false

[PROTOCOL]: Update this header on change, then check AGENTS.md
