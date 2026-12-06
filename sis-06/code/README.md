# Fictional Stock Check

Run from `sis-06/code/` using Python 3 and Node.js 18 or newer. No packages need installing.

```text
node ../tests/run_feature_tests.mjs
python -m http.server 8766 --bind 127.0.0.1
```

Open http://127.0.0.1:8766/ in a browser. Stop the server with Ctrl+C.
The server is a local static-file development server. The application computes in the browser.
`validation.js` validates typed inputs, `logic.js` chooses a status, and `output.js`
formats output using textContent. `app.js` connects the form to these modules.

The source status control is an explicit fictional input, not a live integration.
ERROR exercises actual local failure feedback. The demo does not reserve or persist stock.
Changing a row/input and checking again is a fresh calculation.

The shared contract and cases are in `../tests/contract.json` and `../tests/cases.json`.
Both were committed before implementation. All implementation and automated runs were
prepared by Codex. Student inspection and approval remain required.

Optional browser checks: `python ../tests/browser_checks.py` from this directory.
They require the Playwright Python package and its installed Chromium browser.
`CHROMIUM_EXECUTABLE` may select an existing browser executable. In the preparation
environment the browser executable was unavailable and the official download returned
HTTP 403, so this suite is NOT RUN. It is not included in the 12/12 module result.
