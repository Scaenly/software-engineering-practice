# SIS #05 — Report

**Date:** 2 December 2026

Review draft. The student supplied the risk-review prompt and the reflection and reran the final tests in VS Code. The code review, risk scores and release decision are pending student approval.

---

## 1. Setup and the project

| Field | Value |
| --- | --- |
| Project (name, and what it does in one line) | Marks Analyzer, a local CLI for summarizing fictional marks. |
| Language and stack | Python 3.12, standard library. |
| Where it comes from (my own / Smart Campus / other: say what) | Own Week 01 manual project, week-01/manual/marks.py at 2b16288. The baseline copy has blob 09f9916f78859f98847eaf850320b6e80393c9f6, identical to the original. |
| Baseline commit — the project brought in unchanged (§3 of the README) | 29d1f599bc485ec1a71bad5f36e56eadda830327 |
| Assistant (tool) | ChatGPT Work / Codex |
| Exact model (with its version, or not displayed) | not displayed |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | Codex ran the baseline and final checks in a Linux workspace with Python 3.12.16. The student reran the final unit suite in VS Code. |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | project/marks.py:37–43 reads CLI arguments or one line from standard input. |
| Modules | project/marks.py:3–36 implements process_marks, with parsing, summary calculations and stdout reporting. |
| Dependencies (and where they are declared) | The baseline imports sys in project/marks.py:1. The program uses the Python standard library. |
| Tests | There are zero test files in the baseline project tree. Section 2.3 records the CLI checks and discovery output. |
| Build / run scripts | Run project/marks.py with Python. python -m py_compile marks.py checks bytecode compilation. |

### 2.2 Commands

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| python -m unittest discover -v | test | yes | fail | Exit 5 with zero tests discovered. |
| python -m tabnanny -v marks.py | lint | yes | pass | Standard-library indentation check only. |
| python -m py_compile marks.py | build | yes | pass | Bytecode compiled. No separate packaging build. |
| python marks.py "85, 23, 45, 90, 92" | run | yes | pass | Five valid marks, average 67.00, 60.0% passing. |
| python marks.py | run | yes | pass | Ran with fictional stdin line 10,20,30. |

### 2.3 Baseline output

Commands run by Codex from project/ on the unchanged source.

```text
$ python -m unittest discover -v

----------------------------------------------------------------------
Ran 0 tests in 0.000s

NO TESTS RAN
Exit code: 5

$ python -m tabnanny -v marks.py
'marks.py': Clean bill of health.
Exit code: 0

$ python -m py_compile marks.py
Exit code: 0

$ python marks.py '85, 23, 45, 90, 92'
Valid marks count: 5
Average: 67.00
Highest:92
Lowest:23
Pass rate:60.0%
Exit code: 0

$ python marks.py '88, 47, -5, 101, abc, 73, 50, , 100'
Valid marks count: 5
Average: 71.60
Highest:100
Lowest:47
Pass rate:80.0%
Exit code: 0

$ python marks.py 50,49.5,0,100
Valid marks count: 4
Average: 49.88
Highest:100
Lowest:0
Pass rate:50.0%
Exit code: 0

$ python marks.py 'abc, , xyz'
NO VALID MARKS FOUND (
Exit code: 0

$ printf '%s\n' 10,20,30 | python marks.py
Enter marks (comma - seperated): Valid marks count: 3
Average: 20.00
Highest:30
Lowest:10
Pass rate:0.0%
Exit code: 0
```

### 2.4 Weaknesses and missing checks

Codex observations for student review.

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | The baseline has no automated tests. | Section 2.3 shows discovery ran zero tests and exited 5. | fact |
| 2 | A rounded mark can cross a validation or pass boundary. | Baseline project/marks.py:12,14,28 and the out-of-range and threshold probes in evidence/technical-probes.txt. | fact |
| 3 | An input stream that ends immediately emits a traceback. | Baseline project/marks.py:41 and the EOF probe in evidence/technical-probes.txt. | fact |
| 4 | The first baseline tree contains no project setup instructions. | git ls-tree -r --name-only 29d1f59 sis-05/project lists just marks.py. | fact |

### 2.5 Acceptance criteria

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | Five ordinary marks produce the same count, average, min, max and pass rate. | Run python marks.py "85, 23, 45, 90, 92". Expect 5, 67.00, 23, 92 and 60.0%. |
| AC2 | Empty, non-numeric and out-of-range tokens are excluded. | Run the mixed-input example in §2.3. Expect 5 valid marks and 71.60 average. |
| AC3 | 0 and 100 are valid and a mark of 50 passes. | Run python marks.py "50,49.5,0,100". Expect 4 marks and 50.0% passing. |
| AC4 | A list with zero valid marks gives the original no-result message. | Run python marks.py "abc, , xyz". Look for NO VALID MARKS FOUND. |
| AC5 | The CLI accepts a line from standard input without CLI arguments. | Pipe the fictional line 10,20,30 to python marks.py. Expect an average of 20.00. |

---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| Field | Value |
| --- | --- |
| File (project/AGENTS.md or project/CLAUDE.md) | project/AGENTS.md |
| Created or improved? | Created in 9d5d7b2 and updated with the regression command in b3ca6a3. |
| Does the assistant load it by itself? | not sure, it was pasted explicitly into the read-only context by Codex. |

### 3.2 What it covers

| Topic | Where in the file |
| --- | --- |
| Purpose | project/AGENTS.md → Purpose |
| Architecture | project/AGENTS.md → Architecture |
| Setup | project/AGENTS.md → Setup |
| Safe commands | project/AGENTS.md → Safe commands |
| Coding conventions | project/AGENTS.md → Coding conventions |
| Test expectations | project/AGENTS.md → Test expectations |
| Forbidden actions | project/AGENTS.md → Forbidden actions |

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

At baseline project/marks.py:3–36, process_marks parses the string, computes the values and prints an output format. A second consumer would have to capture stdout to reuse the results.

### 4.2 The pattern I evaluated

Codex evaluated Strategy. A Strategy can switch between calculation policies, such as different pass thresholds or weighting rules. The current CLI has one policy and one place where it makes pass and range decisions.

### 4.3 My decision, before and after

**Decision:** not warranted

Codex proposes keeping one calculation path because there is no second grading policy. Before and after the pattern decision, the entry point passes a string to process_marks, which derives and prints the summary. The student said they had yet to open the code, so the evaluation and the decision are assistant-proposed.

### 4.4 The acceptance criteria still hold

Same checks after the agent documentation commit. The code was still the baseline and discovery therefore found zero tests. The five sample CLI checks demonstrate AC1–AC5.

```text
$ python -m unittest discover -v

----------------------------------------------------------------------
Ran 0 tests in 0.000s

NO TESTS RAN
Exit code: 5

$ python -m tabnanny -v marks.py
'marks.py': Clean bill of health.
Exit code: 0

$ python -m py_compile marks.py
Exit code: 0

$ python marks.py '85, 23, 45, 90, 92'
Valid marks count: 5
Average: 67.00
Highest:92
Lowest:23
Pass rate:60.0%
Exit code: 0

$ python marks.py '88, 47, -5, 101, abc, 73, 50, , 100'
Valid marks count: 5
Average: 71.60
Highest:100
Lowest:47
Pass rate:80.0%
Exit code: 0

$ python marks.py 50,49.5,0,100
Valid marks count: 4
Average: 49.88
Highest:100
Lowest:0
Pass rate:50.0%
Exit code: 0

$ python marks.py 'abc, , xyz'
NO VALID MARKS FOUND (
Exit code: 0

$ printf '%s\n' 10,20,30 | python marks.py
Enter marks (comma - seperated): Valid marks count: 3
Average: 20.00
Highest:30
Lowest:10
Pass rate:0.0%
Exit code: 0
```

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

The student sent the prompt in chat. Codex answered from pasted baseline source, the agent instructions and the tracked file list. The dedicated checkout for that input was at local commit d11f5e3, whose GitHub counterpart is 9d5d7b2. The audit response itself used only the pasted text. Before and after, git status --porcelain printed nothing. Working-tree and staged diffs were empty. Project test commands were run outside this answer.

What you sent, exactly:

```text
Проведи аудит проекта Marks Analyzer в режиме чтения. Не изменяй и не создавай файлы. Найди возможные риски и для каждого укажи, где он виден в коде, к чему может привести и как его можно проверить. Не выдумывай результаты тестов. Если тесты не запускались, так и напиши.
```

The answer, pasted unedited:

```text
1. **Точность, `marks.py:12–16,28`.** Преобразование в `float` может округлить ввод до 50 или 100 до проверки диапазона и проходного балла. Для проверки передайте `49.9999999999999999` и `100.0000000000000001,50`.
2. **Ввод, `marks.py:37–43`.** Если stdin закрыт до чтения строки, `input()` может завершить CLI с traceback. Для проверки запустите программу без аргументов с пустым stdin.
3. **Поддерживаемость, `marks.py:3–36`.** Одна функция разбирает ввод, вычисляет статистику и печатает результат. При повторном использовании расчёта вызывающему коду придётся читать stdout. Проверьте, что возвращает `process_marks("70,80")`.
4. **Поддерживаемость, `marks.py:7–18,32–36`.** При частично неверном вводе программа может вывести итог без указания числа отброшенных значений. Сравните вывод для `70,abc` и `70`.
5. **Работа агента, дерево проекта.** В переданном списке файлов нет тестов. Проверка может завершиться без выполнения сценариев. Запустите `python -m unittest discover -v` и проверьте число найденных тестов.
6. **Работа агента, дерево репозитория.** В переданном списке нет `.github/workflows`. Если автоматической проверки действительно нет, изменения могут попасть в PR без свежего прогона. Проверьте список workflow и статусы проверок GitHub.
7. **Валидация, `marks.py:12–16`.** Python принимает `nan` и `inf` при вызове `float()`. Проверьте, могут ли они попасть в итог, передав `nan,inf,-inf,50`. Сравнения на строке 14 могут уже исключать все три значения.

В ходе этого аудита тесты не запускались. Наблюдения выше содержат гипотезы и способы их проверки.
```

### 5.2 The findings, investigated

Candidate labels below are based on the baseline checks performed by Codex. The student later reran the final suite in VS Code. The baseline probes and individual labels still need personal verification.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Rounded marks cross decision boundaries | correctness | project/marks.py:12–16,28 and two baseline CLI runs | confirmed | 49.9999999999999999 gives 100.0% passing. 100.0000000000000001 is counted with 50. |
| 2 | EOF crashes the CLI | correctness | Ran python marks.py with empty stdin | confirmed | EOFError at project/marks.py:41, exit 1. |
| 3 | Calculation is coupled to terminal output | maintainability | Read project/marks.py:3–36 | confirmed | The function computes local values and prints them without returning a summary. |
| 4 | Dropped tokens have no diagnostic | maintainability | Ran python marks.py "70,abc" and checked baseline project/marks.py:7–18,32–36 | confirmed | The mixed-input case prints the one-mark summary and no rejection warning. |
| 5 | Baseline coverage is absent | agent operations | Ran python -m unittest discover -v | confirmed | Zero tests ran at baseline. |
| 6 | There is no checked-in per-push workflow | agent operations | Ran git ls-tree -r --name-only HEAD .github on the audit checkout | confirmed | No tracked GitHub workflow. The check did not establish whether external CI exists. |
| 7 | Non-finite values might enter statistics | security | Ran python marks.py "nan,inf,-inf,50" | unsupported | The original range comparison excludes all three non-finite tokens. Only 50 is counted. |

---

## 6. Task 5 — risk register

### 6.1 The register

Codex draft scoring, pending the student’s personal verification and approval. Likelihood and impact are each 1–3. Scores multiply the two numbers.

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | correctness | Binary rounding → borderline mark changes classification → count or pass rate is wrong | project/marks.py | §5.2 item 1 | confirmed | 2 | 3 | 6 | Use exact decimal comparisons at the validation and pass boundaries. | Project owner | Run the two test_R1 methods. |
| R2 | correctness | Closed stdin → input raises EOFError → invocation exits with a traceback | project/marks.py | §5.2 item 2 | confirmed | 2 | 2 | 4 | Catch EOFError at the CLI and return a clear diagnostic and status. | Project owner | Run test_R2_empty_stdin_gets_a_clear_error. |
| R3 | maintainability | Statistics and stdout are coupled → a new consumer needs to parse text → future output changes become harder | project/marks.py | §5.2 item 3 | confirmed | 2 | 1 | 2 | Extract a value-returning report only when another consumer needs it. | Project owner | Check a second real consumer before introducing a boundary. |
| R4 | maintainability | Invalid tokens are skipped silently → malformed input gives partial results → someone can overlook rejected entries | project/marks.py | §5.2 item 4 | confirmed | 2 | 1 | 2 | Consider a rejected-entry count on stderr. | Project owner | Compare diagnostics for valid and mixed fictional inputs. |
| R5 | agent operations | No baseline tests → a code edit can run through no checks → a regression could be missed | missing: automated tests at baseline | §5.2 item 5 | confirmed | 2 | 1 | 2 | Use the new CLI tests and check test discovery output. | Project owner | Run the suite and confirm nonzero tests and exit 0. |
| R6 | agent operations | No checked-in CI → checks depend on a local run → a stale test result can reach review | missing: per-push CI workflow | §5.2 item 6 | confirmed | 2 | 1 | 2 | Require a dated local run for the reviewed commit until CI is added. | Project owner | Match a recorded run to the exact commit under review. |

### 6.2 The top two for action

1. **R1** — The baseline reproduces an incorrect passing result and admits an out-of-range mark. The report can misstate the core outcome. L2 × I3 = 6.
2. **R2** — The baseline exits with a traceback from an ordinary missing-input condition. L2 × I2 = 4.

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

Audit snapshot at 9d5d7b2, before mitigations.

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | no | python -m unittest discover -v found 0 tests in §4.4. |
| 1b | Lint or type check | no | Tabnanny checks indentation only. No project-wide lint or type policy was configured. |
| 1c | Build or run from a clean copy | yes | python marks.py "85, 23, 45, 90, 92" ran from a git archive of the audit snapshot. |
| 1d | Pinned dependencies | yes | project/marks.py imports sys from the standard library. There are zero third-party dependencies. |
| 2a | README accurate | yes | project/README.md documented working CLI, indentation and compile commands. |
| 2b | Reproducible setup | yes | The README states the Python version, working directory and lack of package installation. |
| 2c | AGENTS.md with safe commands and forbidden actions | yes | project/AGENTS.md contains both dedicated headings and the applicable commands. |
| 3a | CI | no | The audit snapshot contains no tracked .github/workflows file. |
| 3b | Logging an agent can read | yes | The CLI writes a readable summary and a message for an input with no valid marks. |
| 3c | Security safeguards | no | project/marks.py checks the numeric range, but the tree has no secret scan or safeguard check in a workflow. |
| 3d | Review gate before merge | yes | project/AGENTS.md requires a human to approve the diff and test evidence. |

### 7.2 The level and the missing evidence

**Level:** 0

**Missing evidence for the next level:** Level 1 needs 4/4 and the audit snapshot has 2/4. Rows 1a and 1b need an automated suite and a configured lint or type check. The final unit tests provide 1a, improving Level 1 coverage to 3/4. The final project still needs 1b to reach Level 1.

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:**

Codex checked the staged diff and used Decimal for range and threshold decisions. An all-Decimal output rewrite would broaden the change, so the existing summary formatting stays in use. The student has not personally approved this diff.

The test that fails before the fix (or why a test is not feasible):

```text
test_R1_does_not_count_a_mark_just_below_50_as_passing (test_marks.MarksCliTests.test_R1_does_not_count_a_mark_just_below_50_as_passing) ... FAIL
test_R1_rejects_marks_just_outside_the_valid_range (test_marks.MarksCliTests.test_R1_rejects_marks_just_outside_the_valid_range) ... FAIL
test_invalid_marks_are_ignored (test_marks.MarksCliTests.test_invalid_marks_are_ignored) ... ok
test_no_valid_marks_message (test_marks.MarksCliTests.test_no_valid_marks_message) ... ok
test_range_and_pass_threshold_are_inclusive (test_marks.MarksCliTests.test_range_and_pass_threshold_are_inclusive) ... ok
test_summary_for_valid_marks (test_marks.MarksCliTests.test_summary_for_valid_marks) ... ok

======================================================================
FAIL: test_R1_does_not_count_a_mark_just_below_50_as_passing (test_marks.MarksCliTests.test_R1_does_not_count_a_mark_just_below_50_as_passing)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/workspace/scratch/05573803a72a/repo/sis-05/project/test_marks.py", line 66, in test_R1_does_not_count_a_mark_just_below_50_as_passing
    self.assertIn("Pass rate:0.0%", run_marks("49.9999999999999999"))
AssertionError: 'Pass rate:0.0%' not found in ['Valid marks count: 1', 'Average: 50.00', 'Highest:50', 'Lowest:50', 'Pass rate:100.0%']

======================================================================
FAIL: test_R1_rejects_marks_just_outside_the_valid_range (test_marks.MarksCliTests.test_R1_rejects_marks_just_outside_the_valid_range)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/workspace/scratch/05573803a72a/repo/sis-05/project/test_marks.py", line 60, in test_R1_rejects_marks_just_outside_the_valid_range
    self.assertIn(
AssertionError: 'Valid marks count: 1' not found in ['Valid marks count: 3', 'Average: 50.00', 'Highest:100', 'Lowest:0', 'Pass rate:66.7%']

----------------------------------------------------------------------
Ran 6 tests in 0.077s

FAILED (failures=2)
```

The diff (git diff, source excerpt):

```text
diff --git a/sis-05/project/marks.py b/sis-05/project/marks.py
index 09f9916..fefb3df 100644
--- a/sis-05/project/marks.py
+++ b/sis-05/project/marks.py
@@ -1,8 +1,10 @@
 import sys
+from decimal import Decimal, InvalidOperation
 
 def process_marks(raw_input: str):
     tokens = raw_input.split(",")
     valid_marks = []
+    passing_count = 0
 
     for token in tokens:
         cleaned = token.strip() # оширемиз барлык пробелдер осы кодта оны очистка жасаймыз керек емес пробел 
@@ -10,12 +12,16 @@ def process_marks(raw_input: str):
             continue
         try:
             val = float(cleaned)
+            exact = Decimal(cleaned)
+        except (ValueError, InvalidOperation):
+            continue
 
-            if 0 <= val <= 100: # 0 ден 100 ге дейн аралык 
-                # если число болса немесе сохранияем int пен немесе float (90,0= true 85,5= false)
-                valid_marks.append(int(val)if val.is_integer() else val) 
-        except ValueError:
-            continue        
+        # Use the original decimal value for decisions at the thresholds.
+        if not exact.is_finite() or not 0 <= exact <= 100:
+            continue
+        valid_marks.append(int(val) if val.is_integer() else val)
+        if exact >= 50:
+            passing_count += 1
 
     count = len(valid_marks)
     if count == 0:
@@ -25,7 +31,6 @@ def process_marks(raw_input: str):
     avg = sum(valid_marks) / count
     highest = max(valid_marks)  
     lowest = min(valid_marks)
-    passing_count = sum(1 for m in valid_marks if m >= 50) # осы жерде валидта коп немесе тен 50 ге 1 for m in возвращает единичку 1 для каждого совпадения пример [85,15,30,90,92] 85 90 92
 
     pass_rate = (passing_count / count) * 100 # процент есептеймиз мысалы 3 5 * 100 = 60%
 
```

The full patch, including the new tests, is in commit 9b25127.

### 8.2 The second mitigation

**Risk:** R2

**What I changed, and what I rejected from the assistant's proposal:**

Codex checked the staged diff and handled EOFError at the CLI. Handling every exception would hide unrelated failures, so the handler is specific to EOF. The student has not personally approved this diff.

The test that fails before the fix (or why a test is not feasible):

```text
test_R1_does_not_count_a_mark_just_below_50_as_passing (test_marks.MarksCliTests.test_R1_does_not_count_a_mark_just_below_50_as_passing) ... ok
test_R1_rejects_marks_just_outside_the_valid_range (test_marks.MarksCliTests.test_R1_rejects_marks_just_outside_the_valid_range) ... ok
test_R2_empty_stdin_gets_a_clear_error (test_marks.MarksCliTests.test_R2_empty_stdin_gets_a_clear_error) ... FAIL
test_invalid_marks_are_ignored (test_marks.MarksCliTests.test_invalid_marks_are_ignored) ... ok
test_no_valid_marks_message (test_marks.MarksCliTests.test_no_valid_marks_message) ... ok
test_range_and_pass_threshold_are_inclusive (test_marks.MarksCliTests.test_range_and_pass_threshold_are_inclusive) ... ok
test_reads_marks_from_standard_input (test_marks.MarksCliTests.test_reads_marks_from_standard_input) ... ok
test_summary_for_valid_marks (test_marks.MarksCliTests.test_summary_for_valid_marks) ... ok

======================================================================
FAIL: test_R2_empty_stdin_gets_a_clear_error (test_marks.MarksCliTests.test_R2_empty_stdin_gets_a_clear_error)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/workspace/scratch/05573803a72a/repo/sis-05/project/test_marks.py", line 88, in test_R2_empty_stdin_gets_a_clear_error
    self.assertEqual(result.returncode, 2)
AssertionError: 1 != 2

----------------------------------------------------------------------
Ran 8 tests in 0.121s

FAILED (failures=1)
```

The diff (git diff, source excerpt):

```text
diff --git a/sis-05/project/marks.py b/sis-05/project/marks.py
index fefb3df..7edd15d 100644
--- a/sis-05/project/marks.py
+++ b/sis-05/project/marks.py
@@ -43,7 +43,11 @@ if __name__  == "__main__":
     if len(sys.argv) > 1:
         raw_input = " ".join(sys.argv[1:])
     else:
-        raw_input = input("Enter marks (comma - seperated): ")  
+        try:
+            raw_input = input("Enter marks (comma - seperated): ")
+        except EOFError:
+            print("No marks received on standard input.", file=sys.stderr)
+            raise SystemExit(2)
 
     process_marks(raw_input)        
 
```

The full patch, including the new tests, is in commit b3ca6a3.

### 8.3 The final checks

Final output from the Codex workspace.

```text
$ python -m unittest discover -v
test_R1_does_not_count_a_mark_just_below_50_as_passing (test_marks.MarksCliTests.test_R1_does_not_count_a_mark_just_below_50_as_passing) ... ok
test_R1_rejects_marks_just_outside_the_valid_range (test_marks.MarksCliTests.test_R1_rejects_marks_just_outside_the_valid_range) ... ok
test_R2_empty_stdin_gets_a_clear_error (test_marks.MarksCliTests.test_R2_empty_stdin_gets_a_clear_error) ... ok
test_invalid_marks_are_ignored (test_marks.MarksCliTests.test_invalid_marks_are_ignored) ... ok
test_no_valid_marks_message (test_marks.MarksCliTests.test_no_valid_marks_message) ... ok
test_range_and_pass_threshold_are_inclusive (test_marks.MarksCliTests.test_range_and_pass_threshold_are_inclusive) ... ok
test_reads_marks_from_standard_input (test_marks.MarksCliTests.test_reads_marks_from_standard_input) ... ok
test_summary_for_valid_marks (test_marks.MarksCliTests.test_summary_for_valid_marks) ... ok

----------------------------------------------------------------------
Ran 8 tests in 0.133s

OK
Exit code: 0

$ python -m tabnanny -v marks.py test_marks.py
'marks.py': Clean bill of health.
'test_marks.py': Clean bill of health.
Exit code: 0

$ python -m py_compile marks.py
Exit code: 0

$ python marks.py '85, 23, 45, 90, 92'
Valid marks count: 5
Average: 67.00
Highest:92
Lowest:23
Pass rate:60.0%
Exit code: 0

$ python marks.py '88, 47, -5, 101, abc, 73, 50, , 100'
Valid marks count: 5
Average: 71.60
Highest:100
Lowest:47
Pass rate:80.0%
Exit code: 0

$ python marks.py 50,49.5,0,100
Valid marks count: 4
Average: 49.88
Highest:100
Lowest:0
Pass rate:50.0%
Exit code: 0

$ python marks.py 'abc, , xyz'
NO VALID MARKS FOUND (
Exit code: 0

$ printf '%s\n' 10,20,30 | python marks.py
Enter marks (comma - seperated): Valid marks count: 3
Average: 20.00
Highest:30
Lowest:10
Pass rate:0.0%
Exit code: 0

$ python marks.py 100.0000000000000001,-1e-400,50
Valid marks count: 1
Average: 50.00
Highest:50
Lowest:50
Pass rate:100.0%
Exit code: 0

$ python marks.py 49.9999999999999999
Valid marks count: 1
Average: 50.00
Highest:50
Lowest:50
Pass rate:0.0%
Exit code: 0

$ python marks.py < /dev/null
Enter marks (comma - seperated): No marks received on standard input.
Exit code: 2
```

The student then ran the final unit suite in VS Code. The terminal screenshot shows **Ran 8 tests in 0.319s** and **OK**. The screenshot records the result of the final suite.

[Student VS Code test run](evidence/student-vscode-test-run.png)

Tests and checks I did not run, and why:

A full linter or type checker was not configured. Codex ran the indentation and compilation checks in Linux. The student screenshot records only the unit tests. No GitHub Actions workflow ran for this project. There is no third-party dependency audit to run.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 2 | 3 | 6 | 1 | 3 | 3 | Both test_R1 cases pass after the exact comparisons. |
| R2 | 2 | 2 | 4 | 1 | 2 | 2 | test_R2 checks an exact stderr message and exit status 2. |

**Remaining limitations and trade-offs:**

The risk scores are Codex proposals. Summary values retain the original float display behavior, so 49.9999999999999999 can display as 50 while its pass rate is correctly zero. Decimal uses the standard library exponent limits. Missing stdin still produces a nonzero exit to distinguish a failed invocation. R5 gained automated coverage in Task 7. R3, R4 and R6 remain.

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Propose a test for the current handling of non-finite mark tokens. |
| Isolation (branch or worktree) | Use a separate worktree and branch sis-05/nonfinite-test based on the reviewed commit. |
| Allowed files | Edit only sis-05/project/test_marks.py. Read marks.py and the project instructions. |
| Commands | From project/: python -m unittest discover -v, python -m tabnanny -v marks.py test_marks.py and python -m py_compile marks.py. Git diff and status for review. |
| Time limit | Allow 20 minutes, then leave a status note and stop. |
| Prohibited operations | No secrets, production deploys, destructive commands, dependency changes, pushes or merges. |
| Required artifacts | Return a change summary, diff, test output, compile result and any unverified risk. |
| Human approval, failure and rollback | The owner examines the diff and reruns the checks. A failure holds the review. Discard the isolated candidate or revert the approved commit if later checks expose a regression. |

### 9.2 Release decision

**Decision:** CONDITIONAL

Codex proposes releasing this version as a local CLI for fictional marks after the owner reviews the changes. The Linux run passed eight tests, including R1 around the pass and range boundaries and R2 for empty standard input. The student reran the final suite in VS Code and all eight tests passed. Bytecode compilation and the indentation check passed in Linux. R1 still has a display limitation from the existing floating-point formatting. R6 remains open because there is no checked-in CI. The final audit is still Level 0. The student’s decisions on the risk register and release are pending.

---

## 10. AI reflection

> The student wrote this reflection before the final VS Code test run recorded in §8.3.

Для этой работы я использовал Codex (точная версия модели не отображалась). Я дал ему код Marks Analyzer и попросил посмотреть, какие проблемы могут возникнуть при работе программы. Во время аудита файлы менять было нельзя. Ещё я попросил не придумывать результаты тестов и прямо говорить, если какая-то проверка не запускалась.

Самой полезной подсказкой для меня была проверка оценок около 50. Сначала округление кажется просто вопросом того, как число выглядит на экране. Но если округлить оценку чуть ниже 50 до сравнения с порогом, программа может засчитать её как проходную. Codex также обратил внимание на запуск без входных данных. Для пункта о слабой подсказке я бы взял предположение об отсутствии внешнего CI и объяснил, почему имеющихся результатов пока недостаточно, чтобы сделать вывод.

Сам я пока не открывал код и не запускал тесты. При выборе рисков я опирался на результаты Codex. Первым делом я бы подал оценку чуть ниже 50 и посмотрел, как она влияет на процент сдавших. Потом я бы запустил программу с пустым вводом и проверил, что она выводит и завершается ли без ошибки.

В AGENTS.md для меня важнее всего то, что в одном месте можно записать команды проверки и ограничения для агента. Например, там можно указать, как запустить тесты и какие изменения требуют согласования. В следующий раз я бы сам выполнил эти команды до исправления и после него. Тогда в отчёте я смог бы объяснить, что увидел при каждом запуске и почему решил, что исправление сработало.

---

## 11. AI evidence appendix

Exchanges from the actual ChatGPT Work conversation on 2 December 2026. The verification attributed to Codex below is assistant-run evidence.

### 11.1 Exchange 1

| Field | Value |
| --- | --- |
| Tool and date | ChatGPT Work / Codex, 2 December 2026 |
| Exact model | not displayed |
| Prompt (summary) | The student pasted the assignment and asked for the SIS 05 workflow: unchanged baseline, agent instructions, risk work and a PR. |
| Output I used | Codex selected the existing manual Marks Analyzer, recorded the unchanged baseline and added an operator README and AGENTS.md. |
| Problems I found in it | No baseline test suite existed. The setup did not identify the separately referenced SETUP.md. |
| Changes I made | Separated the documented setup from the original baseline commit. |
| How I verified it | Compared the Git blob hashes and ran the sample CLI, discovery, indentation and compile checks. |

### 11.2 Exchange 2

| Field | Value |
| --- | --- |
| Tool and date | ChatGPT Work / Codex, 2 December 2026 |
| Exact model | not displayed |
| Prompt (summary) | The student requested a read-only risk review in Russian and said to avoid inventing test results. The exact prompt is in §5.1. |
| Output I used | The seven candidate findings and their suggested checks in §5.1. |
| Problems I found in it | Repository contents alone cannot determine external CI. The suggested non-finite candidate did not enter the results. |
| Changes I made | Codex kept the missing checked-in workflow as R6 and marked the non-finite candidate unsupported. |
| How I verified it | Recorded a clean audit checkout before and after, opened the baseline source and ran the separate probes. |

### 11.3 Exchange 3

| Field | Value |
| --- | --- |
| Tool and date | ChatGPT Work / Codex, 2 December 2026 |
| Exact model | not displayed |
| Prompt (summary) | When asked how they had evaluated Strategy and the two priority risks, the student said they had yet to open the code and would rely on Codex. |
| Output I used | Codex proposed avoiding Strategy, ranked R1 and R2, and prepared the two narrowly scoped changes. |
| Problems I found in it | Codex ran the baseline verification. The student later reran the final suite. Independent approval of the findings and diffs is pending. |
| Changes I made | Added exact decimal comparisons and a specific EOF diagnostic with CLI regression tests. |
| How I verified it | Inspected both staged diffs, checked three tests fail before their fixes and ran the final eight-test suite. |

### 11.4 Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| L7 | The regex for prohibiting edits only recognizes English wording. The student’s verbatim Russian prompt prohibits changing and creating files. |
