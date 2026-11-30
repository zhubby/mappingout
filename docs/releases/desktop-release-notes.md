MappingOut 1.5.0 完成五套繁英資料的逐欄校對。

- 地圖與物品、護甲、日曆、任務、職業技能共 133,869 個欄位完成代理審讀。英文基線缺口為零。校對紀錄對應英文原文及固定 Wiki 修訂。
- 任務和地圖補正敵群出現條件、掉落條件、取得路線與陣營差異。日曆和護甲核對獎勵、材料及費用。技能校對涵蓋效果條件、持續時間、頻率、傷害上限與版本差異。
- 最後一輪逐欄複核 338 項數值提示，修訂 67 欄。掃描仍列出 294 項提示，每項均有對應複核紀錄。

133,869 個繁中欄位仍待人工批准及遊戲內驗證。掃描器另標記 37,337 個含拉丁文字的欄位。Friz Quadrata Std 分發授權尚未批准。本版依既有發布機制記錄版本限定例外，綁定 1.5.0、資料指紋與四項發現。來源、雜湊、資料、資源與版本的完整性檢查仍適用。英文來源使用固定修訂，最近一次全量修訂比對日期為 2026 年 11 月 23 日。

[第 375 輪驗收](https://github.com/zhubby/mappingout/blob/desktop-v1.5.0/docs/verification/full-text-proofreading-pass-375.md) · [全文校對覆蓋報告](https://github.com/zhubby/mappingout/blob/desktop-v1.5.0/data/i18n/proofreading/coverage.json)

- Windows x86 與 x64 需要對應架構的 WebView2。安裝器內建 WebView2 網路引導程序。完全離線安裝須先裝妥 WebView2。
- macOS arm64 支援 Apple Silicon 與 macOS 11 以上。DMG 用於初次安裝。`app.tar.gz` 與 `.sig` 用於程式更新。
- 離線匯入時，把 `resources.json` 與其中列出的三個 ZIP 放在同一目錄，再選擇「匯入離線資源」。
- Windows 安裝器尚無 Authenticode 發布者憑證。macOS 採用 ad-hoc 簽名，尚未取得 Apple Developer ID 簽名及公證。
- 區域網路 HTTP 支援線上使用。完整 Web 離線快取需要 HTTPS。
