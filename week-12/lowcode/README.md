# Google Sheets low-code build

This export reproduces the fictional low-code checker. Its live service link, resource identifier and private account metadata are omitted from the public repository. No public sharing or paid feature was enabled.

Smart_Campus_Lowcode.xlsx is an actual native builder export after restoring T1. Import it into a new Google Sheet to reproduce the build without access to the private original. Its sheet is Checker. Edit B6 start, B7 durationMinutes, B8 roomBlocked (no/yes), and B9 now. B12:B14 are calculated outputs. E7:G8 are fixed bookings; F12:F15 are helpers. Times are text HH:MM, and duration is a numeric whole number. Do not replace output/formula cells. Native formulas.json uses the spreadsheet's semicolon separators; your locale may display commas.

The cell input block serves as the form; no separate Google Form or backend exists. Every rule is in formulas. T1–T8 ran against the actual native spreadsheet, not hand-entered output values. Native results are in ../evidence/lowcode-runtime.json. abc, -5 and a literal image-tag string were also calculated by the native engine, in lowcode-security.json. This is API runtime verification, not manual browser DAST.

The cloud browser is signed out of Google, so the requested working builder screenshot and manual browser security check are still pending. A local render of the exported workbook is only a layout preview and is not passed off as a screenshot. No real booking data, Apps Script, macros, external connectors or real API keys are used. Owners can overwrite formulas/bookings; owner-only permissions reduce exposure but do not enforce immutability against editing.
