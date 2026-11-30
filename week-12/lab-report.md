# Week 12 — Lab report

**Name:** Yerassyl Arystanbek
**Group:** Monday 16:00–19:00
**Date:** 2026-11-30

Technical work and verification below are performed by Codex. The student supplied §10 verbatim and reported personal time as unmeasured. Personal app execution and file/claim review remain pending.

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | e62e4e3 |
| Code-based stack (language, framework, test runner) | TypeScript, React 18, Vite 7.3.7, Vitest 5.1.0 |
| Low-code builder | Google Sheets, ordinary free spreadsheet features; no purchase |
| Assistant (tool) | ChatGPT / Codex |
| Its exact model (with its version, or `not displayed`) | GPT-6 (system identity); exact deployed version not displayed |
| Where the code build ran (Bolt.new / my computer / Codespace) | Codex Linux workspace; browser QA through internal preview |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | Week 11 source 7769754, copied unchanged onto a branch from main |
| The availability function (file and name) | app/src/booking.ts: availabilityReason and canBook |
| The booking data the page holds now | Default: Demo Room, 09:00–10:00 and 12:00–13:00. Baseline screenshot uses ?test=1: one Test Booking 10:00–11:00, now 09:00. |
| The behaviour I expect, in one sentence | Reject invalid, past, long, blocked and overlapping slots; allow touching endpoints and leave bookings unchanged. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
npm warn Unknown env config "http-proxy". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.

> vite-react-typescript-starter@0.0.0 test
> vitest run


 RUN  v5.1.0 /workspace/scratch/d2e2b0447040/repo/week-12/app


 Test Files  2 passed (2)
      Tests  44 passed (44)
   Start at  18:02:34
   Duration  306ms (tests 42%, import 31%, transform 17%, worker 10%)


```

### 2.3 The baseline screenshot

evidence/baseline.png is an actual browser capture of unchanged Week 11 at ?test=1. The default 09:00–10:00 request is Unavailable because start equals now. Existing 44 tests passed; npm run build also succeeded. The baseline screenshot is before either implementation. The pre-existing midnight caption reads 00:00–00:00; Week 12 will show 24:00 explicitly.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

As a student, I want to enter a future start time and duration for fictional Room A-101, so that I can see whether the slot is available and understand the reason without changing the schedule.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | start and now HH:MM controls; start > now; past_time otherwise | B6 start and B9 now cells; same strict comparison and past_time |
| SC2 | Duration must be greater than zero and at most 120 minutes. | durationMinutes text input; whole minutes 1–120; invalid_time or too_long | B7 numeric input; integer validation in the formula; same codes |
| SC3 | Overlapping bookings are unavailable. | Pure booking.ts overlap predicate: start < end and end > start | Formula compares request to B1/B2 using strict inequalities |
| SC4 | Blocked room is unavailable. | roomBlocked yes/no select; room_blocked | B8 yes/no dropdown; room_blocked |
| SC5 | Display a clear decision without changing existing bookings. | isAvailable, reasonCode, message; readonly B1/B2 displayed | B12:B14 computed outputs; E7:G8 bookings read only by formulas |
| SC6 | Invalid input receives understandable feedback. | invalid_time with clear feedback; check does not depend on browser validation | Input validation formula and clear B14 message; invalid inputs never execute as HTML |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | input: HH:MM, 00:00–23:59 | Start time input | B6, plain-text HH:MM input |
| `durationMinutes` | input: whole minutes; validation returns a code for invalid values | Duration input | B7, editable numeric cell |
| `roomBlocked` | input: yes / no | Room status select | B8, yes/no dropdown |
| `now` | input: HH:MM; 09:00 for tests | Current time input | B9, plain-text HH:MM input |
| `bookings` | input: fixed B1 10:00–11:00 and B2 14:00–15:00; never changed | Readonly SAMPLE_BOOKINGS | E7:G8 fixed booking cells |
| `isAvailable` | output: true / false | Boolean in result status | B12 formula Boolean |
| `reasonCode` | output: invalid_time, past_time, too_long, room_blocked, overlap, available | Code in result status | B13 formula result |
| `message` | output: clear sentence explaining decision | React plain-text result | B14 formula text |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | app/src/validation.ts, parseClock and validateSlot | Strict HH:MM, whole positive minutes, same-day end. |
| Availability calculation | app/src/checkAvailability.ts, checkAvailability; app/src/booking.ts, availabilityReason | Adapter calls unchanged ordered rule engine and returns the three contract outputs. |
| UI display | app/src/App.tsx, App | Four controls, readonly B1/B2, escaped React text, stale result cleared on edits. |

### 4.2 How to run it

```text
cd week-12/app
npm ci
npm test
npm run typecheck
npm run build
npm run dev
```

Codex ran 66 tests successfully (all 44 original tests retained). Typecheck, lint and build passed. Full test output: evidence/code-tests.txt. Internal preview used sites-preview because the ordinary isolated server was inaccessible to the cloud browser.

### 4.3 The implementation prompt and the answer

The assignment supplied the prompt; Codex applied it verbatim with only the environment replacement and README §3 as context. It was displayed in the working conversation; no separate student prompt turn is claimed.

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in my Week 12 project (React + TypeScript, Vite). Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

Assistant answer (verbatim):

```text
I added validation.ts for HH:MM and whole-duration validation, and checkAvailability.ts to return isAvailable, reasonCode and a clear message through the existing ordered booking engine. App.tsx now has start, duration, room status and current-time controls. sampleData.ts holds fictional Room A-101 and the exact B1/B2 schedule. contract.test.ts covers T1–T8, invalid inputs, midnight and rule precedence. The legacy booking predicates are unchanged and all 44 previous tests remain. This is a local availability checker, with no authentication, persistence or booking creation. Week 11 explanation modules are retained but no longer mounted, since that feature is optional. The first combined patch was rejected because it targeted App.tsx twice; no partial changes were applied. A test command was also first run from the wrong directory; it was rerun from app/. Passing results must come from actual execution.
```

### 4.4 Every changed file, decided

The following decisions are Codex's technical review, not a claim of student acceptance. Student review is still pending.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| app/src/validation.ts | Added time and duration boundary validation | accept | SC2/SC6, same-day end, deterministic input handling. |
| app/src/checkAvailability.ts | Added contract adapter and six messages | accept | Uses existing reason precedence and returns all outputs. |
| app/src/App.tsx | Replaced start/end UI with four contract controls | accept | Direct contract inputs, visible reason code, clears stale output. |
| app/src/sampleData.ts | Room A-101 and exact B1/B2 | accept | Required fixed fictional data. |
| app/src/contract.test.ts | Added 22 tests | accept | T1–T8, hostile inputs, boundaries and precedence; 44 old tests retained. |
| app/src/booking.ts and app/src/bookingRules.ts | No change | accept | Verified empty diff against baseline; touching endpoints still allowed. |

### 4.5 Desktop and narrow screens

Actual browser screenshots: code-desktop.png shows a valid T1 result; code-narrow.png shows the same page in a real 390 CSS-pixel iframe viewport, with controls and result stacked. A temporary local iframe harness was used solely for responsive QA and removed afterwards. This tests CSS viewport layout; it is not physical-device testing. No horizontal content clipping was observed. T1–T8 browser results are in evidence/code-runtime.json; invalid-input runtime observations are in evidence/code-security.json.

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Google Sheets, native spreadsheet with a cell-based input form. |
| Plan (must be a free one: say so) | Free Google Sheets features only. No subscription, Gemini, paid add-on or trial was purchased or activated. Existing account billing was not inspected. |
| Built-in AI used (`no`, or `yes` and for what) | no. Codex authored formulas locally and imported the workbook; Google Gemini was not used. |
| Export (what is in `lowcode/`) | Smart_Campus_Lowcode.xlsx is the actual native Google Sheets export, restored to T1; formulas.json contains live native formulas; bookings.csv holds the fixed data; README.md explains reproduction and limitations. |

The native build remains private. Use the exported workbook in lowcode/ to reproduce it. Native access review found no public sharing; private resource identifiers and account metadata are omitted from this public report. Google confirms that anyone with a Google Account can create in Sheets: https://workspace.google.com/products/sheets/?hl=en .

---

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | Checker!B6: text HH:MM, preserved as text on import. |
| Duration control | Checker!B7: numeric whole minutes; invalid input is handled by formulas. |
| Room-status control | Checker!B8: no / yes dropdown. |
| Current-time control | Checker!B9: text HH:MM, fixed at 09:00 for T1–T8. No real-clock function. |
| Bookings data (where B1 and B2 live) | Checker!E7:G8 contains B1 10:00–11:00 and B2 14:00–15:00, separately from request inputs. |
| Availability workflow (the rules, in order) | invalid_time, past_time, too_long, room_blocked, overlap, available. F12:F15 parse and validate; B13 decides; B12 is the Boolean; B14 explains. Strict overlap inequalities allow T7. |
| Expressions or scripts (paste each one) | All seven live expressions appear verbatim below and in lowcode/formulas.json. No Apps Script, macros, external connector, request log or separate web form. |

The spreadsheet input block is the form interface. It recalculates on edits and does not have a separate Submit button. Native locale ru_RU exports function separators as semicolons. XLSX export uses its normal interoperable syntax.

**Checker!B12**

```text
=B13="available"
```

**Checker!B13**

```text
=IF(OR(F12<0;F13<0;NOT(F15);F14>1440);"invalid_time";IF(F12<=F13;"past_time";IF(B7>120;"too_long";IF(B8="yes";"room_blocked";IF(OR(AND(F12<(VALUE(LEFT($G$7;2))*60+VALUE(RIGHT($G$7;2)));F14>(VALUE(LEFT($F$7;2))*60+VALUE(RIGHT($F$7;2))));AND(F12<(VALUE(LEFT($G$8;2))*60+VALUE(RIGHT($G$8;2)));F14>(VALUE(LEFT($F$8;2))*60+VALUE(RIGHT($F$8;2)))));"overlap";"available")))))
```

**Checker!B14**

```text
=IF(B13="invalid_time";"Enter valid HH:MM times and positive whole minutes ending by 24:00.";IF(B13="past_time";"Choose a start time later than now.";IF(B13="too_long";"A booking can last at most 120 minutes.";IF(B13="room_blocked";"Room A-101 is blocked.";IF(B13="overlap";"The interval overlaps an existing booking.";"Room A-101 is available for this interval.")))))
```

**Checker!F12**

```text
=IFERROR(IF(AND(LEN(B6)=5;MID(B6;3;1)=":";TEXT(VALUE(LEFT(B6;2));"00")=LEFT(B6;2);TEXT(VALUE(RIGHT(B6;2));"00")=RIGHT(B6;2);VALUE(LEFT(B6;2))>=0;VALUE(LEFT(B6;2))<=23;VALUE(RIGHT(B6;2))>=0;VALUE(RIGHT(B6;2))<=59);VALUE(LEFT(B6;2))*60+VALUE(RIGHT(B6;2));-1);-1)
```

**Checker!F13**

```text
=IFERROR(IF(AND(LEN(B9)=5;MID(B9;3;1)=":";TEXT(VALUE(LEFT(B9;2));"00")=LEFT(B9;2);TEXT(VALUE(RIGHT(B9;2));"00")=RIGHT(B9;2);VALUE(LEFT(B9;2))>=0;VALUE(LEFT(B9;2))<=23;VALUE(RIGHT(B9;2))>=0;VALUE(RIGHT(B9;2))<=59);VALUE(LEFT(B9;2))*60+VALUE(RIGHT(B9;2));-1);-1)
```

**Checker!F14**

```text
=IF(ISNUMBER(B7);IF(B7=INT(B7);F12+B7;-1);-1)
```

**Checker!F15**

```text
=IF(ISNUMBER(B7);AND(B7=INT(B7);B7>0);FALSE)
```

---

### 5.3 What the builder cannot implement

| Requirement | What I did instead |
| --- | --- |
| Fixed contract SC1–SC6 | No missing functional rule was found within T1–T8: eight cases ran in the native Sheets calculation engine and matched. This is not proof of every possible input. |
| Dedicated phone form and automatic Git diffs | Used the ordinary cell input form. Kept formulas.json and the XLSX export in Git. Mobile Sheets usability was not tested. |
| Prevent an editor from changing formulas or bookings | Owner-only sharing limits access. Cells are not protected against the owner overwriting them. Do not grant general edit access as a production interface. |
| Browser screenshot and manual low-code DAST | The browser reached a Google sign-in wall; connector access works. No builder screenshot or manual browser security test is claimed. E3 remains open pending authenticated browser access. |

Range protection cannot remove the owner's editing rights, as documented by Google: https://support.google.com/docs/answer/1218656?co=GENIE.Platform%3DDesktop&hl=en-2 .

---

### 5.4 Incomplete, mocked or simulated

No functional test result is mocked or simulated: T1–T8 were calculated by the actual native Google Sheet through authenticated API requests. The local workbook renderer was used only to inspect the exported layout and is not offered as a builder screenshot. The browser screenshot and manual low-code runtime checks are incomplete because the cloud browser is signed out. Student review is pending. No separate Google Form, backend or booking persistence is claimed.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · available | true · available | PASS | true · available | PASS |
| T2 | 10:30, 60 min | Unavailable · overlap | false · overlap | PASS | false · overlap | PASS |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · room_blocked | false · room_blocked | PASS | false · room_blocked | PASS |
| T4 | 11:30, 0 min | validation error · invalid_time | false · invalid_time | PASS | false · invalid_time | PASS |
| T5 | 11:30, 121 min | validation error · too_long | false · too_long | PASS | false · too_long | PASS |
| T6 | 08:00, 30 min | validation error · past_time | false · past_time | PASS | false · past_time | PASS |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · available | true · available | PASS | true · available | PASS |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · unchanged | unchanged: B1 10:00–11:00; B2 14:00–15:00 after T1–T7 | PASS | unchanged: B1 10:00–11:00; B2 14:00–15:00 after T1–T7 | PASS |

---

T1–T8 were executed by Codex, not yet personally by the student. Code: actual browser controls, evidence/code-runtime.json. Low-code: native Google Sheets input updates and calculated outputs, evidence/lowcode-runtime.json. Expected values were fixed in commit f26c9b6 before either implementation. T8 compares both complete booking rows after all seven checks. Simulated cases: 0.

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, rounded up from recorded elapsed seconds. These are **assistant session measurements**, not student labour. See evidence/timing.json for raw monotonic start/end values.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 4 | 1 |
| Implementation | 2 | 1 |
| Debugging | 0 | 0 |
| Testing | 3 | 4 |

Scope limitations: initial attachment/repository discovery and npm installation occurred before timer instrumentation and are excluded, not guessed. Code setup includes baseline/contract capture and preview repair. Low-code setup includes preparing the formula-authoring script; implementation measures workbook generation/import. Testing includes browser/API checks, security inputs, export and review. Tool-command mistakes were corrected within implementation/testing, with no separately timed debugging phase. The phase boundaries differ, so build-only times cannot establish which development approach is generally faster. The student reports: не засекал (not timed). No human minutes are invented. Ongoing final report/authentication work is excluded from these frozen build measurements.

---

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 8/8 |
| Unresolved defects (a number) | 13 | 1 |

Code: 0 failures in the eight functional cases; npm audit reports 13 dependency findings (8 high, 4 moderate, 1 low), retained as security defects rather than silently fixed. Low-code: 0 failures in the eight cases; 1 configuration weakness, the owner can overwrite formulas/data. Additional verification gaps are the builder screenshot, manual low-code DAST, mobile behaviour, and platform patch assurance; they are not counted as functional failures.

---

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | Read TypeScript diff and run Vitest plus browser cases. Student review still pending. | Read exported formulas against contract; rerun cases in native Sheets; compare fixed bookings. Student review still pending. |
| How it is exported | Source files and npm lockfile in app/; npm run build produces a static bundle locally. | Native Google Sheets XLSX export, live formulas.json and bookings.csv in lowcode/. |
| How it is version-controlled | Git commits on week-12 and open PR; main untouched. | Git versions exported artifacts and formula text. Native revision history is a separate platform feature; it was not used as the sole evidence. |

---

### 7.4 Measured or impression

| Statement | Kind |
| --- | --- |
| Both builds returned the expected results for 8/8 fixed cases; code build/repair 2 min, low-code 1 min under the disclosed phase boundaries. | measured |
| TypeScript and separate validation/rules files feel easier to review than a nested spreadsheet expression. This is a preference, not measured maintenance performance. | impression |
| The comparison does not establish general productivity: the code inherits Week 11 and low-code formula preparation is included in setup. | measured |

---

## 8. Task 7 — the security review

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Entered abc, -5 and the literal `<img src=x onerror=alert(1)>` as duration. Inspected output construction. | ok | ok | Code browser: invalid_time, no image node or alert; React renders text. Native Sheets: invalid_time and false for all three via input updates. evidence/code-security.json and lowcode-security.json. |
| Permissions and public sharing | Checked runtime exposure and native Drive permission metadata. | ok | ok | Code ran only in internal preview, without external deployment. The fictional spreadsheet was checked for unintended public sharing; no public sharing was enabled. Private account metadata is omitted. |
| Secrets | Inspected app source and native formulas/export; no credentials, keys or endpoint authorization embedded. | ok | ok | Sixteen TypeScript/JS source/config files plus workbook formulas inspected; clean provided A2 scan required at final export. No credentials in screenshots. |
| Connector access | Searched app and formula source for network and external-data connections. | n/a | n/a | No app database/API integration; retained Week 11 explanation uses a local mock, no live API. Sheet uses only local cells, no Apps Script/IMPORT/HTTP connector. The authoring connector is not part of the build's runtime. |
| Dependency and platform updates (SCA) | Ran npm audit --json; inspected whether platform component versions/patch status were observable. | issue | issue | npm-audit.json: 13 findings, including 8 high; no unreviewed audit fix run. Hosted Sheets patch level/schedule not exposed or verified, so no claim of platform safety. |
| Safe manual runtime checks (DAST) | Used hostile input through the actual code page; native Sheet inputs tested through API. Browser manual Sheet check attempted. | ok | issue | Code runtime check completed, code-security.json. Sheet browser requires Google sign-in, so no manual browser/XSS execution claim; lowcode-security.json proves only native formula handling. No platform/server scans performed. |

**Only my own builds and my own account were tested:** yes

This statement describes Codex acting on the student's connected account, not personal student execution. Browser access to Google Sheets is pending. Source review and three input probes do not prove absence of all security defects. Audit findings are dependency advisories, not demonstrated exploitation in this local checker.

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 | 8/8 | §6; evidence/code-runtime.json and lowcode-runtime.json. |
| Build and repair time | 2 min | 1 min | §7.1 implementation + debugging, rounded up; formula-authoring setup and unequal phase scope disclosed. |
| Customization | JSX controls and independent TypeScript functions. | Editable cells and seven formulas, yes/no dropdown; no separate phone form. | app/src/App.tsx, validation.ts, checkAvailability.ts; lowcode/formulas.json. |
| Security controls | Escaped text and input validation; 13 audit findings remain. | Owner-only sharing and formula validation; formula edit and verification gaps remain. | §8, npm-audit.json, code-security.json, lowcode-security.json. |
| Versioning / portability | Reviewable source and lockfile; built locally without a database. | XLSX export reopens and formulas recalculate locally; formula JSON diffable. Native sharing/permissions do not travel with XLSX. | app/, lowcode/Smart_Campus_Lowcode.xlsx, formulas.json; local export review. |
| Ongoing cost | No purchase or public hosting used. Future hosting/maintenance cost unmeasured. | Ordinary free Sheets features; no paid builder AI or subscription activated. Future quotas/cost unmeasured. | §5.1 and the actual workflow. No numerical long-term cost estimate. |

---

### 9.2 The comparison prompt and the answer

The deck's exact prompt was applied in this same Codex conversation after §3, §6, §7 and §8 were available. No second model or independent reviewer is claimed. Context supplied: the frozen contract, both runtime JSON tables (8/8 each), phase timing ledger, 13 npm advisories, owner-only permissions, absent manual Sheet checks and the actual export review.

```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.
```

The assistant's answer, unedited from the conversation:

```text
Both builds passed the eight fixed cases. Code has 66 passing tests, including the 44 inherited tests. Sheets also recalculated T1–T8 correctly in its native engine. This supports correctness for those cases, not every possible input.

Code offers readable source diffs and automated tests. The exported Sheet reopens and recalculates locally, but that does not establish portability of sharing permissions. The measured build/repair figures are 2 versus 1 minutes; different phase boundaries and inherited code make a general speed claim unsupported. No subscription was purchased, and future costs remain unmeasured.

Security evidence is mixed. Code rejects the three hostile inputs but has 13 dependency advisories. Sheets is owner-only and rejects those inputs through its formulas, but manual browser checks remain incomplete and the owner can overwrite formulas. A claim that low-code is inherently secure is unsupported.

Before production use, code needs dependency fixes and a repeat audit. Sheets needs browser input checks and a review of edit rights. A maintenance comparison would require the same follow-up change in both builds.
```

---

### 9.3 Its claims, checked

These labels and evidence checks are Codex's technical review. They still require student review before submission.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| Both builds passed the eight fixed cases. | Compared code-runtime.json and lowcode-runtime.json with frozen T1–T8; 8 PASS on each, including reason codes and unchanged bookings. | confirmed |
| Code has 66 passing tests, including the 44 inherited tests. | Read actual evidence/code-tests.txt and compared both original test files byte-for-byte against baseline. | confirmed |
| Code has 13 dependency advisories. | Read npm-audit.json metadata: total 13, high 8, moderate 4, low 1. Severity does not prove this checker is exploitable. | confirmed |
| The exported Sheet reopens and recalculates locally. | Imported the actual native XLSX export with the local spreadsheet engine; available, 690/540/750 helpers and no broken formulas in inspected output. This does not verify every spreadsheet engine or sharing portability. | confirmed |
| Code offers readable source diffs and automated tests. | Separate TS files and tests are observable. Readability and easier future maintenance are subjective and have not been measured with a matched change task. | plausible |
| A claim that low-code is inherently secure. | Owner-only access and three formula probes do not establish platform patch assurance, safe browser rendering or production edit isolation. No such security guarantee was observed. | unsupported |

---

### 9.4 My recommendation

**Recommended:** code-based

Provisional recommendation authored by Codex, for the student to review: I recommend the code-based approach for continuing this feature. Both implementations achieved 8/8, so the fixed tests do not decide the choice. Code also retains 44 original tests and now has 66 tests, readable source diffs and a responsive 390-pixel page. Build/repair was 2 minutes versus 1 minute for low-code under unequal phase definitions, so I do not claim a reliable speed advantage. The 13 dependency findings need review before production. The Sheet is useful for demonstration, but owner editing and incomplete manual browser security checks make it a weaker continuation point in this repository.

---

### 9.5 Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| E3 | The working native Sheet exists and T1–T8 ran, but the cloud browser is signed out. No real working-builder screenshot is available yet. A rendered XLSX preview is deliberately not counted as a screenshot. |

These are honest outstanding requirements, not functional test failures. The PR remains a draft until the missing screenshot and student review are supplied. The personal reflection is now supplied verbatim. The declarations must be refreshed after those changes.

---

## 10. Reflection

В этой работе ИИ помог подготовить кодовую версию Smart Campus и проверить её по тестам T1–T8. Сам я пока приложение не запускал, поэтому опираюсь на результаты проверки Codex. Мне стало понятнее, зачем обе версии проверять на одинаковых данных: так можно сравнить, правильно ли они выполняют одни и те же правила. Например, в T7 бронирование с 13:00 до 14:00 должно быть доступно, потому что следующая бронь начинается ровно в 14:00. T8 проверяет, что исходные бронирования не изменились после остальных проверок. По отчёту Codex кодовая версия проходит все восемь тестов. Проверка low-code ещё продолжается, поэтому окончательный вывод делать рано. Дальше я хочу самостоятельно повторить тесты и сравнить результаты обеих версий.
