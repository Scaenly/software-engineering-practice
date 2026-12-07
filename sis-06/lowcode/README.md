# Google Sheets implementation

Platform: Google Sheets, no paid plan or paid feature used. The account's subscription tier
was not inspected. This feature uses ordinary formulas available in a free Google account.

Live workbook: https://docs.google.com/spreadsheets/d/1JMIycrKcQtrCaE0J0uE1PIZXLYx_wwq68fxwOZMfvOc/edit

`stock-check.xlsx` is the native Google Sheets export. `native-formulas.json` contains the
formulas read from Google Sheets after conversion. Locale ru_RU uses semicolons in the
live formula strings. No Apps Script, macros, add-ons or builder AI were used.

On `Stock Check`, rows 6–17 are T1–T12. Edit C (stock), D (requested) and E (source).
F validates types, integrality, bounds and the exact source enum. G decides the status.
H formats the message. The same formulas can be copied to a new row with relative references.

The source choices are READY and ERROR. ERROR is an explicit local input with real formula
feedback. There is no connected warehouse and no real outage was induced. No reservations,
database, live inventory or payment process is implemented on either side.

Live result evidence: `../evidence/lowcode-native-results.json`. Recalculation evidence:
`../evidence/lowcode-repeat-results.json` changes T7 from request 3 to 11, restores 3,
then submits 3 a second time. The status becomes INSUFFICIENT, AVAILABLE, AVAILABLE.
The source export was downloaded before that restored-input demonstration, so its final
values match the restored live sheet.

`../evidence/native-export-preview.png` is a rendered preview of the native export,
not a screenshot of the Google Sheets UI. The browser requested Google login, so the
student later supplied ../evidence/lowcode-demo.png on 2026-12-07: a VS Code screenshot displaying the saved table capture. It shows inputs, validation and visible statuses, with the right-hand Feedback column outside the view. It is preserved unchanged and does not prove a new independent full-suite execution. A warning-only protected range now prompts before edits to F6:H17, but the owner can still override it. The native export may not retain Google-specific warning behaviour; the live protection receipt is in evidence/lowcode-protection.json. Sharing metadata reported owner-only
access. The workbook was not made public; the repository export is available to the grader.
