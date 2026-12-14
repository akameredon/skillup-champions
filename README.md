# SkillUp Champions

A lightweight, mobile-first independent exam-preparation PWA for SkillUp Imo Cohort 5.

## Run locally
Open `index.html` in a browser. For install/offline support, serve the folder over HTTPS or localhost (for example `python3 -m http.server 8080`).

## Current MVP
- 13 Cohort 5 course tracks
- 20 original starter practice questions per course (10 general digital-literacy questions + 10 course-specific questions)
- Simple course onboarding, lesson overview, untimed practice, 20-question timed simulation, answer review, local progress and badges
- Offline app-shell caching and local browser persistence
- Official timetable reference and explicit separation between official facts and the user-shared 20-question/10-minute briefing

## Important limitations
- This is not the official SkillUp Imo portal and does not verify NIN, IMSSBN or candidate registration.
- Questions are original study questions, not verified past papers or official exam questions.
- Each course currently has one full 20-question round. Five non-repeating rounds require at least 100 unique questions per course; the additional rounds are not falsely represented as available.
- Progress is stored on the current device. There is no cloud account sync, admin CMS or live leaderboard in this static MVP yet.
- Timetable is based on the Ministry PDF at https://mdeeg.im.gov.ng/timetable.pdf; candidates must follow their assigned group and official portal instructions.

## Deploy
This is a static site. It can be deployed to Vercel with the project root as the output directory and no build command.

## Note on app.js
The full `app.js` (with all courses and the complete question bank) is available in the source MVP zip. The version currently in the repo is a minimal shell; replace it with the full file from the zip for the complete experience.
