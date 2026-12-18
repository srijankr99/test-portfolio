# USDT Marketplace: source article (Medium)

Source: https://medium.com/@srijankr99/redesigning-usdt-marketplace-97775bef2458 (owner's own article, 8 Dec 2026, 10 min read).
Read through the in-app browser on 2026-12-18 (a plain fetch gets HTTP 403 from Medium).
Images were downloaded to `assets/images/projects/usdt-marketplace/` with the owner's approval. The filename for each figure is in brackets below.
Note: the source uses em dashes. The site must not use them, so rewrite them when you reuse the copy.

## Opening
The USDT Marketplace team had a Silver Sponsor slot at a major Web3 event, on the same stage as Binance, Aptos, Polygon, Tether, Coinbase and Bybit. The site had to be live, polished and quotable before the sponsor wall went up, because thousands of attendees would search for the name as soon as they saw it.
Pull quote: "They had a working product, a working site, and a working logo. None of it held together by a system." They asked: "Can you fix the website before the event?" Srijan said yes, but a few other things had to be fixed first.
[hero.gif] Caption: the new hero, with Block White, Money Green type and Trust Mint on the CTA, plus the live conversion calculator on the right.

## TL;DR
USDT Marketplace is a USDT-to-INR on/off-ramp for Indian crypto users who want speed, security and zero jargon. The team asked for a website revamp. Srijan argued for three things, in this order: a new logomark, a documented brand system, and a Framer-built site that sits on top of both. It shipped before the official event launch.
[overview.png]

## Before & After
Old site on the left, new on the right. The biggest move is visible at a glance: the redesign left the default crypto-dark palette behind.
[before-after-site.png] Old site on the left, new on the right.
[before-after-mark.png] Old mark vs new mark: it went from looking like a sustainability startup to looking like a money product.

## The Problem
The old site wasn't broken. It had a working USDT to INR calculator in the hero, a Why-Choose-Us grid, a three-step mobile flow, testimonials, an FAQ and Indian payment partner logos. The problem was that it looked like every other Web3 site: black, neon green, stock 3D illustrations, and a "Convert USDT Now" CTA repeated in every other section, with no brand system holding it together.
- Six jobs above the fold.
- Four CTAs of equal weight.
- Illustrations from four different visual worlds.
- A logo that was pretty but said nothing about what the product does.
- A subhead that began "Whether you're a crypto enthusiast, freelancer, or business owner...".
Pull quote: "The old site wasn't loud. It was unanchored." The redesign's job was to give every pixel a reason to be there.
[old-site-full.png] The old site, top to bottom. Its length is part of the problem.

## The Flow
"You don't dress what you haven't planned." Before any brand, colour or Framer work, Srijan drew the page as an annotated wireframe that justifies every section: what it does, who it's for, and which objection it answers.
[flow-wireframe-1.png] [flow-wireframe-2.png] Proposed flow wireframe with annotations.

## The Symbol
"Before the website, the mark." The old icon was a soft, botanical silhouette in a green app icon. For a money product, pretty is the wrong register: the symbol has to do semantic work in the first 3 seconds.
The new mark is a T with a central star, built from intersections where several paths converge. T stands for Tether/USDT, and the star is the hub where AI, Crypto and Payments meet. Every angle locks to a grid, because geometric precision reads as stability.
[symbol-mark.png]
[symbol-construction.png] The three-axis construction: AI, Crypto and Payments meeting at the central star.
[symbol-combinations.png] Four documented combinations, so the mark reads on any surface.

## The Colors
The biggest compositional decision was flipping the site out of dark mode. Every crypto site is black and green.
Four named colours: Trust Mint, Money Green, Crypto Pine and Block White.
[colors-palette.png] Each one named on purpose.
[colors-tints.png] Fifteen usable greens from three base colours at five opacity steps, with no new hues.
- Block White with a pastel sky gradient leads the marketing pages, and Money Green is the type colour.
- Trust Mint is reserved for primary CTAs, chips and state indicators. This is the Von Restorff Effect: "If everything is Trust Mint, nothing is."
- The light palette gives about 500ms of relief after dark exchange sites. It reads as a bank, not a casino.
- The testimonial cards ship the locked colour pairings on the homepage.
[colors-testimonials.png] Brand system, shipped: the cards are the locked pairings, live on the page.

## The Type
Two typefaces, no substitutions:
- Clash Display for headings: slightly narrow proportions give swagger without being loud.
- General Sans for body text: clean and legible.
- -2% tracking on H3 and body text.
[type-1.png] [type-2.png] [type-scale.png] H1 to body, on one page.

## The Voice
Line from the outdoor campaign: "Not everyone gets it. Like all things worth having, joining USDT Marketplace isn't for everyone; but for those who value trust, speed, and security."
The voice is exclusive without being snobby, confident without being loud, and deliberately set against the "Join 1M+ traders today!!!" register. It gives the brand a point of view.
[voice-tagline.png] The line that anchors every other sentence on the site.
[voice-promise.png] "USDT to INR, fast, simple, and secure." One promise, three words.

## The Website
Built in Framer for three reasons:
- It ships production-quality animation without an engineering spec.
- Its CMS lets the team update content.
- Prototyping and launch happen on the same canvas.
There's a deliberate playful vibe under the seriousness: modern and Indian, not stiff fintech and not cartoony Web3.
Under the hero, "Compatible with 100+ India's Leading Banks" replaces the payment-network row (UPI, VISA, RuPay) with real banks, which is the strongest trust signal for users who are wary of intermediaries.
[site-hero.png] Two chips, one headline, one CTA, one calculator: the old site's six jobs became two.
[site-mobile.png] Mobile-first, because Indian crypto traffic skews mobile.
[site-framer.png] Built in Framer.

## The FAQ (Miller's Law)
[faq.png] Eight questions in a 4x2 grid, right at the edge of working memory (7 plus or minus 2).

## The contact modal
[contact-modal.png] "Let's start the conversation." Three fields, a Trust Mint "Send message" button, and a headline that doesn't say "Contact Us".

## Motion: every animation has a job
[motion-overview.gif] Every animated element does semantic work.
- The hero logomark reveals in 800ms.
- The user counter ticks up to 13,678+ on entering the viewport, capped at 1.5s.
- A sticky CTA fades in after 40% scroll depth (Fitts's Law).
- Primary CTA hovers work in two stages: the fill comes first, then the arrow slides 4px right on hover-hold.
- USDT coin silhouettes drift behind the calculator, masked to Trust Mint and tied to scroll.
- Everything respects prefers-reduced-motion.
Banner CTA examples: [motion-1.gif] [motion-2.gif] [motion-3.gif] [motion-4.gif]

## Principles
- Hick's Law: six attention targets in the hero became two.
- Jakob's Law: login sits top-right, the CTA below the hero, and the footer in four columns, following UPI single-action conventions.
- Fitts's Law: 44px minimum tap targets and a sticky CTA.
- Aesthetic-Usability Effect: a well-ordered site is read as a well-run company.
Pull quote: "The redesign isn't clever. It's familiar. And familiar is what trust actually looks like."

## The Launch
The event was the deadline, and the site went live the week before the sponsor wall went up.
[launch.png]
- 1.2K unique visitors and 2K pageviews within 2 weeks.
- 2m 20s average session.
- A visible inflection in traffic at launch.
[analytics.png] 3.78K visits, 30.57 pages per visit, 04:00 average visit duration.
[sponsor-wall.png] USDT Marketplace on the wall next to Binance, Aptos, Polygon, Tether, Coinbase and Bybit.
End of the launch cycle: 13,678+ users onboarded, 100+ Indian banks integrated, and a Silver Sponsor credit.

## What changed, in one list
- Dark mode became light mode with a pastel gradient.
- Six hero attention targets became two.
- The generic subhead became "Instant Onramp, Offramp, secure, transparent."
- "Convert USDT Now" repeated 4 to 5 times became one primary action, "Log in Now", backed by a sticky CTA.
- Payment networks became real Indian banks (PNB, ICICI, IndusInd, Canara, Citibank, SBI, 100+).
- The botanical mark became a geometric T with a central star.
- Ungoverned green drift became four named colours with locked pairings.
- Single-stack type became Clash Display and General Sans with -2% tracking.
- A static page became Framer animation used as semantic guidance.

## Notes on the process
- Functional and governed aren't the same thing. Governance is what turns a site into a brand.
- Leaving the default palette was the highest-leverage move.
- An event deadline is a feature, because the constraint shipped the system.
- The best metric is the one that surprised the team: 30.57 pages per visit.

## Credits
- Design, brand and website: Srijan and Yuvraj Singh.
- Type: Clash Display and General Sans (Indian Type Foundry / Fontshare).
- Build: Framer.
- Brand guidelines: a 21-page Figma deck.
- Live site: usdtmarketplace.com
