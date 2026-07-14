# 西螺大橋玩樂指南 xiluobridge.com

西螺大橋旅遊資訊網站。核心原則：

> 先幫遊客解決「車停哪裡、公廁在哪裡、天氣如何」，再介紹西螺大橋的故事。

完整產品規格見 [doc.md](./doc.md)。

## 技術架構

- Astro 靜態輸出 + Tailwind CSS 4 + TypeScript
- 天氣：Cloudflare Pages Function 代理 Open-Meteo，自動更新並快取
- 資料：`src/data/*.json`（長期有效的地點與行程資料，不維護即時開放狀態）
- 地圖：Google Maps 內嵌地圖 + Google／Apple 導航（正式景點使用 Place ID，並附完整地點列表）
- 部署：Cloudflare Pages

## 開發

```bash
pnpm install
pnpm dev        # 本地開發（不含 Cloudflare Pages Function）
pnpm dev:cloudflare # 建置後同時預覽靜態頁面與天氣 Function
pnpm build      # 驗證資料 + 建置到 dist/
pnpm preview    # 預覽建置結果
```

`pnpm build` 會先執行 `scripts/validate-data.mjs`：

- 經緯度超出西螺區域、Google Place ID 格式錯誤 → 建置失敗
- 地點缺少來源 → 警告

## Cloudflare Pages 設定

| 設定 | 值 |
| --- | --- |
| Production branch | `main` |
| Build command | `pnpm build` |
| Deploy command | `pnpm deploy:pages` |
| Non-production deploy command | `pnpm deploy:pages` |
| Build output directory | `dist` |
| Node version | `22.12.0` |

`functions/api/weather.js` 會部署為 `/api/weather`，不需要 API 密鑰；回應由 Cloudflare 快取。

這是 Cloudflare Pages 專案，部署命令不可使用 `wrangler deploy`（Workers 命令）。若使用 Workers Builds 連接 Git，請到 **Settings → Build** 將正式與非正式分支的部署命令都設為 `pnpm deploy:pages`。

自訂網域 `xiluobridge.com`；`www` 與 `*.pages.dev` 301 轉址到主網域。

## 圖片

`public/images/` 內的插畫均為本站自繪 SVG（品牌色：大橋紅 `#C93632`、濁水溪藍 `#2D7895`、稻田綠 `#557A4D`），不使用未授權照片。實地照片拍攝後可逐步替換，需標示拍攝日期與位置。
