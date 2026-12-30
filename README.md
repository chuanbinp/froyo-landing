# Soft Spot — Froyo in Queenstown

A responsive, single-page website for a **fictional** frozen-yoghurt shop, built with [agent-harness](https://github.com/chuanbinp/agent-harness). The Queenstown setting is real; the shop, menu, opening hours and testimonials are illustrative. This demo is not affiliated with Margaret Market.

Built as a static site with no framework or build step. The cup builder and email validation run in the browser. No orders are taken and no email addresses are sent or saved by the demo. Use `you@example.com` to try the form.

## The concept

**Soft Spot** is positioned as the neighbourhood's small-batch froyo shop: properly tangy, made with live cultures and real fruit, with a vegan coconut swirl every day. The copy leans into Queenstown's slower pace and Margaret Market's history rather than generic dessert-shop language.

The visual direction pairs a warm, editorial serif (Fraunces) with a crisp sans (DM Sans), a cream-and-forest-green base, and coral, butter-yellow and mint accents. A custom SVG froyo cup anchors the hero, while real food photography carries the menu and a graphic HDB photo puts the shop in its Queenstown setting.

## What the research shaped

- **Market context:** Singapore's froyo market has swung back toward self-serve, texture-led and topping-heavy concepts (Yo-Chi, llaollao, Smooy, Yolé). Rather than copying the self-serve queue, Soft Spot uses a clear three-step "build your cup" interaction that makes customisation feel quick and legible.
- **Local relevance:** Margaret Market is a conserved Queenstown landmark, roughly a five-minute walk from Queenstown MRT, with a mix of local food and lifestyle tenants. The page treats the market and the MRT walk as conversion details, not background trivia.
- **Flavour cues:** Tart signature swirl plus familiar local references (gula melaka, calamansi, local honey) and a permanent vegan option. Prices are pegged to the current Singapore froyo range (around $5.50–$9.50 per cup).
- **Landing-page principles:** one clear primary action per section, product visible above the fold, short scannable copy, interactive customiser, concrete visit details, one low-friction sign-up, mobile-first layout, and reduced-motion support.

Sources used while researching:

- HungryGoWhere — [Froyo in Singapore](https://hungrygowhere.com/what-to-eat/froyo-singapore)
- Time Out Singapore — [Best froyo joints in Singapore](https://www.timeout.sg/restaurant/best-froyo-joints-in-singapore)
- Margaret Market — [official site](https://www.margaretmarket.sg)
- The Ordinary Patrons — [Margaret Market food guide](https://ordinarypatrons.com/2023/10/14/margaret-market-food-cafes-restaurants-and-their-menus)
- International Frozen Yogurt Association — [Current design trends for frozen yogurt shops](https://internationalfrozenyogurt.com/news/current-design-trends-for-frozen-yogurt-shops)

## Features

- Sticky header with section-aware navigation and a full-screen mobile menu (Escape to close, focus returned to toggle)
- Custom hero illustration and playful marquee
- Four house-build menu cards and an everyday pricing bar
- Interactive "Build a cup": swirl, up to five toppings, drizzle, live price and order ticket, reset, and a polite screen-reader announcement
- Accessible Soft Club sign-up with inline validation and success state (client-side demo only)
- Scroll-triggered reveals, marquee and float animations, all disabled under `prefers-reduced-motion`
- Stylised location map, Google Maps link to the real market and fictional opening hours
- Responsive from 320px up; no horizontal overflow
- Semantic landmarks, skip link, visible focus styles, alt text, aria-labelledby on sections and labels on all controls

## Run it

No build required. Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Files

```
index.html                  Page markup and inline SVG map / icons
styles.css                  Design system, layout, responsive and motion styles
script.js                   Navigation, reveal, builder, sign-up, footer year
assets/favicon.svg          Brand mark
assets/images/hero-froyo.svg  Custom hero illustration
assets/images/flavor-*.jpg  Menu card photography
assets/images/hdb.jpg       Queenstown story photography
.gitignore                 Excludes local harness logs, secrets and tooling
.nojekyll                  Serves the static site without Jekyll processing
```

## Publish on GitHub Pages

Commit only the public site files. `.agent-harness/` contains local session logs and workspace snapshots and is deliberately ignored. Keep those logs private; use separately sanitized excerpts if you want to demonstrate harness activity.

```bash
git add .gitignore .nojekyll README.md index.html styles.css script.js assets/
git diff --cached --stat
```

After committing and pushing to your demo repository, choose **Settings → Pages → Deploy from a branch**, then select the branch containing the site and **/(root)**. The relative asset paths work under a project URL such as `https://chuanbinp.github.io/froyo-landing/`. Link that URL from the agent-harness README.

The page loads fonts from Google Fonts. Maps and agent-harness links open external sites when clicked. The form stays disabled if JavaScript is unavailable, and its input has no `name` so an address cannot be serialized into a default form URL.

## Before launch — swap these placeholders

The page is a complete demo concept. These details are fictional and should be replaced with the real shop's information:

- Shop name, brand voice and logo
- Menu names, ingredients, prices and actual dietary/allergen details
- Opening hours
- Real contact details (fictional contact links have been removed from this demo)
- Newsletter form backend (currently only validates and confirms in the browser)
- Customer quotes and reviewer names; "EST."/founding references were removed, but the review section is illustrative
- Unit number at Margaret Market (the page deliberately uses the building address only)
- Google Maps directions link if the real unit/location differs

## Photography

The bundled photographs were checked against the source images below on 31 December 2026. Each source page identifies the [Unsplash License](https://unsplash.com/license). These are illustrative photos, not photographs of a real Soft Spot shop or its products.

| Local file | Photographer and source |
| --- | --- |
| `assets/images/flavor-original.jpg` | [Bakd&Raw by Karolin Baitinger — yogurt bowl](https://unsplash.com/photos/RurmXtRJ_II) |
| `assets/images/flavor-mango.jpg` | [Kelsey He — froyo cup with mango](https://unsplash.com/photos/3affQMrjBxw) |
| `assets/images/flavor-pink.jpg` | [Markus Spiske — strawberry ice cream](https://unsplash.com/photos/D9K7bFw2Vh8) |
| `assets/images/flavor-afterhours.jpg` | [Jon Handley — fruit sundae](https://unsplash.com/photos/TNu_R-SLdJY) |
| `assets/images/hdb.jpg` | [Victor — HDB block](https://unsplash.com/photos/8olsJLj8wtI) |

Fonts: [Fraunces](https://fonts.google.com/specimen/Fraunces) and [DM Sans](https://fonts.google.com/specimen/DM+Sans), served by Google Fonts.
