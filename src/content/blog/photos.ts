// Guide thumbnails show real products and cards (owner, 2026-12-17: "thumbnails should feature actual products and characters"):
// up to three TCGplayer product photos per post, hotlinked (images are TCGplayer's own, never copied). Ids are TCGplayer product ids
// from the catalogue. A post with no entry keeps its drawn cover (public/blog).
export const BLOG_PHOTOS: Record<string, number[]> = {
};

export function blogPhotoUrls(slug: string): string[] {
  return (BLOG_PHOTOS[slug] ?? []).map((id) => `https://tcgplayer-cdn.tcgplayer.com/product/${id}_in_1000x1000.jpg`);
}
