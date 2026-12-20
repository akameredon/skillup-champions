# SkillUp Champions

An independent, mobile-first learning and exam-preparation resource for SkillUp Imo Cohort 5.

## Official programme references
- Ministry of Digital Economy and E-Governance: https://mdeeg.im.gov.ng/
- SkillUp programme portal: https://mdeeg.im.gov.ng/skill-up
- Official pre-admission exam information: https://mdeeg.im.gov.ng/pre-admission-exam
- Published Cohort 5 timetable: https://mdeeg.im.gov.ng/timetable.pdf
- MyImoApp: https://www.myimoapp.com/

SkillUp Champions is not the official MDEEG portal and is not endorsed by the Ministry. Official eligibility, candidate identity, assigned group and exam access must be checked through official channels.

## Current timed practice engine
- All 13 Cohort 5 courses are represented separately using the published course names.
- Every course has a 20-question mixed-format practice set: 5 basic digital-literacy questions, 5 logical-reasoning/quantitative-aptitude questions and 10 course-fundamentals questions.
- Practice follows a reported format of 20 questions in 10 minutes (about 30 seconds per question). This is an independent simulation, not a verified statement of official exam settings.
- Questions and answer choices are shuffled for each new drill.
- A learner can select one answer per question, move backward and forward, and make one final submission per drill. The drill auto-submits when time expires. Submitted answers are locked and can be reviewed with explanations.
- No official cut-off or pass mark is assumed. Results show the raw score only.
- A learner can practise again; this is not an enforcement of any official one-attempt rule.
- Course-specific introductory lessons, topic outlines and practical activities remain available.
- The official timetable view links to the Ministry's published PDF.

## Accuracy note about exam rules
The official MDEEG public notice and timetable pages checked confirm that candidates must be registered, have verified NIN and write only during their assigned day/time (WAT). Those official pages do not state the 20-question count, 10-minute duration, single-attempt rule or course-specific cut-offs. The timed drill reflects the user-supplied reported format and must not be represented as the official exam interface or a guaranteed replica.

## Question-bank status
The app loads 386 valid, distinct questions across all 13 courses (28–30 per course). This combines the original 260-question bank with 126 new unique prompts curated from the supplied workbook. The workbook contains 10,000 rows, but these repeat 10 core question stems per course across 77 scenario-labelled sets; those labels do not create 10,000 independent questions. Four prompts exactly duplicated existing questions and were excluded. The Data Analysis first question was malformed in all 77 repeated copies; one corrected version is included, and the malformed copies are excluded.

Practice lengths unlock sequentially for each course: complete a 20-question round to unlock 50, then complete a 50-question round to unlock 100. A longer round is startable only when that course has enough distinct questions; the app never repeats questions just to fill a set. Existing learners' completed 20-question rounds are recognised when progress is present in the same browser. The source workbook has no difficulty field; its imported course-fundamentals items are provisionally tagged intermediate and still need human calibration.

## Privacy and identity
The app does not verify NIN, IMSSBN, candidate registration or exam eligibility. Do not request or store real NINs, IMSSBNs, passwords, OTPs or full phone numbers. Progress is saved locally in the current browser and is not cloud-synchronised.

## Current limitations / next milestones
- No cloud learner accounts or synchronisation.
- No admin CMS, question approval workflow or import/export interface.
- No 100-question bank per course yet.
- No official exam delivery, candidate lookup, eligibility verification or enforcement of official one-attempt rules.
- Full interactive browser, mobile, accessibility and offline acceptance testing is still required before claiming release readiness.

## Run locally
Open `index.html` in a browser. For service-worker/offline testing, serve the folder over HTTPS or localhost (for example `python3 -m http.server 8080`).

## Deploy
Static site; Vercel project root is the repository root with no build step required.


## Release quality gates
See [QA-GATES.md](./QA-GATES.md) for the 20-gate release checklist and current pass / pending status.
