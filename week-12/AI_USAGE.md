# AI Usage Disclosure — Week 12

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| ChatGPT / Codex | GPT-6 system identity; exact deployed version not displayed. Existing ChatGPT access, no extra purchase. | Interpret handout, locate Week 11, baseline/contract, code implementation and tests, browser QA, audit, report preparation and git/PR workflow. | lab-report.md, AI_USAGE.md, submission.yml, evidence/*; app/src/App.tsx, sampleData.ts, validation.ts, checkAvailability.ts, contract.test.ts. |
| ChatGPT / Codex | Same conversation/model; Google Sheets built-in AI not used. | Author spreadsheet formulas, import native build, execute inputs in actual Google Sheets and export XLSX. | lowcode/* and evidence/lowcode-*.json. |
| ChatGPT / Codex | Same conversation/model; no separate independent reviewer. | Exact deck comparison prompt with evidence, recorded verbatim in §9.2; technical claim checks in §9.3. | lab-report.md §9, submission.yml. |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.4):** no
Student review pending. §4.4 records Codex's review decisions, not student acceptance. All five changed app files still need the student's own reading.

**The contract and T1–T8's expected results were committed before either build:** yes
Baseline e62e4e3; contract f26c9b6; code build f00bf70. Native spreadsheet creation happened after the contract commit.

**No booking rule was changed to make one build pass:** yes
booking.ts and bookingRules.ts remain byte-identical to baseline. Added input validation enforces the Week 12 contract.

**No simulated, mocked or hand-typed result is counted as a PASS in §6:** yes
Code results came from real UI controls. Low-code results came from native Google Sheets formulas after input changes. API-driven input is not a simulated calculation. The retained Week 11 explanation mock is not mounted or used for §6.

**I tested only my own builds and my own account in §8:** yes
This describes Codex's authorized work on the student's builds/account. No third-party service was scanned.

**I labelled every claim in §9.3 after checking it myself:** no
Codex checked and labelled those claims; student verification is still pending.

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** no
The same ChatGPT/Codex assistant drafted the technical report sections 1–9, formulas, declarations and PR description. No second assistant, sub-agent or Gemini was used. The student supplied section 10 verbatim in this conversation; it was inserted without rewriting. Personal time was not timed.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes
The baseline block is actual npm test output; code test output is retained in evidence/code-tests.txt. API result JSON is recorded separately as observations, not passed off as terminal output.

**Anything I accepted from the AI without fully understanding it:**
Not yet answered by the student. All AI-generated files remain pending personal review; do not treat this draft as a signed student declaration.

Signed: pending student review (prepared for Yerassyl Arystanbek)
Date prepared: 2026-11-30

Student contribution: original reflection supplied and inserted verbatim. The reflection describes the earlier verification state; current completed results are in §6. Student app execution and code/claim acceptance remain pending.
