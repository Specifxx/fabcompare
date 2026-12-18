import { isPreorder } from "../src/lib/preorders";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { chaseRows, groupTopApi } from "@/lib/chase-cards";

const card = (id: number, p: Record<string, number>, s = `c-${id}`) => ({ id, s, n: `Card ${id}`, no: `${id}/100`, r: null, p });
const top = (cards: ReturnType<typeof card>[]) => ({ game: "pokemon", set: { slug: "surging-sparks", name: "Surging Sparks", cards: 252 }, top: cards });

test("the route is the singles app's open group route, by TCGplayer group id", () => {
  assert.equal(groupTopApi(23651), "https://tcgprices.app/singles/api/open/group/23651"); // this site has no /singles zone
});

test("rows link to the card on TCGplayer through /go (no /singles pages here) and show its best printing's price", () => {
  const d = chaseRows(top([card(1, { Normal: 120, Holofoil: 4500 }), card(2, { Normal: 300 })]), 8, "chase_card");
  assert.ok(d);
  assert.equal(d.cards, 252);
  assert.equal("setHref" in d, false);
  const u = new URL(d.rows[0].href, "https://x");
  assert.equal(u.pathname, "/go");
  assert.equal(u.searchParams.get("u"), "https://www.tcgplayer.com/product/1");
  assert.equal(u.searchParams.get("s"), "tcgplayer");
  assert.equal(u.searchParams.get("from"), "chase_card");
  assert.deepEqual({ ...d.rows[0], href: "" }, { href: "", name: "Card 1", no: "1/100", img: "https://tcgplayer-cdn.tcgplayer.com/product/1_200w.jpg", price: "$45.00", printing: "Holofoil" });
  assert.equal(d.rows[1].printing, null);
  for (const f of ["src/components/ChaseCards.tsx", "src/components/SinglesHits.tsx", "src/lib/chase-cards.ts", "src/lib/singles-search.ts"]) assert.doesNotMatch(readFileSync(f, "utf8"), /[`"']\/singles\//, f);
});

test("the search's card hits are this game's only, each linking to TCGplayer", async () => {
  const { singleRows, singlesSearchApi } = await import("@/lib/singles-search");
  assert.match(singlesSearchApi("Command and Conquer"), /^https:\/\/tcgprices\.app\/singles\/api\/open\/search\?q=command%20and%20conquer&game=flesh-and-blood$/);
  const hit = (game: string, id: number) => ({ game, set: "s", setName: "Set", s: "c", n: "Card", no: "1", v: 500, id, img: "i" });
  const rows = singleRows([hit("pokemon", 1), hit("flesh-and-blood", 2), hit("flesh-and-blood", 0)]);
  assert.equal(rows.length, 1);
  assert.equal(new URL(rows[0].href, "https://x").searchParams.get("u"), "https://www.tcgplayer.com/product/2");
});

test("unpriced cards, bad slugs and empty answers draw nothing", () => {
  assert.equal(chaseRows(null), null);
  assert.equal(chaseRows(top([card(1, {})])), null);
  assert.equal(chaseRows(top([card(1, { Normal: 5 }, "../x")])), null);
  assert.equal(chaseRows({ ...top([card(1, { Normal: 5 })]), game: "Pokemon!" }), null);
  assert.equal(chaseRows(top(Array.from({ length: 12 }, (_, i) => card(i + 1, { Normal: 100 }))))?.rows.length, 8);
});

test("sealed product pages and released set pages draw it", () => {
  assert.match(readFileSync("src/app/card/[slug]/page.tsx", "utf8"), /p\.kind === "sealed" && set && !isPreorder\(set\) && <ChaseCards groupId=\{set\.id\}/);
  assert.match(readFileSync("src/app/sets/[slug]/page.tsx", "utf8"), /!isPreorder\(s\) && <ChaseCards groupId=\{s\.id\}/);
});

test("an unflagged future set waits for release day before showing chase cards", () => {
  const set = { upcoming: false, releasedOn: "2027-02-06" };
  assert.equal(isPreorder(set, "2027-02-05"), true);
  assert.equal(isPreorder(set, "2027-02-06"), false);
  assert.equal(isPreorder({ ...set, upcoming: true }, "2027-02-06"), true);
});
