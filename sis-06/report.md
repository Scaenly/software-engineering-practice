# SIS #06 — Report

**Name:**
**Group:**
**Date:** 2026-12-06

**TECHNICAL DRAFT — prepared by Codex.** Student-authored requirements and judgements, independent checks, screenshots and reflection remain pending. Automated results are identified as assistant-executed. This document must not be submitted as the student’s completed work.

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | Fictional Stock Check: checks whether a request fits a supplied fictional stock quantity. |
| The feature (one line) | Validate a stock check and return status and feedback without changing quantities. |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | JavaScript ES modules, HTML/CSS; no framework or third-party packages. |
| Low-code platform and plan | Google Sheets; ordinary free-account formulas, no paid features used. Account subscription tier not inspected. |
| Assistant (tool) | ChatGPT Work / Codex |
| Exact model (with its version, or `not displayed`) | not displayed |
| Environment (OS, browser, editor, runtime versions) | Linux; cloud Chrome could not reach local app, Sheets browser required login; Codex file editor; Node.js v24.22.3; Python 3.12.16. Student VS Code run is pending. |

GitHub empty-source commit: `bc107475f306acaab656082fded99314a5b5f690`. GitHub pre-implementation test-specification commit: `1a0ead7c1c031e66ff36852b10acb43d1b032778`. These preserve the original local sequence. Local preparation hashes remain in diagnostic provenance below. All GitHub commits are created through the connected account, with AI authorship disclosed.

## 2. Task 1 — baseline and requirements



### 2.1 User, problem, feature and scope

The proposed user is a volunteer managing a fictional collection of stationery for a small student event. The volunteer needs to check whether a requested quantity can be supplied from a stock quantity already known to them. Repeating mental calculations can lead to inconsistent answers, especially when a quantity is missing or someone types a decimal value. This feature gives the same short answer each time for the same inputs.

The application accepts three inputs: stock quantity, requested quantity, and source status. A valid stock quantity is a whole number from zero to nine hundred and ninety-nine. A request is a whole number from one to ninety-nine. Source status is exactly READY or ERROR. The application validates all inputs before calculating availability. It displays a fixed status and a readable message. When source status is ERROR, it displays failure feedback rather than claiming that stock is available.

The scope is one offline check. It does not reserve stock, save transactions, identify students, process payments, or connect to a warehouse. All quantities are fictional. The source status is explicitly supplied for this demonstration. Code and spreadsheet versions use identical typed inputs, validation order, comparison rules, and messages. This description and implementation are a Codex technical proposal, awaiting the student's requirements and inspection.

### 2.2 Acceptance criteria

The assignment reserves these criteria for the student. No student-authored criteria have been supplied yet. The technical proposal in §2.3 must be reviewed against 4–6 criteria written by the student, including invalid input and failure handling.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | | | |
| AC2 | | | |
| AC3 | | | |
| AC4 | | | |

### 2.3 Feature contract

Codex technical contract, committed before implementation. Student approval is pending.

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | stock: numeric whole value 0–999; requested: numeric whole value 1–99; source: exact string READY or ERROR. Numeric text, booleans, fractions, nonfinite and missing values are invalid at the typed contract boundary. The browser converts its numeric controls to numbers. |
| Outputs | Object / cells containing a status and its exact message: AVAILABLE / Enough stock.; INSUFFICIENT / Not enough stock.; INVALID / Enter stock 0-999, request 1-99 and source READY or ERROR.; ERROR / Stock source unavailable. Try again. |
| Rules | Validate first. Invalid input returns INVALID. Otherwise ERROR source returns ERROR. Otherwise stock >= requested returns AVAILABLE; a smaller stock returns INSUFFICIENT. No mutation, reservation or persistence. |
| Error feedback | Every invalid input has the same explicit INVALID message. Source ERROR has the explicit ERROR message. ERROR is a local enum input, not evidence of a real network outage. |

| # | Input | Expected result |
| --- | --- | --- |
| 1 | stock=10, requested=3, source=READY | AVAILABLE; Enough stock. |
| 2 | stock=0, requested=1, source=READY | INSUFFICIENT; Not enough stock. |
| 3 | stock=10, requested=3, source=ERROR | ERROR; Stock source unavailable. Try again. |
| 4 | stock missing, requested=3, source=READY | INVALID; Enter stock 0-999, request 1-99 and source READY or ERROR. |

## 3. Task 2 — code-based implementation



### 3.1 Structure

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | code/validation.js | Checks object shape, numeric type, whole values, ranges and source enum. |
| Core logic | code/logic.js | Applies validation, failure and stock comparison in that order. |
| User-facing output | code/output.js | Maps status to message and assigns textContent; unknown statuses receive safe failure feedback. |

`code/app.js` connects the numeric controls to these modules. The first fix clears the old result when an input changes.

### 3.2 Build and run

Run from `sis-06/code/`:

```text
node ../tests/run_feature_tests.mjs
python -m http.server 8766 --bind 127.0.0.1
```

Open http://127.0.0.1:8766/ locally. No npm install is needed.

### 3.3 Demonstration

The required evidence/code-....png screenshot is pending. The application source and real Node output are provided; no browser screenshot is fabricated. The remote cloud browser could not connect to the local static server. `evidence/code-tests.txt` is the exact final module-test output, not a screenshot or a student run.

### 3.4 AI prompts, edits and my own decisions

All rows below describe Codex's actions. They are not claimed as the student's own decisions.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | The user supplied the SIS 06 assignment and archive in this chat. | Implement one feature twice and disclose AI use. |
| 2 | decision | Codex proposed a new fictional stock check with Google Sheets formulas. Student approval is pending. | This is separate from the Practice 12 room availability feature and needs no paid plan. |
| 3 | edit | Codex added stale-result invalidation after the read-only inspection. | An old AVAILABLE answer remained visible after request changed to 100. |
| 4 | edit | Codex added an own-property check in output.js. | Unknown and inherited status names did not receive a complete error message. |

## 4. Task 3 — low-code implementation



### 4.1 Platform

| | |
| --- | --- |
| Platform | Google Sheets |
| Plan (`free` and its name) | Free Google account features only; no paid feature or add-on. Account subscription tier was not inspected. |
| Built-in AI used? (`no` / `yes`: what it generated) | no; Codex prepared the formulas externally and disclosed that assistance. |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | stock-check.xlsx, native-formulas.json, README.md |

[Live workbook](https://docs.google.com/spreadsheets/d/1JMIycrKcQtrCaE0J0uE1PIZXLYx_wwq68fxwOZMfvOc/edit). Owner-only access was verified. The export in this repository lets the grader inspect it without making the live workbook public.

### 4.2 Configuration

| Part | How I configured it |
| --- | --- |
| Inputs | In Stock Check rows 6–17, C is numeric stock, D numeric requested quantity, E the READY/ERROR source dropdown. These are fictional editable inputs. |
| Rules | F uses COUNT, INT, bounds and EXACT to validate. G applies invalid, ERROR source, then stock >= requested. |
| Outputs | G contains the status; H maps that status to the exact contract message. |
| Sample data | tests/cases.json was copied into B6:E17. Missing stock remains an empty cell. |
| Expressions | lowcode/native-formulas.json is a live formula read. The ru_RU locale uses semicolons. The exported workbook also contains formulas. |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| Formula cells can be edited by the owner. | Keep a versioned XLSX export and inspect formulas; protection against accidental edits is a next step for student consideration. |
| Live workbook is private. | Include its native XLSX export and actual result reads in the repository. |
| Browser sign-in was required for the Google Sheets interface. | Verify formulas and results through the connected account; render the native export for a supplementary preview. A genuine UI screenshot remains pending. |
| Spreadsheet formulas are less convenient to diff than JavaScript. | Store the live formula strings as JSON alongside the export. |

### 4.4 Incomplete, mocked or simulated

The stock input and source enum are fictional fixtures. There is no warehouse integration, real outage, reservation or persistence. The status and message are calculated by actual Google Sheets formulas; outputs were not typed in as expected results. `evidence/native-export-preview.png` is a supplementary render of the exported workbook, NOT a Google Sheets UI screenshot. Required evidence/lowcode-....png remains pending. The student has not independently repeated these runs.

## 5. Task 4 — common test suite

T1–T12 were written in `tests/cases.json` and committed at local `2edd5da` BEFORE either implementation existed. The PASS labels below are Codex's comparisons of actual module outputs and live formula outputs with the committed expected values. They are not student-authored verdicts; personal inspection and verdicts remain pending.

T7 was executed twice in code with mutation assertions. Native recalculation changed request to 11, restored 3, then resubmitted 3. Both restored runs produced AVAILABLE. T8 exercises the real local ERROR branch using an explicit source-status input; no live service failure is claimed.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | stock=10, request=3, source=READY | AVAILABLE; Enough stock. | AVAILABLE; Enough stock. | PASS | AVAILABLE; Enough stock. | PASS |
| T2 | boundary | stock=0, request=1, source=READY | INSUFFICIENT; Not enough stock. | INSUFFICIENT; Not enough stock. | PASS | INSUFFICIENT; Not enough stock. | PASS |
| T3 | boundary | stock=999, request=99, source=READY | AVAILABLE; Enough stock. | AVAILABLE; Enough stock. | PASS | AVAILABLE; Enough stock. | PASS |
| T4 | boundary | stock=10, request=0, source=READY | INVALID; Enter stock 0-999, request 1-99 and source READY or ERROR. | INVALID; Enter stock 0-999, request 1-99 and source READY or ERROR. | PASS | INVALID; Enter stock 0-999, request 1-99 and source READY or ERROR. | PASS |
| T5 | boundary | stock=10, request=100, source=READY | INVALID; Enter stock 0-999, request 1-99 and source READY or ERROR. | INVALID; Enter stock 0-999, request 1-99 and source READY or ERROR. | PASS | INVALID; Enter stock 0-999, request 1-99 and source READY or ERROR. | PASS |
| T6 | invalid | stock=10, request=2.5, source=READY | INVALID; Enter stock 0-999, request 1-99 and source READY or ERROR. | INVALID; Enter stock 0-999, request 1-99 and source READY or ERROR. | PASS | INVALID; Enter stock 0-999, request 1-99 and source READY or ERROR. | PASS |
| T7 | repeated | stock=10, request=3, source=READY | AVAILABLE; Enough stock. | AVAILABLE; Enough stock. | PASS | AVAILABLE; Enough stock. | PASS |
| T8 | error | stock=10, request=3, source=ERROR | ERROR; Stock source unavailable. Try again. | ERROR; Stock source unavailable. Try again. | PASS | ERROR; Stock source unavailable. Try again. | PASS |
| T9 | invalid | stock=None, request=3, source=READY | INVALID; Enter stock 0-999, request 1-99 and source READY or ERROR. | INVALID; Enter stock 0-999, request 1-99 and source READY or ERROR. | PASS | INVALID; Enter stock 0-999, request 1-99 and source READY or ERROR. | PASS |
| T10 | boundary | stock=-1, request=3, source=READY | INVALID; Enter stock 0-999, request 1-99 and source READY or ERROR. | INVALID; Enter stock 0-999, request 1-99 and source READY or ERROR. | PASS | INVALID; Enter stock 0-999, request 1-99 and source READY or ERROR. | PASS |
| T11 | boundary | stock=1000, request=3, source=READY | INVALID; Enter stock 0-999, request 1-99 and source READY or ERROR. | INVALID; Enter stock 0-999, request 1-99 and source READY or ERROR. | PASS | INVALID; Enter stock 0-999, request 1-99 and source READY or ERROR. | PASS |
| T12 | invalid | stock=<script>alert(1)</script>, request=3, source=READY | INVALID; Enter stock 0-999, request 1-99 and source READY or ERROR. | INVALID; Enter stock 0-999, request 1-99 and source READY or ERROR. | PASS | INVALID; Enter stock 0-999, request 1-99 and source READY or ERROR. | PASS |

Raw evidence: evidence/code-results.json, evidence/code-tests.txt, evidence/lowcode-native-results.json and evidence/lowcode-repeat-results.json. No SIMULATED or NOT RUN case is counted as PASS. UI/browser testing is a separate limitation and is not claimed by these module/formula runs.

## 6. Task 5 — agentic code review



### 6.1 The review

The student has not supplied a personally written review prompt. This section records an assistant-initiated self-review of `313d0fc`, not a separate student/AI exchange or an independent reviewer. Codex read the modules and ran an instrumented DOM harness. `git status --porcelain -- sis-06/code` was empty before and after that phase. Global status retained the same unrelated timing/export work; no source was edited during review. Fixes were applied afterwards.

The assistant's own review brief, not a student-authored prompt:

```text
Review the current stock-check code read-only. Do not modify files. Inspect correctness, security, maintainability, testing and failure handling. Investigate actual source and runtime behaviour; distinguish reproduced issues from unverified concerns. Do not manufacture defects to obtain two fixes.
```

The assistant's review answer:

```text
1. Correctness: app.js does not clear the previous result on input edits. The instrumented DOM harness submitted stock=10/requested=3, then changed requested to 100. The displayed text remained AVAILABLE: Enough stock. This is stale feedback between submissions, not an incorrect decide() result.
2. Failure handling: output.js present('unknown') returns a status with no message. present('toString') can also read an inherited Object property. Current decide() returns only known statuses, so this is an internal presentation-boundary defect, not a demonstrated ordinary-user exploit.
3. Security: the suggestion that hostile text executes through innerHTML is unsupported. output.js assigns textContent and no innerHTML or eval was found in the JavaScript modules. A full browser XSS check has not been run.
4. Maintainability: output messages are duplicated in the contract, JavaScript and spreadsheet formulas. Future drift is plausible, but the current twelve cases show matching messages and no drift was reproduced.
5. Testing: the shared Node runner covers logic and output mapping but never imports app.js. It therefore cannot catch stale UI feedback. Add an instrumented DOM regression and distinguish it from a real browser test.
```

The source findings below are Codex's investigation labels. Student investigation and labels remain pending; do not represent this section as the student's independent checks.

### 6.2 The findings, investigated

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Stale status after edits | correctness | Read code/app.js and ran the instrumented DOM sequence. | confirmed | code/app.js originally registered only submit. Changing request 3 to 100 retained AVAILABLE. |
| 2 | Unknown/inherited presenter status has no safe complete message | failure handling | Ran present('unknown') and inspected the object lookup. | confirmed | code/output.js originally returned messages[status] without checking own properties. This is an internal boundary defect, currently unreachable through valid decide outputs. |
| 3 | Hostile input executes through innerHTML | security | Inspected code/output.js and searched four JS modules. | unsupported | code/output.js uses textContent. No innerHTML/eval path exists in these files. No browser exploit was claimed. |
| 4 | Future message drift across implementations | maintainability | Compared contract, code/output.js and native formula results. | plausible | Messages are duplicated, but all T1–T12 current messages match. Future edits remain unverified. |
| 5 | No app event-handler coverage in the shared runner | testing | Read tests/run_feature_tests.mjs. | confirmed | It imports code/logic.js and code/output.js, not code/app.js. Added tests/ui_regression.mjs after review. |

### 6.3 The first fix

**Finding:** #1

**What I changed, and why:** Codex added an input listener so editing quantities clears the old availability answer before the user submits again.

The diff (`git diff`):

```diff
diff --git a/sis-06/code/app.js b/sis-06/code/app.js
index 968f558..1744687 100644
--- a/sis-06/code/app.js
+++ b/sis-06/code/app.js
@@ -3,6 +3,9 @@ import { present, render } from './output.js';
 
 const form = document.querySelector('form');
 const result = document.querySelector('#result');
+form.addEventListener('input', () => {
+  result.textContent = 'Inputs changed. Check stock again.';
+});
 form.addEventListener('submit', (event) => {
   event.preventDefault();
   const readNumber = (name) => {
```

The re-test (exact recorded output from the instrumented DOM harness):

```text
UI1 PASS editing inputs clears the old availability result.
UI2 PASS request 100 is rejected on the next submission.
```

This is an additive diff. The supplied checker's is_diff function requires both an added and a deleted line, so it may not count this genuine fix. The checker is unchanged.

### 6.4 The second fix

**Finding:** #2

**What I changed, and why:** Codex checks own properties of the message map and maps unknown or inherited statuses to complete ERROR feedback instead of an undefined message.

The diff (`git diff`):

```diff
diff --git a/sis-06/code/output.js b/sis-06/code/output.js
index f1d6dee..1e52dc5 100644
--- a/sis-06/code/output.js
+++ b/sis-06/code/output.js
@@ -6,6 +6,7 @@ const messages = Object.freeze({
 });
 
 export function present(status) {
+  if (!Object.hasOwn(messages, status)) status = 'ERROR';
   return { status, message: messages[status] };
 }
```

The re-test (exact recorded output):

```text
UI1 PASS editing inputs clears the old availability result.
UI2 PASS request 100 is rejected on the next submission.
OUT1 PASS unknown and inherited status names receive explicit failure feedback.
```

The second fix is also additive. No deleted line was invented to satisfy the checker. The full common suite was rerun: evidence/code-tests.txt.

## 7. Task 6 — security assessment



### 7.1 Threat model

The student must write the application-specific threat model after inspecting the implementation. This table is intentionally incomplete rather than labelled as the student's own analysis.

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

Codex inspection evidence, awaiting student inspection and judgement.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | Numeric types, whole values, ranges, source enum, missing inputs and presenter fallback. | ok | code/validation.js, code/output.js, T4–T6, T9–T12 and security-checks.txt. |
| Injection or XSS | JS dangerous sinks and literal output assignment; hostile runtime values. | ok | security-checks.txt. No dangerous sink found in this scope; full browser XSS test NOT RUN. |
| Permissions | No backend, login, persistent storage or runtime model tools. Formula cells remain owner-editable. | issue | code/app.js; lowcode/stock-check.xlsx has no formula protection. An owner can overwrite formulas. |
| Public sharing | Read native Drive sharing metadata; inspect repository export scope. | ok | evidence/lowcode-permissions.json reports shared=false and one owner permission. Export contains fictional inputs. |
| Secrets | Read all newly authored source and configuration; inspect dependency declarations. | ok | No credentials are used. The assignment checker separately scans key-like strings in code/ and lowcode/. |

### 7.3 SAST, DAST and SCA

Codex explanations and execution evidence, not claimed as the student's wording.

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Inspect source before executing it to locate unsafe operations. | Read validation/output and scan four JavaScript modules for innerHTML, eval, fetch and XMLHttpRequest. | No listed dangerous sink or network API found; see security-checks.txt. This is a narrow inspection, not a complete scanner certification. |
| DAST | Execute the application with hostile inputs and observe actual behaviour. | Run actual local decision functions with script text, a 100000-character string, invalid numbers, booleans and malformed shapes. | 13 hostile/malformed inputs rejected. Literal-output harness passed; full browser UI test was NOT RUN. |
| SCA | Inspect external package dependencies and their vulnerability exposure. | Inspect code/package.json for dependencies and devDependencies. | Zero third-party app packages. No npm audit result is claimed. Browser, Node and Python platform risks are not eliminated. |

Exact output:

```text
DAST PASS 13 hostile or malformed inputs rejected by the actual local decision function.
Output harness PASS rendering writes literal textContent. Full browser XSS testing was NOT RUN.
SAST PASS no innerHTML, eval, fetch or XMLHttpRequest in the four JS source modules.
SCA PASS package.json declares zero third-party runtime or development dependencies.
```

### 7.4 Agent tool permissions and prompt-injection exposure

Codex had workspace file and shell access and connected GitHub/Google Drive tools for this task. During the review phase it only read source and ran diagnostic code; fixes were separate later operations. The implemented application calls no model and sends no inventory input to an AI. Spreadsheet cells, repository text and imported documents can nevertheless contain hostile instructions for a development agent. Such text is untrusted task data and must not authorize commands, wider sharing, credential access or scans. The source ERROR input is data, not an instruction. Only the newly created local application and its own spreadsheet were tested. No university, classmate or platform infrastructure was scanned. Student assessment of these permissions is pending.

## 8. Task 7 — compare the approaches



### 8.1 Time, in minutes

Whole-minute per-phase measurements were not started consistently. Discovery happened before timing.json was created, and its two events do not isolate setup, implementation, debugging and testing. Student effort was not measured. These gaps are reported rather than reconstructed from the assignment's suggested hours.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | Not measured | Not measured |
| Implementation | Not measured | Not measured |
| Debugging | Not measured | Not measured |
| Testing | Not measured | Not measured |

### 8.2 Comparison matrix

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 12/12 assistant-executed module cases | 12/12 assistant-observed live formula cases | §5 and both result JSON files. Student verdicts pending. |
| Customization | Separate validation, logic, output and UI modules. | Validation, status and feedback occupy F:H. | code/validation.js, logic.js, output.js; lowcode/native-formulas.json. |
| Maintainability | Source fixes have text diffs and regression scripts. | Formula text export helps inspect changes; messages repeat in nested expressions. | evidence/fix-1.diff, fix-2.diff; lowcode/native-formulas.json. |
| Security controls | Typed validation and literal textContent output; no network APIs. | Owner-only live access; formula cells not protected against owner edits. | security-checks.txt, lowcode-permissions.json and stock-check.xlsx. |
| Portability / versioning | Standard browser modules and Node tests; no package install. | Native XLSX export plus formula JSON; import may change locale separators. | code/README.md; lowcode/README.md. |
| Cost | No paid service or third-party runtime package used. | Ordinary free Google account formulas; no paid builder feature used. | code/package.json and lowcode/README.md. |

### 8.3 My selection

**Selected:**

Pending the student's own choice and at least forty words of reasons based on the evidence above. No AI-generated choice is presented as a personal decision. The table allows comparison of identical outputs while keeping the UI screenshot, manual verification and time-measurement limitations visible.

## 9. Task 8 — final engineering decision



### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | Codex reproduced stale UI feedback, incomplete unknown-status presentation and missing app-event coverage. Student labels are pending. |
| Fixes | Input edits clear the old result; presenter checks own properties; a regression harness covers these behaviours. Two separate fix commits and diffs are included. |
| Remaining limitations | Missing genuine UI screenshots; student criteria, independent investigation, verdicts, threat model, selection, release decision and reflection. Per-phase minutes were not measured. Only one real student/AI exchange is available in this task. |
| Residual security risks | No authentication or server-side authority for a real inventory system; spreadsheet formulas can be overwritten by their owner; development runtimes are outside the zero-package claim. No real inventory service was tested. |

### 9.2 Release decision

**Decision:**

The student's release decision is pending. This PR is a technical draft and is not ready to submit as completed SIS work. Passing twelve module/formula cases does not fill the missing personal judgement, screenshots, review exchange or timing evidence. The student must choose one permitted decision and justify it using the actual results.

## 10. Reflection

The student must write 150–200 words without an assistant after independently checking the files and results. No reflection has been supplied or generated in the student's voice.

**Next improvement:**

## 11. AI evidence appendix



### 11.1 Exchange 1

This is the one real user/assistant exchange available in the current task.

| | |
| --- | --- |
| Tool and date | ChatGPT Work / Codex, 2026-12-06. |
| Exact model | not displayed |
| Prompt (summary) | User supplied SIS 06 Code vs Low-Code instructions, SIS_06.zip and SIS_06_Handout.docx. |
| Output I used | Codex prepared a technical stock-check proposal, twelve cases before implementation, JS modules, a native Google Sheet, exports, review evidence and test logs. Student acceptance is pending. |
| Problems I found in it | Codex reproduced stale output and incomplete unknown-status handling. Student has not claimed independent inspection. |
| Changes I made | Codex applied the two separate fixes and reran the common suite and regression harness. No changes are attributed to the student. |
| Verification sources | Original README and unchanged checkers; actual source; code-tests.txt, fix retests, security-checks.txt and native Google Sheets result reads. |

### 11.2 Exchange 2

A second real exchange is pending. The assistant's own read-only review in §6 is disclosed as self-review and is not fabricated as a student prompt. The student should send their own review request naming the five areas and prohibiting file modifications, inspect the returned findings, and record that actual exchange here.

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Actual checker: 12 PASS, 10 FAIL, 0 ERROR. All failures below remain declared.

| Check | Why it stays |
| --- | --- |
| E1 | Genuine code UI screenshot pending; remote browser could not reach the local app. |
| E2 | Genuine low-code UI screenshot pending; cloud browser required Google sign-in. Native export preview is not passed off as a screenshot. |
| L3 | Student-authored acceptance criteria pending. |
| L10 | Two genuine additive fixes have diffs and retests, but the unchanged checker requires both deleted and added lines. Both diffs add lines only. |
| L11 | Student-authored threat model pending. |
| L13 | Whole-minute per-phase measurements were not recorded. They are not reconstructed or invented. |
| L14 | Student selection and personal explanation pending. |
| L15 | Student release decision and justification pending. |
| L16 | Student reflection and next improvement pending; no AI-authored personal reflection. |
| L17 | Only one actual user/assistant exchange; a real student-written read-only review request is pending. |
