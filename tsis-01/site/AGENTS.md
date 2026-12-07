# Scope

Maintain this static, three-language personal learning portfolio. Approved public content only: Yerassyl Arystanbek; KBTU Information Systems; Smart Campus and Stock Check as AI-assisted course prototypes; cars and football; past FC Kairat Academy and FC Mustang training; business/marketing activity without invented company/results; owning a 2023 BMW M3 as a future aspiration. Never invent biography, awards, project capabilities, ownership, employers, endorsements or other people. Do not add private identifiers, addresses, phone numbers, grades, documents or credentials.

# Commands

From this directory: `python -m http.server 8000`. Open `http://localhost:8000/`. No build step or package installation. From the parent assignment directory, the supplied `python tests/check_tsis.py` and `python tests/validate_submission.py` read submission evidence; do not edit them and do not confuse their output with browser tests.

# Conventions

Semantic English HTML must remain useful without JavaScript. Keep style, controller and dictionaries separate. Match translation keys in all three JSON files. Insert translations using textContent, not innerHTML. Allowlist kk, ru and en. Keep English fallback, translated metadata, native labelled form, clear status messages, current path/hash and visible keyboard focus. Keep local assets and system fonts; no third-party runtime dependency, persistent storage, trackers, backend or fake contact submission. Respect reduced motion. Use original visual assets or user-approved/licensed photographs with documented provenance. The user has approved portrait and football-photo publication (including permission from the other players); the car photo is CC0, credited in PHOTO_CREDITS.md. Keep translated meaningful alt text and preserve the 300 KB resource budget. Do not change assignment evidence or Git state unless specifically authorized.

# Acceptance criteria

- All six anchors work: home, education, projects, beyond, direction, contact.
- Complete kk/ru/en content, metadata, lang attribute and form feedback; URL language matches visible content and switching preserves the section.
- Invalid language and failed translation loading visibly fall back to English. Useful English and exact approved contacts remain without JavaScript.
- Keyboard-operable form/menu, skip link, logical headings, visible focus and AA text contrast.
- No horizontal overflow at 360, 768 and 1440 CSS pixels; targets at least 44 by 44 CSS pixels.
- Exact profile URLs: https://github.com/Scaenly, https://t.me/scaenly, https://www.instagram.com/scaev.n/.
- Honest past training, prototype status and future aspiration; accurate privacy statement.
- Local first-load resources target under 300 KB uncompressed; mobile Lighthouse 90 is a target until measured.
- Verify HTTPS and assets on the real InfinityFree URL before declaring launch. Record only executed observations; no fabricated tests or student decisions.
