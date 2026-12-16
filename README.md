# SkillUp Champions

An independent, mobile-first learning and exam-preparation resource for SkillUp Imo Cohort 5.

## Official programme references
- Ministry of Digital Economy and E-Governance: https://mdeeg.im.gov.ng/
- SkillUp programme portal: https://mdeeg.im.gov.ng/skill-up
- Published Cohort 5 timetable: https://mdeeg.im.gov.ng/timetable.pdf

SkillUp Champions is not the official MDEEG portal and is not endorsed by the Ministry. Official eligibility, candidate identity, assigned group and exam access must be checked through official channels.

## Current learning build
- All 13 Cohort 5 courses are represented separately using the published course names.
- Each course has its own introductory lesson, topic outline, practical activity and five original starter questions.
- Practice questions are tagged Beginner, Intermediate or Advanced. These are independent learning levels, not official programme categories.
- Learners can complete a course-specific practice round, read explanations, review answers and see device-local progress.
- An official timetable view reproduces the published course/date/time slots and links to the Ministry PDF.
- A clear independent-resource notice appears in the learner experience.

## Question-bank status
This is an early, quality-focused starter bank: 65 questions total (5 per course). It is not the final 100-question-per-course target. Do not describe these questions as official past questions. Expand each course only with reviewed, defensible questions and explanations; do not pad the bank with generic duplicates.

## Privacy and identity
The app does not verify NIN, IMSSBN, candidate registration or exam eligibility. Do not request or store real NINs, IMSSBNs, passwords, OTPs or full phone numbers. Progress is stored locally in the current browser and is not cloud-synchronised.

## Current limitations / next milestones
- No cloud learner accounts or synchronisation.
- No admin CMS, question approval workflow or import/export interface.
- No 100-question bank per course yet.
- No official exam delivery, candidate lookup or eligibility verification.
- Further accessibility, offline and production browser QA is required before claiming full release readiness.

## Run locally
Open `index.html` in a browser. For service-worker/offline testing, serve the folder over HTTPS or localhost (for example `python3 -m http.server 8080`).

## Deploy
Static site; Vercel project root is the repository root with no build step required.
