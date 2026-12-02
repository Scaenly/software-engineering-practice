import subprocess
import sys
import unittest
from pathlib import Path

PROJECT_DIR = Path(__file__).resolve().parent


def run_marks(raw_input):
    return subprocess.run(
        [sys.executable, "marks.py", raw_input],
        cwd=PROJECT_DIR,
        capture_output=True,
        text=True,
        check=True,
    ).stdout.splitlines()


class MarksCliTests(unittest.TestCase):
    def test_summary_for_valid_marks(self):
        self.assertEqual(
            run_marks("85, 23, 45, 90, 92"),
            [
                "Valid marks count: 5",
                "Average: 67.00",
                "Highest:92",
                "Lowest:23",
                "Pass rate:60.0%",
            ],
        )

    def test_invalid_marks_are_ignored(self):
        self.assertEqual(
            run_marks("88, 47, -5, 101, abc, 73, 50, , 100"),
            [
                "Valid marks count: 5",
                "Average: 71.60",
                "Highest:100",
                "Lowest:47",
                "Pass rate:80.0%",
            ],
        )

    def test_range_and_pass_threshold_are_inclusive(self):
        self.assertEqual(
            run_marks("50,49.5,0,100"),
            [
                "Valid marks count: 4",
                "Average: 49.88",
                "Highest:100",
                "Lowest:0",
                "Pass rate:50.0%",
            ],
        )

    def test_no_valid_marks_message(self):
        self.assertEqual(run_marks("abc, , xyz"), ["NO VALID MARKS FOUND ("])

    def test_R1_rejects_marks_just_outside_the_valid_range(self):
        self.assertIn(
            "Valid marks count: 1",
            run_marks("100.0000000000000001,-1e-400,50"),
        )

    def test_R1_does_not_count_a_mark_just_below_50_as_passing(self):
        self.assertIn("Pass rate:0.0%", run_marks("49.9999999999999999"))

    def test_reads_marks_from_standard_input(self):
        result = subprocess.run(
            [sys.executable, "marks.py"],
            cwd=PROJECT_DIR,
            input="10,20,30\n",
            capture_output=True,
            text=True,
            check=True,
        )
        self.assertIn("Average: 20.00", result.stdout)
        self.assertEqual(result.stderr, "")

    def test_R2_empty_stdin_gets_a_clear_error(self):
        result = subprocess.run(
            [sys.executable, "marks.py"],
            cwd=PROJECT_DIR,
            input="",
            capture_output=True,
            text=True,
        )
        self.assertEqual(result.returncode, 2)
        self.assertEqual(result.stderr, "No marks received on standard input.\n")
