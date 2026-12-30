import { test } from "node:test";
import assert from "node:assert/strict";
import { POSTS } from "@/content/blog";
import { BLOG_PHOTOS } from "@/content/blog/photos";
import { products } from "@/lib/data";
import { LAUNCHES } from "@/lib/launches";
import fs from "node:fs";

// Owner, 2026-12-18: "make sure all the guides we output have an image thumbnail of an actual product or card or item".
// Every post names 1-3 real catalogue products for its thumbnail and link preview, and its image is the drawn preview.
test("every guide has a real product photo thumbnail", () => {
  // The catalogue is sealed only; a card gallery's own cards (data/launch) are real products too.
  const cards = LAUNCHES.flatMap((l) => (fs.existsSync(`data/launch/${l.slug}.json`) ? (JSON.parse(fs.readFileSync(`data/launch/${l.slug}.json`, "utf8")).cards as { id: number }[]) : []));
  const ids = new Set([...products(), ...cards].map((p) => p.id));
  for (const p of POSTS) {
    const photos = BLOG_PHOTOS[p.slug] ?? [];
    assert.ok(photos.length >= 1 && photos.length <= 3, `${p.slug} needs 1-3 product photos in content/blog/photos.ts`);
    for (const id of photos) assert.ok(ids.has(id), `${p.slug}: ${id} is not in the catalogue`);
    assert.equal(p.image?.src, `/blog/${p.slug}/opengraph-image`, `${p.slug}: image is its photo preview`);
    assert.ok(p.image?.alt, `${p.slug}: image alt`);
  }
});
