# FabCompare

Flesh and Blood sealed price comparison (fabcompare.app): booster boxes, cases, Silver Age and Armory decks, pre-release
kits and box sets, compared across TCGplayer, eBay and card stores in the US, UK, Canada, Australia and Europe. A Compare
Empire site (RiftCompare is `Specifxx/TCGEmpire`), started 2026-12-18 (owner) as a copy of TCG Prices' engine
(`Specifxx/tcgcompare`) narrowed to one game.

## How it works

- **Data**: FabCompare visits no store. `scripts/sync-tcgprices.ts` reads TCG Prices' public files (a sparse checkout of
  `Specifxx/tcgcompare`) and keeps the Flesh and Blood line (TCGplayer category 62), matched by TCGplayer product id. TCG
  Prices' own eBay and Amazon rows are left behind. `.github/workflows/sync.yml` runs it once a day and commits
  `data: daily prices [deploy]`, the one production build a day.
- **eBay**: no eBay API keyset. Every product's eBay row is a tagged search (EPN campaign 5339155912, customid `fab-…`)
  with our labelled estimate, never "the cheapest".
- **TCGplayer**: Impact links with sub id `fab-…`.
- **Accounts, alerts, Premium**: RiftCompare's shared services, site key `fab` (TCGEmpire `sister-alerts/sites.ts`,
  `sister-premium.ts`). No database or mail key here.

## Run it

```
npm ci
npm run dev          # reads data/public
npm run typecheck && npm run lint && npm test
TCGP_DIR=../tcgcompare npm run sync    # refresh data/ from a tcgcompare checkout
```
