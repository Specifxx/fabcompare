import type { Post } from "./types";

// FabCompare's own guides (2026-12-18). Every guide has a real product photo thumbnail (owner, 18 Dec): BLOG_PHOTOS on the page,
// and blog/[slug]/opengraph-image draws the same photo into the link preview at build.
// Written for this site, never copied from TCG Prices (the same words on two of our
// sites would be duplicate content, and the December core update rewards pages that help someone decide). Each answers one
// buyer question. Every price is a token filled from the day's data at build (lib/post-render.ts); every product fact
// (pack counts, MSRP, dates, deck contents) is Legend Story Studios' own or its distributor's, named in the text.

export const outbreakPreorder: Post = {
  slug: "flesh-and-blood-outbreak-booster-box-preorder-price",
  image: { src: "/blog/flesh-and-blood-outbreak-booster-box-preorder-price/opengraph-image", alt: "Flesh and Blood Outbreak booster box and booster case" },
  title: "Flesh and Blood Outbreak Booster Box: Pre-order Price, Release Date and What's Inside",
  description:
    "Outbreak releases on 12 February 2027. What a booster box and a case hold, the MSRP, the pre-release kit, and where Outbreak pre-orders cost least today.",
  date: "2026-12-18",
  keywords: [
    "flesh and blood outbreak booster box",
    "outbreak booster box price",
    "outbreak pre order",
    "flesh and blood outbreak release date",
    "outbreak booster case",
    "fab outbreak",
  ],
  html: `
<p>Outbreak is the next Flesh and Blood booster set. The booster box releases on <strong>12 February 2027</strong>, and pre-release events start a week earlier, on 5 February. Stores are taking pre-orders now. This page answers the questions buyers ask before they commit: what is in the box, what it should cost, and where it costs least today.</p>

<h2>Where Outbreak costs least today</h2>
<p>These are the pre-order prices we read today. The table refreshes every day, so check back closer to release: pre-order prices often move once stores know how much stock they will get.</p>
{{sealed:24914}}
<p>Open a product to compare every store in your country, with delivery where the store shows it. A store's pre-order price is its own; we never convert one currency into another.</p>

<p>Not set on Outbreak? The other recent boxes are ranked by price in <a href="/blog/cheapest-flesh-and-blood-booster-box">the cheapest Flesh and Blood booster box</a>.</p>

<h2>What is in an Outbreak booster box and case</h2>
<ul>
<li><strong>Booster box (display):</strong> 24 packs, 16 cards per pack. Legend Story Studios' distributor lists the MSRP at US$129.99.</li>
<li><strong>Booster case:</strong> 4 booster boxes.</li>
<li><strong>Set size:</strong> 274 cards, with six new heroes. Two of them, Mortimer, Living Virus and A-01, First Cogwarden, also lead the Silver Age Outbreak decks. Every card shown so far is in the <a href="/blog/flesh-and-blood-outbreak-card-gallery">Outbreak card gallery</a>.</li>
</ul>
<p>A case is simply four boxes in the factory carton. Whether it is worth buying as a case depends on its price against four single boxes, which we cover in <a href="/blog/flesh-and-blood-booster-box-vs-case">booster box vs case</a>.</p>

<h2>The pre-release kit and the Silver Age decks</h2>
<p>The <strong>Outbreak pre-release kit</strong> (MSRP US$39.90) holds 8 Outbreak booster packs and a 13-card promo pack. It is sold through Armory stores for their pre-release events on 5 February, so look for it at your local store first.</p>
<p>The <strong>Silver Age: Outbreak</strong> decks also arrive on 5 February. Each is a 55-card deck plus its hero and basics, with one Outbreak booster pack inside. A deck display holds six decks, three of each hero. If you want to play Outbreak's heroes without opening a box, a Silver Age deck is the low-cost way in.</p>

<h2>Should you pre-order or wait?</h2>
<p>We cannot tell you where the price will go, and anyone who says they know is guessing. Here is what the data can tell you:</p>
<ul>
<li>A pre-order locks a price. If stores' prices fall after release you will have paid more; if the set sells out, you will have a box.</li>
<li>Most stores charge for a pre-order when they take it. Check the store's terms before you order.</li>
<li>Recent Flesh and Blood booster boxes have traded well under MSRP within months of release. Today's <a href="/sealed/booster-box">booster box prices</a> show this for every set.</li>
</ul>
<p>Set a price alert on the box page to get an email when a store's price drops below the number you want to pay.</p>
`,
  faq: [
    { q: "When does Flesh and Blood Outbreak release?", a: "The Outbreak booster box releases on 12 February 2027. Pre-release kits and the Silver Age: Outbreak decks come out on 5 February 2027." },
    { q: "How many packs are in an Outbreak booster box?", a: "24 packs of 16 cards. A booster case holds 4 boxes." },
    { q: "What is the MSRP of an Outbreak booster box?", a: "Legend Story Studios' distributor lists the booster display at US$129.99 MSRP, and the pre-release kit at US$39.90." },
  ],
};

export const boxVsCase: Post = {
  slug: "flesh-and-blood-booster-box-vs-case",
  image: { src: "/blog/flesh-and-blood-booster-box-vs-case/opengraph-image", alt: "Usurp the Shadow Throne booster box and booster case" },
  title: "Flesh and Blood Booster Box vs Case: Is the Case Cheaper per Box?",
  description:
    "A Flesh and Blood booster case is four boxes. We compare today's case prices with four single boxes for each recent set, so you can see when the case saves money and when it costs more.",
  date: "2026-12-18",
  keywords: [
    "flesh and blood booster box vs case",
    "flesh and blood booster case price",
    "fab case price",
    "is a booster case cheaper",
    "how many boxes in a flesh and blood case",
  ],
  html: `
<p>A Flesh and Blood booster case holds <strong>four booster boxes</strong>. Players who draft, stores and collectors who want a sealed case all buy them. The case should cost about four times one box, or a little less. It often doesn't, and the gap can go either way. Here is how to check before you buy.</p>

<h2>The quick test: case price ÷ box price</h2>
<p>Divide the case price by the box price. <strong>Below 4.0</strong>, the case is cheaper per box. <strong>Above 4.0</strong>, four single boxes cost less than the case. On TCGplayer's market prices today (the average of recent completed sales, in US dollars):</p>
<table>
<thead><tr><th>Set</th><th>Box</th><th>Case</th><th>Case ÷ box</th></tr></thead>
<tbody>
<tr><td>Usurp the Shadow Throne</td><td>{{card:705070}} {{price:705070}}</td><td>{{card:705071}} {{price:705071}}</td><td>{{ratio:705071:705070}}</td></tr>
<tr><td>Omens of the Third Age</td><td>{{card:682814}} {{price:682814}}</td><td>{{card:682815}} {{price:682815}}</td><td>{{ratio:682815:682814}}</td></tr>
</tbody>
</table>
<p>When the figure is above 4.0, the market is paying extra for a sealed case: collectors want the factory carton, and fewer cases sell, so a few high sales lift the average. If you only want to open product, buying four boxes from a store is usually the better deal. If you want a sealed case to keep, compare stores' case prices, not TCGplayer's average.</p>
<p>Mastery Packs are packed differently from main sets. Check the case's contents on its product page before you divide by four.</p>

<h2>Store prices often beat the average</h2>
<p>TCGplayer's market price is an average of what buyers paid. A store selling a case today can be well below it, especially for a new set. Here are today's store prices for each recent set's box and case:</p>
<h3>Usurp the Shadow Throne</h3>
{{sealed:24762}}
<h3>Omens of the Third Age</h3>
{{sealed:24640}}
<h3>Outbreak (pre-order, out 12 February 2027)</h3>
{{sealed:24914}}

<h2>When the case is the right buy</h2>
<ul>
<li><strong>You draft with friends.</strong> A case is 96 packs: four eight-player drafts at three packs a player.</li>
<li><strong>You want a sealed case to keep.</strong> Only the factory carton counts as a sealed case, so four loose boxes are not the same thing.</li>
<li><strong>The store's case price is under four of its boxes.</strong> Do the division with the two prices in front of you.</li>
</ul>
<p>Otherwise, buy boxes one at a time from the store with the best price, and set a price alert so you hear when it drops.</p>
`,
  faq: [
    { q: "How many booster boxes are in a Flesh and Blood case?", a: "A main-set Flesh and Blood booster case holds 4 booster boxes of 24 packs each, 96 packs in all." },
    { q: "Is a Flesh and Blood booster case cheaper than four boxes?", a: "Not always. Divide the case price by the box price: under 4.0 the case is cheaper per box, over 4.0 four single boxes cost less. On TCGplayer's averages the case often comes out above 4.0, so compare stores' prices too." },
  ],
};

export const whichProductFirst: Post = {
  slug: "flesh-and-blood-silver-age-vs-armory-deck-vs-booster-box",
  image: { src: "/blog/flesh-and-blood-silver-age-vs-armory-deck-vs-booster-box/opengraph-image", alt: "A Silver Age deck, an Armory Deck and a Flesh and Blood booster box" },
  title: "Silver Age Deck vs Armory Deck vs Booster Box: Which Flesh and Blood Product to Buy First",
  description:
    "New to Flesh and Blood? What a Silver Age deck, an Armory Deck and a booster box each give you, what they cost today, and which one fits how you want to play.",
  date: "2026-12-18",
  keywords: [
    "which flesh and blood product to buy",
    "flesh and blood silver age deck",
    "flesh and blood armory deck",
    "best flesh and blood product for beginners",
    "silver age vs armory deck",
    "flesh and blood starter deck",
  ],
  html: `
<p>Flesh and Blood sells three kinds of product a new player usually chooses between. They do different jobs, so the right one depends on how you want to play. Here is what each one is, what it costs today, and who it is for.</p>

<h2>Silver Age deck: the low-cost way to play</h2>
<p>Silver Age is a format that uses only common, rare and basic cards. Each Silver Age deck is <strong>55 cards plus its hero and basics</strong>, tournament-ready out of the box, with one booster pack inside. Legend Story Studios sets the MSRP at US$19.90, and in the US and Canada its pricing policy sets the selling price at MSRP less 20%.</p>
<p>A recent example today: {{card:706588}} at {{price:706588}} on TCGplayer. The newest decks, for Outbreak's heroes, release on 5 February 2027.</p>
{{sealed:24764}}
<p><strong>Buy it if</strong> you want to play at your local store this week for the least money, or teach a friend with two decks.</p>

<h2>Armory Deck: a Classic Constructed deck for store nights</h2>
<p>Armory Decks are ready-to-play decks for Classic Constructed, the format Legend Story Studios calls the game's most popular. Each one is built around a single hero, with new cards and foundation cards from that hero's tournament decks, and they are made for the weekly Armory events at game stores.</p>
<p>A recent example today: {{card:711011}} at {{price:711011}} on TCGplayer.</p>
<p><strong>Buy it if</strong> you want to play Classic Constructed with one hero and upgrade the deck over time.</p>

<h2>Booster box: for drafting and collecting</h2>
<p>A main-set booster box is <strong>24 packs of 16 cards</strong>. You open it for the cards inside: rares, majestics and foils for your decks or your binder, or packs to draft with friends. It is the most expensive of the three and the least predictable, because what you open is random.</p>
<p>Today's newest booster boxes and their prices:</p>
{{study:setboxes:fab}}
<p><strong>Buy it if</strong> you draft, collect, or want the chase cards of a new set. If you need particular cards for a deck, buying those singles usually costs less than opening boxes to find them.</p>

<h2>The short answer</h2>
<ul>
<li>Least money, play right away: a <strong>Silver Age deck</strong>.</li>
<li>One hero for Classic Constructed at your store: an <strong>Armory Deck</strong>.</li>
<li>Drafting, collecting or opening: a <strong>booster box</strong>, and compare it against the <a href="/blog/flesh-and-blood-booster-box-vs-case">case</a> if you want more than one.</li>
</ul>
<p>What each should cost new: <a href="/blog/flesh-and-blood-msrp-booster-box-armory-deck-prices">Flesh and Blood MSRP for boxes and decks</a>.</p>
`,
  faq: [
    { q: "What is the best Flesh and Blood product for a beginner?", a: "A Silver Age deck: 55 cards plus hero and basics, ready to play, with an MSRP of US$19.90. Two decks let you teach a friend." },
    { q: "What is the difference between a Silver Age deck and an Armory Deck?", a: "Silver Age decks are for the Silver Age format, which uses only common, rare and basic cards. Armory Decks are Classic Constructed decks built around one hero for weekly store events." },
    { q: "How many packs are in a Flesh and Blood booster box?", a: "A main-set booster box holds 24 packs of 16 cards." },
  ],
};

export const FAB_GUIDES: Post[] = [outbreakPreorder, boxVsCase, whichProductFirst];
