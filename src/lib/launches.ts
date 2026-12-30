import type { Launch } from "./launch-cards";

/** The sets with a card gallery now (scripts/launch-cards.ts reads their cards from TCGplayer's list every day). */
export interface SiteLaunch extends Launch {
  /** The set, as the gallery's heading and picture texts say it. */
  name: string;
  colourLabel: string;
  swatches?: Record<string, string>;
}

export const LAUNCHES: readonly SiteLaunch[] = [
  {
    slug: "outbreak",
    name: "Flesh and Blood Outbreak",
    colourLabel: "Class",
    groups: [{ category: 62, group: 24914 }],
    fields: { colour: "Class", type: ["CardType"], kind: "rarity", stats: [["Cost", "Cost {}"], ["Pitch Value", "Pitch {}"], ["Power", "Power {}"], ["Defense Value", "Defense {}"], ["Intellect", "Intellect {}"], ["Life", "Life {}"]], text: ["Description"] },
    top: ["Marvel", "Fabled", "Legendary", "Majestic", "Rare"],
    until: "2027-03-12",
  },
];
