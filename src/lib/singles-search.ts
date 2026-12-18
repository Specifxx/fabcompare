// One search for both halves of the site (2026-12-07, owner: "make it very easy to use"). /search held sealed products only, so a
// visitor typing a card's name ("pikachu ex", "luffy OP01-120") on the main search found nothing to buy and never learned the
// singles half (/singles, 206 views a week) existed. The results page now also asks the singles app's open search
// (SINGLES_API, the same CORS-open, CDN-cached route the collection app reads) and lists the cards it finds, priced at
// TCGplayer's market price and labelled as such. Pure helpers here, so tests/singles-search.test.ts pins them.
import { CARD_GAMES, SINGLES_API, type OpenHit } from "@/lib/card-collection";
import { money } from "@/lib/format";
import { goHref } from "@/lib/affiliate";
import { tcgplayerProductUrl } from "@/lib/card-collection";

/** A game's name: the collection app's own label, else its slug in title case ("star-wars-unlimited" -> "Star Wars Unlimited"). */
export const singlesGameName = (slug: string) =>
  CARD_GAMES.find((g) => g.slug === slug)?.name ?? slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");

/** How many single cards the sealed results page shows before "See all". */
export const SINGLES_SHOWN = 6;

export const singlesSearchApi = (q: string) => `${SINGLES_API}/search?q=${encodeURIComponent(q.trim().toLowerCase().slice(0, 80))}&game=${CARD_GAMES[0].slug}`;

/** A card's link: its TCGplayer page through /go (this site has no single-card pages). Null for a hit of another game or a bad id. */
export function singlesCardHref(h: Pick<OpenHit, "game" | "id">): string | null {
  if (h.game !== CARD_GAMES[0].slug || !Number.isInteger(h.id) || h.id <= 0) return null;
  return goHref({ url: tcgplayerProductUrl(h.id), source: "tcgplayer", market: "US" }, h.id, "search_single");
}

export interface SingleRow {
  href: string;
  name: string;
  sub: string;
  img: string;
  /** TCGplayer's market price, said as such; null when the card has none. */
  price: string | null;
}

/** The rows to draw: linkable hits only, at most `n`, in the singles app's own order (best match, then value). */
export function singleRows(hits: readonly OpenHit[], n = SINGLES_SHOWN): SingleRow[] {
  const out: SingleRow[] = [];
  for (const h of hits) {
    const href = singlesCardHref(h);
    if (!href) continue;
    out.push({
      href,
      name: h.no ? `${h.n} (${h.no})` : h.n,
      sub: h.setName,
      img: h.img,
      price: h.v > 0 ? money(h.v) : null,
    });
    if (out.length >= n) break;
  }
  return out;
}
