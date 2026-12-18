# Plan: UPSC.PRO case study v2 (pages/work/upsc-pro.html, rebuilt)

Owner request (2026-12-18): rebuild the UPSC.PRO case study in the same depth and style as UPDEED v2, using the owner's two PDFs. Prelims is a product inside UPSC.PRO, and the owner asked me to decide how to show one inside the other.
- **Source copy:** `docs/research/upsc-pro-pdfs.md` (read all of it first).
- **Images:** `assets/images/projects/upsc-pro/` (existing files plus the new `prelims/`, `lofi/` and `mockup-*` folders).
- **Templates:** `pages/work/updeed.html` and `pages/work/usdt-marketplace.html`. Reuse their components: side index, progress bar, stage, stats with count-up, trade-off callout, timeline, flow diagram, swatches, reveal motion and Next card.

## Decision: one page, with Prelims as an embedded deep dive
A reviewer should get the whole story in one scroll, so we do not split Prelims onto its own page.
- **Act 1, the platform (UPSC.PRO):** the business problem, the research behind all three products, and why it became three products.
- **Act 2, the deep dive (UPSC Prelims):** the product that shipped and has the full process, from research to lo-fi to client feedback to iteration to hi-fi flows. It's visually marked as a "chapter inside the case study".
- **Act 3, back out to the platform:** Mains and Admin as short cards, then platform-level impact and learnings.

How the nesting shows:
1. **Side index:** two groups, "UPSC.PRO" and "Deep dive: Prelims". The Prelims group is indented or labelled. Numbering continues (01 to 12) so it reads as one story.
2. **Chapter opener:** a full-width band at the start of the deep dive, tinted with the UPSC blue. It holds the Prelims app icon (`mockup-app-icon.png`, cropped to the icon) or the phones mockup, the label "Deep dive", the title "UPSC Prelims app", and a mini meta row (Nov 2023 to Feb 2024, Figma and Photoshop, live on iOS and Android). It also says plainly: "One of three products in UPSC.PRO. The one that shipped first."
3. **Chapter close:** a matching thin band ("End of deep dive") before Act 3, which returns to platform scale.
4. **Ecosystem strip:** after the solution section in Act 1, three cards (Prelims, Mains, Admin). The Prelims card says "Deep dive below" and anchor-links to the chapter. Mains and Admin say "Designed and handed over, in testing" and link to the Act 3 section.

## Accent
UPSC blue `#3A5BCD` is already the page highlight, with a lighter value in dark mode (commit b5b8f21). Use Fiery Orange `#E75D24` only in the brand swatch row, not in the UI.

## Storyline
**Header**
- **Eyebrow:** Case study.
- **Title:** "Digitizing UPSC coaching with UPSC.PRO".
- **Statement:** "LA Excellence taught brilliantly in a classroom. We built the mobile app, web app and admin platform that took it to aspirants across India."
- **Meta row:**
  - Role: Lead product designer.
  - Platforms: iOS, Android, web, admin.
  - Duration: Aug 2023 to May 2025.
  - Team: developers and product managers.
  - Tools: Figma and Zoho CRM.
- **Cover:** `mockup-prelims-phones.png` on a stage.
- **Stats (count-up):** 70% use Daily Practice 5+ days a week; 85% report clearer self-assessment; 3 products shipped to the client.

**Act 1: UPSC.PRO**

**01 Context.**
- The brief and my role, then the 4-phase timeline component (Aug 2023 to May 2025).
- Pull quote: "Great teaching, limited reach."

**02 Problem.**
- The challenge paragraph.
- Four problem tiles: reach outside metros and for working aspirants; manual evaluation; paper-based tests; no digital feedback, analytics or publishing.

**03 Research.**
- Goals and methods in two columns. The competitor list is plain text chips.
- Key insights as 3 stat tiles (72% mobile-first, 60% lack structured answer writing, modular practice over long mocks).
- One card each for analytics demand and admin needs.

**04 Solution and ecosystem.**
- "One institute, three products": the three ecosystem cards (with Mains and Admin laptop mockups and the Prelims phones).
- Trade-off: we sequenced the launch Prelims first, then Mains, then Admin, rather than building one combined app. The Aug to Oct 2023 combined app was the first attempt and the PDF calls the split the "Final Direction". OWNER: confirm the reasoning.

**05 Brand.**
- Logo with grid (reuse the existing `logo-la-excellence.png` or `banner-la-excellence-blue.png`).
- HTML swatches: Vibrant Blue, Fiery Orange, Pure White, Subtle Gray.
- Type specimens set in our own fonts: name the typefaces (Open Sans, Montserrat) but do not load them.

**Act 2: Deep dive, UPSC Prelims** (chapter opener band)

**06 Prelims: research.**
- Context and role (short).
- The 5-phase week timeline (2, 2, 3, 4 and 5 weeks).
- Survey stats as tiles: 180+ responses, 10 interviews, 2 mentors.
- Four insights. Tie each one forward to a feature: OMR leads to OMR mode, low pressure leads to Tutor mode, analytics leads to Results, custom tests lead to Create test.

**07 Prelims: structure.**
- The six user flows as the HTML flow diagram component, numbered and connected.
- Then the 12 lo-fi wireframes (`lofi/lofi-01..12.jpg`) as a horizontally scrollable strip on a light stage. Keep a grayscale feel. Caption: "Grayscale first: validate the flow before the look."

**08 Prelims: client feedback and iteration.** This is the "trade-offs" heart of the case.
- A before/after comparison as two columns, "First version" and "After client review":
  - 4 tabs including Coach → GS and CSAT only.
  - Single answer mode → With OMR and Without OMR.
  - Basic performance card → detailed report.
  - Generic signup → 2-step profiling by UPSC year and attempts.
- Show `component-mcq-selection.jpg` and `component-performance-card.jpg` beside it as evidence.
- Trade-off line: "Removed Coach to keep the MVP on core test workflows. Revisit post-launch." Coach removal is stated in the PDF; the "revisit" part is OWNER: confirm.

**09 Prelims: hi-fi flows.** This is the long one, so keep it compact with a **flow viewer**:
- A tab row (the existing `tabs.js` pattern): Onboarding, Dashboard, Create test, Take test, Results, Profile.
- Each tab shows a horizontal snap-scroll strip of phone screens. Each screen has a one-line step caption under it, from the PDF's flow captions.
- Desktop shows about 4 phones at a time; mobile shows 1.2, so the next phone peeks.
- Arrow buttons sit on the strip (keyboard operable). Tabs follow the ARIA tabs pattern.
- **Dashboard tab:** lead with `dash-01-home.png` large, plus an HTML annotation list (Question Bank card, Test of the Day, PYQ and Model tests, Performance card, GS/CSAT switch) beside it, instead of baked-in callouts. Then the other dashboard screens in the strip.
- **Take test tab:** group the strip into the 4 PDF sub-flows with small labels: Instructions and mode; Without OMR; With OMR; Navigation, summary and submit; Tutor mode.
- **Screen order:** follow the file numbers in `prelims/` (onb-*, dash-*, create-*, take-*, result-*, profile-*).

**10 Prelims: web, handoff and QA.**
- Short text from the PDF's sections 06 and 07.
- Note that no web screens exist yet. Do NOT add a placeholder. Add a hidden optional slot `prelims/web-*.jpg` using `data-optional`, so it appears if the owner adds files.

(Chapter close band.)

**Act 3: back to the platform**

**11 Impact.**
- Status: Prelims is live; Mains and Admin are handed over and in testing.
- The 70% and 85% stats (big, count-up).
- The Mains and Admin laptop mockups, side by side, with one line each.

**12 Reflection.** Merge the platform learnings and the Prelims learnings into 4 or 5 points, with no duplicates. Add "What's next" as one line.

**Footer.** Next card: UPDEED.

## Rules
- No em or en dashes anywhere. The source uses them, so rewrite.
- Relative paths only.
- Mark anything inferred with OWNER: confirm.
- `prefers-reduced-motion`: strips don't auto-scroll; count-ups show final values.
- Lazy-load everything below the fold, with width/height on every image (phones are 640x1331, lo-fi 640x1385).
- Phone PNGs have transparent rounded corners, so place them on the stage background. Don't add extra borders.
- `mockup-app-icon.png` is 1.3 MB. Crop it to the dock area, or convert it to JPG at about 1000 px wide. Remove the uncropped one.
- **Keep:** the existing assets (`badge-upsc-pro.png`, logos, `mock-*.png`) where useful. Delete any that end up unused.
- **Update:** the home Work card text if needed (keep the blue). Update the craft-tile dialogs if they link to UPSC.

## Done when
- The page reads as one story at 1440, 768 and 375 with no overflow.
- The side index shows both groups and tracks scrolling.
- The flow viewer works by mouse, keyboard and touch.
- The theme switch works.
- There are no console errors or broken images, and the dash grep is clean.
- CONTEXT.md has a log line.
- Commit locally, with no push until the main chat reviews.
