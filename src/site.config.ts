// The ONE site-specific configuration file. FabCompare compares SEALED Flesh and Blood product (booster boxes, cases,
// Blitz, Armory and hero decks) across real card stores in the US, Canada, the UK, Australia and Europe (owner,
// 2026-12-18). It is TCG Prices' engine with one line; every store row comes from TCG Prices' published Flesh and Blood
// data by TCGplayer product id (scripts/sync-tcgprices.ts). Names, colours and copy live here or in src/content/.
//
// The name is one decision in one place: `name`, `shortName`, `wordmark` and `domain` below. Nothing else in the
// code spells the brand.
import type { GameLine, SiteConfig } from "@/lib/site-types";
import { STORES } from "@/content/stores";

const LINES: GameLine[] = [
  {
    id: "fab",
    tcgcsvCategoryId: 62,
    name: "Flesh and Blood",
    short: "Flesh and Blood",
    slug: "flesh-and-blood",
    tcgplayerSlug: "flesh-and-blood-tcg",
    ebayQuery: "flesh and blood tcg",
    color: "#9e2235",
    blurb: "Booster boxes, cases, Blitz decks, Armory decks and hero decks.",
    amazon: { any: ["flesh blood"] },
    seo: { name: "Flesh and Blood" },
    logo: "/games/fab.webp",
  },
];

export const SITE: SiteConfig = {
  // The affiliate sub-id prefix (eBay customid, Impact subId1): `fab-us-card_pinned-1234`.
  key: "fab",
  name: "FabCompare",
  shortName: "FabCompare",
  wordmark: ["FAB", "COMPARE"],
  game: "Flesh and Blood",
  gameShort: "Flesh and Blood",
  domain: "fabcompare.app",
  apexHost: false, // Vercel serves www.fabcompare.app; the apex 308s to it (18 Dec)
  disclaimer: "Flesh and Blood is a trademark of Legend Story Studios. FabCompare is not affiliated with, endorsed or sponsored by Legend Story Studios. Product names are used only to describe what stores sell, and product photos are TCGplayer's and the stores' own.",
  tagline: "Compare Flesh and Blood booster box prices",
  description:
    "Free Flesh and Blood price comparison: booster boxes, cases, Blitz decks and Armory decks across card stores in the US, Canada, the UK, Australia and Europe, with TCGplayer and eBay beside them. Updated every day.",
  keywords: [
    "flesh and blood booster box price",
    "flesh and blood tcg prices",
    "fab booster box",
    "cheapest flesh and blood booster box",
    "flesh and blood armory deck",
    "flesh and blood blitz deck",
    "fab tcg sealed",
  ],
  adminEmails: [],
  supportEmail: "compareempire@gmail.com",
  // The Discord hub's invite for this site (lands in #sealed-sniper, the feed this site's prices drive), 2026-11-20.
  discordInvite: "https://discord.gg/s8YRcSgxRy",
  // The card page's game-room box alone (2026-12-01): s8YRcSgxRy is shared with the footer and the emails.
  discordInviteRoomBox: "https://discord.gg/4Yk724J47T",
  // No dealPlanetInvite: Deal Planet is folded into the hub (owner, 2026-12-08), so the footer box shows the hub alone.
  instagram: "https://www.instagram.com/tcgprices.app/",
  ownerEmail: "compareempire@gmail.com",

  // RiftCompare's shared alert service: needs a "fab" row in TCGEmpire's sister-alerts sites list (exact-origin CORS).
  priceAlerts: true,
  storeSpotlight: true,
  // The phone bottom nav (components/BottomNav.tsx, DECISIONS.md 2026-11-18): "optin" = only a visitor who opens any page with ?bn=1 sees it;
  // "off" is the rollback (it ignores ?bn=1 too); "on" = everyone on a phone. Owner tries it on his own phone first.
  bottomNav: "on",
  ask: false,
  // Defaults only: every game has its own category, slug and eBay words (lines).
  tcgcsvCategoryId: 62,
  tcgplayerSlug: "flesh-and-blood-tcg",
  lines: LINES,
  ebay: {
    query: "",
    singlesCategoryId: "183454",
    sealedCategoryId: "183456",
    minPriceUsd: 10,
    // No eBay keyset share yet (owner): the eBay row is a tagged search with our labelled estimate (lib/estimate.ts).
    dailyBudget: 0,
    runHourUtc: 16,
  },

  numberStyle: "code",
  sealedOnly: true,
  // What keeps a page (lib/import/focus.ts): a TCGplayer market price of US$5 or more and a set released in the last
  // 36 months (boxes, cases, trainer boxes, bundles, tins, collections, decks) or 18 months (loose packs and the
  // rest); or two of our sister sites' stores in one market with it in stock today, whatever its age.
  catalogFocus: {
    headlineTypes: ["Booster Box", "Case", "Elite Trainer Box", "Bundle", "Tin", "Collection", "Commander Deck", "Structure Deck", "Starter Deck", "Deck Display", "Deck", "Illumineer's Trove", "Special Edition"],
    headlineMaxAgeMonths: 36,
    otherMaxAgeMonths: 18,
    minCents: 500,
    minStores: 1,
    groupMaxAgeMonths: 60,
    // TCGplayer's catch-all groups, dated by the group, not by their products (lib/import/continuity.ts): Magic's
    // Secret Lair Drop Series, Secret Lair Series and Challenger Decks, Pokemon's Miscellaneous Cards & Products.
    evergreenGroups: [2576, 2632, 2203, 2374],
  },
  rarityOrder: [],
  chaseRarities: [],
  featureMinCents: 4000,

  theme: {
    brand: "#9e2235",
    brandLight: "#e0707f",
    brandDark: "#7a1828",
    accent: "#9e2235",
    pageDark: "#0b0c10",
    inkDark: ["#08090c", "#0f1116", "#151820", "#1d212b", "#2c3240", "#434a5c"],
    wordmarkGradient: "none",
    displayFont: "Plus Jakarta Sans",
    // Dark by default (owner, 2026-12-18: "the default theme for … our compare sites except … TCG prices … should be dark"); light stays one tap away.
    defaultMode: "dark",
    pageLight: "#f5f6f8",
  },
  halloween: { headline: "Spooky season pulls", blurb: "Find the cheapest booster boxes before the next drop." },
  christmas: { headline: "Gift a box", blurb: "booster boxes, Blitz decks and Armory decks to gift, cheapest store first" },

  stores: STORES,
  // Same side of the network (lib/family-network.ts): TCG Prices carries every other game's sealed.
  sisterSites: [
    { name: "TCG Prices", url: "https://tcgprices.app", game: "Every TCG", anchor: "Sealed prices for every trading card game", search: "https://tcgprices.app/search?q={q}" },
  ],
  family: { id: "sealed", merged: [] },
  social: {},
};
