# UPSC.PRO and UPSC Prelims: source notes (owner PDFs)

Sources: the owner's Figma-exported PDFs `UPSC.PRO.pdf` and `UPSC PRELIMS.pdf`, shared 2026-12-18. Local copies are in `docs/assets-src/upsc-pdf/`, which is git-ignored.
The images were extracted from the PDFs into `assets/images/projects/upsc-pro/` (see the file map in the plan).
The source copy uses em dashes. Rewrite them in site copy.

---------------------------------------------------------------------------
## A. UPSC.PRO (umbrella, 2023 to 2025)

**Hero.** "Digitizing UPSC Coaching with UPSC.PRO". Subhead: "End-to-End UPSC EdTech Platform for LA Excellence". UI/UX Design, by Srijan, 2023-25.

### 01 About the project
- **Brief:** LA Excellence is a premier UPSC coaching institute with a strong offline reputation. It wanted to take its offerings online to reach students across India. The goal was an integrated digital platform: mobile and web apps for Prelims and Mains preparation, plus robust admin systems for internal management and scaling.
- **My role:** Lead product designer, responsible for UX and UI across the mobile app, web app and backend admin systems. Worked closely with developers, product managers, educators and students.
- **Title:** UPSC.PRO.
- **Duration:** August 2023 to May 2025.
- **Team:** Developers and product managers.
- **Tools:** Figma and Zoho CRM.

**Timeline:**
| Dates | Phase |
|---|---|
| Aug to Oct 2023 | Initial UPSC App (Prelims and Mains combined) |
| Nov 2023 to Feb 2024 | UPSC Prelims App and Web App (final direction) |
| Mar to Aug 2024 | UPSC Student App (Mains Web App) |
| Sep 2024 to May 2025 | UPSC Admin App (admin apps) |

### 02 Problem, insights, solution
**Challenge.** LA Excellence taught very well offline, but its reach was limited. Students outside metro cities, and students with full-time jobs, found it hard to attend in person. Evaluation was manual, tests were on paper, and classroom-only interaction made it hard to scale or personalise. There was no digital system for feedback, analytics or content publishing.

**UX research goals:**
- Understand the gaps in existing coaching models when taken online.
- Identify student needs across Prelims and Mains.
- Explore educator pain points in content creation and evaluation workflows.
- Study existing EdTech platforms to extract successful patterns.

**Methods:**
- User interviews with UPSC aspirants (freshers, repeaters and toppers) and educators.
- Competitor analysis: Unacademy, InsightsIAS, VisionIAS, Testbook, Physics Wallah and PrepAiro.
- Surveys through LA Excellence's offline classroom network.

**Key insights:**
- **72% mobile-first learning:** surveyed students prefer study material and tests on mobile.
- **Modular practice is key:** most wanted topic-wise tests and daily quizzes instead of long weekly mocks.
- **Demand for analytics:** strong interest in trend analysis, performance graphs and percentile ranks.
- **Admin and faculty needs:** a streamlined backend for test creation, content uploads, result generation and user management.
- **60% lack structured answer writing:** Mains aspirants felt unprepared because they had little access to model answers and evaluation feedback.

**Solution: three products.**
- **UPSC Prelims App and Web App:** daily practice and self-evaluation, with topic-wise MCQs, current affairs quizzes, full-length mocks and instant analytics on accuracy, speed and rank. Mobile-first.
- **UPSC Mains Web App:** structured preparation with online and offline answer submissions, study plans, tasks, personalised evaluations and peer benchmarking.
- **Admin Platform (Laex.pro):** LA Excellence's internal system for managing content, evaluating answers, publishing ranks and scaling test operations. The PDF reuses the Prelims description here by mistake, so this line is taken from the ecosystem card.

### 03 Visual identity
- **Logo:** La Excellence IAS Academy. A shield crest with a torch and the Sanskrit motto, shown with construction grid lines, in light and blue lockups, and as an app icon on an iPhone dock.
- **Colours:** Vibrant Blue #3A5BCD, Fiery Orange #E75D24, Pure White #FFFFFF, Subtle Gray #36393E.
- **Type:** Open Sans and Montserrat.

### 04 The ecosystem
- **UPSC Prelims App and Web App:** mobile-first daily practice with topic tests, current affairs, mocks and analytics.
- **UPSC Mains Web App:** structured answer writing with mentor-curated study plans, online and offline submission, detailed evaluations and peer benchmarking.
- **Laex.pro Admin Platform:** manages content, evaluates answers, publishes ranks and scales test operations.

### 05 Reflections and next steps
**Impact:**
- The Prelims App and Web App launched and are in active use by LA Excellence students for daily practice and performance tracking. They improved engagement, enabled remote learning and gave Prelims preparation more structure.
- The Mains Web App and Admin Platform are fully designed, developed and handed over, and are in internal testing and bug fixing before public rollout.
- **70%** of students use Daily Practice at least 5 days a week.
- **85%** of surveyed users reported better self-assessment and clearer sight of weak areas.

**Key learnings:**
- Designing for several user types (aspirants, mentors and admins) meant thinking in systems and modular workflows.
- Balancing offline habits with online UX led to hybrid solutions such as dual answer modes.
- Scaling across several platforms while keeping brand and usability consistent.
- Collaboration with educators, developers and stakeholders.

**What's next:** the Prelims platform sets a standard for structured daily practice, and the Mains and Admin tools are on their way to launch.

---------------------------------------------------------------------------
## B. UPSC Prelims (deep dive, Nov 2023 to Feb 2024)

**Hero.** UPSC Prelims app icon. "Empowering Your Journey To Success". App Store and Play Store badges, with phone mockups.

### 01 Overview
- **Context:** to help LA Excellence move from offline coaching to digital-first, we designed a dedicated Prelims app and web app for daily practice, test-taking and progress tracking. The goal was a structured learning system that fits into a UPSC aspirant's day without compromising academic rigour.
- **My role:** UI/UX designer. Led end-to-end design of the mobile and web apps, across competitor research, IA, wireframes, hi-fi UI and developer handoff. Worked closely with educators and developers.
- **Title:** UPSC Prelims. **Duration:** Nov 2023 to Feb 2024. **Team:** developers and product managers. **Tools:** Figma and Photoshop.

**Timeline (weeks):**
| Phase | Length | Work |
|---|---|---|
| Research and process | 2 wks | Surveys, competitor analysis, user flow planning |
| Initial design | 2 wks | IA and lo-fi wireframes |
| Iteration and final structure | 3 wks | Simplified features, reworked navigation, new test modes |
| App UI design, mobile and web | 4 wks | Hi-fi screens for both platforms |
| Development and testing | 5 wks | Assisted development and QA before launch |

### 02 Research and process
- **Market and UX research:** studied existing UPSC prep apps for strengths, gaps and expectations. The market was saturated, so we focused on friction points: cluttered navigation, no progress tracking, and one-size-fits-all approaches.
- **Student survey:** run through Google Forms and classroom channels, with 180+ responses. Also 10 student interviews and 2 mentor discussions.
- **Key insights:**
  - 70% preferred mobile-first daily practice.
  - Strong demand for custom test creation and better result analytics.
  - Students asked for an OMR-like interface for real exam simulation.
  - Students wanted low-pressure revision modes, which led to Tutor Mode.

### 03 Initial design
**Early structuring:** analysed existing apps, mapped core user flows, built the initial IA, then made lo-fi wireframes.

**User flows, in order:**
1. Onboarding and user profiling: a 2-step flow capturing basics and UPSC preferences.
2. Subscription and payment: plan selection, PhonePe payment, access controls.
3. Test dashboard and creation: GS and CSAT split, daily tests, create-your-own test.
4. Test-taking interface: Tutor and Exam modes, with or without OMR.
5. Result and performance reports: summary, analytics, PDF export.
6. Profile and settings: user info, subscription, referrals, settings.

**Lo-fi wireframes:** quick grayscale screens for onboarding, test creation, test-taking and results, used to validate UX early, align stakeholders and iterate fast.

**Client discussions (first-version decisions shown in the PDF):**
- Bottom navigation with 4 tabs (Home, My Tests, Performance, Coach).
- Only a single answer mode (basic MCQ selection).
- A less detailed performance card (basic information).
- "Connect with Coach" for strategic guidance.

### 04 Iteration and final structure
After feedback, the goal became: reduce friction, simplify navigation, and support realistic test-taking while keeping performance insights. The redesign included:
- **Improved onboarding:** 2-step profiling based on UPSC year and attempts.
- **Restructured navigation:** only essential features surfaced (Prelims GS and CSAT).
- **New answer modes:** with an OMR sheet (authentic Prelims simulation) and without OMR (faster, casual attempts).
- **Coach removed:** cut to keep the MVP focused on core test workflows.

### 05 Mobile app design (hi-fi)
The visual language is modern, focused and intuitive, with clarity for the depth UPSC prep needs. The flows below each have a caption from the PDF.
- **Onboarding:**
  - Launch, then intro screens (exam-centric question bank, self assessment, analyse results and progress).
  - Phone login or sign-up, then OTP.
  - Two-step profile setup.
  - Subscription, payment, payment success and welcome onboard.
- **Dashboard (annotated):** notifications, profile, question bank card ("create your own test" and number of used questions), test of the day, PYQ tests, model tests, performance card ("view report"), and a Prelims-GS / Prelims-CSAT switch. Also notifications and the empty state.
- **Test creation:**
  - From the dashboard to Create Test.
  - Select subjects, then select topics.
  - Customise the test (question mode: all, unused, incorrect, marked favourite, omitted, correct; test size; title), then "Test created".
- **Test-taking:**
  - Test instructions, then test mode (Exam or Tutor).
  - Exam mode without OMR: answer mode, then simple multiple-choice selection.
  - Exam mode with OMR: answer mode, then a sheet that replicates UPSC-style bubbling.
  - Navigation, test summary and test submission.
  - Tutor mode: no timer, no result, with explanations visible for revision.
- **Test result:** result summary and question-wise result.
- **User profile:** profile and edit profile, then subscription, settings and contact.

### 06 Web app design
After the app design was final, the same UX was translated into a responsive web app, with layout adjustments for larger screens and mouse-based interaction. Development started on the app side while the web specs were handed off in parallel. The PDF has a "web app prototyping video" slot with no exported content, so there are no web screens yet.

### 07 Development and testing
- Collaborated closely with developers for smooth implementation on mobile and web.
- Provided detailed specs and interactive prototypes, and supported dev sprints with regular design reviews.
- Ran final QA to catch UI/UX issues before client delivery.

### 08 My learnings
- Designing the Prelims app and web app taught me UX for test-heavy educational workflows: balancing structure with flexibility, especially exam vs practice modes.
- Strengthened cross-platform skills, scaling mobile to web while keeping clarity and performance.
- Embraced iterative change, adapting to shifting client needs while keeping the experience consistent and intuitive.

---------------------------------------------------------------------------
## Extracted but NOT for use
- UPDEED screens that were left inside the Prelims PDF (pre-37, 38, 39).
- A stock portrait photo (pre-54).
- Background textures and blurs (pre-01, 02, 36, 52, 53, 55, 76; pro-01, 02, 04, 07, 09, 10).
