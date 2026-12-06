"""Own-app browser checks; requires installed Playwright and Chromium.

Run from sis-06/: python tests/browser_checks.py
Only a loopback static server is used. No third-party site is opened.
"""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from pathlib import Path
from threading import Thread
import json
import os
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
handler = partial(SimpleHTTPRequestHandler, directory=str(ROOT / "code"))
server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
Thread(target=server.serve_forever, daemon=True).start()
try:
    with sync_playwright() as p:
        executable = os.environ.get("CHROMIUM_EXECUTABLE")
        browser = p.chromium.launch(headless=True, **({"executable_path": executable} if executable else {}))
        page = browser.new_page(viewport={"width": 1100, "height": 1000})
        page_errors = []
        page.on("pageerror", lambda e: page_errors.append(str(e)))
        page.goto(f"http://127.0.0.1:{server.server_port}/")
        page.get_by_role("button", name="Check stock").click()
        assert page.locator("#result").inner_text() == "AVAILABLE: Enough stock."
        page.screenshot(path=str(ROOT / "evidence/code-demo.png"), full_page=True)
        print("B1 PASS browser form shows AVAILABLE for stock 10, request 3, READY.")
        page.locator("#requested").fill("100")
        assert page.locator("#result").inner_text() == "Inputs changed. Check stock again."
        page.get_by_role("button", name="Check stock").click()
        assert page.locator("#result").inner_text().startswith("INVALID:")
        page.screenshot(path=str(ROOT / "evidence/code-invalid.png"), full_page=True)
        print("B2 PASS editing clears stale output; request 100 then shows INVALID.")
        page.locator("#stock").fill("")
        page.locator("#requested").fill("3")
        page.get_by_role("button", name="Check stock").click()
        assert page.locator("#result").inner_text().startswith("INVALID:")
        print("B3 PASS empty stock remains invalid in the actual browser.")
        page.locator("#stock").fill("10")
        page.locator("#source").select_option("ERROR")
        page.get_by_role("button", name="Check stock").click()
        assert page.locator("#result").inner_text() == "ERROR: Stock source unavailable. Try again."
        print("B4 PASS explicit source ERROR shows failure feedback.")
        page.locator("#source").select_option("READY")
        for _ in range(2):
            page.get_by_role("button", name="Check stock").click()
            assert page.locator("#result").inner_text() == "AVAILABLE: Enough stock."
        assert page.locator("#stock").input_value() == "10"
        print("B5 PASS repeated checks retain quantity and the same answer.")
        result = page.evaluate("""async () => {
          const {render, present} = await import('./output.js');
          const {decide} = await import('./logic.js');
          render(document.querySelector('#result'), {status:'INVALID', message:'<script>window.stockInjected=true</script>'});
          return {text:document.querySelector('#result').textContent,
            scriptCount:document.querySelector('#result').querySelectorAll('script').length,
            injected:window.stockInjected === true,
            hostileStatus:decide({stock:'<script>alert(1)</script>',requested:3,source:'READY'}),
            unknown:present(Object.create(null))};
        }""")
        assert result["scriptCount"] == 0 and not result["injected"]
        assert result["hostileStatus"] == "INVALID"
        assert result["unknown"]["status"] == "ERROR"
        assert "<script>" in result["text"]
        assert page_errors == []
        print("B6 PASS hostile text is literal, creates no script node and does not execute; non-string status returns ERROR.")
        print("SUMMARY 6/6 browser checks passed; uncaught page errors=0.")
        (ROOT / "evidence/browser-observations.json").write_text(json.dumps(result, indent=2) + "\n")
        browser.close()
finally:
    server.shutdown()
    server.server_close()
