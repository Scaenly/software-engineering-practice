# Marks Analyzer

This Python command-line program summarizes comma-separated marks. It uses
marks in the 0–100 range, ignores invalid entries, and counts marks of 50 or
higher as passing. Use fictional marks in examples and tests.

## Run and check

Use Python 3.12 or later. The project uses only the Python standard library.
From this directory (`sis-05/project/`):

    python marks.py "85, 23, 45, 90, 92"
    python marks.py
    python -m tabnanny -v marks.py
    python -m py_compile marks.py

The first command prints five valid marks, an average of 67.00 and a pass rate
of 60.0%. The second reads one line from standard input. The third checks
indentation ambiguity. The fourth checks whether the source compiles to Python
bytecode.
