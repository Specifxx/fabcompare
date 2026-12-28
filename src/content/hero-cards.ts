// The cards that fall through the home page's hero (owner, 2026-12-28): real cards of this game, TCGplayer's own photos by product id,
// hotlinked, never copied. Decoration only: no name, price or link is drawn. Upright cards only, the shape the hero cuts them to.
const CARDS: [id: number, name: string][] = [
  [225519, "Dorinthea Ironsong"],
  [454212, "Command and Conquer"],
  [225013, "Heart of Fyendal"],
  [675352, "Fyendal's Spring Tunic"],
  [225518, "Katsu, the Wanderer"],
  [614358, "Arakni, Huntsman"],
  [706931, "Levia, Shadowborn Abomination"],
  [225537, "Eye of Ophidia"],
];

export const HERO_CARDS = CARDS.map(([id]) => `https://tcgplayer-cdn.tcgplayer.com/product/${id}_400w.jpg`);
