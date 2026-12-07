# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Yerassyl Arystanbek
**Group:** 16:00-17:00
**Date:** 2026-12-07

Technical co-authored draft. Student-approved public facts are distinguished from AI-assisted requirements and decisions. No tests, launch, user feedback, translation review or reflection are fabricated.

## 1. Setup

|  |  |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | VS Code (free editor) and ChatGPT Work / Codex in the existing account. No purchase is authorized. The account is an existing Plus account; do not mislabel it as a free AI plan. A free-token-only course requirement needs student/teacher confirmation or a documented free VS Code AI workflow before final submission. |
| Assistant (tool) | ChatGPT Work / Codex; one additional AI agent explicitly authorized by the student; actual exchanges retained. |
| Exact model (with its version, or `not displayed`) | not displayed |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | Static semantic HTML, CSS and JavaScript; no framework, database, authentication or runtime third-party service. |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh (kk), Russian (ru), English (en). |
| Hosting (InfinityFree, the subdomain) | InfinityFree free subdomain required; account and public URL not yet created. No launch is claimed. |

## 2. Task 1 — requirements baseline and Agile plan



### 2.1 Baseline

AI-assisted baseline recorded before code. The student supplied the public content and style; the formal requirements remain proposals for their own review.

|  |  |
| --- | --- |
| Target audience | Teachers, classmates and potential collaborators interested in a student’s learning and interests. |
| User goals | Understand background; inspect course prototypes; explore interests; choose a language; find approved public contact profiles. |
| Scope | One personal portfolio with six sections, kk/ru/en, a language form, desktop/mobile styling, safe external profile links and a short privacy statement. |
| Constraints | Static files compatible with InfinityFree; no purchase; no private identifiers or phone; truthful content; no other people or copied personal templates; preserve engineering evidence. |
| Risks | Unreviewed translations, unsupported biography claims, unavailable hosting/signup, inaccessible controls, incomplete launch/user-test evidence, and confusing aspirations with current ownership. |
| Exclusions | No real student records, grades, private documents, personal phone/address, backend contact collection, analytics, authentication, payments, employer/client claims, current professional-football status or unconfirmed awards. |

### 2.2 Requirements

The following are AI-assisted proposals aligned with the student’s stated intent. IDs are stable from CP1.

| ID | Functional requirement |
| --- | --- |
| FR-01 | Display the approved name, university and Information Systems major. |
| FR-02 | Provide navigation to Home, Education, Projects, Beyond IT, Direction and Contact using stable anchors. |
| FR-03 | Present essential content, navigation, controls, feedback and metadata in kk, ru and en. |
| FR-04 | Switch languages while retaining the current section hash and updating the URL and html lang. |
| FR-05 | Identify Smart Campus and Stock Check as AI-assisted course prototypes, with truthful descriptions and repository evidence. |
| FR-06 | Present cars, football, previous FC Kairat Academy and FC Mustang training, business/marketing activity, and a 2023 BMW M3 as a future personal aspiration. |
| FR-07 | Provide clearly labelled links to the three approved public contact profiles. |
| FR-08 | Display an accurate privacy statement and omit private identifiers, phone, address, grades, documents and other people. |
| FR-09 | Provide a keyboard-operable language-selection form with translated feedback and allowlisted language values. |
| FR-10 | Keep useful English content and contact links available when JavaScript is unavailable. |

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | responsiveness | At 360, 768 and 1440 CSS pixels, content has no horizontal overflow and controls remain usable. |
| NFR-02 | usability | Every section is reachable through one navigation activation; interactive targets are at least 44 by 44 CSS pixels. |
| NFR-03 | accessibility | Provide semantic landmarks, logical headings, skip link, labelled form controls, visible focus and WCAG AA text contrast. Respect reduced-motion preference. |
| NFR-04 | privacy | Publish only approved facts and public handles; use no trackers, cookies, persistent browser storage or private documents. |
| NFR-05 | security | The released InfinityFree URL uses HTTPS without mixed content; no secrets; language values allowlisted; translated text uses textContent, never executable HTML. |
| NFR-06 | performance | First-load local resources total less than 300 KB uncompressed; no third-party runtime dependencies; mobile Lighthouse 90 is a target until actually measured. |
| NFR-07 | maintainability | Keep layout, CSS, controller and translations separate; all three languages have identical keys; document scope, commands and acceptance criteria. |

### 2.3 User stories and acceptance criteria

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a visitor I want to understand Yerassyl’s background so I can assess its relevance. |
| US-02 | As a visitor I want direct section navigation so I can find relevant information. |
| US-03 | As a multilingual visitor I want a complete language experience while keeping my location. |
| US-04 | As a reviewer I want honest descriptions so I can distinguish prototypes, past experience and future ambitions. |
| US-05 | As a potential collaborator I want public contacts and an accurate privacy statement. |
| US-06 | As a mobile or keyboard visitor I want accessible controls and dependable fallback behaviour. |

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | The page is loaded | I read Home and Education | The approved name, KBTU and Information Systems appear without invented qualifications. |
| AC-02 | US-02 | Any section is open | I activate a navigation link | Its labelled section becomes visible and its heading is not obscured. |
| AC-03 | US-03 | The Projects section is open in one language | I apply another supported language | Essential content and metadata change, html lang and URL match, and #projects is retained. |
| AC-04 | US-04 | Projects, Beyond IT and Direction are available | I read these sections | Both projects identify AI assistance, football training is historical, and BMW M3 2023 is clearly a future aspiration. |
| AC-05 | US-05 | Contact is available | I inspect each contact link and the privacy text | Links use the approved destinations and data handling is described accurately. |
| AC-06 | US-06 | The viewport is 360 pixels wide | I navigate and apply a language by keyboard | Controls are visible, focus is apparent, and no horizontal overflow occurs. |
| AC-07 | US-06 | The URL language is unsupported or JavaScript is unavailable | I load the page | Readable English content and approved contact links remain available without unsafe HTML execution. |

### 2.4 Backlog

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Confirm content and baseline; record privacy decisions | All | must | 1 | CP1 draft |
| Sitemap, wireframes, behavioural and structural diagrams | All | must | 1 | Planned before implementation |
| Semantic prototype, navigation, English fallback and initial-output preservation | FR-01, FR-02, FR-05–08, FR-10 | must | 1 | Not built yet |
| Start free InfinityFree account and HTTPS setup | NFR-05 | must | 1 | Student has no account yet |
| Complete translation dictionaries and language-form behaviour | FR-03, FR-04, FR-09 | must | 2 | Not built yet |
| Execute tests, debug/refactor and obtain agent review | All | must | 2 | Not run yet |
| Student translation review and real classmate user test | NFR-03, FR-03 | must | 2 | Pending people, not simulated |
| Public HTTPS checks, screenshots, tag and reflection | All | must | 2 | Pending deployment |

### 2.5 Checkpoints

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-07 | 98a0dfa74b69d80ff8a857a0d2bba2948cb90500 | Student confirmed content, style and agent participation. | Requirements and content/privacy baseline, original handout and unchanged checkers. |
| CP2 Design | 2026-12-07 | Recorded in Git history after this snapshot | Dark sporty style selected by student. | Sitemap, two pre-implementation wireframes, sequence/component sources and explicit architecture trade-offs. |
| CP3 Prototype |  |  |  | Not yet completed. |
| CP4 Quality |  |  |  | Not yet completed. |
| CP5 Launch |  |  |  | Not yet completed; do not label unlaunched work as a launch. |

## 3. Task 2 — content, privacy and ethics



### 3.1 Content inventory

Only approved biography text and original decorative artwork are planned. Language availability is not claimed until files exist.

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Name, KBTU and Information Systems introduction | pending | pending | pending | Student profile/context; Yerassyl Arystanbek | Student-approved public profile scope; review wording before launch. |
| Course prototypes: Smart Campus and Stock Check | pending | pending | pending | Student’s own course repository, AI assistance disclosed | Own project descriptions; no claim of commercial deployment. |
| Cars, football, FC Kairat Academy and FC Mustang past training | pending | pending | pending | Student’s 2026-12-07 message | Approved public autobiographical facts; no club logos, endorsement or current professional status. |
| Business/marketing interest and BMW M3 2023 aspiration | pending | pending | pending | Student’s 2026-12-07 message | Approved; aspiration is not current car ownership or business success. |
| Telegram, Instagram and GitHub profiles | pending | pending | pending | Student-provided public handles | Student explicitly asked to publish these profiles. |
| Original geometric pitch/car illustration | n/a | n/a | n/a | New artwork for this project | No copied photo, logo or other person. |
| High-school name, grades, certificate/ID documents, unconfirmed awards | n/a | n/a | n/a | Not provided or not approved | Omitted; no invention and no document publication. |

### 3.2 Personal details

| Detail | Decision | Why |
| --- | --- | --- |
| Name, university and major | public | Within the approved personal portfolio scope. |
| Cars, football, past academy/club training, business/marketing | public | Student explicitly supplied these interests for this site. |
| 2023 BMW M3 | public | Only as a future personal goal; not owned-car evidence. |
| Telegram @scaenly and Instagram @scaev.n | public | Explicitly requested public contacts. |
| GitHub Scaenly | public | Project/contact evidence; no private credentials. |
| Student identifier, phone, home address, grades and documents | omitted | Forbidden by the assignment and unnecessary for a public portfolio. |
| High school, unconfirmed awards, other people/photos | omitted | No approved exact information or permissions were supplied. |
| Authentication-protected private content | omitted | No authentication or private area is needed. |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | Publishing an identifier, phone, address, grades or private documents. | Approved content allowlist; scan site/ and final URL; keep declaration outside site/. |
| Copyright | Using club/BMW logos, stock photos or another person’s image without permission. | Use original abstract vector artwork and system fonts; no third-party logos or photos. |
| False claims | Implying professional playing, current BMW ownership, clients, revenue or production deployments. | Past-tense training, future-goal wording and explicit AI-assisted coursework labels. |
| Bias in generated text | Overstated English copy or misleading Kazakh/Russian translations. | Plain factual wording in all languages; require the student’s language review before launch. |
| Account security | Exposing InfinityFree or profile credentials in Git or screenshots. | No credentials in files or tools output; use secure/manual authentication; show no account panel secrets in evidence. |

### 3.4 Contact method

Approved public links are https://github.com/Scaenly, https://t.me/scaenly and https://www.instagram.com/scaev.n/. The site itself will not collect messages, e-mail addresses or phone numbers. These external services have their own data policies; opening a link leaves the portfolio. The language-selection form is local-only and is not a contact-submission backend.

## 4. Task 3 — software design and UML



### 4.1 Sitemap and wireframes

See design/sitemap.md. The six sections are #home, #education, #projects, #beyond, #direction and #contact. The three ?lang= language states retain the same anchors.

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | design/wireframe-desktop.svg |
| Mobile | design/wireframe-mobile.svg |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | sequence | design/language-sequence.mmd |
| Structure | component | design/components.mmd |

### 4.3 Architecture

AI-assisted architecture proposal, recorded before implementation.

| | |
| --- | --- |
| Page or component structure | One semantic index.html with six sections, one local stylesheet, one language controller and separate translation dictionaries. Original SVG art is decorative. |
| Navigation | Stable hash links and a mobile menu; skip link to the main content; external contact links visibly labelled. |
| Language switching | Native select and submit form; validate an allowlist, update text/metadata/html lang, replace only the lang query and preserve the active section hash. English HTML is the no-JS/data-failure fallback. |
| Storage | URL query state only; no cookies, localStorage, sessionStorage, database, analytics or contact-message storage. |

### 4.4 Design decisions

These are AI-assisted design trade-offs for the student's own review, not claims of unaided student judgement.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | One anchored semantic page with a compact language form. | Multiple independently translated pages. | Easier to retain a section on switching and explain in defence; less suitable for a large future portfolio. |
| 2 | Separate dictionaries and safe textContent updates with English initial HTML. | Duplicated HTML pages or an external translation service. | No paid service or user-data transfer; initial English fallback needs consistency checks against its dictionary. |
| 3 | Original geometric SVG, dark background and restrained lime accents. | Club/BMW logos or stock photographs. | Distinct personal visual direction without copyright/endorsement risk; it conveys interests without a portrait or car ownership claim. |
| 4 | Public profile links and no contact backend. | Collecting visitor messages or adding a decorative login. | Fewer security/privacy risks and free-hosting dependencies; messages happen on external platforms with their own policies. |

### 4.5 Reused components

| Component | Where it is used | Licence |
| --- | --- | --- |
| none | No copied template, CSS framework, icon set, hosted font or third-party runtime library is planned. System fonts and original project artwork/code only. | No third-party runtime licence dependency; disclose AI assistance and review any later addition. |

## 5. Task 4 — vibe-coded implementation



### 5.1 The first version

**First usable output, committed unchanged:** (the commit hash)

The exact initial prompt:

```text
(paste here)
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | |
| Placeholder text | |
| Fabricated claims | |
| Exposed secrets | |
| Unnecessary packages | |

---

## 6. Task 5 — the three-language experience



### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality



### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review



### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch



### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->

