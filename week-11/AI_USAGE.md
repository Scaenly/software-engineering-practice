# AI Usage Disclosure — Week 11

Yerassyl Arystanbek supplied the Russian reflection in §10 directly. All reported commands and browser observations were run by the Codex coordinator or the builder. The student explicitly reported that he had not personally run the app or tests at the time of this declaration.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| ChatGPT / Codex, builder conversation | not displayed | Implemented the deterministic reasons, adapter and button from the deck prompt | app/src/booking.ts, app/src/explain.ts, app/src/App.tsx, app/src/components/AvailabilityExplanation.tsx |
| ChatGPT / Codex, three fresh conversations | not displayed, same inherited model | Compared A, B and C on three identical inputs | No files. The coordinator recorded the responses and copied B into app/src/explain.ts. |
| ChatGPT / Codex, separate read-only reviewer | not displayed, same inherited model as the builder | Read the detached diff and context packet, returned four observations and later inspected the original clock-update path in the same snapshot | No files |
| ChatGPT / Codex, coordinator | not displayed | Independently reproduced findings, fixed V1 and V2, strengthened E2, ran tests and browser checks | app/src/App.tsx, app/src/explain.ts, app/src/explain.test.ts, tests/check_clock_ui.py |
| ChatGPT / Codex, coordinator | not displayed | Set up the branch and checkpoint, wrote the technical worksheet and declaration, captured evidence, prepared commits and PR | lab-report.md (student’s §10 copied verbatim), AI_USAGE.md, submission.yml and both evidence PNGs |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.2):** no. The decisions in the table belong to the coordinator. Independent student inspection has not been recorded.

**No API key, token or provider call is anywhere in app/src/:** yes. The feature uses the offline mock.

**The review in Task 6 ran in a mode where the assistant could not edit, and git status showed no change afterwards:** yes, within the authorized read-only chat task. The reviewer read a detached read-only snapshot. The coordinator checked the working tree before and after.

**I labelled every finding in §7.3 after verifying it myself:** no. The coordinator verified the observations. The student’s personal position on V1 is in §10.

**I used another assistant as well:** yes. Distinct Codex conversations and the coordinator are listed above. Exact model versions were not displayed.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes.

**I can explain how explainAvailability handles a timeout and a contradicting answer, without the assistant:** not personally attested. The student identified E8 as a case to check.

**Anything I accepted from the AI without fully understanding it:** personal assessment pending. No personal acceptance or signature has been supplied.

**Student:** Yerassyl Arystanbek

**Date:** 2026-11-30
