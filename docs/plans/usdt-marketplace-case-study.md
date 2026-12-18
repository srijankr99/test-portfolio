# Plan: USDT Marketplace case study (pages/work/usdt-marketplace.html)

Owner request (2026-12-18): turn the Medium article into a proper product design case study, using its images and GIFs, with motion. Keep the established design system.
Source copy: `docs/research/usdt-marketplace-medium.md`. Images: `assets/images/projects/usdt-marketplace/` (31 files).
Template to follow: `pages/work/updeed.html` (side index, progress bar, stage figures, stats, trade-off callouts, reveal motion, Next card).

## Rules
- No em dashes or en dashes anywhere. The source copy uses them, so rewrite.
- Relative paths only (GitHub Pages lives under /test-portfolio/).
- Real content only. Anything inferred and not in the article gets `<!-- OWNER: confirm -->`.
- Credit Yuvraj Singh as co-designer (the article says "Design, brand, and website: Srijan & Yuvraj Singh").
- All motion respects `prefers-reduced-motion`.

## Accent
The case accent is Trust Mint. Sample the four brand colours (Trust Mint, Money Green, Crypto Pine, Block White) from `colors-palette.png` and add tokens such as `--color-usdt`, `--color-usdt-ink` to `tokens.css`, with a dark-theme variant. Use them the way UPDEED uses its green: index dot, stats and stage tint. Check text contrast reaches AA.

## Storyline (statement, problem, workflow, trade-offs, steps, results)
**Header**
- Title: "Redesigning USDT Marketplace".
- One-line statement: a brand-first website redesign for a USDT to INR on/off-ramp, shipped before a Web3 event sponsor wall went up.
- Meta row:
  - Role: Brand, UX and web design (with Yuvraj Singh)
  - Platform: Responsive web, Framer
  - Year: OWNER: confirm (the article is dated Dec 2026)
  - Deliverables: logomark, brand system, website
- Cover: `hero.gif`.
- Stats, with numbers that count up on reveal: 13,678+ users onboarded, 100+ Indian banks, 30.57 pages per visit.

**Sections**

**01 Context.** The brief, the Silver Sponsor slot next to Binance, Aptos, Polygon, Tether, Coinbase and Bybit, and the deadline. Pull quote: "Working product, working site, working logo. None of it held together by a system."

**02 Problem.**
- Short paragraph.
- Five issue tiles: six jobs above the fold; four equal CTAs; four illustration styles; a logo that says nothing; a generic subhead.
- Then `old-site-full.png` in a tall, scroll-capped stage (max-height with inner scroll, or a scroll-linked pan), captioned "Length itself is part of the problem."
- Pull quote: "Not loud. Unanchored."

**03 Approach.**
- The three moves in order, as a numbered 3-step row: mark, then system, then site.
- Then the flow wireframes `flow-wireframe-1/2.png` side by side on desktop and stacked on mobile.
- Trade-off: the ask was only the website, but we did the mark and the system first, which spent deadline time on work the client didn't request. OWNER: confirm

**04 Symbol.**
- `before-after-mark.png`, then `symbol-mark.png`, `symbol-construction.png` and `symbol-combinations.png`.
- One-line captions on each.

**05 Colour.**
- Render the four swatches in HTML (name, role, hex), then `colors-palette.png` and `colors-tints.png`.
- Von Restorff callout: "If everything is Trust Mint, nothing is."
- Trade-off: going light breaks the category norm and risks looking "less crypto"; we chose bank over casino. OWNER: confirm
- Then `colors-testimonials.png`.

**06 Type and voice.**
- `type-1/2.png` and `type-scale.png`.
- The campaign line as a large typographic quote.
- `voice-tagline.png` and `voice-promise.png`.

**07 Website.**
- `site-hero.png` (caption: six jobs became two).
- Banks-not-networks callout.
- `site-mobile.png`, `site-framer.png`, `faq.png` (Miller's Law note) and `contact-modal.png`.
- Trade-off: Framer over a coded build, for speed and a CMS the team can edit, at the cost of less engineering control. OWNER: confirm

**08 Motion.**
- `motion-overview.gif` in a stage.
- The five motion rules as a list, each with its "job".
- The four banner loops `motion-1..4.gif` in a 2x2 grid, which collapses to 1 column on mobile.
- One live demo built in our own CSS: the two-stage CTA hover (fill first, then the arrow slides 4px). Label it "Try it".

**09 Principles.** Four cards: Hick, Jakob, Fitts and Aesthetic-Usability, each with the decision it drove.

**10 Launch.**
- `launch.png`, `analytics.png` and `sponsor-wall.png`.
- A stats row: 1.2K unique visitors in 2 weeks, 2m 20s average session, 3.78K visits, 30.57 pages per visit.

**11 What changed.**
- A two-column before/after table from the article's list.
- If `before-after-site.png` is a clean 50/50 split, add a draggable before/after slider made from its two halves (keyboard operable, role="slider"). Otherwise show it as a stage.

**12 Reflection.** The four process notes.

**Footer**
- Credits, plus a live site link to https://usdtmarketplace.com (rel="noopener", new tab).
- Next card: UPDEED.

## Media
- The GIFs are huge (hero 11 MB, overview 5 MB, motion-1..4 about 22 MB each). They are git-ignored for now. Use them locally, lazy-loaded except the cover. They will be swapped for MP4 `<video autoplay muted loop playsinline>` once ffmpeg is available. Keep the markup simple so the swap is a one-line change per figure.
- Reduced motion: GIFs can't pause. Under `prefers-reduced-motion`, show a static poster in their place: a PNG of the first frame, generated with System.Drawing.
- Convert the heavy PNGs (`voice-tagline`, `voice-promise`, `symbol-mark`, `sponsor-wall`, `type-*`) to JPG q85 where there is no transparency, as was done for UPDEED.
- Give every image width/height attributes to prevent layout shift, and meaningful alt text.

## Entry points
- On the home page, add USDT Marketplace as a third card in the Work section, styled like the other two, with Trust Mint.
- In the craft-tile dialogs on `index.html` and `pages/experiments.html`, point the USDT Marketplace entry to the new case study instead of Medium. Keep the Medium link as a secondary "Read on Medium".

## Done when
- The page reads top to bottom as a story at 1440, 768 and 375 with no horizontal overflow.
- The side index tracks the sections.
- The theme switch works.
- There are no console errors and no broken images.
- The em/en dash grep is clean outside docs/research.
- CONTEXT.md gets a log line.
- No push until the main chat reviews.
