import type { Post } from "./types";
import { storyBars, storyFigures, storyShelf, storyTimeline } from "@/lib/story";

// New-year guide, 29 Dec 2026 (owner's ask). One question: which Flesh and Blood booster box is cheapest going into 2027. Prices are TCGplayer's market
// price in this site's daily history (14 Nov to 28 Dec 2026), written as dated figures. Outbreak's date, list price and pack count: Legend Story Studios'
// distributor (phdgames.com), as in the Outbreak guide. No forecast.
export const post: Post = {
  slug: "cheapest-flesh-and-blood-booster-box",
  image: { src: "/blog/cheapest-flesh-and-blood-booster-box/opengraph-image", alt: "Flesh and Blood booster boxes ranked by price at the end of 2026" },
  title: "The Cheapest Flesh and Blood Booster Box Going Into 2027",
  description: "Omens of the Third Age is the cheapest Flesh and Blood box at US$39. All eight recent boxes ranked by price, what fell most, and what Outbreak costs on pre-order.",
  date: "2026-12-29",
  keywords: ["cheapest flesh and blood booster box", "flesh and blood booster box price", "omens of the third age booster box", "flesh and blood 2027", "outbreak booster box price", "best flesh and blood box to buy"],
  html: `
<p>The cheapest recent Flesh and Blood booster box is <strong>Omens of the Third Age, at US$39</strong>. Super Slam and Mastery Pack Warrior are next, at US$43 and US$44. The next new set, Outbreak, costs more than three times as much on pre-order, so if you just want packs to open this winter, one of those three is the place to start.</p>
${storyShelf([
  { src: 682814, alt: "Omens of the Third Age booster box", href: "/card/omens-of-the-third-age-booster-box" },
  { src: 641710, alt: "Super Slam booster box", href: "/card/super-slam-booster-box" },
  { src: 690470, alt: "Mastery Pack Warrior booster box", href: "/card/mastery-pack-warrior-booster-box" },
  { src: 711356, alt: "Mastery Pack Assassin booster box", href: "/card/mastery-pack-assassin-booster-box" },
  { src: 723448, alt: "Outbreak booster box", href: "/card/outbreak-booster-box" },
])}

<h2>Every recent box, cheapest first</h2>
${storyBars("TCGplayer market price, late December 2026. The pale end of a bar is the price on 14 November.", [
  { label: "Omens of the Third Age", value: 39, show: "$39", before: 43, beforeShow: "$43 on 14 November, down 8%" },
  { label: "Super Slam", value: 43, show: "$43", before: 45, beforeShow: "$45 on 14 November, down 4%" },
  { label: "Mastery Pack Warrior", value: 44, show: "$44", before: 49, beforeShow: "$49 on 14 November, down 9%" },
  { label: "Mastery Pack Assassin", value: 50, show: "$50", before: 80, beforeShow: "$80 on 14 November, down 37%" },
  { label: "Compendium of Rathe", value: 68, show: "$68", before: 70, beforeShow: "$70 on 14 November, down 3%" },
  { label: "Mastery Pack Guardian", value: 75, show: "$75", note: "$75 on 14 November, no change" },
  { label: "Usurp the Shadow Throne", value: 81, show: "$81", before: 90, beforeShow: "$90 on 14 November, down 10%" },
  { label: "High Seas", value: 93, show: "$93", note: "$92 on 14 November" },
])}
<p>These are TCGplayer's market prices, which are based on recent US sales, for boxes released from June 2025 on. A shop can be lower or higher on any day, so open the box you like to see every shop side by side.</p>

<h2>The one that fell most</h2>
${storyFigures([
  { show: "$80", label: "14 November, the day after release" },
  { show: "$59", label: "20 November" },
  { show: "$50", label: "28 December" },
])}
<p>{{card:711356}} came out on 13 November 2026. Most of the fall happened in its first week. The Armory Deck released the same day did the same thing: {{card:711011}} went from US$61 to US$34 over the same six weeks.</p>
<p>So for this game, the first week on sale has been a poor time to buy. If a new product is not for an event you are playing, give it a week or two.</p>

<h2>A cheap box is not always the right box</h2>
<ul>
<li><strong>To draft or play sealed with friends:</strong> pick a normal booster set. Omens of the Third Age is made for draft and sealed play, with 24 packs of nine cards in a box.</li>
<li><strong>To build one class:</strong> a Mastery Pack is made for a single class, so it only makes sense if you play Warrior, Assassin or Guardian.</li>
<li><strong>To learn the game:</strong> skip boxes. A ready-made deck costs less and plays at once. We compare them in <a href="/blog/flesh-and-blood-silver-age-vs-armory-deck-vs-booster-box">Silver Age deck vs Armory Deck vs booster box</a>.</li>
<li><strong>To buy four or more:</strong> check the case price first. The sum is in <a href="/blog/flesh-and-blood-booster-box-vs-case">booster box vs case</a>.</li>
</ul>

<h2>What comes next: Outbreak in February</h2>
${storyTimeline([
  { when: "5 February 2027", title: "Pre-release events and Silver Age: Outbreak decks", text: "At local Armory stores, a week before the box.", soon: true },
  { when: "12 February 2027", title: `<a href="/card/outbreak-booster-box">Outbreak booster box</a>`, text: "24 packs, list price US$129.99. It was US$132 on TCGplayer on 24 December.", photo: { src: 723448, alt: "Outbreak booster box" } },
])}
<p>Here is the number to keep in mind. Omens of the Third Age had <a href="https://www.phdgames.com/2026/03/23/flesh-and-blood-omens-of-the-third-age-legend-story-studios/" rel="nofollow">almost the same list price, US$129.90</a> for 24 packs, and it sells for US$39 about seven months after release. That doesn't mean Outbreak will do the same, but it does mean a pre-order at list price is not an early bargain. Outbreak's dates and list price are from the same distributor, <a href="https://www.phdgames.com/2026/11/09/flesh-and-blood-tcg-outbreak-legend-story-studios/" rel="nofollow">PHD Games</a>. What is in the box is in our <a href="/blog/flesh-and-blood-outbreak-booster-box-preorder-price">Outbreak guide</a>.</p>

<h2>What we'd do</h2>
<p>For opening packs, we would buy Omens of the Third Age and compare shops first, because at this price delivery can cost more than the difference between two shops. Our <a href="/tools/best-basket">best basket tool</a> works that out for several boxes at once. For Outbreak, we would wait until release week unless you want to play it on day one. If a shop asks more than US$130 for a pre-order, you gain nothing by paying it now.</p>
<p>The list price of each box is on <a href="/blog/flesh-and-blood-msrp-booster-box-armory-deck-prices">the Flesh and Blood MSRP page</a>.</p>
`,
  faq: [
    { q: "What is the cheapest Flesh and Blood booster box?", a: "Of the boxes released since June 2025, Omens of the Third Age, at US$39 on TCGplayer's market price in late December 2026. Super Slam was US$43 and Mastery Pack Warrior US$44. Omens had a list price of US$129.90." },
    { q: "How much is the Outbreak booster box?", a: "Its list price is US$129.99 for 24 packs. On TCGplayer it was US$132 on pre-order on 24 December 2026. It comes out on 12 February 2027." },
    { q: "Do Flesh and Blood boxes get cheaper after release?", a: "The most recent one did. Mastery Pack Assassin was US$80 the day after release, US$59 a week later and US$50 on 28 December 2026." },
  ],
};
