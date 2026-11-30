"""V1 browser regression. Run against the app dev server with Python Playwright installed.

    python tests/check_clock_ui.py http://localhost:5173

Install Chromium for Playwright or set CHROMIUM_EXECUTABLE to a local browser.
"""
import argparse
import os
from datetime import datetime, timezone

from playwright.sync_api import expect, sync_playwright


def check_clock(url):
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=os.getenv("CHROMIUM_EXECUTABLE"))
        page = browser.new_page(timezone_id="UTC")
        page.clock.install(time=datetime(2026, 11, 30, 10, 58, 59, tzinfo=timezone.utc))
        page.goto(url)
        page.get_by_label("Start time").fill("11:00")
        page.get_by_label("End time").fill("11:30")
        page.get_by_role("button", name="Check availability", exact=True).click()
        available = page.get_by_text("Available — this slot is free.", exact=True)
        expect(available).to_be_visible()
        page.get_by_role("button", name="Explain availability", exact=True).click()
        generated = page.get_by_text("Generated explanation (mock)", exact=True)
        expect(generated).to_be_visible()

        page.clock.run_for(92_000)
        expect(page.get_by_text("Current time", exact=True).locator("..")).to_contain_text("11:00")
        expect(available).to_have_count(0, timeout=1500)
        expect(generated).to_have_count(0)
        expect(page.get_by_text("Unavailable — this slot cannot be booked.", exact=True)).to_be_visible()
        browser.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("url", help="Application URL without the frozen ?test=1 fixture")
    args = parser.parse_args()
    check_clock(args.url)
    print("PASS V1 AC1: reaching the start time refreshes the decision and clears its old explanation")
