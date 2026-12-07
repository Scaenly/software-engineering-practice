# AI Usage Disclosure — SIS #06

**Technical draft prepared by Codex. The student supplied the reflection and authorized the exact identity fields. The student supplied screenshots on 2026-12-07; independent full-suite student checks are still pending.**
The original assignment reserves criteria, labels, verdicts, threat model, selection,
release decision and reflection for the student. Assistant proposals and execution
must not be represented as the student's independent work.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| ChatGPT Work / Codex | not displayed | Technical proposal, shared cases, implementation, formulas, test execution, security inspection and draft report. | code/, lowcode/, evidence/, added tests, report.md, submission.yml, student-review.md and this disclosure. |
| ChatGPT Work / Codex | not displayed | Assistant-initiated read-only self-review of local 313d0fc. Not a separate reviewer or student-authored exchange. | No source files modified in the review phase. Fixes were separate later operations. |
| Google Sheets | Ordinary free-account formulas; subscription tier not inspected | Native formula calculation and XLSX export. | New private workbook and its export. |

**Builder AI:** not used. Formulas were prepared externally by Codex and disclosed.

**Review permissions:** tools were write-capable. During review Codex only read files
and ran diagnostic code. No technical permission restriction is claimed. Source status
was empty before and after: git status --porcelain -- sis-06/code. Global status retained
the same unrelated timing/export work. Subsequent fixes have separate commits.

**Finding checks and verdicts:** the report attributes these to Codex. Student checks,
labels and verdicts are not yet supplied and are not claimed as completed.

**Tests written first:** yes. Twelve cases were committed before either implementation.
Codex drafted them; student approval is pending.

**Simulated results counted as PASS:** no. Common cases execute actual JS functions and
actual native Google Sheets formulas. ERROR is an explicit local input, not a real service
outage. The DOM regression is an instrumented harness, not a browser run. The assistant’s full automated browser checks remain NOT RUN. The student later supplied a code normal-case demonstration and a screenshot showing the saved low-code table capture in VS Code. The supplementary PNG is explicitly
labelled as a rendered native export; it is not passed off as a UI screenshot.

**Systems tested:** only the newly created application and its own spreadsheet.
No university, classmate or platform infrastructure was scanned.

**Student judgement and reflection:** the reflection in report.md §10 is pasted verbatim from the student’s message. Its next-improvement line follows their stated next step. Criteria, threat analysis, provisional selection and provisional release decision are AI-assisted proposals and explicitly labelled as such. Independent student checks and decisions are still pending. No student signature is fabricated.

**AI exchanges:** two actual exchanges are recorded: the original assignment request and the follow-up request to remove FAIL items, including the student’s reflection and identity replies. The assistant-initiated self-review is not fabricated as a student-authored review request. The latter remains an authorship limitation.

**Timings:** original build times remain unknown. A separate assistant follow-up revision cycle has measured phase intervals in evidence/followup-timing.json. The report labels the narrower scope and rounding up of sub-minute phases. These are not original build times or student effort. No suggested durations are passed off as measurements.

**Outputs:** logs come from actual runs. Prose distinguishes module, harness, spreadsheet,
render and browser limitations. No UI evidence, finding or test output is fabricated.

**Identity:** the student explicitly authorized public declaration fields and supplied Yerassyl Arystanbek, 24B030280, group 16:00-17:00 in the follow-up chat. Those exact values are used. This supersedes the earlier blank-field preference. The application itself still contains no real inventory or student records.

**Application data:** fictional quantities and statuses only. No real inventory, student
records, payment details or credentials are used.

**Uninspected AI output:** the entire technical draft still needs student inspection.
No claim is made that the student has understood or approved it.

Prepared by Codex on 2026-12-06. Student signature: not supplied.

**Follow-up implementation:** named input/submit handlers improve inspectability; status type validation avoids coercing unexpected objects. Their cumulative diffs are actual Git output against the preserved prototype. Native F6:H17 now has a warning-only protected range, which does not prevent owner override or change sharing. The optional real-browser suite could not execute, as recorded in browser-checks-status.txt; no automated-browser PASS or assistant-captured screenshot is claimed. The later images were supplied by the student. Playwright is an optional external verification tool, not an application dependency.

**Student screenshot update, 2026-12-07:** both images were inspected and copied byte-for-byte as evidence/code-demo.png and evidence/lowcode-demo.png. The first supports a manual stock=10, request=3, READY demonstration. The second is a VS Code screenshot displaying a low-code table capture with its Feedback column cropped off. It is not claimed as an uncropped live builder interface or independent execution of all twelve cases. Image provenance is in evidence/screenshots.json. The student's original reflection remains unchanged and predates this demonstration.
