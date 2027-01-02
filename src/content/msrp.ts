// Published US list prices (MSRP). RULE: a number goes in only when somebody published it for THAT product, with the page it came from.
// Never guessed, never converted. `worked` marks the one sum we do ourselves: the packs in a box times that pack's published price.
export interface ListPrice {
  /** TCGplayer product id. */
  id: number;
  group: string;
  cents: number;
  source: string;
  worked?: boolean;
}

const OUTBREAK = "https://www.phdgames.com/2026/11/09/flesh-and-blood-tcg-outbreak-legend-story-studios/";
const ASSASSIN = "https://www.phdgames.com/2026/09/11/flesh-and-blood-tcg-mastery-pack-assassin-mortimer-armory-deck-legend-story-studios/";
const USURP = "https://www.phdgames.com/2026/07/16/flesh-and-blood-tcg-usurp-the-shadow-throne-legend-story-studios/";
const OMENS = "https://www.phdgames.com/2026/03/23/flesh-and-blood-omens-of-the-third-age-legend-story-studios/";
const RATHE = "https://www.phdgames.com/2025/11/20/flesh-and-blood-tcg-compendium-of-rathe-legend-story-studios/";
const SLAM = "https://www.phdgames.com/2025/07/02/flesh-and-blood-tcg-super-slam-legend-story-studios/";

export const MSRP: ListPrice[] = [
  { id: 723448, group: "boxes", cents: 12999, source: OUTBREAK },
  { id: 711356, group: "boxes", cents: 6490, source: ASSASSIN },
  { id: 705070, group: "boxes", cents: 12999, source: USURP },
  { id: 682814, group: "boxes", cents: 12990, source: OMENS },
  { id: 664844, group: "boxes", cents: 14490, source: RATHE },
  { id: 641710, group: "boxes", cents: 11990, source: SLAM },
  { id: 711011, group: "decks", cents: 3990, source: ASSASSIN },
  { id: 705075, group: "decks", cents: 3990, source: USURP },
  { id: 682782, group: "decks", cents: 3990, source: OMENS },
  { id: 641715, group: "decks", cents: 3990, source: SLAM },
  { id: 706591, group: "decks", cents: 11940, source: USURP },
  { id: 694715, group: "decks", cents: 19900, source: OMENS },
  { id: 682817, group: "kits", cents: 3990, source: OMENS },
  { id: 649648, group: "kits", cents: 3990, source: SLAM },
];
