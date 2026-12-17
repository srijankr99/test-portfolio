# Reference: how yuvrajsingh.work structures case studies

Research snapshot, 2026-12-17, by the Research session. Read-only fetches; nothing downloaded.
Sources: home page https://yuvrajsingh.work (six case studies listed) and the two longest, most process-heavy case studies by visible text length:

| Case study | URL | Text chars | Images (img tags) |
|---|---|---|---|
| Getting more people into Fitmint challenges | /work/fitmint-challenges | 5,303 | 43 |
| A self-serve debt payment portal (Rifa) | /work/rifa-portal | 5,096 | 21 |

Other case studies, for comparison (not read in full): rifa-reflect 5,054 chars, coozy 4,800, rifa-agent-studio 4,302, rifa-website 4,842.

Lengths were measured from visible text, so they are an estimate, not a word count.

---

## 1. Storyline

Both case studies share one template. The overall order is the same, with a shorter or longer middle depending on the project.

### 1a. Fitmint challenges (`/work/fitmint-challenges`)

Fitmint is a fitness app that pays FITT tokens. Here the designer is the product designer, working in a team of founders and engineers. Adoption of "challenges" (paid goals with a prize pool) was low.

Header block (before the first H2):
- Title: H1 "Getting more people into Fitmint challenges" (outcome-led subtitle is in the same block, see opening statement).
- Opening statement (one short paragraph, directly under H1): "Only FITT holders joined challenges, and new users never found them. I added a free first challenge to onboarding and made the money plain, and adoption rose by about 40–50%." Gives the problem, the fix and the result in three sentences.
- Meta row: Role, Team, status line ("Fitmint is live on iOS and Android").
- Cover image. Caption: a one-line summary of the whole problem ("One problem, two causes, five things to change.").

1. **Context** (H2). Argues: what the product does and why it was not working. Length: short (roughly 10% of text).
   - Sub-points as H3 with one line each: "A real token", "Money people trust", "Anti-cheat". These are three product constraints, not steps.
   - Key device: research method is stated in one sentence ("sat down one-on-one with some of our users"), then a single "one problem, two causes" line.

2. **What I shipped** (H2). Argues: a summary of the delivered scope, shown as screens. Length: medium (about 20%).
   - Each screen set has a 1-line caption under the image ("Find a challenge, read the stakes." / "Join it, finish it, claim.").
   - H3 sub-features: "Step challenges", "Private challenges", each with a one-line description and one image.

3. **Wins worth sharing** (H2). Argues: the money rules made plain, then sharing. Length: medium (about 13%).
   - Includes a worked example: "102,690 FITT shared by 602 winners is 792 each." This is the only explicit numeric example in the piece.
   - Ends with a grid of share cards (one images, many small thumbnails).

4. **Every state** (H2). Argues: design depth. Drew every challenge state (seven per goal type) before building. Length: longest section (about 17%).
   - Short intro, then a list of seven states in one sentence.
   - Sequence of screens showing the flow after a run: rewards, a mystery box, the reward amount, a summary.
   - Motion described in plain words (a quoted spec line).

5. **Getting found** (H2). Argues: discoverability. Length: short (about 9%).
   - H3 list: "One free challenge", "Cards that change", "Filters". Each is one line.
   - A small quantified problem inline: "18% of people asked to add friends left without adding one."

6. **Onboarding** (H2). Argues: the new flow. Length: short (about 7%).
   - Two lines of description, one image, one "cost" note ("The cost: every free challenge gives FITT away."). This is the only trade-off stated plainly.

7. **Design sprint** (H2). Argues: how the work was shared with the wider team. Length: medium (about 11%).
   - Shows the team's whiteboard and paper sketches, then three low-fidelity screens, then the shipped screens. This is the iterations-to-final sequence, in three frames.
   - Closes with what reached the final flows ("Much of it reached the final flows: ...") and what did not ("Our private challenge idea ... became a full spec with creator rewards").

8. **Impact** (H2). Argues: results. Length: short (about 7%).
   - Metric list, one line per number, each with a short label: "40–50% more people in challenges, as the PM and analytics teams reported", "100K+ downloads on Google Play", "50K users while I was there", "~60% DAU/MAU, app-wide".
   - Second-order result in prose (the economy: people staked rather than sold FITT).

9. **Reflection** (H2). Argues: two lessons. Length: shortest (about 4%). Two numbered, bold-led takeaways: "Plan every state." and "Start people with a win."

Closing: "See Fitmint" (link), then "Next case study" card.

### 1b. A self-serve debt payment portal (`/work/rifa-portal`)

A portal that lets people pay a debt themselves, instead of calling an agency. The designer was founding product designer. Timeline and team are shown in the meta row.

Header block:
- H1 "A self-serve debt payment portal".
- Opening statement: "I simplified paying a debt into a self-serve portal, then designed the AI chat inside it, which has collected or arranged $4.09M across three agencies." States the scope and the headline result in one sentence.
- Meta row: Role, Timeline ("Sep 2025 – Nov 2026"), Team ("Engineering; agencies' business and product teams").

1. **Overview** (H2) is the first section after the H1 and contains the framing. It also has an H2 called **The problem** before it. The problem is two sentences.
   - Overview: states the principle ("Paying a debt shouldn't need a phone call.") then the before/after: "Before, every payment needed a call. Now the call is optional." This is the thesis.
   - Four H3 constraints, each one line: "Where people start", "A debt collector", "The agency's data", "Any agency's brand". Constraints are shown as bold-led H3s.
   - Length: medium (about 14%).

2. **What I shipped** (H2). Three H3 feature summaries (Sign in; See the offer, pick a plan; Ask for help), each with an image. Also states role and delivery scope ("I designed it and built the front end. Two agencies went live in early 2025, and a third joined later."). Length: short (about 6%).

3. **Signing in** (H2). One paragraph of reasoning plus one caption. Shortest argument section (about 4%). Example of a decision explained with its reason.

4. **Offer and plan** (H2). The decision section with the most iteration. Length: long (about 13%).
   - Shows the agency's first version (every choice on one page), then the designer's three options, then the chosen version. Sequence: before → options → chosen → rationale.
   - Trade-off is stated as a single line at the end: "Trade-off: someone who can't afford any offer has nowhere to go." This is the only explicit trade-off in the piece, and it is one sentence.

5. **When payments fail** (H2). Iteration via a working prototype. Length: medium (about 9%).
   - States the method ("I built the next version as a working prototype, so the agency could try the errors themselves."), effort ("About a week for the prototype."), feedback loop ("Reviewers hit ... I changed the prototype from their comments").

6. **The chat** (H2). Largest image section. Length: medium-long (about 13%).
   - Three H3 items (One chat for all; A number on screen; Chat always in view), each one line with one image.
   - Includes a before/after across two agencies ("Two agencies, one portal: Shepherd's adds 'Chat with us'").

7. **Designing for model limits** (H2). The guardrails section. Length: long (about 13%).
   - Frames the constraint first ("An AI that collects money has to know when to stop.").
   - Three H3 guardrails, each one line.
   - Ends with a measured outcome: AI flag rates and audit figures.
   - Includes a quote-like line in the designer's guardrail copy ("You're a person, not an account.").

8. **Impact** (H2). Metric list (four numbers with short labels) plus one image chart-style. Length: short (about 6%).

9. **Reflection** (H2). Three short points; the last is a "next time" statement: "Next time, start there. I'd design 'I can't pay this' first, leading straight to a person." This is a reflective close with a concrete change.

Closing: "Next case study" card (title + cover + arrow).

---

## 2. Media

- **Format:** phone screenshots and mockups, plus some wide desktop frames. No video, no GIFs (zero video tags and zero .gif/.mp4 references on either page). Motion is described in text, not shown.
- **Sizes (both pages):** most images are portrait 520×1000 (phone screens, 16 instances on the Fitmint page). Wide images are 1100–1600 px wide (covers, rows, desktop frames). There are also a few square 1028×1028 and 1100×1080 frames.
- **Contained vs full-bleed:** the cover image is full-width. Most content images sit in the text column width, with phone screens shown contained, not full-bleed. Desktop and multi-screen sets use a horizontal *carousel* class (`carousel` and `mediaRow` figures) that spans more width than the text.
- **Captions:** a `figcaption` under most images (9 on Fitmint, 17 on Rifa). Captions are one line, usually a verb-led phrase ("Join it, finish it, claim.") or a statement of what the screen shows. Carousels have their own caption class.
- **Image frequency vs text:** roughly one image every 120–130 characters of copy on the Fitmint page (43 images, ~5,300 chars), and fewer on the Rifa page (21 images, ~5,100 chars). Images cluster in the "What I shipped", "Every state" and "Design sprint" sections, and are sparse in "Reflection" and "Impact".
- **Negative space:** generous. Sections have a single H2, then one or two sentences, then screens. The text column is narrow (CSS `--measure`), which leaves wide margins either side.
- **Before / after:** used explicitly. Rifa: the agency's first version beside the designer's version. Fitmint: low-fidelity sketch, then the shipped screen. Both are shown in sequence, with labels in the captions ("The agency's first version: every choice on one page.").
- **Grids:** share-card grid on Fitmint (one large screen with six smaller cards); participants card as a single infographic.
- **Lazy loading:** 42 of 43 images on Fitmint use `loading="lazy"`. Performance-aware.

---

## 3. Small devices and navigation

- **Desktop side index:** a fixed index on the left rail (`W3MGga_index`, position fixed). It lists numbered sections ("01 Context", "02 What I shipped", …) with a small brand-coloured dot marking the current section. Title text in the index shows when the reader reaches the cover ("data-shown"). On narrow screens the index head and nav are hidden (`display: none` at the base rule, revealed at wider breakpoints).
- **Mobile:** no visible progress bar or sticky TOC in the markup I can read. The index is hidden. Section headings act as the navigation.
- **"On this page" list:** the page opens with an "On this page" list (ordered, numbered, same anchors as sections) inside the index.
- **Meta row:** rendered as a short label/value list under the H1: "Role", "Team", and for Rifa "Timeline". Tools are not shown as a row on either page.
- **Callouts:** no coloured callout boxes. Callouts are plain sentences with a bold-led lead-in or a `Trade-off:` prefix inline. The reflection section is a numbered list with bold lead-ins.
- **Pull quotes:** the text extract shows short standalone lines ("Paying a debt shouldn't need a phone call." / "Design the no, not only the yes.") set apart from body copy. The styling could not be confirmed from the raw HTML, so treat these as "probably pull quotes" until checked in a browser.
- **Numbered steps:** the reflection section uses a numbered list. The index uses numbering too (`counter(section, decimal-leading-zero)`, i.e. 01, 02…).
- **Next project link:** a card at the end. It has a small "Next case study" label, a serif title (`title-serif`), a cover thumbnail and an arrow.
- **Breakpoints (from the CSS media queries):** 30rem (480px), 40rem (640px), 45rem (720px), 48rem (768px), 60rem (960px), 64rem (1024px), 67.5rem (1080px), 90rem (1440px). Motion is gated with `prefers-reduced-motion`, and hover effects are gated with `(hover: hover) and (pointer: fine)`.

---

## 4. Steal list: 10 patterns for a UX case study of a mobile app (UPDEED: onboarding, profiles, campaigns)

1. **Open with a three-part summary under the title.** Problem, the fix, the result, in one or two sentences. Fitmint's opener does this in three clauses. UPDEED's case study currently opens with a description of the platform; a result-first summary would sit above it.

2. **Put a meta row under the title (role, team, timeline).** A small label/value list. For UPDEED, Role, Team and Timeline (Aug 2022 – May 2023) fit neatly.

3. **Use a numbered, fixed side index on wide screens.** Section numbers with the current section marked by a dot. Hide it on mobile and rely on headings there. Suits UPDEED's many sections (Onboarding, Profiles, Campaigns, Handoff).

4. **Name each section with a short H2 and make the argument in one line under it.** For example, "Every state" is a section title that states the design depth; the sentence under it says what is inside. Avoid generic labels.

5. **Show the problem as a constraint list.** Three or four short H3 lines ("Where people start", "The agency's data") that set up what the design has to respect. For UPDEED, "Low profile engagement", "Onboarding drop-offs" and "Limited user-driven features" would work the same way.

6. **Show iteration as before → options → chosen → reason.** Rifa's "Offer and plan" section does this with one image per stage. UPDEED's onboarding redesign could show the existing flow, the redesigned steps and the final screens in that order.

7. **State one real trade-off in one line.** "Trade-off: someone who can't afford any offer has nowhere to go." Plain and short, with no table. Use it in UPDEED's campaigns section (free vs paid campaigns) or onboarding (more steps vs fewer).

8. **Use a carousel for multi-screen flows, with a caption under the set.** A horizontal row of phone screens, one caption per set, rather than a stacked column. Fits onboarding (carousel, sign in, profile setup, home) and profile flows.

9. **Give each image a one-line caption that states what the screen does.** Verb-led captions ("Join it, finish it, claim.") rather than labels. Use the same for UPDEED's profile and campaign screens.

10. **Close with a short reflection of two or three numbered lessons, then a "next case study" card.** Fitmint and Rifa both end this way: two or three bold-led takeaways, then a link forward. For UPDEED, a closing "next project" card plus a three-point reflection would match the pattern and keep the page short.

---

## 5. Things I could not confirm

- Exact pull-quote and callout styling (not visible in the text extract).
- The exact breakpoint at which the side index appears (CSS base rule and media queries are present, but the rule linking the index to a breakpoint was not isolated).
- Whether the meta row includes tools on other case studies (only Fitmint and Rifa were read).
- Image aspect ratios on mobile (the sizes listed are the HTML attributes, not rendered sizes).
