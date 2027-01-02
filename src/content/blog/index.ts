import type { Post } from "./types";
import { FAB_GUIDES } from "./fab-guides";
import { outbreakGallery } from "./outbreak-gallery";

// A post here answers one Flesh and Blood buyer's question that the day's prices answer, written around real numbers
// (tokens, lib/game-study.ts). Every post is FabCompare's own: never a copy of a TCG Prices guide (one network, two hosts).
import { post as cheapestBox } from "./cheapest-boxes";
import { post as msrpGuide } from "./msrp";
export const POSTS: Post[] = [msrpGuide, outbreakGallery, cheapestBox, ...FAB_GUIDES];
