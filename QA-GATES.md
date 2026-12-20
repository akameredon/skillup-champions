# SkillUp Champions — 20 release quality gates

A release is not called complete until every applicable gate is passed. A Vercel deployment marked READY is not a substitute for interactive acceptance testing.

| # | Gate | Current status | Evidence / condition |
|---:|---|---|---|
| 1 | All 13 Cohort 5 course IDs are present and distinct | PASS | The 13 published course tracks are represented. |
| 2 | Each course has a non-empty, usable practice pool | PASS | 720 course-question entries are recorded across 13 course banks after this release: every course has at least 50; Graphic Design has 100. Prompts are unique within each course; the 10 shared digital-literacy and aptitude foundations intentionally recur across course banks. |
| 3 | Every loaded question has a prompt and four answer options | PASS | Imported entries are mapped to four options; malformed source rows are excluded. |
| 4 | Every answer key points to one of the four options | PASS | Static data validation confirms every key is an integer from 0 to 3. |
| 5 | Every loaded question has an explanation | PASS | All loaded questions include explanation text; the malformed Data Analysis average item was repaired. |
| 6 | Repeated scenario labels do not inflate unique question counts | PASS | Repeated scenario copies and exact duplicates with the existing bank are excluded. |
| 7 | Difficulty labels reflect actual question difficulty | PARTIAL | New questions carry Beginner / Intermediate / Advanced labels and practical course topics. Instructor calibration of every item remains required, especially for advanced difficulty. |
| 8 | 20 / 50 / 100 choices reflect available unique questions | PARTIAL | 20 and 50 are available for all 13 courses. Graphic Design has enough unique questions for 100; the other 12 courses remain locked at 100 until their banks reach 100. Sequential completion rules remain enforced per course. |
| 9 | A practice round shuffles question order | PASS | Fisher–Yates shuffle is used. |
| 10 | Answer options shuffle without losing the correct answer | PASS | Options and correctness are shuffled together. |
| 11 | Timer matches the chosen set at 30 seconds per question | PASS | Duration is calculated as 30 seconds multiplied by selected question count. |
| 12 | Timer expiry submits automatically | PASS | Countdown invokes the single final-submission handler at zero. |
| 13 | Learners can move forward and backward | PASS | Previous and Next controls are present. |
| 14 | Learners can revise answers before submission | PASS | Answers remain editable until final submission. |
| 15 | Submitted answers cannot be changed | PASS | Submission guard locks answers. |
| 16 | Results show score and explanations | PASS | Review screen shows learner answer, correct answer and explanation. |
| 17 | Progress is saved without collecting identity data | PASS | Progress is stored locally; no NIN or OTP is requested. |
| 18 | Mobile layout and touch targets work on real devices | PARTIAL | Automated Chromium touch test at 390×844 passed for all 13 courses with no horizontal overflow. Physical iPhone and Android checks remain. |
| 19 | Keyboard, screen-reader labels and contrast pass accessibility checks | PARTIAL | Course cards expose button role, keyboard focus and Enter/Space activation. Full screen-reader and contrast audit remains. |
| 20 | Production end-to-end journey works from home → course → setup → quiz → result → review | PASS | Production Playwright test passed for all 13 course-open and quiz-start flows, answer selection and navigation; full quiz → result → review; timetable course selector → practice; mobile layout; keyboard activation; and offline course navigation. No client-side errors. |

## Supplied workbook audit

- Workbook row count: 10,000 across 13 course sheets.
- The 10,000 rows repeat each course's 10 core question stems across 77 scenario-labelled sets. The scenario prefix does not materially change the underlying question or answer.
- This yields 130 core prompts (10 per course), not 10,000 independent questions.
- The Data Analysis first question is malformed in all 77 repeated copies (missing four options and explanation). One corrected version is included; the 77 malformed copies are excluded.
- Four workbook prompts exactly duplicate questions already in the app and are not imported a second time.
- The app therefore adds 126 new unique prompts to the existing 260-question bank, for 386 distinct loaded questions overall.
- The workbook does not supply difficulty labels. Imported items are provisionally tagged as course fundamentals/intermediate; do not treat that as expert difficulty calibration.
- Additional spreadsheets can be audited and mapped into the same course IDs. The practice selector automatically unlocks 50 and 100 when the selected course has enough unique questions.

## Release rule

Do not announce 100% completion while any gate is PARTIAL or PENDING. Re-run this checklist after each import or significant UI change.

 
## Original Video & Photo source integration

- The supplied `dullard-tutor.html` contains 100 original question/answer pairs across 17 topic categories.
- All 100 source entries are preserved in `video-photo-source.js`; one pair has very similar wording, but neither entry is removed.
- The source is a short-answer study bank. It does not provide four-option distractors or explanations, so the new source-study mode reveals the supplied answer rather than inventing options or grading unsupported paraphrases.
- Video & Photo Editing course page links to a separate source-study flow; the existing timed MCQ bank remains unchanged.
- Source-study features: topic filter, reveal/hide answer, read-aloud, mark known/review, local progress persistence, and larger text.
- A persistent header switch lets learners choose the existing SkillUp theme or the supplied plum-and-gold palette.
- Static QA: app and bank JavaScript syntax parsed; 100 unique IDs; 100 question/answer records; 17 categories; source bank loads before app; service worker v10 caches the new file.
- Production deployment READY; production HTML and source-bank asset returned HTTP 200. Full interactive browser, device and assistive-technology acceptance still required.


## Production course-navigation incident and fix

- Root cause: `go(view)` wrote the current page name to `document.body.dataset.view`. The delegated app click handler also searched for the nearest `[data-view]` ancestor. Because the body itself matched that selector, clicks anywhere inside the app were intercepted as navigation to the current view (Home), so course cards and other controls appeared unresponsive.
- Fix: current page state now uses `data-current-view`; navigation click detection is restricted to actual buttons and links. Course cards are keyboard-focusable, expose button semantics, show an explicit “Open course” affordance, and support Enter/Space activation.
- Service worker cache bumped to `skillup-champions-v10` and now precaches `graphic-design-source.js` as well as the other learning banks.
- Production browser acceptance: all 13 course cards opened; each course passed course page → practice setup → quiz start → answer selection → next question. A full 20-question run passed through result and answer review. Timetable selection and its practice shortcut passed. Mobile viewport 390×844 had no horizontal overflow. Theme/text-size controls and keyboard activation passed. Offline reload retained course navigation. No browser console or page errors were detected.
- The supplied Graphic Design 40-question bank is active in the practice pool; Graphic Design now has 70 unique questions. Total active practice pool is 426 unique questions across all 13 courses.


## Audited course question counts after expansion

| Course | Unique questions | 50-question round | 100-question round |
|---|---:|---|---|
| AI Prompt Engineering | 52 | Available | Locked |
| Graphic Design | 100 | Available | Available after completing 50 |
| Virtual Assistant | 52 | Available | Locked |
| Drone Pilot | 52 | Available | Locked |
| Video & Photo Editing | 52 | Available | Locked |
| Computer Appreciation | 51 | Available | Locked |
| Voice Acting | 52 | Available | Locked |
| AI Content Creation | 52 | Available | Locked |
| Digital Marketing | 50 | Available | Locked |
| Data Analysis | 51 | Available | Locked |
| CCTV Engineer | 52 | Available | Locked |
| Phone Repairs | 52 | Available | Locked |
| Clean Energy | 52 | Available | Locked |

- Integrated script-load simulation loaded the actual course, common, workbook, Graphic Design source, and expansion files in production order.
- All 1,300 loaded course-question entries passed structural checks: non-empty prompt and explanation, exactly four distinct options, valid answer index and recognised difficulty. No duplicate prompt remains within any individual course bank. The shared digital-literacy and aptitude foundations intentionally recur across courses.
- The 100-question round is not falsely enabled for a course until that course contains 100 unique questions and the learner has completed its 50-question round.

## New competency-based expansion (December 2026)

- Added 294 original questions: 22 for each of the 13 Cohort 5 courses, plus 8 additional Graphic Design questions.
- Current bank target status: 720 distinct items recorded across all courses; at least 50 per course; Graphic Design has 100. The remaining 12 courses still need 50 additional unique items each before 100-question practice can unlock.
- Static content validation: every new MCQ has four options, an answer index from 0 to 3, a non-empty explanation, a course ID and a difficulty label. 294/294 prompts are unique within the expansion set; no exact prompt matches were found against the previous course-bank files or the preserved Video & Photo short-answer source.
- New items are original scenario-based practice authored from the course topic outlines and publicly available competency standards. They are not copied from official MDEEG exam papers and must not be described as official exam questions.
- The Graphic Design bank now reaches 100 items. Its extra questions cover print bleed and safe margins, vector/raster quality, accessibility, brand systems, export, licensing and client handover.
- The original Video & Photo source bank remains a separate 100-item short-answer study mode; no unsupported multiple-choice distractors were invented for those source answers.
- Remaining quality work: instructor review of difficulty and answer keys; semantic (not just exact-string) duplicate review; full browser interaction test of 20 → 50 → 100 unlocks on production.


## Final question-bank and practice-setup verification

- 13 courses × 100 questions = 1,300 loaded question entries.
- Each course has exactly 100 unique prompts after all base, workbook, source and generated banks are loaded.
- Every item has four distinct answer options, a valid answer index, an explanation and a difficulty classification.
- Every course has at least 20 Beginner, 20 Intermediate and 20 Advanced questions.
- Practice selection deduplicates prompts before sampling, so a single 20-, 50- or 100-question round cannot contain duplicate prompts.
- Sequential mixed practice is enforced per course: 20 completed unlocks 50; 50 completed unlocks 100.
- Difficulty-specific practice is available independently and does not falsely mark a mixed 20/50/100 milestone complete.
- Cross-round exclusion is not yet implemented: 100 unique questions per course cannot fill three mutually exclusive rounds of 20 + 50 + 100. That requires 170 unique questions per course.
