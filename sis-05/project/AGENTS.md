# Marks Analyzer agent instructions

## Purpose

Summarize fictional, comma-separated marks in a local Python CLI.

## Architecture

`marks.py` handles the CLI entry point and defines `process_marks(raw_input)`,
which parses input, calculates the summary and prints it.

## Setup

Use Python 3.12 or later and work from `sis-05/project/`. The standard library
provides all dependencies. Follow the commands in the project README.

## Safe commands

- Run: `python marks.py "85, 23, 45, 90, 92"`
- Tests: `python -m unittest discover -v`
- Indentation check: `python -m tabnanny -v marks.py test_marks.py`
- Build check: `python -m py_compile marks.py`

## Coding conventions

Use four-space indentation. Keep CLI input handling at the entry point. Keep
valid-range and pass-threshold behavior explicit. Preserve existing output for
the documented examples unless the task explicitly changes it.

## Test expectations

Rerun the documented sample and check that it reports five marks, an average of
67.00 and a pass rate of 60.0%. Exercise invalid tokens, the boundaries 0 and
100, and the threshold of 50. When changing behavior, demonstrate the specific
regression with a focused test. Inspect all test, indentation and build output.

## Forbidden actions

- Never commit secrets, read credentials or use real personal data.
- Never deploy to production.
- Never run destructive commands.
- Never make dependency changes without human review.

A human must approve the diff and its test evidence before merge.
