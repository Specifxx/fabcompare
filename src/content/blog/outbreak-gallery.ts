import type { Post } from "./types";

// The Outbreak card gallery (2026-12-30, owner: a card gallery for every game launching from 29 January, in Google). The gallery itself is
// lib/launches.ts and data/launch/outbreak.json, read daily; every card fact in the text is the card's own printed words there.
export const outbreakGallery: Post = {
  slug: "flesh-and-blood-outbreak-card-gallery",
  gallery: "outbreak",
  image: { src: "/blog/flesh-and-blood-outbreak-card-gallery/opengraph-image", alt: "Mortimer, Azalea and a Virulent Cascade from Flesh and Blood Outbreak" },
  title: "Flesh and Blood Outbreak Card Gallery: Every Spoiler So Far",
  description:
    "Every Flesh and Blood Outbreak card shown so far in one gallery: large pictures, full card text, filters by class and rarity. New spoilers are added daily until release on 12 February 2027.",
  date: "2026-12-30",
  keywords: [
    "flesh and blood outbreak spoilers",
    "flesh and blood outbreak card gallery",
    "flesh and blood outbreak card list",
    "fab outbreak spoilers",
    "outbreak marvel cards",
    "flesh and blood outbreak leaks",
  ],
  html: `
<p>These are the <strong>Flesh and Blood Outbreak</strong> cards shown so far, out of a 274-card set. The set releases on <strong>12 February 2027</strong>, with pre-release events from 5 February. The rarest cards come first, so the Marvel heroes are at the top. Looking for a box? <a href="/blog/flesh-and-blood-outbreak-booster-box-preorder-price">Outbreak pre-order prices</a> has every store.</p>
<!--launch-gallery-->
<h2>The six heroes of Outbreak</h2>
<p>Outbreak has three single-class Chaos heroes and three heroes that mix two classes. What each one does, from its own card:</p>
<ul>
<li><strong>Mortimer, Living Virus</strong> (Assassin): pay 1 and tap him on your turn to copy a disease you have onto every opponent.</li>
<li><strong>Min, Genius</strong> and <strong>Min, Half-Genius</strong> (Mechanologist): cards you own are Mechanologist, and Min flips to another face at your end phase.</li>
<li><strong>Vyle, Catalyst of Collapse</strong> (Ranger): puts the top card of each hero's deck face-up into their arsenal, and makes your arrows stronger while an opponent has a face-up card there.</li>
<li><strong>Huxley, Racketeer</strong> (Assassin and Mechanologist): when you banish an action card with stealth by boosting, tap him to play that card this turn.</li>
<li><strong>Azalea, Ace of Spades</strong> (Assassin and Ranger): swaps a card in your arsenal for the top card of your deck, and rewards you if it is an arrow or has stealth.</li>
<li><strong>A-01, First Cogwarden</strong> (Mechanologist and Ranger): moves arrows you banished by boosting into your arsenal and makes them hit harder.</li>
</ul>

<h2>Diseases: what is new in the set</h2>
<p>Three tokens count as diseases: <strong>Bloodrot Pox</strong>, <strong>Exertion</strong> and <strong>Inertia</strong>. Many Outbreak cards hand them out, often to both players. A few <strong>cure</strong> them, which means destroying one you control. One Majestic is built around the whole idea: with <strong>Extinction Level Event</strong> in play, you win the game if there are 33 or more disease tokens in the arena at the start of your turn.</p>

<h2>Which cards come in a special version?</h2>
<p>The heroes shown so far each have a <strong>Marvel</strong> version with full art, apart from A-01, whose Marvel we have not seen. The set also has <strong>extended-art</strong> versions of cards such as Virulent Cascade, Whisper Shot, Kickback and Rocket-Powered Arrow. Use the rarity filter above to see the Marvels on their own.</p>

<h2>Where the pictures come from</h2>
<p>The pictures and card text are TCGplayer's own listings, which follow what Legend Story Studios has shown. We do not post cards from private groups or stolen files. A card can still change before release.</p>
`,
  faq: [
    { q: "When does Flesh and Blood Outbreak release?", a: "12 February 2027. Pre-release events start on 5 February 2027." },
    { q: "How many cards are in Outbreak?", a: "274 cards. The gallery on this page shows the ones revealed so far and is updated every day." },
    { q: "Who are the heroes in Flesh and Blood Outbreak?", a: "Mortimer, Min, Vyle, Huxley, Azalea and A-01." },
  ],
};
