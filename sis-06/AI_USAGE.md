# AI Usage Disclosure — SIS #06

**Technical draft prepared by Codex. Student inspection and authorship requirements are pending.**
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
outage. The DOM regression is an instrumented harness, not a browser run. Full browser
checks and genuine UI screenshots remain pending. The supplementary PNG is explicitly
labelled as a rendered native export; it is not passed off as a UI screenshot.

**Systems tested:** only the newly created application and its own spreadsheet.
No university, classmate or platform infrastructure was scanned.

**Student judgement and reflection:** incomplete. No assistant-authored personal
reflection, student signature or student approval is fabricated.

**AI exchanges:** one actual user/assistant exchange in this task. A second real student
request for read-only review is pending. Self-review is not fabricated as that exchange.

**Timings:** incomplete. Two events do not isolate all eight phase/version intervals.
No reconstructed minutes or the assignment's suggested durations are claimed as measurements.
Student time was not measured.

**Outputs:** logs come from actual runs. Prose distinguishes module, harness, spreadsheet,
render and browser limitations. No UI evidence, finding or test output is fabricated.

**Identity:** public-draft student name, ID and group remain blank following the earlier
student preference. The connected GitHub account is Scaenly. No signature is supplied.

**Application data:** fictional quantities and statuses only. No real inventory, student
records, payment details or credentials are used.

**Uninspected AI output:** the entire technical draft still needs student inspection.
No claim is made that the student has understood or approved it.

Prepared by Codex on 2026-12-06. Student signature: not supplied.
