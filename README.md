# 南大分身（nutn-avatar）

動漫風校園 AR 社交小遊戲（three.js r128）：虛擬校園探索、分身留言牆、多人同場（Trystero P2P）、相機 AR。

## 架構
- 純靜態前端 + 一支 Vercel Function（`api/wall.js`）。資料存在 Vercel Blob（private store）的單一檔案 `wall.json`。
- 沒有建置步驟：根目錄檔案直接作為靜態資源提供。

## 部署
1. Vercel 專案連到此 repo（production branch：`main`）。
2. 專案環境變數：`ADMIN_KEY`（管理後台金鑰，**不要**寫進程式碼）。
3. 專案需連接一個 Blob store（提供 `BLOB_READ_WRITE_TOKEN`）。
4. 管理後台：`/admin.html`，輸入 `ADMIN_KEY`。

## 開發
- `npm run check`：檢查所有 JS 語法。
- `npm run format`：以 Prettier 排版。
- 本機：`npx vercel dev`（需先 `vercel link`、`vercel env pull`）。
