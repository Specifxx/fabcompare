import type { Post } from "./types";

// Buyer question: what should Flesh and Blood product cost? List prices are a US distributor's product announcements.
// The list prices and their sources are src/content/msrp.ts; the tables and the counts are drawn from today's shop prices (lib/msrp-table.ts).
export const post: Post = {
  slug: "flesh-and-blood-msrp-booster-box-armory-deck-prices",
  title: "Flesh and Blood MSRP: Booster Box, Armory Deck and Silver Age Prices",
  description: "Flesh and Blood booster boxes list between $119.90 and $144.90, and Armory Decks at $39.90. Each US list price beside what stores charge today.",
  date: "2027-01-02",
  image: { src: "/blog/flesh-and-blood-msrp-booster-box-armory-deck-prices/opengraph-image", alt: "Flesh and Blood Usurp the Shadow Throne and Outbreak booster boxes and the Dr. Mortimer Armory Deck" },
  keywords: ["flesh and blood msrp", "flesh and blood booster box msrp", "flesh and blood armory deck price", "fab tcg msrp", "outbreak booster box msrp", "silver age deck msrp"],
  html: `
<p>There is no single Flesh and Blood booster box price. A 24-pack box has listed anywhere from <strong>$119.90</strong> (Super Slam) to <strong>$144.90</strong> (Compendium of Rathe) in the US, and the two newest sets, Usurp the Shadow Throne and Outbreak, are <strong>$129.99</strong>. An Armory Deck is <strong>$39.90</strong>. Stores go well below those numbers: of the boxes below, {{msrpcount:boxes}}.</p>

{{figure:705070}}

<h2>Booster boxes</h2>
<p>"In stock from" is the lowest price at a US store that has the box today, before shipping, with how far that is from list. Newest first.</p>
{{msrp:boxes}}
<p>Mastery Pack Assassin looks cheap beside the others, but it is a half-size box: 12 packs, not 24. Per pack it lists at $5.41, almost the same as Outbreak's $5.42. Compendium of Rathe is the dearest at $6.04 a pack, and Super Slam the cheapest at $5.00.</p>

<h2>Armory Decks and Silver Age decks</h2>
<p>Armory Decks have held at $39.90 from Pleiades to Dr. Mortimer. Silver Age decks are sold to stores by the display, so the list price is for the whole display: six decks for $119.40 or ten for $199, which is $19.90 a deck either way.</p>
{{msrp:decks}}
<p>Not sure which format you want? <a href="/blog/flesh-and-blood-silver-age-vs-armory-deck-vs-booster-box">Silver Age deck, Armory Deck or booster box</a> compares them.</p>

<h2>Pre-release kits</h2>
<p>A pre-release kit lists at $39.90. It is meant for a store event, and older sets' kits have been sold well under list once the event has passed.</p>
{{msrp:kits}}

<h2>What to do with the list price</h2>
<ul>
<li><strong>Pre-ordering:</strong> treat it as the most you should pay. <a href="/blog/flesh-and-blood-outbreak-booster-box-preorder-price">Outbreak pre-orders</a> were already well under it on 2 January 2027.</li>
<li><strong>Buying a set that is out:</strong> ignore it and compare stores. A "20% off MSRP" banner can still be dearer than an ordinary price somewhere else.</li>
<li><strong>Choosing between sets:</strong> use the price you would really pay, not the list. <a href="/blog/cheapest-flesh-and-blood-booster-box">The cheapest Flesh and Blood booster boxes</a> are ranked that way.</li>
<li><strong>Older first-edition boxes:</strong> no list price applies. Collectors set those prices.</li>
</ul>

<h2>Where these prices come from</h2>
<p>Every figure is from a US distributor's announcement of that product: <a href="https://www.phdgames.com/2026/11/09/flesh-and-blood-tcg-outbreak-legend-story-studios/" rel="nofollow">Outbreak</a>, <a href="https://www.phdgames.com/2026/09/11/flesh-and-blood-tcg-mastery-pack-assassin-mortimer-armory-deck-legend-story-studios/" rel="nofollow">Mastery Pack Assassin and Dr. Mortimer</a>, <a href="https://www.phdgames.com/2026/07/16/flesh-and-blood-tcg-usurp-the-shadow-throne-legend-story-studios/" rel="nofollow">Usurp the Shadow Throne</a>, <a href="https://www.phdgames.com/2026/03/23/flesh-and-blood-omens-of-the-third-age-legend-story-studios/" rel="nofollow">Omens of the Third Age</a>, <a href="https://www.phdgames.com/2025/11/20/flesh-and-blood-tcg-compendium-of-rathe-legend-story-studios/" rel="nofollow">Compendium of Rathe</a> and <a href="https://www.phdgames.com/2025/07/02/flesh-and-blood-tcg-super-slam-legend-story-studios/" rel="nofollow">Super Slam</a>. They are US dollars before tax. Legend Story Studios sells worldwide, but we have no published list price for other countries.</p>
`,
  faq: [
    { q: "What is the MSRP of a Flesh and Blood booster box?", a: "It depends on the set: $129.99 for Outbreak and Usurp the Shadow Throne, $129.90 for Omens of the Third Age, $144.90 for Compendium of Rathe and $119.90 for Super Slam, all for 24 packs in the US." },
    { q: "How much is a Flesh and Blood Armory Deck?", a: "$39.90 at US list price." },
    { q: "How much is one Silver Age deck?", a: "$19.90 at list price. Stores buy them in displays of six ($119.40) or ten ($199)." },
    { q: "How many packs are in Mastery Pack Assassin?", a: "12 packs in a box, with a US list price of $64.90." },
  ],
};
