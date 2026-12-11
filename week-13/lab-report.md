# Week 13 — Lab report

**Name:** Yerassyl Arystanbek
**Group:** Monday 16:00–19:00 (repository README)
**Date:** 2026-12-11

Technical work and observations below were prepared and run by Codex. The student supplied §10 verbatim. Received review is recorded from GitHub; reciprocal review, student code inspection and personal classification of AI findings remain pending. The feature is merged into week-13 after approval. The two initial reviewer questions and author replies were AI-assisted drafts posted by the respective accounts. Feature results refer to d213038.

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-12`, `week-11` or `new`) | week-12 |
| Baseline commit — Part 1, step 5 | cf6829e13d91b880994fe05cd5393526bd4cdfd4 |
| Stack (language, framework, test runner) | TypeScript, React 18, Vite 7.3.7, Vitest 5.1.0 |
| Test command | cd week-13/app && npm test |
| My GitHub username | Scaenly |
| My reviewer's GitHub username (reviews my PR) | alihnwx |
| The classmate whose PR I review (GitHub username) | Pending — reciprocal PR not supplied |
| AI chat for Parts 7–8 (tool) | ChatGPT / Codex, this session; simulated review, no separate agent |
| Its exact model (with its version, or `not displayed`) | GPT-6 |

Starting source: origin/week-12 at 3e979f03cbf59c0e5e32e9fe88a096158173e3b1. The branch was created from main, copying only week-12/app to week-13/app. Provided README and Python checkers are unchanged. Normal git push lacked credentials; commits were transferred through the connected GitHub Git-data API, then fetched locally. All hashes here are the resulting GitHub commits.

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| | |
| --- | --- |
| Setup command in `app/README.md` | cd week-13/app && npm ci |
| Test command in `app/README.md` | npm test |
| What `app/.gitignore` excludes | .env, node_modules, dist, dist-ssr, coverage and editor files |

Command from repository root: `git check-ignore -v week-13/app/.env week-13/app/node_modules`.

```text
week-13/app/.gitignore:23:.env	week-13/app/.env
week-13/app/.gitignore:9:node_modules	week-13/app/node_modules
```

### 2.2 The baseline tests

Command from repository root: `npm --prefix week-13/app test` (equivalent to the app README command). Exact output:

```text
npm warn Unknown env config "http-proxy". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.

> vite-react-typescript-starter@0.0.0 test
> vitest run


 RUN  v5.1.0 /workspace/scratch/df2baf8d8963/repo/week-13/app


 Test Files  3 passed (3)
      Tests  66 passed (66)
   Start at  18:25:13
   Duration  517ms (transform 71%, import 15%, tests 11%, worker 3%)
```

## 3. Task 2 — the issues

### 3.1 Two issues

| | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | #19 | #20 |
| Title | Improve feedback for invalid duration > 120 | Add a regression test for 121 minutes |
| Current behaviour | C3 only says a booking can last at most 120 minutes | Existing T5 checks a reason code and generic message length |
| Expected behaviour | C3 names 121, limit 120 and a next action, still too_long | C3 test pins code, false availability and full actionable message |
| Acceptance criteria | AC2 duration is > 0 and <= 120 minutes. AC6 invalid inputs show understandable feedback. C1–C7 codes unchanged. | C3 checks too_long and 120/121/action; C2 still available. AC2 duration is > 0 and <= 120 minutes. AC6 invalid inputs show understandable feedback. |
| Owner (assignee) | Scaenly | Scaenly |
| Labels | enhancement | enhancement |
| Status (board column or open / closed) | closed | closed |
| Linked to | Related to #20 and PR #21 | Related to #19 and PR #21 |

URLs: https://github.com/Scaenly/software-engineering-practice/issues/19 and https://github.com/Scaenly/software-engineering-practice/issues/20.

### 3.2 The board

`evidence/issues.jpg` is a real screenshot of the GitHub issue list. Both open issues, their enhancement labels and assignee icons are visible. The issue list is used instead of a Projects board, as Part 2 permits.

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | fix/duration-feedback |
| Created from | week-13 at cf6829e |

### 4.2 Its commits

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| 92abedb | Pin C3 feedback and the C2 duration boundary (#20) | #20 |
| d213038 | Explain entered duration, 120-minute limit and next action (#19) | #19 |

The regression was committed first and demonstrated a real failing C3 against the baseline. The next commit changes the message and makes it pass.

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| src/checkAvailability.ts | Only the too_long message; display the validated numeric duration, 120-minute limit and action | #19 |
| src/contract.test.ts | Add C3 exact-message regression and C2 120-minute boundary assertion | #20 |

No rule, fixture, dependency or booking decision changed. The feature diff contains exactly these two app files (16 insertions, 1 deletion). Report and evidence are committed only on week-13.

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | A booking can last at most 120 minutes. |
| After (branch) | 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less. |

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

Room A-101, B1 10:00–11:00, B2 14:00–15:00, now 09:00, blocked=no except C5. These are Codex-run local-browser observations. The before run used baseline application source; the added test file was present but is not imported by the page. The after run used the final feature application source. No non-C3 message changed.

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | invalid_time | invalid_time: Enter valid HH:MM times and a positive whole duration ending by 24:00. | invalid_time: Enter valid HH:MM times and a positive whole duration ending by 24:00. | PASS |
| C2 | 11:30, 120 min | available | available: Room A-101 is available for the requested interval. | available: Room A-101 is available for the requested interval. | PASS |
| C3 | 11:30, 121 min | too_long | too_long: A booking can last at most 120 minutes. | too_long: 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less. | PASS |
| C4 | 10:30, 60 min | overlap | overlap: The requested interval overlaps an existing booking. | overlap: The requested interval overlaps an existing booking. | PASS |
| C5 | 11:30, 60 min, blocked=yes | room_blocked | room_blocked: Room A-101 is blocked. | room_blocked: Room A-101 is blocked. | PASS |
| C6 | 13:00, 60 min | available | available: Room A-101 is available for the requested interval. | available: Room A-101 is available for the requested interval. | PASS |
| C7 | After C1–C6, inspect B1/B2 | unchanged | unchanged: B1 10:00–11:00 and B2 14:00–15:00 unchanged after C1–C6. | unchanged: B1 10:00–11:00 and B2 14:00–15:00 unchanged after C1–C6. | PASS |

### 5.2 The suite on the branch

Regression file: `src/contract.test.ts`, `C3: 121 minutes is too_long and says the limit`.
Command: `npm --prefix week-13/app test`.

```text
npm warn Unknown env config "http-proxy". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.

> vite-react-typescript-starter@0.0.0 test
> vitest run


 RUN  v5.1.0 /workspace/scratch/df2baf8d8963/repo/week-13/app


 Test Files  3 passed (3)
      Tests  68 passed (68)
   Start at  18:29:24
   Duration  387ms (transform 42%, import 26%, tests 25%, worker 7%)
```

Demonstration before the message fix: the newly added C3 assertion failed on the old message; the other 67 tests passed. Exact intentional-red output:

```text
npm warn Unknown env config "http-proxy". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.

> vite-react-typescript-starter@0.0.0 test
> vitest run


 RUN  v5.1.0 /workspace/scratch/df2baf8d8963/repo/week-13/app

 ❯ src/contract.test.ts (24 tests | 1 failed) 13ms
   ❯ Week 13 duration feedback (2)
     × C3: 121 minutes is too_long and says the limit 6ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/contract.test.ts > Week 13 duration feedback > C3: 121 minutes is too_long and says the limit
AssertionError: expected 'A booking can last at most 120 minute…' to be '121 minutes is too long: a booking ca…' // Object.is equality

Expected: "121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less."
Received: "A booking can last at most 120 minutes."

 ❯ src/contract.test.ts:56:28
     54|     expect(result.reasonCode).toBe('too_long');
     55|     expect(result.isAvailable).toBe(false);
     56|     expect(result.message).toBe('121 minutes is too long: a booking ca…
       |                            ^
     57|   });
     58|   test('C2: 120 minutes remains available', () => {

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 67 passed (68)
   Start at  18:27:56
   Duration  311ms (transform 43%, tests 34%, import 17%, worker 6%)
```

Additional required checks on the feature: `npm run typecheck`, `npm run lint`, `npm run build`, from app/. All exited 0. Exact output is in evidence/typecheck.txt, lint.txt and build.txt. Browser observations and assertions are in before-cases.txt and after-cases.txt. The inherited T8 also freezes the array and each booking and compares the full serialized input. All 66 inherited tests remain in the 68-test suite.

### 5.3 Before and after

`evidence/before.png` and `evidence/after.png` are real local-browser screenshots of the same request (11:30, 121 min, now 09:00, blocked=no). Both display false / too_long and the same B1/B2 schedule. The second screenshot displays the new action and entered duration. The student has not yet personally repeated the tests.

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | https://github.com/Scaenly/software-engineering-practice/pull/21 |
| Base ← compare | week-13 ← fix/duration-feedback |
| Title | Explain the 120-minute limit and pin duration feedback |
| Issues linked | #19 and #20 |

The description as it stands on GitHub, pasted:

```text
## Problem
#19: the 121-minute rejection omitted the entered duration and a next action. #20: no regression pinned that message.

## Changed files
- `week-13/app/src/checkAvailability.ts`: change only the `too_long` message, using the validated duration. Booking rules, rule order and fixture are unchanged.
- `week-13/app/src/contract.test.ts`: C3 checks `too_long`, false availability and the full actionable message; C2 checks the 120-minute boundary.

## Test evidence
Baseline: 66/66 tests passed. New test against baseline: C3 failed on the old message, 67 other tests passed. Fixed branch: 68/68 passed; typecheck, lint and production build passed.
C1–C7 were run in the local browser before and after: all seven expected codes match, only C3's message differs; B1/B2 remain unchanged. Evidence and full logs are on the `week-13` branch in `week-13/evidence/`.

Before (baseline):
![C3 before](https://raw.githubusercontent.com/Scaenly/software-engineering-practice/week-13/week-13/evidence/before.png)

After (feature):
![C3 after](https://raw.githubusercontent.com/Scaenly/software-engineering-practice/week-13/week-13/evidence/after.png)

## Risks
Message text is asserted exactly, so future wording edits require an intentional test update. No booking decision or dependency change. Original PR description retained as historical evidence; later approval and merge are recorded in sections 7 and 9. Reciprocal human review is still pending.
```

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | alihnwx |

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | The message is clearer now. Does a 120-minute booking still return available? Please show the before and after results so we can confirm that only the message changed. | Yes, C2 returns available before and after the change. All seven cases have the same reason codes. Only the C3 message changed. All 68 tests passed after the fix. | no — C2 already passes |
| 2 | How did you check that B1 and B2 stay unchanged after C1–C6? It would help to see the test that checks the booking data. | C7 confirms that B1 and B2 remain unchanged. The existing T8 test also compares the complete booking data before and after the checks. You can see it in contract.test.ts. | no — existing test already checks full data |

**Decision:** approve

The reviewer's final comment: Thanks for the explanation. I checked the changes, and everything looks good now. The 120-minute limit works correctly, and the booking data remains unchanged. No further comments from me.

Two APPROVED reviews on d213038 were verified via GitHub. Screenshots: evidence/pr-comments.png and evidence/pr-approval.png. The first two questions and author replies were drafted with ChatGPT and posted by their account holders; the final approval is a separate GitHub action by alihnwx. Collaborator permission was read when checked. Independent authorship of the drafted questions is not claimed.

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | Not supplied; no reciprocal review has been posted |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |

**Decision:** PENDING — the student must inspect the classmate's PR and write their own two substantive comments and justified decision. Codex has not authored or posted those human comments.

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

The Part 7 prompt from the supplied README was executed in this Codex/GPT-6 session against `evidence/fix.diff`. No second chat, paid agent or sub-agent was used. Read-only review only:

```text
Review this pull request diff in read-only mode: do not rewrite or modify any file. Review it three times, as three reviewers: a security reviewer (permissions, secrets, input risks), a performance reviewer (unnecessary work, regressions) and a test reviewer (missing cases, weak assertions). For each finding give the file and line, a severity (high, medium or low) and the evidence.
```

The answer, unedited (also evidence/ai-review.txt):

```text
Security reviewer — low — week-13/app/src/checkAvailability.ts:13. The added interpolation uses slot?.duration, the parsed numeric duration, rather than echoing the raw input string. The diff introduces no credential, permission, network call or HTML sink. This is a limited positive finding about the diff, not proof of application-wide security; check validation and the rendering sink separately.

Performance reviewer — low — week-13/app/src/checkAvailability.ts:13. The message map is created on every call, so the new interpolated string is also constructed for successful requests. The existing map was already allocated per call. There is no new loop or I/O in this diff and no measured performance regression; do not claim a benchmark result without measuring it.

Test reviewer — low — week-13/app/src/contract.test.ts:53. The new C3 unit test passes numeric 121, while the form passes a string. It pins the full message, too_long and false availability, and the adjacent C2 test pins 120 as available. A string-duration message assertion is not added by this diff; verify the form path in the browser before accepting that path as covered. No blocking defect is established by this review.
```

### 8.2 The findings, classified

All three findings remain `unverified` pending the student's own checking and classification. Codex's inspection and browser results are available as evidence but are not presented as the student's independent verification. No item is claimed confirmed by the student.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| security | Interpolation uses validated numeric duration; no new permission or secret in diff; full sink check still needed | src/checkAvailability.ts:13 | low | unverified | Student check pending. Codex inspected validation.ts and React text rendering; student must verify both before accepting this finding. |
| performance | String is constructed eagerly with the existing message map; no measured slowdown established | src/checkAvailability.ts:13 | low | unverified | Student check pending. No benchmark has been run; inspect allocation or measure before claiming a performance effect. |
| tests | Added C3 unit uses number 121; a new string-duration message unit assertion is absent | src/contract.test.ts:53 | low | unverified | Student check pending. Codex ran the actual form with text 121 successfully; student must inspect the test and browser evidence. |

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

The README/deck prompt was executed exactly as written in this session, followed by the real file list and test command. This is task design only; no background agent ran.

```text
Draft a bounded background-agent task for a 121-minute validation test. Use an isolated feature branch and fictional test data only. Allow only repository inspection, focused edits and local tests. Return a diff, test output and a reviewable PR description. Require human approval before merge; do not deploy.
Project files: week-13/app/src/contract.test.ts; week-13/app/src/checkAvailability.ts; week-13/app/src/validation.ts; week-13/app/src/booking.ts; week-13/app/src/bookingRules.ts; week-13/app/src/sampleData.ts; week-13/app/src/App.tsx; week-13/app/package.json; week-13/app/AGENTS.md.
Test command: cd week-13/app && npm test.
Issue: #20. Plan only; do not run a background agent.
```

The answer, unedited:

```text
Create an isolated branch fix/agent-121-test from the author's feature branch containing the proposed message. Read AGENTS.md and inspect the validator, feedback function, fixture and existing tests. Edit only week-13/app/src/contract.test.ts. Add a C3 regression using fictional Room A-101, B1 10:00–11:00, B2 14:00–15:00 and now 09:00. Assert that 11:30 plus 121 minutes remains too_long, is unavailable and names both 121 and the 120-minute limit with a next action. Confirm that 120 minutes remains available and inputs are unchanged.

Allow repository inspection, a focused test-file edit, npm test, npm run typecheck, npm run lint, npm run build and git diff --check. Limit runtime to 10 minutes in an isolated local checkout, without network or production access. Do not read secrets, add dependencies, change booking rules, deploy, push directly to main or week-13, or merge. Stop on unexpected files or failures and report the blocker. Return the branch name, focused diff, exact test logs and a reviewable PR description. Scaenly and an independent classmate must inspect the result; human approval is required before any merge. Roll back by discarding the isolated branch; if already merged, the author prepares a revert PR for independent review.
```

### 9.2 My background-agent task

AI-assisted draft for the student's review; no claim of personal rewriting or running an agent is made.

| | |
| --- | --- |
| Goal (the issue) | #20: pin C3 reason, false availability, 121, limit 120 and next action; retain C2 and B1/B2 |
| Allowed files | Edit week-13/app/src/contract.test.ts only; read AGENTS.md, checkAvailability.ts, validation.ts, booking.ts, bookingRules.ts, sampleData.ts, App.tsx and package.json |
| Allowed commands | git status; git show; git diff; git diff --check; rg; npm test; npm run typecheck; npm run lint; npm run build, from app/ where appropriate |
| Runtime limit | 10 minutes; stop and report a blocker if exceeded |
| Sandbox | Isolated local checkout and branch fix/agent-121-test from the author's feature; fictional fixtures only; dependencies preinstalled; no network |
| Forbidden | Secrets, .env, tokens, production access, deployment, new dependencies, booking-rule edits, direct pushes or merges into main or week-13 |
| Must return | Branch name, focused diff, exact test logs and a reviewable pull request description; draft PR only after author checks the artifacts |
| Human approval | Scaenly reads the diff and tests; an independent classmate approves before the author may merge; nobody self-approves |
| Rollback | Discard the isolated branch before merge; after merge, prepare an author-owned revert PR for independent review |

### 9.3 The merge gate

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | yes | #19 and #20 are linked in PR #21 with acceptance criteria |
| Diff is focused; no secrets or unrelated changes | yes | fix.diff: two app files, one message line and two tests; no dependency/rule/fixture edit; no secret in added lines |
| Required tests pass and evidence is visible | yes | Feature: 68/68 tests, C1–C7 before/after, typecheck/lint/build exit 0; logs and screenshots in evidence/ |
| Reviewer questions are answered | yes | Two questions answered on PR #21; reviewer stated no further comments |
| Human reviewer approves before merge | yes | alihnwx approved exact head d213038 twice on GitHub |

**Decision:** MERGED

| | |
| --- | --- |
| Merge commit (if merged) | 7914ff9a5ca5a5905ed4285e5877dc5f54391587 |
| Blocker and next step (if NO MERGE) | No feature merge blocker; reciprocal review and personal finding checks remain pending. |

`git log --oneline --graph -n 12` on week-13 after the merge:

```text
*   7914ff9 Merge pull request #21: duration feedback
|\  
| * d213038 Explain entered duration, 120-minute limit and next action (#19)
| * 92abedb Pin C3 feedback and the C2 duration boundary (#20)
* | 94823e2 Declare exact checker results and preserve pending human fields
* | a3f43cd Document NO MERGE gates, pending human review and student reflection
* | ff141e6 Record C1-C7 evidence, regression red/green and bounded AI review (#19, #20)
|/  
* cf6829e week-13: baseline with README and .gitignore
* c47b254 initial setup: add README with student info and gitignore
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | #19 and #20 |
| Branch | fix/duration-feedback from week-13 |
| Commit IDs | 92abedb (#20), d213038 (#19); baseline cf6829e |
| Pull request | https://github.com/Scaenly/software-engineering-practice/pull/21 |
| Reviewer | alihnwx |
| Test result | 7/7 C-cases PASS on feature; 68/68 suite PASS; baseline 66/66; intentional C3 red proved the regression test |
| Final merge status | MERGED — PR #21 merged after approval; issues #19 and #20 closed |

### 9.5 Checks I am keeping as FAIL or ERROR

Reciprocal review has not been supplied. The student ID is blank in this public draft.

| Check | Why it stays |
| --- | --- |
| L1 | The classmate whose PR the student reviews has not been identified. |
| L8 | No reciprocal review evidence has been supplied. |

Declaration validator limitations: student ID and reviewed PR remain missing. The student's own code inspection and AI-finding classifications are still pending.

## 10. Reflection

Student text, supplied in chat and copied verbatim:

В этой работе я понял, что даже небольшое изменение сообщения требует проверки. Для случая C3 нужно объяснить, что пользователь указал 121 минуту при максимуме 120, и предложить уменьшить длительность. При этом код причины too_long должен остаться прежним. Особенно важно проверить C2: запрос ровно на 120 минут должен оставаться допустимым. Это помогло мне понять, зачем сравнивать результаты до и после изменения, даже если правка кажется простой. Ревью одногруппника пока не было, поэтому я не могу сказать, какие ошибки мы нашли вместе. После ревью нужно ответить на замечания и получить одобрение перед слиянием. Для меня главный вывод — готовность изменения подтверждается проверками и отзывом другого человека.
