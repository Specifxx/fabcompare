// Guide thumbnails show real products and cards (owner, 2026-12-17: "thumbnails should feature actual products and characters"):
// up to three TCGplayer product photos per post, hotlinked (images are TCGplayer's own, never copied). Ids are TCGplayer product ids
// from the catalogue. A post with no entry keeps its drawn cover (public/blog).
export const BLOG_PHOTOS: Record<string, number[]> = {
  "flesh-and-blood-msrp-booster-box-armory-deck-prices": [705070, 723448, 711011],
  "cheapest-flesh-and-blood-booster-box": [682814, 641710, 690470],
  "flesh-and-blood-outbreak-card-gallery": [723488, 723516, 731205],
  "flesh-and-blood-outbreak-booster-box-preorder-price": [723448, 723450],
  "flesh-and-blood-booster-box-vs-case": [705070, 705071],
  "flesh-and-blood-silver-age-vs-armory-deck-vs-booster-box": [706588, 711011, 705070],
};

export function blogPhotoUrls(slug: string): string[] {
  return (BLOG_PHOTOS[slug] ?? []).map((id) => `https://tcgplayer-cdn.tcgplayer.com/product/${id}_in_1000x1000.jpg`);
}
