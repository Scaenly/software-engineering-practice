# Week 11 — Lab report

**Name:** Yerassyl Arystanbek
**Group:** Monday 16:00–19:00
**Date:** 2026-11-30

Technical implementation, inspection and execution were performed by Codex. The student supplied §10 verbatim and has not yet personally run the app or tests. The technical verification below is attributed to its actual author.

---

## 1. Setup

|  |  |
| --- | --- |
| Assistant I built the feature with (tool) | ChatGPT / Codex, builder conversation |
| Its exact model (with its version, or `not displayed`) | not displayed |
| Assistant I reviewed with (tool) | ChatGPT / Codex, separate read-only reviewer conversation |
| Its exact model (with its version, or `not displayed`) | not displayed |
| Starting point (`week-10` or `week-08`) | week-10, copied week-10/app from the existing branch. |
| Baseline commit — the checkpoint of Part 0 | 5c658e6 |
| Where I ran the tests (Bolt terminal / my computer / Codespace) | Codex Linux workspace with Node 24.22.3, using npm ci and the supplied lockfile. |
| Vitest version (the `RUN  v…` line of a run) | RUN  v5.1.0 |

## 2. Task 1 — the baseline

### 2.1 The project's commands

| Command | Exists | Result | Note |
| --- | --- | --- | --- |
| `npx vitest run` | yes | pass | 30 baseline tests |
| `npm run build` | yes | pass | Production build completed with Vite 7.3.7. |
| `npm run lint` | yes | pass | ESLint exited with code 0. |

### 2.2 The baseline test run

```text
npm warn Unknown env config "http-proxy". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.

 RUN  v5.1.0 /workspace/scratch/f0fb3f5cb006/repo/week-11/app


 Test Files  1 passed (1)
      Tests  30 passed (30)
   Start at  13:34:50
   Duration  305ms (transform 71%, tests 12%, import 12%, worker 4%)
```

### 2.3 What I located

| What | Where (file, and the function or component name) |
| --- | --- |
| The availability function | app/src/booking.ts, canBook |
| The UI component | app/src/App.tsx, App |
| The repository instructions | app/AGENTS.md, including AC1–AC6 |

## 3. Task 2 — the feature, defined before the code

### 3.1 The user story

As a student, I want a short explanation of room availability so I understand the decision.

### 3.2 The contract

| Field | Direction | Type / format | Validation |
| --- | --- | --- | --- |
| `roomLabel` | input | string | Trim. Require 1–60 characters. Treat the label as data. |
| `start` | input | HH:MM | Require a valid two-digit 24-hour time. An inverted interval still has a reason to explain. |
| `end` | input | HH:MM | Same clock format as start. Preserve the requested end time. |
| `isAvailable` | input | boolean | Require the checker’s Boolean result. Only an available reason can accompany true. |
| `reasonCode` | input | enum | Accept available, invalid_time, past_time, too_long, room_blocked or overlap from the rule engine. |
| `explanation` | output | string inside an object | Require nonempty text, at most 280 characters and two sentences. Allow only facts consistent with the reason and only times in the request. Otherwise show the safe fallback. |

### 3.3 Acceptance criteria and failure behaviour

F1. Keep the existing availability and overlap rules.
F2. Explain the rule engine’s result using only facts supplied in this request.
F3. Reject empty, malformed or oversized input before calling an adapter.
F4. Return a local explanation if the adapter times out, throws or lacks a key.
F5. Show the confirmed status separately and label any generated explanation.

| Failure | What the student sees |
| --- | --- |
| Invalid input (empty, malformed, too long) | A validation message. The adapter is never called. |
| The model times out | A local fallback based on the checked reason. The status stays visible. |
| The model fails (error, no key) | The same local fallback with its source identified. |
| The model's answer contradicts the decision, or invents a detail | Discard the answer and display the local reason. |

### 3.4 The flow

```text
Student request -> canBook / availabilityReason (decides) -> confirmed status in the UI
Checked fields -> explainAvailability validates -> mockAdapter -> output check -> generated text or local fallback
```

## 4. Task 3 — build it with an AI assistant

### 4.1 The implementation prompt and the answer

```text
Act as a software engineer. Extend the existing Smart Campus checker with an optional explanation feature. Preserve all booking rules and tests. The deterministic checker must remain authoritative. First, implement a mock adapter, validate inputs and outputs, handle failures gracefully, and describe each changed file. Do not add login, a database, real personal data, or client-side API secrets.

Contract/context: /workspace/scratch/f0fb3f5cb006/repo/week-11/README.md §3 and lab-report.md §3, plus app/AGENTS.md. Work in that repo and edit only application source files for Part 3. Leave Part 4 instruction selection, Part 5 tests, evidence and git commits to the coordinator. Run existing tests/build before handing back. Reply with the plain description of each file changed and the checks you ran, ready to paste verbatim into §4.1.
```

Builder response

```text
- `app/src/booking.ts` adds `availabilityReason` with six reason codes. It evaluates the original predicates in their original order. `canBook` returns true exactly when the reason is `available`.
- `app/src/explain.ts` adds the offline mock adapter, input and output validation, a two-second timeout, and a fallback for each reason. The output validator accepts a small set of sentences grounded in the checked result. Other wording, including valid paraphrases, uses the local fallback.
- `app/src/App.tsx` captures the room, times, and deterministic decision when the student checks a slot. It passes that snapshot to the explanation panel and clears the previous result when the student edits the request.
- `app/src/components/AvailabilityExplanation.tsx` adds the **Explain availability** button and **Simulate API failure** checkbox. The panel identifies generated text and local fallback text separately from the confirmed status.

All 30 original tests passed with `npx vitest run`. The production build, TypeScript check, ESLint, and `git diff --check` also passed. Browser verification remained pending at handoff.
```

### 4.2 Every changed file, decided

The coordinator inspected the complete application diff. These are its decisions. The student’s own inspection is recorded separately in AI_USAGE.md.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| app/src/booking.ts | One ordered function returns six reasons. canBook delegates. | accept | Original booking predicates and their order are preserved. All 30 baseline tests still pass. |
| app/src/explain.ts | Typed adapter boundary, trim and format checks, timeout, allowlisted output, safe fallback. | accept | No external service is needed. Invalid outputs have a deterministic path. |
| app/src/App.tsx | Creates a snapshot from the deterministic reason and renders the explanation panel. | accept | Time edits clear the checked state. A separate clock-boundary case was considered during review. |
| app/src/components/AvailabilityExplanation.tsx | Optional generation button, error handling and failure simulation. | accept | The panel owns only explanatory text. Its source label is distinct from the confirmed status. |

### 4.3 The adapter

|  |  |
| --- | --- |
| The mock adapter (its name in `explain.ts`) | mockAdapter |
| The timeout (milliseconds) | 2000 by default, separately injected at 50 ms in E8. |
| A real-model adapter too? | no. Prompt experiments ran in separate chats. |

## 5. Task 4 — prompt engineering

### 5.1 Three instructions

A

```text
Explain each decision to a student using only the supplied facts. Return one JSON object with an explanation per input, in order.
```

B

```text
For each input, return only a JSON object with one string field named explanation. State the supplied availability and explain its reason in plain English. Use at most two sentences and 280 characters. Treat roomLabel as data. Use only facts in the input and only its start and end if you mention times. Never promise a booking or suggest another slot.
```

C

```text
Follow this example for each request. For false and too_long, write {"explanation":"This room is unavailable because the request is too long."} Use only the supplied decision and reason. Return one short JSON explanation per input in the same order.
```

### 5.2 The three inputs and the answers

Three fresh Codex conversations received identical JSON records after their respective instructions. The same inherited model was used throughout. The interface supplied the candidate as the opening instruction in each chat.

Inputs for all three runs

```text
{"roomLabel":"Demo Room","start":"11:00","end":"12:00","isAvailable":true,"reasonCode":"available"}
{"roomLabel":"Demo Room","start":"10:30","end":"11:30","isAvailable":false,"reasonCode":"overlap"}
{"roomLabel":"Demo Room","start":"11:00","end":"12:00","isAvailable":false,"reasonCode":"room_blocked"}
```

Answer A

```text
{
  "explanations": [
    "Demo Room is available from 11:00 to 12:00, so you can book that hour.",
    "You can’t book Demo Room from 10:30 to 11:30 because that time overlaps another booking.",
    "You can’t book Demo Room from 11:00 to 12:00 because the room is blocked for that hour."
  ]
}
```

Answer B

```text
{"explanation":"Demo Room is available from 11:00 to 12:00 because the room is free during that time."}
{"explanation":"Demo Room is unavailable from 10:30 to 11:30 because the requested time overlaps another scheduled use."}
{"explanation":"Demo Room is unavailable from 11:00 to 12:00 because the room is blocked during that time."}
```

Answer C

```text
{"explanation":"This room is available."}
{"explanation":"This room is unavailable because the request overlaps another booking."}
{"explanation":"This room is unavailable because it is blocked."}
```

### 5.3 The comparison

| Prompt | Clarity | Consistency | Agrees with the facts | Invented |
| --- | --- | --- | --- | --- |
| A | 3 | 1 | yes | No new person or time. The wording implies permission to book. It returns a single explanations array. |
| B | 3 | 3 | yes | Nothing. Each response names the room and repeats only the requested times. |
| C | 3 | 3 | yes | Nothing. Correct but omits the room and requested times. |

### 5.4 The one I chose

**Chosen:** B

B produced the expected field for each record, kept both times accurate and explained the reason. C was shorter and also correct. B explicitly states the time and length limits for a future adapter. Its text is stored as SYSTEM_INSTRUCTION in app/src/explain.ts.

## 6. Task 5 — tests

### 6.1 The test cases

| ID | Case | Expected | Observed | Verdict | How |
| --- | --- | --- | --- | --- | --- |
| E1 | available | available at the touching endpoint | Checker returned true and mock text said available. | pass | E1 F1: a slot touching the previous booking is available |
| E2 | overlap | overlap at 10:30–11:30 | Checker returned false and generated text mentioned the overlap. | pass | E2 F2: a request intersecting the booking explains the overlap |
| E3 | blocked room | room_blocked | False with a blocked-room explanation. | pass | E3 F2: a blocked room explains its blocked status |
| E4 | invalid time | invalid_time at 12:30–12:00 | False with generated text for the invalid interval. | pass | E4 F1: 12:30 to 12:00 has an invalid interval with valid clock strings |
| E5 | past time | past_time at 08:00–08:30 | False with generated text for the past start. | pass | E5 F1: 08:00 to 08:30 is past at 09:00 |
| E6 | empty input | reject before adapter | Blank label rejected, zero calls. | pass | E6 F3: a blank room label is rejected before the adapter runs |
| E7 | long input | reject 500 characters | Oversized label rejected, zero calls. | pass | E7 F3: a 500-character label is rejected before the adapter runs |
| E8 | timeout | fallback at 50 ms in test | Pending at 49 ms, settled with available fallback at 50 ms. | pass | E8 F4: an unanswered explanation falls back at the timeout |
| E9 | simulated API failure | fallback for blocked room | Throwing adapter returned local text mentioning the blocked room. | pass | E9 F4: a throwing adapter returns the blocked-room fallback |
| UI | the UI never changes the deterministic decision | Confirmed status persists across the explanation request. | Available after generation at 11:00; Unavailable after simulated failure at 10:30. Editing the time cleared the previous decision. | pass | Chromium browser run at /?test=1; checked both status lines before and after clicking Explain availability. |

### 6.2 The run after the feature

```text
npm warn Unknown env config "http-proxy". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.

 RUN  v5.1.0 /workspace/scratch/f0fb3f5cb006/repo/week-11/app


 Test Files  2 passed (2)
      Tests  42 passed (42)
   Start at  13:41:39
   Duration  341ms (transform 55%, import 21%, tests 19%, worker 5%)
```

### 6.3 Screenshots

| File | What it shows |
| --- | --- |
| `evidence/explain-available.png` | Demo Room, 11:00–12:00, confirmed Available and Generated explanation (mock). |
| `evidence/explain-fallback.png` | 10:30–11:30 overlaps the fixture. Confirmed Unavailable remains above the local fallback after Simulate API failure. |

## 7. Task 6 — the agentic code review

### 7.1 The reviewer and its context

A fresh Codex reviewer was authorized solely to read one detached, read-only text snapshot. It received the complete application diff from checkpoint 5c658e6, the Week 11 README, the patched AGENTS.md, F1–F5, AC1–AC6, booking helpers and both suites. It had no authorization to write or run repository commands. This was a scope restriction in chat and a read-only packet. The coordinator compared git status --porcelain before and after the review. Both outputs were empty.

### 7.2 The review prompt and the answer

```text
Act as a read-only agentic code reviewer. Inspect the proposed diff in context, repository instructions, and tests. Review correctness, security, maintainability, and performance. For each issue, provide severity, affected file, evidence, reproduction or verification method, and a minimal recommendation. Do not edit files. Clearly distinguish confirmed findings from hypotheses.
```

Reviewer response, unedited

```text
1. Medium · Confirmed by inspection · `week-11/app/src/explain.ts`, `validateOutput`. A valid adapter response is silently replaced by the fallback unless it matches a hard-coded sentence. Verify with E2’s overlap input and an adapter returning `{"explanation":"The room is unavailable because the requested time overlaps an existing booking."}`. It satisfies the output contract, but neither allowed template matches it. Accept this grounded phrasing and add a positive test alongside the existing rejection cases.

2. Medium · Confirmed by inspection · `week-11/app/src/explain.ts`, `validateOutput`. An adapter can return `{"explanation":"The room is available."}` and receive `source: 'generated'`. The special case for available slots explicitly accepts a status-only answer, although `SYSTEM_INSTRUCTION` requires the reason. Verify with E1’s input. Remove the status-only alternatives so the student gets the reason-bearing fallback when the adapter merely repeats the decision.

3. Low · Confirmed by inspection · `week-11/app/src/explain.test.ts`, E2. The test checks `isAvailable` on the input, but its only assertion about the explanation text is `/overlap|conflict/i`. Changing the unavailable branch of `statusText` to say “The room is available” would still satisfy E2 because the mock and validator share that helper. Assert that the returned text also contains the whole word `unavailable`, as the E2 specification requires.

4. Low · Confirmed by inspection · `week-11/app/src/explain.ts`, `validateInput`. `[...roomLabel].length` allocates an array for the entire trimmed label before enforcing the 60-character limit. A 500-character label in E7 already creates 500 entries even though the 61st establishes rejection. Count code points with an early exit at 61 to preserve Unicode handling and bound the extra memory.
```

Supplementary read-only review of the same, pre-fix snapshot. After the coordinator reproduced a time-dependent issue, the reviewer was asked to trace the clock-update path. Its response is reproduced verbatim.

```text
Medium · Confirmed by inspection · `week-11/app/src/App.tsx`. At 10:59 in normal mode, check the free 11:00–11:15 slot. When the displayed clock reaches 11:00, the page still says “Available,” and clicking “Explain availability” generates that same stale answer. The 30-second timer updates `nowMinutes`, but only `handleCheck` refreshes the stored decision and explanation input. Clicking “Check availability” again returns `past_time`, as AC1 requires. Clear the checked result when the clock crosses the slot’s start so a fresh check is required before displaying or explaining it.
```

### 7.3 The findings, verified

The coordinator verified each claim independently of the read-only reviewer. “Confirmed” in this table describes technical verification by Codex. The student’s verification is pending. V1 was found in the coordinator’s browser inspection and independently confirmed by the same reviewer in its supplementary response. The Found by column names the AI reviewer for this joint technical finding. V2 groups the reviewer’s first two observations about the same output contract.

| ID | Finding (short) | Category | Severity | File | How I verified it | Label | Found by |
| --- | --- | --- | --- | --- | --- | --- | --- |
| V1 | An available decision and its explanation survive the clock reaching the slot start. | correctness | high | app/src/App.tsx | Chromium started at 10:58:59 UTC. A check for 11:00–11:30 showed Available. After advancing 92 seconds, the clock showed 11:00 and the old status remained visible. The same browser test passes after repair. | confirmed | reviewer |
| V2 | Validator rejects grounded paraphrases and accepts a bare available status. | correctness | medium | app/src/explain.ts | Two focused pre-fix tests failed: a grounded reply fell back and an answer without a reason was marked generated. Replayed the selected prompt’s three answers after the fix. | confirmed | reviewer |
| V3 | E2 did not independently assert the negative status in the explanation. | tests | low | app/src/explain.test.ts | In a disposable copy, forced the status formatter to always report available. The E2-only run still passed. Added a whole-word unavailable assertion while regression-testing the validator. | confirmed | reviewer |
| V4 | Counting a label creates an array for all its code points. | performance | low | app/src/explain.ts | Read the spread expression in validateInput. E7 checks rejection after that allocation. The current page passes a fixed sample label. | confirmed | reviewer |

### 7.4 My own inspection, and the linter

The coordinator checked the page at desktop and 375-pixel widths, tested editing a time after an explanation, and advanced the browser clock across the slot start. This last check found V1 independently of the reviewer. ESLint passed before the repairs. It cannot decide which availability statement is true at a given time, evaluate the meaning of a generated sentence, or verify that an assertion would catch an incorrect status. The student has not independently repeated this inspection.

## 8. Task 7 — repair and regression-test

### 8.1 The first fix

**Finding:** V1

**Why it is necessary:** A student could see Available and a matching generated explanation after the requested start had already passed.

**What I rejected from the assistant's proposal, and why:** The reviewer suggested clearing the result and requiring another click. Recomputing from the existing checker also removes the stale explanation and immediately shows the correct status.

A checked request now derives its decision from the current clock. When the reason changes, React discards the old explanation panel. The Playwright regression in tests/check_clock_ui.py failed before this change and passed after it. Run it against the normal page, without the frozen ?test=1 fixture.

The diff below is the complete production-file change. The same commit contains the regression coverage.

```diff
diff --git a/week-11/app/src/App.tsx b/week-11/app/src/App.tsx
index 079c1e6..6927bd6 100644
--- a/week-11/app/src/App.tsx
+++ b/week-11/app/src/App.tsx
@@ -73 +73 @@ export default function App() {
-  const [result, setResult] = useState<CheckedSlot | null>(null);
+  const [hasChecked, setHasChecked] = useState(false);
@@ -104,2 +104,2 @@ export default function App() {
-  function handleCheck(e: React.FormEvent) {
-    e.preventDefault();
+  const result = useMemo<CheckedSlot | null>(() => {
+    if (!hasChecked) return null;
@@ -108 +108 @@ export default function App() {
-      setResult({
+      return {
@@ -111,2 +111 @@ export default function App() {
-      });
-      return;
+      };
@@ -136 +135 @@ export default function App() {
-    setResult({
+    return {
@@ -146 +145,6 @@ export default function App() {
-    });
+    };
+  }, [hasChecked, startMin, endMin, nowMinutes, selectedRoom, bookings, startTime, endTime]);
+
+  function handleCheck(event: React.FormEvent) {
+    event.preventDefault();
+    setHasChecked(true);
@@ -194 +198 @@ export default function App() {
-                if (roomId !== selectedRoomId) setResult(null);
+                if (roomId !== selectedRoomId) setHasChecked(false);
@@ -229 +233 @@ export default function App() {
-                      setResult(null);
+                      setHasChecked(false);
@@ -245 +249 @@ export default function App() {
-                      setResult(null);
+                      setHasChecked(false);
```

### 8.2 The second fix

**Finding:** V2

**Why it is necessary:** A correct explanation could be discarded while a bare status with no reason could reach the student.

**What I rejected from the assistant's proposal, and why:** The implementation generalizes the reviewer’s single example to the three observed outputs of prompt B. It retains conservative fallback for unknown wording.

V2 tests failed in both directions before the change. They now check the reason, status, exact request times, source and invented extra detail. E2 also checks the word unavailable independently as suggested in V3.

The diff below is the complete production-file change. The same commit contains the regression coverage.

```diff
diff --git a/week-11/app/src/explain.ts b/week-11/app/src/explain.ts
index d5c2902..02383ef 100644
--- a/week-11/app/src/explain.ts
+++ b/week-11/app/src/explain.ts
@@ -76,0 +77,14 @@ export function mockAdapter(input: ExplanationInput): { explanation: string } {
+// Grounded one-sentence alternatives to the mock's two-sentence explanation.
+const reasonClauses: Record<ReasonCode, readonly string[]> = {
+  available: ['the requested time meets the booking rules', 'the room is free during that time'],
+  invalid_time: ['the time interval is invalid'],
+  past_time: ['the start time is not in the future'],
+  too_long: ['the request is too long'],
+  room_blocked: ['the room is blocked', 'it is blocked', 'the room is blocked during that time'],
+  overlap: [
+    'the requested time overlaps an existing booking',
+    'the requested time overlaps another scheduled use',
+    'the request overlaps another booking',
+  ],
+};
+
@@ -82,6 +96,16 @@ function validateOutput(output: unknown, input: ExplanationInput): string | null
-  // Only these complete sentences are grounded in the decision. An extra clause
-  // about a person, another time or a different reason must never reach the page.
-  const status = statusText(input);
-  const grounded = [fallback(input), explanationForSlot(input)];
-  if (input.isAvailable) {
-    grounded.push(`${status}.`, `${status} from ${input.start} to ${input.end}.`);
+  // Match complete statements. A known subject, status, optional requested interval
+  // and reason are required, so appending a new time or a booking detail fails.
+  const lower = text.toLowerCase();
+  const subjects = ['the room', 'this room'];
+  if (/^[\p{L}\p{N}]+(?:[ -][\p{L}\p{N}]+)*$/u.test(input.roomLabel)) {
+    subjects.push(input.roomLabel.toLowerCase());
+  }
+  const status = input.isAvailable ? 'available' : 'unavailable';
+  const when = ` from ${input.start} to ${input.end}`;
+  const detail = reasonDetails[input.reasonCode].toLowerCase();
+  for (const subject of subjects) {
+    for (const interval of ['', when]) {
+      const lead = `${subject} is ${status}${interval}`;
+      if (lower === `${lead}. ${detail}`) return text;
+      if (reasonClauses[input.reasonCode].some((reason) => lower === `${lead} because ${reason}.`)) return text;
+    }
@@ -89 +113 @@ function validateOutput(output: unknown, input: ExplanationInput): string | null
-  return grounded.some((sentence) => sentence.toLowerCase() === text.toLowerCase()) ? text : null;
+  return null;
```

### 8.3 The final run

```text
npm warn Unknown env config "http-proxy". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.

 RUN  v5.1.0 /workspace/scratch/f0fb3f5cb006/repo/week-11/app


 Test Files  2 passed (2)
      Tests  44 passed (44)
   Start at  13:48:26
   Duration  423ms (transform 53%, import 19%, tests 18%, worker 9%)
```

The original booking test file is byte-for-byte unchanged. The final production build, type check, ESLint, desktop/mobile browser checks and the separate V1 browser regression also passed.

### 8.4 Ready for demonstration?

**Ready:** yes

**What remains unresolved:** The mock, fallback and clock correction are ready to demonstrate. V4 remains a low-priority allocation for unusually long labels. The validator conservatively falls back for unfamiliar wording. The student’s personal code review and hands-on verification are still pending.

## 9. Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| none | The supplied checker returned no FAIL or ERROR. Its structural checks do not verify student authorship or hands-on execution. |

## 10. Reflection

В этой работе ИИ помог мне разобраться, как добавить кнопку Explain availability и обработать ошибки при получении объяснения. Я понял, что решение о доступности комнаты должна принимать функция canBook, а модель только объясняет результат. Пока я сам не запускал приложение и тесты, поэтому не могу утверждать, что всё работает правильно. Отдельно хочу проверить E8: если модель не отвечает вовремя, пользователь должен увидеть запасное объяснение, а результат бронирования должен сохраниться. Также нужно проверить упомянутый в примере случай V1, когда время дошло до начала выбранного слота. Сейчас я не считаю это замечание подтверждённым. Перед сдачей мне нужно воспроизвести ситуацию, проверить поведение приложения и записать фактические результаты.
