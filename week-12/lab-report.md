# Week 12 — Lab report

**Name:** Yerassyl Arystanbek
**Group:** Monday 16:00–19:00
**Date:** 2026-11-30

Technical work and verification below are performed by Codex; student review and §10 are pending.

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
| Validation | | |
| Availability calculation | | |
| UI display | | |

### 4.2 How to run it

```text
(paste here)
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · available | | | | |
| T2 | 10:30, 60 min | Unavailable · overlap | | | | |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · room_blocked | | | | |
| T4 | 11:30, 0 min | validation error · invalid_time | | | | |
| T5 | 11:30, 121 min | validation error · too_long | | | | |
| T6 | 08:00, 30 min | validation error · past_time | | | | |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · available | | | | |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · unchanged | | | | |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
