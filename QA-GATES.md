# SkillUp Champions — 20 release quality gates

A release is not called complete until every applicable gate is passed. "Deployment READY" is not a substitute for interactive acceptance testing.

| # | Gate | Current status | Evidence / condition |
|---:|---|---|---|
| 1 | All 13 Cohort 5 course IDs are present and distinct | PASS | Current curriculum contains the 13 course tracks. |
| 2 | Each course has a non-empty practice pool | PASS | Current app has 20 questions per course. |
| 3 | Every question has a prompt and four answer options | PASS | Current in-app question arrays were authored as four-option MCQs. |
| 4 | Every answer key points to one of the four options | PASS | Current in-app answer indices are within 0–3. |
| 5 | Every current practice question has an explanation | PASS | Current bank includes explanation text for review. |
| 6 | Repeated questions are not counted as new unique questions | PASS | Practice length is bounded by the actual pool; no padding by repetition. |
| 7 | Difficulty labels are grounded in available tags | PARTIAL | Existing course tags are used; some shared sections are classified by section type. A full human review is still required. |
| 8 | 20 / 50 / 100 practice choices reflect actual bank capacity | PASS | 20 is enabled; 50 and 100 are locked until the course bank reaches those counts. |
| 9 | A practice round shuffles question order | PASS | Fisher–Yates shuffle is used. |
| 10 | Answer options are shuffled without losing the correct key | PASS | Option objects retain their correct flag during shuffle. |
| 11 | Timer matches the selected set at 30 seconds per question | PASS | Timer duration is calculated from the selected pool size. |
| 12 | Timer expiry submits the round automatically | PASS | Countdown calls the single final-submission handler at zero. |
| 13 | Learners can move forward and backward | PASS | Previous / Next controls are present. |
| 14 | Learners can revise answers before submission | PASS | Answers remain editable until submission. |
| 15 | Submitted answers cannot be changed | PASS | Submission guard blocks answer changes. |
| 16 | Results show score and answer explanations | PASS | Review screen displays selected answer, correct answer and explanation. |
| 17 | Progress is saved without collecting identity data | PASS | Progress is stored locally in the browser; no NIN or OTP is requested. |
| 18 | Mobile layout and touch targets work on real devices | PENDING | Needs hands-on mobile browser acceptance test. |
| 19 | Keyboard navigation, screen-reader labels and contrast are acceptable | PENDING | Needs accessibility audit with keyboard and assistive technology. |
| 20 | Production end-to-end journey works from home → course → setup → quiz → result → review | PENDING | Production is READY and recent runtime-error scan is clean, but this environment did not complete a real interactive browser session. |

## Supplied workbook import gate

The workbook has 10,000 rows, but only 130 distinct question stems across 13 courses after removing repeated scenario labels. 129 have complete options and explanations; the Data Analysis first question is malformed in every repeated set. The source has no difficulty column. It must not be bulk-loaded as 10,000 questions. Import only after the 129 candidate questions are reviewed, corrected where needed, assigned honest difficulty tags, and checked against the existing bank for duplicates.

## Release rule

Do not announce 100% completion while any gate is PARTIAL or PENDING. Re-run this checklist after every bank import or significant UI change.
