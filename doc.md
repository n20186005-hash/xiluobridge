[![｜雲林景點｜西螺大橋十公頃波斯菊花海盛開中，就像打翻了調色盤顏料 - 婷兒旅行地圖](https://images.openai.com/static-rsc-4/k-7B0HP9Z6wqN727VPZ1HsxWglacyd-gJNrbhg4iR4ZeVzl0RVZWHHia2YO9QLzYt97b6Q7f2q4MWIQToDax6B6sHE4RiJTkkGdHa0ohU55YiDDeJXDCGhkk01TlLZL2j_Tjd1Lv9RtVES9K1b8iU8p-U2Ip0uFn2DL1Apxddwk?purpose=inline)](https://ating.blog/silou/?utm_source=chatgpt.com)

# xiluobridge.com 網站建置方案

## 一、最終定位

**網域：** `xiluobridge.com`
**網站名稱：** 西螺大橋玩樂指南
**英文名稱：** Xiluo Bridge Guide
**網站性質：** 非官方、純靜態、實用型旅遊資訊網站
**主要語言：** 繁體中文（台灣）
**技術架構：** Astro 7 + Cloudflare Pages
**核心價值：**

> 出發前先查西螺大橋開放狀況、停車場、公廁、施工影響、親子設施與最佳拍照位置。

網站不應做成單純介紹歷史的景點文章，而應該優先解決遊客到現場最常遇到的問題：

* 今天能不能去
* 哪裡停車比較方便
* 公廁在哪裡
* 橋面、廣場和親水設施是否開放
* 帶小孩和長輩是否方便
* 哪裡最好拍
* 活動日有沒有封路
* 玩完之後可以去哪裡

西螺大橋、蝴蝶公園及相關節慶活動目前仍持續出現在雲林官方旅遊資訊中，因此網站可以從大橋廣場出發，自然延伸到蝴蝶公園、延平老街、福興宮與西螺半日遊。([慢遊雲林][1])

---

# 二、語言與在地用語規範

你說的「台語」在網站產品層面，建議落實為：

> **繁體中文、台灣用字、台灣旅遊網站的自然說法。**

不建議把整個網站寫成台羅或大量台語漢字，否則一般旅客閱讀和搜尋覆蓋都會下降。台語可以用在品牌標語或文化內容中，例如：

> 來西螺大橋𨑨迌
> 來西螺行一逝
> 西螺大橋，予你輕鬆𨑨迌

但主選單與功能資訊仍應保持一般台灣旅客看得懂的繁體中文。

## 用字標準

| 建議使用     | 不建議使用   |
| -------- | ------- |
| 停車場、車位   | 停车场、停车位 |
| 公廁、廁所    | 洗手间     |
| 開放狀況     | 开放状态    |
| 搭公車      | 乘公交     |
| 騎機車      | 骑摩托车    |
| 自行開車     | 自驾      |
| 導航       | 导航前往    |
| 公尺、公里    | 米、千米    |
| 行動版      | 手机版     |
| 資料       | 数据      |
| 連假       | 小长假     |
| 帶小孩      | 带儿童     |
| 推嬰兒車     | 推婴儿车    |
| 無障礙設施    | 残障设施    |
| 拍照景點、拍照點 | 摄影机位    |
| 目前尚未確認   | 暂无数据    |

## 日期與格式

使用：

```text
2026年7月14日
上午 9:00～下午 5:00
步行約 8 分鐘
距離約 650 公尺
停車費 NT$30／小時
```

HTML語言設定：

```html
<html lang="zh-Hant-TW">
```

Open Graph設定：

```html
<meta property="og:locale" content="zh_TW" />
```

---

# 三、品牌與視覺設計

## 品牌名稱

主名稱：

> **西螺大橋玩樂指南**

副標：

> 停車、公廁、開放狀況與拍照地圖

網站頁首需要長期顯示：

> **非官方旅遊資訊網站**

避免讓遊客誤以為是西螺鎮公所、雲林縣政府或大橋管理單位。

## Logo方向

建議組合：

* 紅色鋼桁架橋
* 濁水溪水波
* 地圖定位點
* 簡化的稻田線條

不要使用：

* 政府機關標誌
* 公章式設計
* 雲林縣政府識別圖案
* 「官方網站」「管理處」等字樣

## 建議色彩

| 用途  | 色彩             |
| --- | -------------- |
| 主色  | 大橋紅 `#C93632`  |
| 輔色  | 濁水溪藍 `#2D7895` |
| 自然色 | 稻田綠 `#557A4D`  |
| 背景色 | 米白 `#F7F2E8`   |
| 文字色 | 深灰 `#222B2D`   |
| 警示色 | 橘紅 `#C94C2F`   |

字體不要依賴外部Google Fonts，使用台灣裝置常見字型：

```css
font-family:
  system-ui,
  -apple-system,
  BlinkMacSystemFont,
  "PingFang TC",
  "Noto Sans TC",
  "Microsoft JhengHei",
  sans-serif;
```

---

# 四、網址結構

因為網域本身已經是 `xiluobridge.com`，不需要再加一層 `/xiluo-bridge/`。

## 建議頁面

| 頁面     | 網址                       |
| ------ | ------------------------ |
| 首頁     | `/`                      |
| 最新確認狀況 | `/status/`               |
| 停車資訊   | `/parking/`              |
| 公廁位置   | `/toilets/`              |
| 完整地圖   | `/map/`                  |
| 拍照景點   | `/photo-spots/`          |
| 親子遊玩   | `/family/`               |
| 交通方式   | `/transport/`            |
| 活動資訊   | `/events/`               |
| 施工與封閉  | `/closure/`              |
| 周邊景點   | `/nearby/`               |
| 一小時路線  | `/itineraries/one-hour/` |
| 半日遊    | `/itineraries/half-day/` |
| 一日遊    | `/itineraries/one-day/`  |
| 西螺大橋歷史 | `/history/`              |
| 常見問題   | `/faq/`                  |
| 資料更新紀錄 | `/updates/`              |
| 關於本站   | `/about/`                |
| 資訊回報   | `/report/`               |

網站只有一種語言時，不要使用 `/zh-tw/` 前綴。

未來增加其他語言時再使用：

```text
/en/
/ja/
```

---

# 五、首頁資訊架構

## 1. 頂部警示列

放置當前最重要的施工、活動或封路資訊：

```text
注意：部分區域可能受施工影響，出發前請先查看最新確認狀況。
```

警示列必須附上：

* 最後確認日期
* 資料來源
* 查看詳情連結

不要只用紅色表示狀態，也要顯示文字，方便色弱和無障礙使用者閱讀。

## 2. 第一屏

建議文案：

### 西螺大橋今天適合去嗎？

出發前先查停車場、公廁、開放狀況、施工影響、親子設施與最佳拍照時間。

主要按鈕：

```text
查看最新狀況
開始導航
找停車場
找公廁
```

加上小型聲明：

```text
非官方旅遊資訊｜資料最後確認：2026年7月14日
```

不要寫「即時資訊」，因為純靜態網站無法保證真正即時。

統一使用：

* 最新確認
* 最近更新
* 官方公告顯示
* 現場狀況尚未確認

## 3. 狀況摘要

建議拆成六張卡片：

| 項目   | 狀態示例          |
| ---- | ------------- |
| 大橋橋面 | 施工中／可通行／尚未確認  |
| 大橋廣場 | 可前往／部分區域受影響   |
| 蝴蝶公園 | 開放／設施維修       |
| 親水設施 | 今日狀況尚未確認      |
| 停車   | 一般日可用／活動日可能滿位 |
| 公廁   | 已確認開放／位置較遠    |

每張卡片都要有獨立查核日期，不能只在整個網站顯示一個更新時間。

## 4. 四大快速入口

手機畫面優先顯示：

```text
停車
公廁
地圖
拍照
```

底部可以加入固定操作列：

```text
導航｜停車｜公廁｜地圖
```

按鈕高度至少44至48像素，方便遊客在戶外單手操作。

## 5. 實用地圖

預設圖層：

* 停車場
* 公廁
* 無障礙廁所
* 拍照點
* 親子設施
* 遮蔭休息區
* 便利商店
* 活動區域
* 施工管制區
* 周邊景點

即使JavaScript或地圖載入失敗，下方仍要有完整文字列表和導航按鈕。

## 6. 拍照推薦

首頁先展示三種：

* 大橋正面延伸構圖
* 橋下鋼構幾何構圖
* 草坪或花海搭配紅橋構圖

卡片顯示：

```text
適合時間
建議焦段
是否適合手機
步行時間
施工是否影響
最後確認日期
```

## 7. 行程推薦

首頁至少放：

* 1小時快速走法
* 親子2小時
* 西螺半日遊

---

# 六、純靜態Astro架構

截至2026年7月，Astro現行主版本為7，官方安裝需求為Node.js `22.12.0`以上。Astro預設適合內容型網站，沒有互動需求的Astro元件不會向瀏覽器傳送多餘的前端執行環境。([Astro 文档][2])

## 使用套件

```text
Astro 7
TypeScript
Tailwind CSS
Astro Content Collections
@astrojs/sitemap
Zod
Google Maps Embed
Google／Apple Place ID
本地JSON
```

不使用：

```text
@astrojs/cloudflare
Cloudflare Workers
Pages Functions
D1
KV
資料庫
SSR
Astro Actions
React／Vue／Preact
```

純靜態Astro部署到Pages時不需要Cloudflare Adapter。Adapter是SSR或Pages Functions才需要。

## 建立專案

```bash
pnpm create astro@latest xiluo-bridge
cd xiluo-bridge

pnpm astro add sitemap
pnpm add zod
pnpm add -D tailwindcss @tailwindcss/vite
```

## Astro設定

```ts
// astro.config.mjs
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://xiluobridge.com",
  output: "static",
  trailingSlash: "always",

  integrations: [sitemap()],

  vite: {
    plugins: [tailwindcss()],
  },

  build: {
    format: "directory",
  },

  prefetch: {
    prefetchAll: false,
    defaultStrategy: "viewport",
  },
});
```

Astro Sitemap會在建置時為靜態頁面和透過`getStaticPaths()`生成的頁面建立Sitemap。([Astro 文档][3])

## Node版本

`.nvmrc`：

```text
22.12.0
```

`package.json`：

```json
{
  "name": "xiluo-bridge",
  "private": true,
  "type": "module",
  "packageManager": "pnpm@10.13.1",
  "engines": {
    "node": ">=22.12.0"
  },
  "scripts": {
    "dev": "astro dev",
    "build": "pnpm validate:data && astro build",
    "deploy:pages": "wrangler pages deploy dist --project-name=xiluo-bridge",
    "preview": "astro preview",
    "validate:data": "node scripts/validate-data.mjs",
    "check": "astro check"
  }
}
```

---

# 七、專案目錄

```text
xiluo-bridge/
├── public/
│   ├── _headers
│   ├── favicon.svg
│   ├── manifest.webmanifest
│   ├── robots.txt
│   ├── images/
│   └── maps/
│
├── scripts/
│   ├── validate-data.mjs
│   ├── check-stale-data.ts
│   └── generate-sun-times.ts
│
├── src/
│   ├── components/
│   │   ├── common/
│   │   ├── status/
│   │   ├── parking/
│   │   ├── toilets/
│   │   ├── map/
│   │   ├── photo/
│   │   └── seo/
│   │
│   ├── content/
│   │   ├── guides/
│   │   ├── events/
│   │   ├── itineraries/
│   │   └── updates/
│   │
│   ├── data/
│   │   ├── site.json
│   │   ├── current-status.json
│   │   ├── parking.json
│   │   ├── toilets.json
│   │   ├── photo-spots.json
│   │   ├── facilities.json
│   │   ├── nearby.json
│   │   ├── alerts.json
│   │   └── places.geojson
│   │
│   ├── layouts/
│   │   ├── BaseLayout.astro
│   │   ├── GuideLayout.astro
│   │   └── PlaceLayout.astro
│   │
│   ├── lib/
│   │   ├── data.ts
│   │   ├── maps.ts
│   │   ├── dates.ts
│   │   ├── navigation.ts
│   │   ├── structured-data.ts
│   │   └── verification.ts
│   │
│   ├── pages/
│   │   ├── index.astro
│   │   ├── status.astro
│   │   ├── parking/
│   │   ├── toilets/
│   │   ├── map.astro
│   │   ├── photo-spots/
│   │   ├── family.astro
│   │   ├── transport.astro
│   │   ├── events/
│   │   ├── itineraries/
│   │   ├── nearby.astro
│   │   ├── history.astro
│   │   ├── faq.astro
│   │   └── about.astro
│   │
│   ├── styles/
│   │   └── global.css
│   │
│   └── content.config.ts
│
├── astro.config.mjs
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
└── .nvmrc
```

---

# 八、資料設計

## 最新狀況

`src/data/current-status.json`

```json
{
  "updatedAt": "2026-07-14T10:00:00+08:00",
  "notice": "出發前請再次確認現場與官方公告。",
  "items": [
    {
      "id": "bridge",
      "name": "西螺大橋橋面",
      "status": "closed",
      "statusLabel": "施工封閉",
      "summary": "橋面目前無法通行。",
      "verifiedAt": "2026-07-14",
      "validUntil": "2026-07-21",
      "sourceType": "official",
      "sourceName": "主管機關公告",
      "sourceUrl": ""
    },
    {
      "id": "plaza",
      "name": "西螺大橋廣場",
      "status": "partial",
      "statusLabel": "部分區域可能受影響",
      "summary": "實際可使用範圍請依現場標示。",
      "verifiedAt": "2026-07-14",
      "validUntil": "2026-07-21",
      "sourceType": "editorial",
      "sourceName": "本站整理",
      "sourceUrl": ""
    }
  ]
}
```

## 狀態列舉

```ts
type PlaceStatus =
  | "open"
  | "closed"
  | "partial"
  | "maintenance"
  | "seasonal"
  | "unknown";
```

前台文字：

```text
open       → 已確認開放
closed     → 暫停開放
partial    → 部分區域受影響
maintenance→ 維修中
seasonal   → 季節性開放
unknown    → 目前尚未確認
```

## 停車資料

每個停車場至少包含：

```json
{
  "id": "parking-example",
  "name": "停車場名稱",
  "latitude": 23.8049,
  "longitude": 120.4596,
  "type": "public",
  "fee": "依現場公告",
  "openingHours": "待確認",
  "carSpaces": null,
  "motorcycleSpaces": null,
  "accessibleSpaces": null,
  "walkingMinutes": 8,
  "distanceMeters": 600,
  "routeNotes": "沿途為平面道路，需穿越一處路口。",
  "suitableFor": ["family", "elderly"],
  "eventDayNotes": "大型活動期間可能進行交通管制。",
  "verifiedAt": "2026-07-14",
  "sourceType": "official",
  "sourceUrl": ""
}
```

## 公廁資料

```json
{
  "id": "toilet-example",
  "name": "公廁名稱",
  "latitude": 23.8049,
  "longitude": 120.4596,
  "status": "unknown",
  "openingHours": "待確認",
  "accessible": true,
  "babyChanging": false,
  "nightLighting": true,
  "toiletPaper": "unknown",
  "walkingMinutes": 6,
  "routeNotes": "入口位於停車場東側。",
  "verifiedAt": "2026-07-14",
  "sourceType": "onsite"
}
```

## 查核可信度

資訊卡顯示來源等級：

| 等級        | 前台顯示      |
| --------- | --------- |
| official  | 官方公告      |
| onsite    | 本站現場確認    |
| operator  | 管理或營運單位確認 |
| visitor   | 近期遊客回報    |
| secondary | 其他公開資料    |
| unknown   | 尚未確認      |

不要用「100%正確」之類的絕對說法。

---

# 九、地圖方案

## 建議使用

> **Google Maps 內嵌地圖 + Place ID + 本地入口座標**

正式景點保存Google Place ID；停車入口、公廁入口與拍照站位等自訂點保存本站座標，不套用其他景點的Place ID。內嵌地圖不需要本站配置瀏覽器API金鑰。

## 建議呈現方式

首頁：

* 使用輕量靜態示意圖
* 點擊「開啟完整地圖」才前往地圖頁

地圖頁：

* Google Maps iframe只在地圖頁延遲載入
* 內嵌地圖顯示西螺大橋廣場與周邊道路
* 正式景點使用Place ID，自訂點使用入口或站位座標
* 完整地點列表提供Google Maps與Apple地圖導航
* 地點列表不依賴JavaScript

導航連結格式：

```ts
export function googleDirections(lat: number, lng: number, placeId?: string) {
  const id = placeId ? `&destination_place_id=${placeId}` : "";
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}${id}`;
}

export function appleDirections(lat: number, lng: number) {
  return `https://maps.apple.com/directions?destination=${lat},${lng}&mode=walking`;
}
```

## 不建議

* 首頁一載入就載入完整地圖
* 使用大量動畫標記
* 自動要求位置權限
* 地圖失敗後整頁沒有任何文字資訊
* 只提供Google Maps嵌入、不提供直接導航

---

# 十、Cloudflare Pages部署

Cloudflare Pages可直接連接GitHub專案，每次推送都會重新建置，Pull Request也可產生預覽部署。官方Astro部署設定使用建置指令與`dist`輸出目錄。([Cloudflare Docs][5])

## Pages設定

| 設定                     | 值            |
| ---------------------- | ------------ |
| Production branch      | `main`       |
| Build command          | `pnpm build` |
| Build output directory | `dist`       |
| Root directory         | `/`          |
| Node version           | `22.12.0`    |
| Framework preset       | Astro        |
| Functions              | 不使用          |

## 自訂網域

在Cloudflare Pages專案中新增：

```text
xiluobridge.com
www.xiluobridge.com
```

主網域使用：

```text
https://xiluobridge.com
```

將：

```text
www.xiluobridge.com
```

301轉址至：

```text
xiluobridge.com
```

同時把Pages自動產生的：

```text
<project>.pages.dev
```

301轉址到正式網域，避免相同內容同時被兩個網域收錄。Cloudflare官方建議透過Custom Domains與Bulk Redirects處理正式網域及`pages.dev`轉址。([Cloudflare Docs][6])

---

# 十一、Cloudflare安全標頭

在`public/_headers`加入：

```text
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Strict-Transport-Security: max-age=31536000; includeSubDomains

/_astro/*
  Cache-Control: public, max-age=31536000, immutable

/images/*
  Cache-Control: public, max-age=2592000
```

Cloudflare Pages會讀取輸出目錄中的`_headers`檔案；Astro專案可直接將它放在`public/`，建置時會複製到`dist/`。([Cloudflare Docs][7])

由於完整地圖可能使用外部圖磚，不建議第一版就加入過度嚴格的CSP。等圖磚、分析服務和圖片來源完全確定後，再設定精確的`Content-Security-Policy`。

---

# 十二、SEO設定

## 首頁Title

```text
西螺大橋玩樂指南｜停車、公廁、開放狀況與拍照地圖
```

## 首頁Description

```text
出發前先查西螺大橋最新確認狀況、停車場、公廁、親子設施、拍照點、活動與交通管制。本站為非官方旅遊資訊網站。
```

## 重要頁面Title

```text
西螺大橋目前開放嗎？最新施工與廣場狀況
西螺大橋停車資訊：停車場、費用與步行時間
西螺大橋公廁在哪裡？廁所位置與開放狀況
西螺大橋拍照景點：夕陽、橋下與蝴蝶公園
西螺大橋親子攻略：遊具、玩水、公廁與遮蔭
西螺大橋怎麼去？開車、機車、公車與步行方式
```

## 結構化資料

建議使用：

* `WebSite`
* `Organization`
* `TouristAttraction`
* `Place`
* `Event`
* `Article`
* `BreadcrumbList`
* `ImageObject`

注意：

* 網站的`Organization`是「西螺大橋玩樂指南」
* 景點頁的主體是`TouristAttraction`
* 不要把本站寫成景點擁有者
* 不要使用`LocalBusiness`冒充管理單位
* 活動結束後將活動頁標記為已結束，不要直接刪除
* 所有Schema資訊必須和頁面可見內容一致

## Canonical

```html
<link rel="canonical" href="https://xiluobridge.com/parking/" />
```

## Robots

`public/robots.txt`

```text
User-agent: *
Allow: /

Sitemap: https://xiluobridge.com/sitemap-index.xml
```

---

# 十三、內容更新制度

純靜態網站的更新流程：

```text
查核官方公告或現場資料
→ 修改JSON／Markdown
→ 提交Git
→ Cloudflare產生預覽
→ 人工檢查
→ 合併到main
→ 自動部署
```

## 更新頻率

| 資訊         | 建議頻率     |
| ---------- | -------- |
| 施工、封橋、交通管制 | 每週及公告發布時 |
| 大型活動       | 活動前每日確認  |
| 親水設施       | 夏季每週     |
| 停車場        | 每月       |
| 公廁         | 每月       |
| 拍照點        | 每季       |
| 花海與季節景觀    | 花季期間每週   |
| 歷史內容       | 發現新資料時   |

## 過期提醒

建置腳本檢查：

* 狀況資料超過14天未查核：警告
* 公廁超過60天未查核：警告
* 停車場超過90天未查核：警告
* 已過期活動仍標示進行中：建置失敗
* 缺少資料來源：建置警告
* 經緯度超出西螺區域：建置失敗

前台顯示：

```text
此項資料已超過30天未重新確認，出發前請再次查閱官方公告。
```

---

# 十四、照片策略

第一批最好安排一次實地拍攝，至少取得：

* 大橋完整正面
* 大橋側面
* 橋下空間
* 廣場入口
* 每個停車入口
* 每個公廁入口
* 無障礙坡道
* 親子設施
* 拍照點實際視角
* 夜間照明
* 周邊路口

每張實用照片標記：

```text
拍攝日期：2026年7月
拍攝位置：西螺大橋南端
```

圖片格式：

* AVIF優先
* WebP備援
* 首屏圖片寬度約1600px
* 卡片圖片寬度800px
* OG圖片1200×630
* Logo 1:1
* 不直接搬運Google Maps使用者照片
* 不使用沒有授權的部落客照片作網站素材

---

# 十五、使用者回報

純靜態站不自行儲存表單，首期使用外部表單。

按鈕文字：

```text
發現停車場關閉、公廁維修或資訊有誤？
回報現場狀況
```

回報欄位：

* 回報位置
* 狀況類型
* 發現時間
* 補充說明
* 是否願意提供照片
* 聯絡方式選填

所有回報人工審核後，才修改公開JSON。

不要讓單一使用者回報直接變更網站狀態。

---

# 十六、效能與使用體驗標準

## 首頁效能目標

* 首頁初始JavaScript低於50KB
* 首屏不載入互動地圖
* LCP圖片預載入
* 圖片全部設定寬高
* 不使用首頁影片背景
* 不使用彈窗
* 不使用自動播放輪播
* 不使用遠端字型
* 地圖只在進入視窗或點擊後載入

## 無障礙

* 狀態不能只靠顏色
* 所有圖片有繁體中文`alt`
* 所有按鈕可用鍵盤操作
* 地圖下方提供文字列表
* 點擊區域至少44×44px
* 支援`prefers-reduced-motion`
* 文字與背景對比至少符合WCAG AA

## PWA

第一版不建議加入Service Worker。

原因是網站包含開放狀況、施工與停車資訊，過度快取可能讓遊客看到舊資料。可以加入`manifest.webmanifest`提供加入主畫面功能，但先不要離線快取HTML和狀態JSON。

---

# 十七、第一版內容清單

## 上線前必須完成

1. 首頁
2. 最新確認狀況
3. 停車資訊
4. 公廁位置
5. 地圖
6. 拍照景點
7. 親子攻略
8. 交通方式
9. 施工與封閉
10. 西螺半日遊
11. 西螺大橋歷史
12. 常見問題
13. 關於本站
14. 隱私權政策
15. 資訊回報

## 基礎資料量

* 至少3個停車選項
* 至少3個公廁或替代如廁地點
* 至少6個拍照點
* 至少8個周邊設施
* 至少3條遊玩路線
* 至少10個常見問題
* 每一筆資料都有來源及查核日期

---

# 十八、首版首頁最終文案

## 品牌列

```text
西螺大橋玩樂指南
非官方旅遊資訊
```

## H1

```text
今天適合去西螺大橋嗎？
```

## 副標

```text
出發前先查開放狀況、停車場、公廁、施工影響、親子設施與最佳拍照位置。
```

## 主要按鈕

```text
查看最新狀況
導航到西螺大橋
```

## 快捷入口

```text
找停車場
找公廁
看完整地圖
看拍照景點
```

## 信任提示

```text
本站為非官方旅遊資訊網站，與雲林縣政府、西螺鎮公所及景點管理單位無隸屬關係。開放、施工及活動資訊請以現場與主管機關最新公告為準。
```

---

# 十九、最終執行規格

```text
網域：
xiluobridge.com

網站名稱：
西螺大橋玩樂指南

語言：
繁體中文（台灣）
HTML lang：zh-Hant-TW

框架：
Astro 7

渲染：
100% Static Site Generation

部署：
Cloudflare Pages

建置：
pnpm build

輸出：
dist/

資料：
本地JSON、Place ID、Markdown

地圖：
Google Maps 內嵌地圖

資料更新：
Git提交後自動重新建置

首頁核心：
最新確認狀況、停車、公廁、地圖、拍照

主要品牌聲明：
非官方旅遊資訊網站
```

這個網站的產品原則應固定為：

> **先幫遊客解決「會不會白跑、車停哪裡、公廁在哪裡」，再介紹西螺大橋的故事。**

[1]: https://tour.yunlin.gov.tw/main/modules/MySpace/index.php?xmlid=1039987&utm_source=chatgpt.com "2026西螺大橋蝴蝶公園藝術燈節 - 慢遊雲林- 雲林縣政府"
[2]: https://docs.astro.build/en/install-and-setup/?utm_source=chatgpt.com "Install Astro | Docs"
[3]: https://docs.astro.build/en/guides/integrations-guide/sitemap/ "@astrojs/sitemap | Docs"
[5]: https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/ "Astro · Cloudflare Pages docs"
[6]: https://developers.cloudflare.com/pages/how-to/redirect-to-custom-domain/ "Redirecting *.pages.dev to a Custom Domain · Cloudflare Pages docs"
[7]: https://developers.cloudflare.com/pages/configuration/headers/ "Headers · Cloudflare Pages docs"
