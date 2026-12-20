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
The application now loads 1,300 validated MCQ entries across 13 course tracks: exactly 100 per course. Each course bank contains Beginner, Intermediate and Advanced items, with at least 20 questions at each difficulty. The course banks combine the original curriculum questions, workbook-derived core items, the supplied Graphic Design mock-exam items, the preserved Video & Photo source-study set, and newly authored competency practice.

The 20 / 50 / 100 mixed-practice progression is sequential per course: complete 20 to unlock 50, then complete 50 to unlock 100. Each round samples without replacement within that round. Focused Beginner, Intermediate and Advanced practice is available separately and starts the full available set for the selected difficulty. All new MCQs have four distinct options, a valid answer index, an explanation, a topic label and a difficulty tag. The supplied 100-item Video & Photo short-answer source remains preserved in its separate original-wording study mode.

Important distinction: the current 100-question pool per course guarantees no duplicate prompt inside any single practice round. If the 20-, 50- and 100-question rounds must also be mutually exclusive across all three rounds, each course needs 170 distinct questions (20 + 50 + 100); the present 100-item pool cannot satisfy that additional requirement without expanding it further.
## Privacy and identity
The app does not verify NIN, IMSSBN, candidate registration or exam eligibility. Do not request or store real NINs, IMSSBNs, passwords, OTPs or full phone numbers. Progress is saved locally in the current browser and is not cloud-synchronised.

## Current limitations / next milestones
- No cloud learner accounts or synchronisation.
- No admin CMS, question approval workflow or import/export interface.
- Graphic Design currently has 100 mixed-practice questions; the other 12 course banks still need expansion from 50 to 100 unique reviewed questions.
- No official exam delivery, candidate lookup, eligibility verification or enforcement of official one-attempt rules.
- Full interactive browser, mobile, accessibility and offline acceptance testing is still required before claiming release readiness.

## Run locally
Open `index.html` in a browser. For service-worker/offline testing, serve the folder over HTTPS or localhost (for example `python3 -m http.server 8080`).

## Deploy
Static site; Vercel project root is the repository root with no build step required.


## Release quality gates
See [QA-GATES.md](./QA-GATES.md) for the 20-gate release checklist and current pass / pending status.
