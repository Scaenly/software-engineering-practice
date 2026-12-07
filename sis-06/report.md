# SIS #06 — Report

**Name:** Yerassyl Arystanbek
**Student ID:** 24B030280
**Group:** 16:00-17:00
**Date:** 2026-12-07

**TECHNICAL DRAFT — prepared by Codex.** The student supplied the reflection and identity. The student supplied the code demonstration and low-code table screenshots on 2026-12-07. Independent full-suite checks and personal judgement remain pending. Criteria, threat analysis and provisional decisions are AI-assisted drafts explicitly attributed to Codex. Automated results are identified as assistant-executed. This document must not be submitted as the student’s completed work.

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
| Environment (OS, browser, editor, runtime versions) | Linux; cloud Chrome could not reach local app, Sheets browser required login; Codex file editor; Node.js v24.22.3; Python 3.12.16. Student VS Code/local-server demonstration is evidenced by the screenshots supplied on 2026-12-07; student runtime/browser versions were not supplied. |

GitHub empty-source commit: `bc107475f306acaab656082fded99314a5b5f690`. GitHub pre-implementation test-specification commit: `1a0ead7c1c031e66ff36852b10acb43d1b032778`. These preserve the original local sequence. Local preparation hashes remain in diagnostic provenance below. All GitHub commits are created through the connected account, with AI authorship disclosed.

## 2. Task 1 — baseline and requirements



### 2.1 User, problem, feature and scope

The proposed user is a volunteer managing a fictional collection of stationery for a small student event. The volunteer needs to check whether a requested quantity can be supplied from a stock quantity already known to them. Repeating mental calculations can lead to inconsistent answers, especially when a quantity is missing or someone types a decimal value. This feature gives the same short answer each time for the same inputs.

The application accepts three inputs: stock quantity, requested quantity, and source status. A valid stock quantity is a whole number from zero to nine hundred and ninety-nine. A request is a whole number from one to ninety-nine. Source status is exactly READY or ERROR. The application validates all inputs before calculating availability. It displays a fixed status and a readable message. When source status is ERROR, it displays failure feedback rather than claiming that stock is available.

The scope is one offline check. It does not reserve stock, save transactions, identify students, process payments, or connect to a warehouse. All quantities are fictional. The source status is explicitly supplied for this demonstration. Code and spreadsheet versions use identical typed inputs, validation order, comparison rules, and messages. This description and implementation are a Codex technical proposal, awaiting the student's requirements and inspection.

### 2.2 Acceptance criteria

These are AI-assisted proposed criteria aligned with the existing frozen contract. The student has requested completion of the draft but has not yet independently inspected or rewritten these criteria. They are not represented as unaided student judgement.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | stock=10, requested=3 and source=READY produce AVAILABLE and Enough stock. | normal | Run T1 against JS and native formulas. |
| AC2 | stock=0, requested=1 gives INSUFFICIENT; stock=999, requested=99 gives AVAILABLE. | normal | Run T2 and T3 and inspect both exact messages. |
| AC3 | Missing, nonnumeric, fractional, boolean, nonfinite or out-of-range quantities, and unknown source values, produce INVALID without changing stock. | invalid input | Run T4–T6 and T9–T12 plus the security probes. |
| AC4 | Valid quantities with source=ERROR produce ERROR and Stock source unavailable. Try again. | failure | Run T8 using the explicit local enum input. No live outage is claimed. |
| AC5 | Repeating the same check produces the same answer and keeps quantities unchanged. | normal | T7 runs twice in code and twice after restore in the native sheet. |
| AC6 | Editing a code-form input clears the old result; submitting the new values recalculates it. | normal | UI1/UI2 instrumented DOM regression. The sheet recalculates automatically when inputs change. |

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

The student supplied [evidence/code-demo.png](evidence/code-demo.png) on 2026-12-07. It shows stock=10, requested=3, source=READY and the actual AVAILABLE: Enough stock. result. [evidence/lowcode-demo.png](evidence/lowcode-demo.png) also shows VS Code with the local server requests. These demonstrate a manual normal-case run; they do not establish that the student repeated every shared case or verified all findings.

The images are copied byte-for-byte from the supplied attachments. Provenance, dimensions and SHA-256 values are in evidence/screenshots.json. The assistant's optional automated browser suite still could not run in its environment. evidence/code-tests.txt remains assistant-executed module output. The reflection in §10 is retained verbatim from 2026-12-06 and describes the student's state before this later demonstration.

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
| Browser sign-in was required for the Google Sheets interface. | Verify formulas and results through the connected account; render the native export for a supplementary preview. The student supplied evidence/lowcode-demo.png on 2026-12-07, showing a saved table capture in VS Code; its right side is cropped. |
| Spreadsheet formulas are less convenient to diff than JavaScript. | Store the live formula strings as JSON alongside the export. |

### 4.4 Incomplete, mocked or simulated

The stock input and source enum are fictional fixtures. There is no warehouse integration, real outage, reservation or persistence. The status and message are calculated by actual Google Sheets formulas; outputs were not typed in as expected results. `evidence/native-export-preview.png` is a supplementary render of the exported workbook, NOT a Google Sheets UI screenshot. The student supplied [evidence/lowcode-demo.png](evidence/lowcode-demo.png) on 2026-12-07. This is a screenshot of VS Code displaying the saved table capture, with T1–T12 inputs, validation values and visible statuses. The right-hand Feedback column is outside the captured view. The image is preserved as supplied and is not represented as an uncropped live Google Sheets interface or as proof of an independent full-suite execution.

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

**What I changed, and why:** Codex added stale-result invalidation and separated the input and submit handlers into named functions, making their event wiring directly inspectable by the regression harness. This cumulative baseline-to-final diff contains the actual implementation, including the follow-up refactor. Earlier additive diff evidence remains in Git history.

The diff (`git diff 313d0fc -- sis-06/code/app.js`):

```diff
diff --git a/sis-06/code/app.js b/sis-06/code/app.js
index 968f558..233f145 100644
--- a/sis-06/code/app.js
+++ b/sis-06/code/app.js
@@ -3,7 +3,11 @@ import { present, render } from './output.js';
 
 const form = document.querySelector('form');
 const result = document.querySelector('#result');
-form.addEventListener('submit', (event) => {
+export function clearStaleResult() {
+  result.textContent = 'Inputs changed. Check stock again.';
+}
+
+export function checkForm(event) {
   event.preventDefault();
   const readNumber = (name) => {
     const value = form.elements[name].value;
@@ -14,4 +18,7 @@ form.addEventListener('submit', (event) => {
     requested: readNumber('requested'),
     source: form.elements.source.value,
   })));
-});
+}
+
+form.addEventListener('input', clearStaleResult);
+form.addEventListener('submit', checkForm);
```

The re-test (exact output of the relevant harness checks):

```text
UI1 PASS editing inputs clears the old availability result.
UI2 PASS request 100 is rejected on the next submission.
```

The named event-handler assertions also pass in the final ui_regression.mjs run.

### 6.4 The second fix

**Finding:** #2

**What I changed, and why:** Codex now validates the status type before checking the message map and returns a safe explicit ERROR object. The follow-up reproduced present(Object.create(null)) throwing TypeError in the earlier own-property-only fix. The final version avoids implicit object coercion and handles unknown, inherited and non-string statuses. This is an internal presentation boundary, not a claimed ordinary-user exploit.

The diff (`git diff 313d0fc -- sis-06/code/output.js`):

```diff
diff --git a/sis-06/code/output.js b/sis-06/code/output.js
index f1d6dee..6b105fc 100644
--- a/sis-06/code/output.js
+++ b/sis-06/code/output.js
@@ -6,7 +6,9 @@ const messages = Object.freeze({
 });
 
 export function present(status) {
-  return { status, message: messages[status] };
+  const safeStatus = typeof status === 'string' && Object.hasOwn(messages, status)
+    ? status : 'ERROR';
+  return { status: safeStatus, message: messages[safeStatus] };
 }
 
 export function render(element, result) {
```

The re-test (exact recorded output):

```text
UI1 PASS editing inputs clears the old availability result.
UI2 PASS request 100 is rejected on the next submission.
OUT1 PASS unknown, inherited and non-string statuses receive explicit failure feedback without coercion.
```

The full shared suite was rerun: evidence/code-tests.txt. No deleted lines or output were invented; both cumulative diffs come directly from Git against the preserved prototype.

## 7. Task 6 — security assessment



### 7.1 Threat model

AI-assisted threat model for student review. The student's reflection explicitly says they have not independently verified this assessment.

| Element | For this application |
| --- | --- |
| Assets | Correct fictional availability decisions, unchanged entered quantities, source integrity and spreadsheet formula integrity. No real stock, credentials or student records are application assets. |
| Trust boundaries | Browser form strings enter numeric validation; editable sheet inputs enter formulas; repository and document text enter a write-capable development assistant as untrusted data. |
| Attack surfaces | Quantity inputs, source-status inputs, accidental direct formula edits, modified local JavaScript and untrusted instructions in files read by the development agent. |
| Likely misuse | Entering malformed quantities, overwriting formulas, presenting a stale answer after an edit, treating a check as a real reservation, or using repository text to trick the assistant into unauthorized actions. |

### 7.2 Inspection

Codex inspection evidence, awaiting student inspection and judgement.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | Numeric types, whole values, ranges, source enum, missing inputs and presenter fallback. | ok | code/validation.js, code/output.js, T4–T6, T9–T12 and security-checks.txt. |
| Injection or XSS | JS dangerous sinks and literal output assignment; hostile runtime values. | ok | security-checks.txt. No dangerous sink found in this scope; full browser XSS test NOT RUN. |
| Permissions | No backend, login, persistent storage or runtime model tools. Formula cells remain owner-editable; a warning-only protected range now prompts before edits. | issue | code/app.js; evidence/lowcode-protection.json records warningOnly=true on F6:H17. This warns but still lets the owner overwrite formulas. |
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

The original build phases were not timed consistently and are not reconstructed. The table below is a separately measured **assistant follow-up revision cycle** after the user requested removal of FAIL items. It covers runtime setup checks, applying source/handler changes or a native formula-edit warning, diagnostic verification and the follow-up test attempts. It is not the student's effort or a measurement of building both versions from nothing.

Exact timestamps and elapsed seconds are in evidence/followup-timing.json. Whole minutes are rounded UP per phase, so sub-minute phases appear as 1. Those rounded cells must not be interpreted as a precise total of active effort. Design/reasoning before the timers and later report editing are excluded. The code browser test attempt failed to launch and is not represented as a passed run.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 1 | 1 |
| Implementation | 1 | 1 |
| Debugging | 1 | 1 |
| Testing | 2 | 1 |

This follow-up comparison cannot establish which approach took less time for the original build. That remains a limitation, even though the table contains real measurements.

### 8.2 Comparison matrix

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 12/12 assistant-executed module cases | 12/12 assistant-observed live formula cases | §5 and both result JSON files. Student verdicts pending. |
| Customization | Separate validation, logic, output and UI modules. | Validation, status and feedback occupy F:H. | code/validation.js, logic.js, output.js; lowcode/native-formulas.json. |
| Maintainability | Source fixes have text diffs and regression scripts. | Formula text export helps inspect changes; messages repeat in nested expressions. | evidence/fix-1.diff, fix-2.diff; lowcode/native-formulas.json. |
| Security controls | Typed validation and literal textContent output; no network APIs. | Owner-only live access; a warning-only range prompts before formula edits but allows owner override. | security-checks.txt, lowcode-permissions.json and stock-check.xlsx. |
| Portability / versioning | Standard browser modules and Node tests; no package install. | Native XLSX export plus formula JSON; import may change locale separators. | code/README.md; lowcode/README.md. |
| Cost | No paid service or third-party runtime package used. | Ordinary free Google account formulas; no paid builder feature used. | code/package.json and lowcode/README.md. |

### 8.3 My selection

**Selected:** code-based

This is Codex's provisional engineering recommendation, not the student's final personal selection. Both implementations match all twelve contract cases, so pass count does not distinguish them. For this small feature, separate validation, logic and output modules make the rules and cumulative fixes easier to inspect in Git. The JavaScript version also has repeatable regression checks for stale feedback and malformed internal statuses. The spreadsheet is useful for seeing inputs beside results, but owner edits can still overwrite formulas despite the new warning. The student's own selection remains pending independent checks, as their reflection states.

## 9. Task 8 — final engineering decision



### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | Codex reproduced stale UI feedback, incomplete unknown-status presentation and missing app-event coverage. Student labels are pending. |
| Fixes | Input edits clear the old result; presenter checks own properties; a regression harness covers these behaviours. Two separate fix commits and diffs are included. |
| Remaining limitations | The supplied screenshots show a manual code normal-case demonstration and a low-code table capture. Independent full-suite student checks remain pending; the low-code Feedback column is cropped from the screenshot. The student supplied reflection/identity; technical judgement drafts are attributed to Codex. Original build timings are unknown; a separate follow-up cycle was measured. Two actual user/AI exchanges are disclosed. |
| Residual security risks | No authentication or server-side authority for a real inventory system; spreadsheet formulas can be overwritten by their owner; development runtimes are outside the zero-package claim. No real inventory service was tested. |

### 9.2 Release decision

**Decision:** Not ready

This is Codex's conservative provisional release recommendation. The selected code passes the twelve shared module cases and the instrumented regression checks, and the student has now supplied a manual normal-case screenshot. However, the full independent student suite and confirmation of the findings remain unverified. This provisional decision is retained pending that inspection; a clean structural checker does not replace it. No production inventory use, deployment or real reservations are proposed.

## 10. Reflection

В этой работе ИИ помог мне разобраться, как сравнивать кодовую и low-code версии одного приложения. Сначала я думал, что достаточно получить одинаковый результат на обычном примере. Теперь я понимаю, что обе версии должны одинаково обрабатывать неправильный ввод, граничные значения и ошибки.
Сам я пока не запускал приложения и не повторял тесты T1–T8, поэтому не могу считать результаты ИИ своей самостоятельной проверкой. Также я пока не подтвердил замечания из автоматического обзора. Чтобы сделать это, нужно открыть указанный файл, воспроизвести проблему и после исправления повторить соответствующий тест. Утверждать, что какое-то предложение ИИ было неправильным, без такой проверки тоже было бы нечестно.
При сравнении подходов мне стала понятнее разница между удобством настройки и контролем над поведением приложения. В таблице проще увидеть данные и формулы, а в коде легче разделить проверку ввода, основные правила и вывод результата. При этом наличие работающего примера ещё не доказывает, что вся функция работает правильно.
Следующим шагом я хочу самостоятельно пройти восемь тестов в обеих версиях, сохранить реальные результаты и проверить, совпадают ли они с отчётом. После этого я смогу обоснованно выбрать подход для этой функции.

**Next improvement:** Самостоятельно пройти восемь тестов в обеих версиях, сохранить реальные результаты и проверить, совпадают ли они с отчётом.

## 11. AI evidence appendix



### 11.1 Exchange 1

This is the first real user/assistant exchange in the current task.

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

This is the second actual user/assistant exchange: the user requested removal of FAIL items, then supplied their own reflection and authorized exact identity fields. No separate review request is fabricated.

| | |
| --- | --- |
| Tool and date | ChatGPT Work / Codex, 2026-12-06. |
| Exact model | not displayed |
| Prompt (summary) | User: fail убратть надо. Then the user supplied the Russian reflection verbatim and Yerassyl Arystanbek, 24B030280, group 16:00-17:00, with permission to fill the public declaration. |
| Output I used | Codex updated cumulative fix diffs, hardened status type handling, added named handlers and regression checks, drafted criteria/threat analysis/provisional decisions, measured a separate follow-up cycle, added a formula-edit warning and retained the student reflection verbatim. |
| Problems I found in it | Codex reproduced a TypeError for a non-string presenter status after the earlier fix. Actual browser checks could not run: no installed browser executable, and the official download returned HTTP 403. UI screenshots remain absent. |
| Changes I made | Codex applied the status-type guard and named-handler refactor, reran module/harness/native formula checks, filled the authorized identity and included the actual student-authored reflection. No independent student run is claimed. |
| Verification sources | Actual source, Git cumulative diffs, ui_regression.mjs output, native follow-up result JSON, protection receipt, timing JSON, the user's messages and the unchanged assignment checker/validator. |

### 11.3 Checks I am keeping as FAIL or ERROR

Actual checker after adding the two student-supplied images: 22 PASS, 0 FAIL, 0 ERROR. The original checker and validator are unchanged. A structural PASS does not certify independent student authorship or execution of every test. The screenshot scope limitations are stated in §3.3 and §4.4.

| Check | Why it stays |
| --- | --- |
| none | No checker FAIL or ERROR is retained. |

Evidence update, 2026-12-07: the student sent the two screenshots with «вот добавил». Codex inspected them, copied them without editing, documented their limited scope, and reran the supplied checks. No full student test run, changed reflection, newly measured build time or new student release approval is inferred from these images.
