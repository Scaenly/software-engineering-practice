# AI Usage Disclosure — Week 13

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| ChatGPT / Codex | GPT-6 (system-provided identity); user plan not independently checked | Repository inspection, baseline README/.gitignore, two issues, C3/C2 tests, message change, local tests/build/browser checks, screenshots, reports, declarations, GitHub branches/commits/PR descriptions | app/README.md, app/.gitignore, app/src/contract.test.ts and app/src/checkAvailability.ts on feature; lab-report.md, AI_USAGE.md, submission.yml, evidence/* |
| ChatGPT / Codex | GPT-6 | Simulated security/performance/test review, read-only during that step | none during review; answer recorded afterward in report/evidence |
| ChatGPT / Codex | GPT-6 | Deck prompt and bounded task design; no background agent run | no project code; draft spec recorded afterward |

**Every line of the change and the test was read by me before I committed it:** no — student personal acceptance is pending; Codex prepared and checked the commits.

**My pull request was approved by a classmate, never by me or by a second account of mine:** yes — alihnwx approved the exact feature head twice; no self-approval.

**My reviewer never pushed, merged or committed a suggestion in my repository:** yes — alihnwx commented and approved; the merge was performed by the author-side assistant after approval.

**The review comments I wrote on my classmate's PR are my own, not an assistant's:** no — reciprocal review has not been done; Codex did not compose/post human review comments.

**I classified every AI finding in §8.2 after checking it myself:** no — all are unverified pending the student's own checks. Codex evidence is explicitly identified.

**I used another assistant as well (to write the issues, the PR description, to explain an error …):** no — this same Codex session prepared them; no second assistant or sub-agent.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes — captured stdout/stderr was copied as logged; excerpts are not substituted for complete suite logs. Commands are labelled outside the blocks.

**Anything I accepted from the AI without fully understanding it:** Student code inspection, classification of findings, and acceptance of the AI-assisted agent-task draft are pending; no claim that the student has understood or personally verified all generated work is made.

The 80–150-word reflection in §10 was supplied by the student and is copied verbatim. The two initial reviewer questions and two author replies were drafted by ChatGPT and posted by their respective account holders. The final approval was verified on GitHub. No reciprocal review has been supplied. Provided week-13/README.md and both checkers are unmodified. No real bookings, credentials, deployment or background agent execution.

Operational limitations: ordinary git push failed for lack of credentials, so GitHub Git-data tools transferred commits and the real resulting SHAs were fetched back. Initial native Chromium was incomplete; a temporary scratch browser runtime enabled genuine local screenshots. GitHub screenshots use the live cloud browser. SETUP.md was not present in the upload or repository; the five submission headings follow the existing Week 12 PR convention. No student ID is published in this draft.

Signed: pending student acceptance (prepared for Yerassyl Arystanbek)
Date: 2026-12-11
