# Deal Beacon — Real Black Friday Deals, Checked 27 Nov 2026

![Badge](https://make.fun/badge/black-friday-deal-finder-01.svg)
![Rank](https://make.fun/badge/black-friday-deal-finder-01/deedath123/black-friday-deal-finder-20261127/rank.svg)
![Reward](https://make.fun/badge/black-friday-deal-finder-01/deedath123/black-friday-deal-finder-20261127/reward.svg)

A static Black Friday deal finder: **32 real deals across 12 categories and 8 stores** (Amazon, Best Buy, Walmart, Target, Dell, HP, Lenovo, Newegg), each with its product, store, store link, sale price, usual price, discount, the source that reported the price, and the time it was checked — **27 Nov 2026**.

[Bounty on make.fun](https://make.fun/c/black-friday-deal-finder-01)

## What it does

- **Search** deals by product, category or store name.
- **Filter** by category, store and minimum discount (any / 15% / 30% / 50% off).
- **Sort** by biggest discount, biggest dollar saving, lowest or highest price.
- **Verdict on every deal**, computed from its own two prices: **VERIFIED STEAL** at 30% off or more, **GOOD DEAL** at 15–29%, **WEAK DEAL** under 15% — so a routine 9%-off bundle is labelled weak, not dressed up as a bargain.
- **Deal detail pages** (`#/deal/<slug>`) with the full price maths, why the deal made the list, and similar deals.
- **Category routes** (`#/category/audio`, …) for sharing a filtered view.
- Works on desktop and on a phone (responsive down to 390px). No build step, no network requests at runtime — every file it loads lives under `app/`.

## How the deals were checked

Each deal was read from a deals source on 27 Nov 2026 (MacRumors, Popular Science, TradingView/Benzinga, DealNews, Product Bible, The Gadgeteer, ComicBook, NerdSnack, SmartHomeGen, Beebulletin). The source is named on every card and every detail page, and the "checked" stamp is 27 Nov 2026 throughout. Where a source's own reference price needed care — Lenovo's "Est. Value", for example — the card says so. If a price could not be confirmed, the deal was left out. Store links go to the store's own search page for the exact product.

## Run it

```sh
node serve.ts          # serves app/ at http://localhost:8080
```

Or serve `app/` with any static server. To build the hand-in:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` into the output directory and writes `dossier.json` with the vendored `vendor/makefun-frontend.ts`.

## Files

- `app/index.html`, `app/style.css` — the page and its look
- `app/data.js` — the 32 checked deals
- `app/main.js` — search, filters, sorting, routing
- `app/views.js` — the deal detail view
- `app/format.js` — price maths and verdicts
- `screenshots/` — renders of the site in a browser (see `shots.json`)
- `main.ts`, `serve.ts`, `vendor/makefun-frontend.ts`
