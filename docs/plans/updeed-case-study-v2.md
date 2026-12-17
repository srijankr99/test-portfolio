# Plan: UPDEED case study v2 (main chat, 2026-12-17)

Goal: turn `pages/work/updeed.html` into a process-led story, from the problem statement to the final screens, using the owner's Figma file and the existing design system. Storyline pattern from `docs/research/reference-yuvraj-case-study.md` (Fitmint and Rifa case studies).

Sources, in priority order:
1. Figma: "Portfolio Website Design" file, frame `UPDEED` (node 524:5549, inside 890:1369). Its text matches `docs/research/current-site-content.md` section 3.1, so use that file for the copy.
2. Renders already exported from Figma: `assets/images/projects/updeed/figma/` (see the asset map).
3. The images already on the site in `assets/images/projects/updeed/` (from the old Framer site).

## Rules
- Use the design system only (`DESIGN-SYSTEM.md`, `tokens.css`). Any new component goes into its own CSS file and uses tokens only.
- Words are real HTML text, not pictures of text. Images are for diagrams, wireframes and screens.
- No em dashes or en dashes in copy. Write date ranges with "to".
- Use only facts from the sources. Where we infer something (trade-off wording, reflection), add an HTML comment `<!-- OWNER: confirm -->`.
- Be generous with negative space: a narrow text column (`--measure`), with screens allowed to break out wider than the text.

## Storyline (section order)
Each section has a small numbered label, a short H2 that makes a claim, and one line under it saying what's inside.

0. **Header**
   - H1: "UPDEED: a positive space for changemakers".
   - Opening statement, with problem, fix and result in two sentences. For example: "Half of new users quit onboarding and most never touched their profile. I refined the brand, rebuilt onboarding, redesigned profiles and introduced campaigns, and sign-up completions rose 40%."
   - Meta row: Role (UI/UX Designer) · Timeline (Aug 2022 to May 2023) · Team (Developers, Product Managers) · Tools (Figma, Photoshop) · Platform (iOS and Android app).
   - Cover image, then a 3-stat snapshot: +40% sign-up completion · +25% profile completion · +30% campaign launches.
1. **01 Context: What UPDEED is.** The WHAT and WHY copy, cut down to 2 or 3 sentences. Then "My role" as 4 bullets (brand, onboarding, profiles, campaigns).
2. **02 The problem: People arrived, then left.** A one-sentence problem statement, followed by 3 constraint tiles with big numbers: >75% low profile engagement, >50% onboarding drop-off, 25% felt able to take part. Use HTML stat tiles, not the Figma chart image.
3. **03 Research: Think, make, check.** The Lean UX framing in one line. Then 3 columns: Hypotheses · Quantitative · Qualitative interviews (the bullets from the source). Then **Key insights** as 3 numbered cards (onboarding −20% drop-off, profile metrics +30% interactions, campaigns +40% engagement).
4. **04 Approach: Nine months, seven phases.** The project timeline as an HTML timeline: horizontal on desktop, vertical on mobile. Phases in order: Research and Discovery (Aug 2022), Brand Identity (Sep to Oct 2022), Onboarding Redesign (Oct to Nov 2022), Redefining Profiles (Nov 2022 to Jan 2023), User Testing and Iteration (Jan to Mar 2023), Campaigns Feature (Feb to Apr 2023), Final Testing and Handoff (May 2023).
5. **05 Brand: Refine, don't replace.** Deliverables and outcome in 2 lines. Swatches (Core Green #0ABF53, Navy #00112C, White #F3F6F9, Pure White, 3 gradients), type (Product Sans and Montserrat), the logo, and a one-line icon note.
   - **Trade-off:** we refined the existing mark instead of rebranding, to keep the identity users already knew (source: "maintaining the original brand essence").
6. **06 Onboarding: Shorter steps, more personal.**
   - Challenges (3) leading to Solutions (3).
   - IA: the onboarding flow as an HTML/CSS flow diagram (Launch → Landing → Sign up or Sign in → Email verification → Account type → Individual or Organization → Profile setup → Interests → Looking for → Support with → Welcome).
   - Low-fi: image slot.
   - Final screens: 4 rows with captions (Launch and landing · Sign in and recovery · Sign up and profile setup · Welcome and home).
   - Impact: +40% sign-up completions, −20% drop-offs, 70% picked interests, 65% completed "looking for", 60% completed "support with".
   - **Trade-off:** personalisation needs more questions, and more questions cause drop-off. We split it into short single-purpose steps and kept the questions that shape the first feed. OWNER: confirm.
7. **07 Profiles: Make impact visible.**
   - Why people visit their own profile and other people's (the two short lists).
   - IA as an HTML diagram (Self: basic info, impact profile, engagement, invite, settings. Other's: basic info, impact metrics, engagement, nominate, message, report, links).
   - Low-fi: image slot.
   - Final screens: Self profile (view, edit, completion) · Engagement highlights · Impact and profile insights (slot) · Connections, invitations and preferences · Other's profile.
   - Impact: +25% completion, +30% engagement actions, +35% connections.
   - **Trade-off:** the Impact Profile (scores, trends, reputation) was fully designed but not built in this phase. Profile basics shipped first. (Source: "designed but not developed".)
8. **08 Campaigns: From intent to action.**
   - Research: "What makes a campaign strong?" (figma render) and the user-expectations and challenges lists.
   - Campaign categories as HTML cards: Mobilize resources (Donations, Volunteer) · Drive impact (Awareness, Product sales, Event).
   - IA as an HTML diagram (New campaign → Select purpose → Mobilize or Drive impact → type → Preview → Publish → Verification → In review → Published or Failed).
   - Low-fi: image slot.
   - Final screens: Creation and verification (slot) · Showcase · My campaigns and insights.
   - Impact: +30% launches, +25% participation, +20% completion, +35% engagement.
   - **Trade-off:** one generic form would be faster to build, but every campaign type needs different information. We built dynamic forms per type, plus a review step for trust, which adds a wait before publishing. OWNER: confirm.
9. **09 Handoff: Built together.** 3 short steps: Testing and validation · Collaboration with development · Handoff and implementation.
10. **10 Impact.** Big numbers: 25% profile completion, 35% engagement, 30% campaign launches, 40% sign-up completion. One line for each.
11. **11 Reflection.** 2 or 3 bold-led lessons, drafted from the conclusion copy and marked `OWNER: confirm`. For example: "Earn the first minute." (onboarding) and "Show people their impact." (profiles).
12. **Next case study** card: UPSC.PRO.

## Layout and components (new)
- **Side index** (`components/case-index.css` + `modules/case-index.js`): fixed on the left from 1200px up. It shows numbered sections (01, 02…), a coral dot on the current one (IntersectionObserver) and click-to-scroll. It is hidden below 1200px.
- **Reading progress bar:** a 2px coral bar under the nav on case-study pages.
- **Stage** (`components/stage.css`): the frame for Figma renders, which have a dark (#111 to #161616) background. It is a rounded panel, `--radius-lg`, with a near-black surface token (add `--color-stage` for both themes) so the renders sit naturally in light and dark. It has generous inner padding, can break out wider than the text column (up to about 1120px), and has a `figcaption` underneath with a one-line, verb-led caption.
- **Stat tile, insight card, timeline, flow diagram, swatch:** reuse the existing stats and rows components where possible, and add the rest as tokens-only components.
- **Flow diagram (IA):** HTML boxes with CSS connector lines, scrolling horizontally on mobile inside a stage. It must be readable by screen readers as nested lists.
- **Images:** add `loading="lazy"`, `decoding="async"`, explicit width and height (no layout shift), and descriptive alt text.

## Asset map
Exported 2026-12-17 into `assets/images/projects/updeed/figma/` (1x, 1000px wide, dark background):

| File | Content | Use in |
|---|---|---|
| hifi-onboarding-launch.png | Launch, 3 carousel screens, landing | 06 final |
| hifi-onboarding-signin.png | Welcome back, forgot, reset, new password, recovered | 06 final |
| hifi-onboarding-signup.png | Sign up, verification, hello, profile, interests, looking for, support with | 06 final |
| hifi-onboarding-welcome-home.png | Welcome onboard, connect, home | 06 final |
| hifi-profile-self.png | Self profile view, edit, completion (title baked in at top) | 07 final |
| hifi-profile-engagement.png | Engagement highlights (title baked in) | 07 final |
| hifi-profile-connections.png | Connections, invites, settings (title baked in) | 07 final |
| hifi-profile-others.png | Other's profile and insights (title baked in) | 07 final |
| research-campaign-strong.png | "What makes a campaign strong?" 4 quadrants | 08 research |
| hifi-campaign-showcase.png | Campaign showcase cards (title baked in) | 08 final |
| hifi-campaign-my-campaigns.png | My campaigns and stats | 08 final |

Crop the baked-in title block (about the top 110 to 130px, which holds the heading and one paragraph) from the files marked "title baked in", because the HTML carries that text. Save each as an optimised JPG (quality about 85) or keep it as PNG if it's smaller.

**Not exported yet** (the Figma Starter plan's API limit was reached). Leave named slots with a tasteful placeholder (`image-fallback.js`) so dropping the file in makes it appear:

| Slot file | Figma frame (in the UPDEED frame) |
|---|---|
| cover.png | Thumbnail › image 1 (526:5565) |
| lofi-onboarding.png | Onboarding and Redesign › Group 33757 (560:1219) |
| lofi-profiles.png | Redefining profile › Group 33757 (651:2162) |
| lofi-campaigns.png | Campaign Design › Group 33757 (660:936) |
| hifi-profile-impact.png | Redefining profile › Group 33773 (652:13204) |
| hifi-campaign-creation.png | Campaign Design › Group 33771 (660:945) |
| brand-logo.png | Brand Identity › Frame 29 (540:73) |

Until `cover.png` exists, use the existing `assets/images/projects/updeed/cover-phone-banner.png` as the cover. The IA diagrams are built in HTML, so they don't need exports.

## Data notes to flag to the owner
- Figma's quantitative research says a "45% drop-off rate during onboarding", while the problem section says ">50%". The page uses >50% in the problem tile and quotes 45% as the measured baseline in research. OWNER: confirm which is right.
