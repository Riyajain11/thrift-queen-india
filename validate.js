import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import products from "./src/products.json" with { type: "json" };
import looks from "./src/looks.json" with { type: "json" };
const ids = new Set();
for (const p of products) {
  for (const field of [
    "id",
    "name",
    "brand",
    "colour",
    "category",
    "retailer",
    "verified",
    "url",
  ])
    assert(typeof p[field] === "string" && p[field].trim(), field + " missing");
  assert(!ids.has(p.id), "Duplicate " + p.id);
  ids.add(p.id);
  assert(new URL(p.url).protocol === "https:", p.id);
  assert(new Date(p.verified).toISOString().slice(0, 10) === p.verified, p.id);
  assert(
    Number.isFinite(p.price) &&
      Number.isFinite(p.original) &&
      p.price > 0 &&
      p.original >= p.price,
    p.id,
  );
  assert(
    Number.isFinite(p.discount) && p.discount >= 0 && p.discount <= 100,
    p.id,
  );
  assert(
    p.image === null ||
      (/^\/[\w/-]+\.(webp|avif|jpg|png)$/.test(p.image) &&
        existsSync("public" + p.image)),
    p.id,
  );
  assert(typeof p.trending === "boolean", p.id);
}
for (const look of looks) {
  assert(look.name && look.tip && Array.isArray(look.ids));
  assert(
    look.ids.length !== 1 && new Set(look.ids).size === look.ids.length,
    look.name,
  );
  for (const id of look.ids) assert(ids.has(id), "Unknown product " + id);
}
