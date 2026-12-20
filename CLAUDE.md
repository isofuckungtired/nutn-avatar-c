# 給 Claude Code 的專案說明

## 檔案角色（載入順序見 app.js）
- `index.html`：UI 外殼與樣式；載入 three.js r128（CDN 全域 `THREE`）與 `app.js`。
- `app.js`：載入器。依序 import game → deco → plus → mine → legacy；保存原始 `THREE.WebGLRenderer` 到 `window.__WR`；GPS 預設關閉的閘門。
- `game.js`：探索角色（第三人稱）、衣櫃、成就、音效、NPC、碰撞、多人同場（Trystero 0.27.0 經 jsDelivr，需使用者同意）。匯出 `window.__g`。
- `deco.js`：天空、雲、日月星、霧、山丘、步道/路燈/長椅/樹、飄落花瓣（InstancedMesh）。
- `plus.js`：點擊/懸停反饋、隱身、貼圖產生器、合照、GPS 勾選、`window.__xb`（我的分身面板擴充）。
- `mine.js`：自己分身的藍色圖釘、點擊編輯/刪除/移動。
- `legacy.js`：牆上分身渲染、同步（每 20 秒）、留言/按讚/檢舉；匯出 `window.__lg`。
- `api/wall.js`：資料 API（GET 公開、POST 寫入）；`admin.html`：管理後台。

## 必須知道的陷阱
- three r128 的 `WebGLRenderer.render` 是「實例方法」，所以各層都包裝 `THREE.WebGLRenderer` 建構函式，在 render 前先跑自己的 tick（最外層先跑）。
- 不要在全域宣告 `top`、`self`、`name` 等瀏覽器內建名稱的變數（曾因 `let top` 讓整支腳本失效）。
- 前端是 ES module，但共用狀態靠 `window.__g`、`window.__lg` 等全域匯出。
- Blob 寫入用 `ifMatch`（etag）並有退避重試；讀到舊版會讓寫入失敗，最終回 409。

## 資料模型（wall.json）
`people[{id,t,name,msg,hair,hc,cloth,acc,x,z,lk?,lat?,lon?,pin?}]`、`replies`、`likes`、`reports`、`own`（id→擁有者 cid）、`rl`（節流）。
規則：24 小時過期（`pin` 精選除外，每人最多 3 個）、被 3 個不同裝置檢舉自動隱藏、每裝置 3 秒節流、牆上最多 60 個。

## 隱私預設
GPS 預設關閉（`localStorage.gps==='on'` 才啟用）；多人同場需使用者同意；有隱身模式。

## 測試
`npm run check`；手動：進入虛擬校園、WASD 移動、放置/編輯/刪除分身、貼圖、合照、管理後台。

## 規範
不要把 `ADMIN_KEY` 或任何金鑰寫進程式碼。改動先推到分支看 Vercel 預覽，確認後再合併 `main`。
