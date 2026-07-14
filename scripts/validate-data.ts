/**
 * 建置前資料驗證（pnpm validate:data）
 * - 經緯度超出西螺區域：建置失敗
 * - 活動缺少主辦單位連結：建置失敗
 * - Google Place ID 格式錯誤或重複：建置失敗
 * - 缺少資料來源：警告
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { z } from "zod";

const dataDir = fileURLToPath(new URL("../src/data/", import.meta.url));

function load(name: string): unknown {
  return JSON.parse(readFileSync(`${dataDir}${name}`, "utf-8"));
}

// 西螺大橋周邊合理範圍
const BOUNDS = { latMin: 23.75, latMax: 23.86, lngMin: 120.4, lngMax: 120.53 };
const GOOGLE_PLACE_ID = /^[A-Za-z0-9_-]{20,}$/;
const googlePlaceIds = new Map<string, string>();

const geoItem = z.object({
  id: z.string(),
  name: z.string(),
  latitude: z.number(),
  longitude: z.number(),
});

let errors = 0;
let warnings = 0;

function fail(message: string) {
  console.error(`✖ ${message}`);
  errors++;
}

function warn(message: string) {
  console.warn(`⚠ ${message}`);
  warnings++;
}

function checkBounds(items: { id: string; latitude: number; longitude: number }[], file: string) {
  for (const item of items) {
    if (
      item.latitude < BOUNDS.latMin ||
      item.latitude > BOUNDS.latMax ||
      item.longitude < BOUNDS.lngMin ||
      item.longitude > BOUNDS.lngMax
    ) {
      fail(`${file}: ${item.id} 經緯度超出西螺區域 (${item.latitude}, ${item.longitude})`);
    }
  }
}

function checkSource(items: { id: string; sourceType?: string }[], file: string) {
  for (const item of items) {
    if (!item.sourceType || item.sourceType === "unknown") {
      warn(`${file}: ${item.id} 缺少資料來源`);
    }
  }
}

function checkGooglePlaceIds(
  items: { id: string; googlePlaceId?: string }[],
  file: string,
) {
  for (const item of items) {
    if (!item.googlePlaceId) continue;
    if (!GOOGLE_PLACE_ID.test(item.googlePlaceId)) {
      fail(`${file}: ${item.id} 的 Google Place ID 格式錯誤`);
      continue;
    }
    const duplicate = googlePlaceIds.get(item.googlePlaceId);
    if (duplicate) {
      fail(`${file}: ${item.id} 與 ${duplicate} 使用相同的 Google Place ID`);
      continue;
    }
    googlePlaceIds.set(item.googlePlaceId, `${file}:${item.id}`);
  }
}

// ---- 各資料檔 ----

const listOf = (schema: z.ZodTypeAny) => z.object({ items: z.array(schema) });

const parking = listOf(geoItem.passthrough()).parse(load("parking.json"));
checkBounds(parking.items, "parking.json");
checkSource(parking.items as { id: string; sourceType?: string }[], "parking.json");
checkGooglePlaceIds(parking.items, "parking.json");

const toilets = listOf(geoItem.passthrough()).parse(load("toilets.json"));
checkBounds(toilets.items, "toilets.json");
checkSource(toilets.items as { id: string; sourceType?: string }[], "toilets.json");
checkGooglePlaceIds(toilets.items, "toilets.json");

const photoSpots = listOf(geoItem.passthrough()).parse(load("photo-spots.json"));
checkBounds(photoSpots.items, "photo-spots.json");
checkGooglePlaceIds(photoSpots.items, "photo-spots.json");

const facilities = listOf(geoItem.passthrough()).parse(load("facilities.json"));
checkBounds(facilities.items, "facilities.json");
checkGooglePlaceIds(facilities.items, "facilities.json");

const nearby = listOf(geoItem.passthrough()).parse(load("nearby.json"));
checkBounds(nearby.items, "nearby.json");
checkGooglePlaceIds(nearby.items, "nearby.json");

const site = z.object({
  bridge: geoItem.omit({ id: true }).extend({
    googlePlaceId: z.string(),
  }),
}).parse(load("site.json"));
checkGooglePlaceIds(
  [{ id: "bridge", googlePlaceId: site.bridge.googlePlaceId }],
  "site.json",
);

const eventsSchema = listOf(
  z.object({
    id: z.string(),
    name: z.string(),
    timing: z.string(),
    officialUrl: z.string().url(),
  }).passthrough(),
);
eventsSchema.parse(load("events.json"));

// ---- 結果 ----
console.log(
  `\n資料驗證完成：${errors} 個錯誤、${warnings} 個警告。`,
);
if (errors > 0) process.exit(1);
