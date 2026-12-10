# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Yerassyl Arystanbek
**Group:** 16:00-17:00
**Date:** 2026-12-07

Technical co-authored draft. Student-approved public facts are distinguished from AI-assisted requirements and decisions. No test result, stable release, user feedback, translation review or reflection is fabricated. Initial hosting observations and later DNS failure are both preserved.

## 1. Setup

|  |  |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | VS Code (free editor) and ChatGPT Work / Codex in the existing account. No purchase is authorized. No new subscription or credits were purchased for this task. Free-token-only compliance has not been certified and requires student verification; no free-plan-only claim is made. |
| Assistant (tool) | ChatGPT Work / Codex; one additional AI agent explicitly authorized by the student; actual exchanges retained. |
| Exact model (with its version, or `not displayed`) | not displayed |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | Static semantic HTML, CSS and JavaScript; no framework, database, authentication or runtime third-party service. |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh (kk), Russian (ru), English (en). |
| Hosting (InfinityFree, the subdomain) | Free InfinityFree hosting; original subdomain remained unavailable. Additional yerassyl-portfolio.rf.gd in the same account serves the eleven-file photo release over HTTPS. Fresh reloads, six navigation paths and all three language choices passed; student confirmed the site and translations. Release tag and student-supplied reflection recorded on 2026-12-10; remaining limits are in §9. |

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
| Sitemap, wireframes, behavioural and structural diagrams | All | must | 1 | Prepared and committed in CP2 |
| Semantic prototype, navigation, English fallback and initial-output preservation | FR-01, FR-02, FR-05–08, FR-10 | must | 1 | Implemented in CP3; checked in CP4 |
| Start free InfinityFree account and HTTPS setup | NFR-05 | must | 1 | Account created by student; working alternate domain independently confirmed; full quality review pending |
| Complete translation dictionaries and language-form behaviour | FR-03, FR-04, FR-09 | must | 2 | Implemented in CP3; checked in CP4 |
| Execute tests, debug/refactor and obtain agent review | All | must | 2 | Technical checks executed; student checks pending |
| Student translation review and real classmate user test | NFR-03, FR-03 | must | 2 | Student confirmed kk/ru/en; friend role and observed mobile/project tasks documented with screenshots |
| Public HTTPS checks, screenshots, tag and reflection | All | must | 2 | HTTPS desktop checks, source tag, student-supplied reflection and real peer/mobile screenshots recorded |

### 2.5 Checkpoints

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-07 | 98a0dfa74b69d80ff8a857a0d2bba2948cb90500 | Student confirmed content, style and agent participation. | Requirements and content/privacy baseline, original handout and unchanged checkers. |
| CP2 Design | 2026-12-07 | 0907a0f7dc2557edeba6ef7e3e5e36909da8d635 | Dark sporty style selected by student. | Sitemap, two pre-implementation wireframes, sequence/component sources and explicit architecture trade-offs. |
| CP3 Prototype | 2026-12-07 | 3f30a107d22ebe180b56c2ea51000067a3196304 | Exact implementation request saved. | First usable output committed unchanged; local prototype, no deployment claim. |
| CP4 Quality | 2026-12-07 | a94a7ebf3448bf165996902a3a6ce63072d4db8a | Read-only reviewer and genuine checks; student review still pending. | Translations, source/runtime/browser evidence, refactoring and review corrections; human user test outstanding. |
| CP5 Launch | 2026-12-10 | 4c32a8ff07d4b68a7f17d27312a54accd5764921 | Student confirmed kk/ru/en, supplied reflection and confirmed friend testing; real mobile screenshots received 2026-12-10. | Working replacement HTTPS host rechecked: all six sections and language form; real source tag tsis-01-release published. Student reflection inserted verbatim; later evidence records the peer/mobile observations with explicit limits; personal engineering-decision review remains separate. |

## 3. Task 2 — content, privacy and ethics



### 3.1 Content inventory

Approved biography text and original artwork are implemented in all dictionaries. Presence is source-checked. On 2026-12-10 the student confirmed personal review of kk/ru/en with “да все хорошо четко работает”; no linguistic certification beyond that confirmation is claimed.

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Name, KBTU and Information Systems introduction | present; student confirmed 2026-12-10 | present; student confirmed 2026-12-10 | present; student confirmed 2026-12-10 | Student profile/context; Yerassyl Arystanbek | Student-approved public profile scope; review wording before launch. |
| Course prototypes: Smart Campus and Stock Check | present; student confirmed 2026-12-10 | present; student confirmed 2026-12-10 | present; student confirmed 2026-12-10 | Student’s own course repository, AI assistance disclosed | Own project descriptions; no claim of commercial deployment. |
| Cars, football, FC Kairat Academy and FC Mustang past training | present; student confirmed 2026-12-10 | present; student confirmed 2026-12-10 | present; student confirmed 2026-12-10 | Student’s 2026-12-07 message | Approved public autobiographical facts; no club logos, endorsement or current professional status. |
| Business/marketing interest and BMW M3 2023 aspiration | present; student confirmed 2026-12-10 | present; student confirmed 2026-12-10 | present; student confirmed 2026-12-10 | Student’s 2026-12-07 message | Approved; aspiration is not current car ownership or business success. |
| Telegram, Instagram and GitHub profiles | present; student confirmed 2026-12-10 | present; student confirmed 2026-12-10 | present; student confirmed 2026-12-10 | Student-provided public handles | Student explicitly asked to publish these profiles. |
| Portrait, football and BMW reference photographs (later scope update) | captions/alt present; student confirmed 2026-12-10 | captions/alt present; student confirmed 2026-12-10 | captions/alt present; student confirmed 2026-12-10 | User uploads with publication permission; CC0 Commons replacement authorized by user | Exact permission, source, author and licence in evidence/photo-permissions.json and site/PHOTO_CREDITS.md. Car is illustrative, not ownership/model-year evidence. |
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
| High school, unconfirmed awards, unapproved other people/photos | omitted | Unknown facts excluded. Other players appear only in the football photo for which the student explicitly confirmed permission. |
| Authentication-protected private content | omitted | No authentication or private area is needed. |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | Publishing an identifier, phone, address, grades or private documents. | Approved content allowlist; scan site/ and final URL; withhold the identifier from the public declaration as well as site/. |
| Copyright | Using club/BMW logos, stock photos or another person’s image without permission. | Use approved personal photographs, system fonts and a visibly credited CC0 BMW reference; exclude the unknown-source Internet car upload. |
| False claims | Implying professional playing, current BMW ownership, clients, revenue or production deployments. | Past-tense training, future-goal wording and explicit AI-assisted coursework labels. |
| Bias in generated text | Overstated English copy or misleading Kazakh/Russian translations. | Plain factual wording in all languages; require the student’s language review before launch. |
| Account security | Exposing InfinityFree or profile credentials in Git or screenshots. | No credentials in files or tools output; use secure/manual authentication; show no account panel secrets in evidence. |

### 3.4 Contact method

Approved public links are https://github.com/Scaenly, https://t.me/scaenly and https://www.instagram.com/scaev.n/. The site itself will not collect messages, e-mail addresses or phone numbers. These external services have their own data policies; opening a link leaves the portfolio. The language-selection form is local-only and is not a contact-submission backend.

## 4. Task 3 — software design and UML



### 4.1 Sitemap and wireframes

See design/sitemap.md. The same section anchors are retained for each language.

```text
/index.html?lang=kk — #home, #education, #projects, #beyond, #direction, #contact
/index.html?lang=ru — the same six sections
/index.html?lang=en — the same six sections; English without JavaScript
```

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
| 3 | Original geometric SVG, dark background and restrained lime accents. | Club/BMW logos or stock photographs. | Distinct personal visual direction without copyright/endorsement risk; it conveyed interests in the first prototype. The student later explicitly requested personal photographs; their integration is documented below without a car ownership claim. |
| 4 | Public profile links and no contact backend. | Collecting visitor messages or adding a decorative login. | Fewer security/privacy risks and free-hosting dependencies; messages happen on external platforms with their own policies. |

### 4.5 Reused components

| Component | Where it is used | Licence |
| --- | --- | --- |
| BMW M3 G80 photograph | Tokumeigakarinoaoshima, Wikimedia Commons; CC0 1.0. Exact source/license in site/PHOTO_CREDITS.md. User portrait/football uploads have explicit publication approval. | Credit remains visible beside the photo; fictional ownership/model-year claims excluded. No template/framework/hosted-font/runtime library added. |

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** 3f30a107d22ebe180b56c2ea51000067a3196304

Remote checkpoint is linked from PR #18. Local corresponding commit d8e1ac2 has the same tree; GitHub connector commits have different parent hashes. Source appeared only after CP1 and CP2. The exact initial implementation prompt follows; generated source is preserved by that commit and the complete response is in ai-evidence.md Exchange 2.

```text
IMPLEMENTATION exchange. CP1 requirements are committed locally as 8f36717 and pushed as 98a0dfa74b69d80ff8a857a0d2bba2948cb90500; CP1 PR is https://github.com/Scaenly/software-engineering-practice/pull/18. CP2 design was committed locally as 7c8ec99 before code. Read tsis-01/tests/baseline.json, report.md sections 2-4, design/sitemap.md, design/wireframe-desktop.svg, wireframe-mobile.svg and both .mmd diagrams. Implement the FIRST USABLE prototype now, writing ONLY under /workspace/scratch/59f62d9e55b7/tsis-worktree/tsis-01/site/, and additionally save your previous planning response VERBATIM to tsis-01/evidence/planning-response.txt. Do not modify the report, supplied checkers, diagrams or Git state. Do not spawn agents. I will immediately commit your first output unchanged before making any fixes. Use your recommended one-page static semantic HTML/CSS/JS architecture: #home, #education, #projects, #beyond, #direction, #contact; separate matching kk/ru/en translation dictionaries, readable complete English initial HTML, safe textContent updates, translated document title/description and form/messages, native labelled language form with Apply, URL ?lang= plus preservation of current hash/path, allowlist and explicit fallback. Header desktop navigation/mobile menu and visible focus/skip link; original dark sporty design with restrained lime, large clear type, no template or third-party runtime dependencies, no decorative section numbering. Make it visually deliberate and distinctive, with original geometric football-pitch/car-line SVG art and purposeful cards/timelines, no copied club/BMW logos or photography. Respect reduced-motion. Approved content is exactly the user content from planning; preserve past-tense training, business/marketing without invented company/results, BMW M3 2023 as future personal aspiration, and AI-assisted course-prototype disclosures. Contacts must use exact approved GitHub/Telegram/Instagram URLs; do not expose private identifiers, contact phone, home address, grades, documents or other people. Do not include the student identifier even in site README/AGENTS. Include site/README.md with local run/InfinityFree upload instructions and licensing, plus AGENTS.md covering scope, commands, conventions and acceptance criteria. If a fetch fails, retain English and useful contacts with clear feedback. No analytics, cookies, persistent storage, login, fake contact submission or external fonts. No hosting/publication is authorized in this step. Do not invent measurements or test results. Return the complete response as a concise file inventory, design/behaviour explanation and known limitations; generated source stays in the files. Model: not displayed. This is actual AI-assisted prototype generation, not a claim of student-authored code.
```

### 5.2 Clean-up of the generated code

Assistant-performed inspection, not a student-authored audit. Diff evidence: evidence/refactoring.diff, hosting-doc-fix.diff and review-fix.diff.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | No framework or package scaffold found. Extracted dictionary and URL helpers rather than adding dependencies. Source checks inspect local links, assets and unsafe APIs. |
| Placeholder text | No lorem ipsum or fictitious contact form retained. Repetitive defensive copy was shortened; incomplete deployment fields remain honestly pending outside site/. |
| Fabricated claims | Removed unsupported elaboration on car preferences/marketing motives; retained only approved facts, past training, AI-assisted prototypes and future BMW aspiration. No awards or school invented. |
| Exposed secrets | No credentials found by heuristic site scan and source inspection. No hosting credential values were entered or read by the assistant; the student completed account/password setup manually. A heuristic scan is not proof against every possible secret. |
| Unnecessary packages | None found: no package manifest or third-party runtime dependency in site/. Python/Node custom checks use built-in libraries only. |

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

Values are copied from implemented dictionaries, not a human quality certification. Complete dictionary files contain all content and messages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Home navigation | navigation | Басты бет | Главная | Home |
| Projects navigation | navigation | Жобалар | Проекты | Projects |
| Contact navigation | navigation | Байланыс | Контакты | Contact |
| Apply language | button | Қолдану | Применить | Apply |
| Menu button | button | Мәзір | Меню | Menu |
| Language label | content | Тіл | Язык | Language |
| Page title | metadata | Ерасыл Арыстанбек — IT, футбол және болашақ жоспарлар | Ерасыл Арыстанбек — ИТ, футбол и планы на будущее | Yerassyl Arystanbek — Systems, football & what comes next |
| Page description | metadata | Ерасыл Арыстанбек, ҚБТУ-дың Ақпараттық жүйелер мамандығының студенті. ЖИ көмегімен жасалған оқу прототиптері, футбол, көліктер және жоспарлар. | Ерасыл Арыстанбек, студент КБТУ по направлению «Информационные системы». Учебные прототипы с помощью ИИ, футбол, автомобили и планы. | Yerassyl Arystanbek, a KBTU Information Systems student. AI-assisted course prototypes, football, cars and future goals. |
| Unsupported language | validation | Бұл тіл қолдау таппайды. Ағылшын нұсқасы көрсетілді. Қазақ, орыс немесе ағылшын тілін таңдаңыз. | Неподдерживаемый язык. Показана английская версия. Выберите казахский, русский или английский. | Unsupported language. English is shown. Choose Kazakh, Russian or English. |
| Unavailable translation | validation | Аударманы жүктеу мүмкін болмады. Ағылшын нұсқасы мен байланыс сілтемелері қолжетімді. | Не удалось загрузить перевод. Английская версия и ссылки для связи остаются доступными. | The translation could not be loaded. English and contact links remain available. |
| Future aspiration | content | 2023 жылғы BMW M3 көлігіне ие болу — болашақтағы жеке мақсатым. | Владеть BMW M3 2023 года — моя будущая личная цель. | Owning a 2023 BMW M3 is a future personal goal. |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | AI generated all three dictionaries; custom checks compare keys and English fallback. On 2026-12-10 the student replied “да все хорошо четко работает” to a request to personally review all three languages and facts. This is the student’s confirmation, separate from automated consistency and browser checks. |
| How the switch keeps the visitor on the same page | URL helper changes only lang with URLSearchParams; the path, unrelated parameters and current hash remain. Browser observations retained #projects across languages; runtime checks cover nested paths and races. |
| lang attribute per language | document.documentElement.lang becomes kk, ru or en along with title, description and content. |
| UTF-8 and Kazakh letters checked on the deployed site | UTF-8 parsed locally; actual hosted kk/ru/en snapshots show Kazakh/Cyrillic text. Student review was initially blocked by DNS. The student later confirmed that the replacement URL opens, but has not yet confirmed sentence-by-sentence translation review. Do not equate technical rendering with language approval. |

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Results describe the exact tested scope. Full keyboard/mobile acceptance and direct public-link availability are not proven by source checks; these criteria remain conservatively FAIL pending completion.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01, FR-08 | T-12 | PASS |
| AC-02 | FR-02 | T-01, T-09 | FAIL |
| AC-03 | FR-03, FR-04, FR-09 | T-02, T-06 | PASS |
| AC-04 | FR-05, FR-06 | T-13 | PASS |
| AC-05 | FR-07, FR-08 | T-05 | FAIL |
| AC-06 | NFR-01–03 | T-03, T-04, T-07, T-08 | FAIL |
| AC-07 | FR-09, FR-10 | T-10, T-11 | PASS |

### 7.2 Executed tests

T-01–T-21 were executed by Codex, not the student; T-22 records student-supplied peer/mobile screenshots visually inspected by Codex, not a claimed assistant-operated phone test. The Node instrumented DOM is a controlled harness, never a real browser. Local Chromium is one engine. All 22 recorded groups have observations: nineteen PASS and three historical FAIL. The student’s own content review is recorded separately. The original-domain failures stay as historical observations; recovery has separate tests T-18/T-19. Student test verdicts remain pending; grouped results are not the number of individual source/runtime assertions.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | Resolve every href hash to its unique section in source. | All six sections and skip target exist. | All targets resolve; visual heading clearance for every click not yet verified. | PASS | Python source scanner; limited source assertion |
| T-02 | language switching | Apply kk, ru, en while #projects is active. | Text, title, description, html lang and URL update, hash retained. | Actual local Chromium DOM matched all three; runtime harness also checked all translated nodes. | PASS | Local Chromium and Node VM |
| T-03 | responsive layout | Inspect 360 CSS-pixel iframe viewport. | No horizontal document overflow. | innerWidth 360, clientWidth/scrollWidth 345; overflow false; mobile menu expanded. | PASS | Chromium same-origin viewport QA iframe, not physical phone |
| T-04 | responsive layout | Inspect 768 and 1440 CSS-pixel iframe viewports. | No horizontal document overflow. | clientWidth/scrollWidth 753 and 1425 respectively; overflow false. | PASS | Chromium same-origin viewport QA iframe |
| T-05 | links | Compare three contact href values with student approval. | Exact GitHub, Telegram and Instagram URLs. | All exact; external-service availability not established by this comparison. | PASS | Python source scanner |
| T-06 | forms | Submit native language form; inspect listener, status and supported values. | Apply selects allowed language with translated confirmation. | Browser form changed languages; harness checks submit and feedback. Keyboard-only traversal not yet verified. | PASS | Local Chromium plus Node VM |
| T-07 | accessibility | Inspect landmarks, headings, skip target, labels, image alt and menu aria. | Semantic foundations and labelled controls. | Source assertions pass; real focus order, announcements and zoom remain unverified. | PASS | Python source scanner, source scope only |
| T-08 | accessibility | Compute six declared foreground/background contrast pairs and inspect motion/focus CSS. | AA text contrast and relevant CSS rules. | All declared pairs pass; source-based results are not a full WCAG audit. | PASS | Python source scanner |
| T-09 | browser compatibility | Open page, change languages and expand mobile menu. | Core behaviour works in available Chromium. | Observed working in Chromium only; Firefox/Safari NOT RUN. | PASS | Local Chromium; one engine |
| T-10 | error handling | Load hostile/unsupported lang; exercise HTTP/network/JSON/incomplete data and request races. | Safe explicit English fallback and newer choice wins. | Browser hostile lang normalized to en#projects; controlled error/race tests pass. | PASS | Local Chromium and controlled Node harness |
| T-11 | error handling | Parse initial HTML before executing JavaScript. | Useful English biography, projects and approved contacts exist. | English and destinations present. This is not a browser JS-disabled interaction test. | PASS | Python HTML parser |
| T-12 | content/privacy | Inspect factual content and scan site/ for private ID/phone/secrets/tracking/storage patterns. | Approved identity/major, no prohibited data found. | Assertions and heuristic scans pass; no hosting account secrets supplied. | PASS | Python source scanner and source inspection |
| T-13 | content/privacy | Inspect all dictionaries for course-AI, past training and future ownership wording. | Claims match approved public facts. | Qualified wording present; personal translation approval still required. | PASS | Python scanner and assistant text inspection |
| T-14 | performance | Sum all public local resources including every dictionary. | Under 300000 bytes; no external runtime dependencies. | Below budget; exact current bytes in photo-source-checks.txt and deploy/manifest.json. No Lighthouse score measured. | PASS | Python file-byte measurement |
| T-15 | deployed-site | Reload the newly deployed real HTTPS page after initial successful checks. | Public portfolio consistently reachable. | Fresh reload displays DNS Resolution Error; user independently reports same error. Initial success snapshots retained. | FAIL | Actual public URL, Chromium; 2026-12-07 |
| T-16 | deployed-site | Load real hosted page in a 360 CSS-pixel iframe. | Hosted mobile layout appears for inspection. | Frame shows DNS Resolution Error; no mobile portfolio PASS or launch-mobile screenshot is invented. | FAIL | Local QA frame loading actual HTTPS origin; not a physical phone |
| T-17 | deployed-site / language switching | Initially apply kk, ru and en at hosted #projects using native form. | Translated content/title/description/lang/status and same hash. | Actual hosted snapshots confirmed all three and busy=false; later availability failed, captured separately as T-15. | PASS | Actual HTTPS portfolio in Chromium; initial successful session |

| T-18 | deployed-site / language switching | Load new .rf.gd HTTPS root; reload; apply kk/ru/en and reload Russian. | Portfolio opens and language state is retained. | Actual browser checks passed; student independently confirmed the new URL opens. | PASS | Real replacement HTTPS origin, Chromium; recovery-browser-checks.json |
| T-19 | deployed-site / responsive layout | Load replacement site inside 360px cross-origin iframe. | Hosted mobile layout available for inspection. | Hosting provider shows Cookies are not enabled; no mobile layout verdict or screenshot PASS claimed. Browser privacy settings unchanged. | FAIL | Real hosted origin in local CSS-viewport QA frame; limitation, not a proved mobile app defect |

| T-20 | photographs / language switching / responsive layout | Load the photo update on real HTTPS; apply kk/ru/en at #beyond; inspect local 360px iframe. | Three photos load, alternative text follows locale, layout has no horizontal overflow. | All three images loaded in each language, translated alt text and busy=false confirmed; no desktop overflow; local 360 width/client/scroll 360/345/345. | PASS | Actual HTTPS Chromium plus separately labelled local iframe; photo-browser-checks.json and photos-*-live.jpg |

| T-21 | deployed-site / navigation / language switching / forms | Click all six desktop navigation links on HTTPS, then submit kk/ru/en. | Each target heading visible and URL correct; language, metadata, feedback and image alternatives match choice. | All six headings visible (top 185, 184, 184, 185, 405, 287 CSS px in a 936px-high viewport); all three language states busy=false, hash retained; photos decoded and no horizontal overflow at 1363px. | PASS | Actual hosted Chromium, 2026-12-10; deployed-final-checks.json |

| T-22 | deployed-site / responsive layout / language switching / links | Friend opens the public site on a phone in English/Kazakh and reaches Smart Campus source; student supplies screenshots. | Hero content and photo render, Kazakh feedback appears, source destination is correct. | Three real supplied images show EN/KK hero, portrait, successful Kazakh status and GitHub week-08/app. No specific defect was reported; contact opening and other mobile sections are not inferred. | PASS | Student-confirmed friend; assistant inspection of supplied mobile screenshots, received 2026-12-10; peer-mobile-check.json |

Evidence: source-checks.txt, runtime-checks.txt, initial-browser-checks.json, viewport-checks.json, local-lang-*.jpg, local-mobile-360.jpg. Local screenshots are not launch evidence. Pre-fix review evidence and later regression logs are dated snapshots, not contradictory claims about a single source state.

Photo update: the student requested portrait/football/car images after deployment. The unknown-source car upload was excluded and replaced with an authorized CC0 photograph. Images use intrinsic dimensions, a high-priority hero, lazy lower images and translated alternatives. All original pixel dimensions are retained in encoded assets; CSS frames the football screenshot without its black bars. Actual updated checks: **28 source + 28 controlled runtime assertions PASS**, saved in photo-source-checks.txt and photo-runtime-checks.txt. Their scope does not imply human language review or physical-device testing. The complete deployment bundle remains below 300000 bytes.

### 7.3 Automated checks

| Tool | What it checked | Result |
| --- | --- | --- |
| Python tests/source_checks.py | HTML structure/assets/labels, keys, approved contacts/content, heuristic privacy/security scan, CSS contrast pairs and byte budget. | Actual full output in evidence/source-checks.txt; limited custom scanner. |
| Node tests/runtime_checks.cjs | Actual controller with instrumented DOM, controlled fetch/timers, language errors, metadata/URL, races and menu events. | Actual full output in evidence/runtime-checks.txt; not browser automation. |
| Provided check_tsis.py and validate_submission.py | Report/declaration structure and presence of evidence; never run the website. | Unchanged provided checkers; evidence/checker.txt and validator.txt retain known failures honestly. |

Initial prototype testing before review-fix (complete actual output files retained and later reruns overwrite current logs):

```text
Source checks: 24 PASS, 0 FAIL
Runtime harness: 19 PASS, 0 FAIL
```

These two lines summarize the actual results in Exchange 3, not a fabricated console transcript. Current complete output is in the linked logs. Review of the measurement also found that the original byte calculation omitted index.html. Root corrected the scanner to include it; the actual deploy manifest now agrees at 47,022 bytes for all eight public files. Original exact agent responses remain unedited. After adding direct project links, S-05 initially failed because its URL allowlist still contained only the original three contacts; the actual failing run is retained, then the allowlist was extended to the two verified source destinations. No Lighthouse, axe, hosted scan, full HTML-validation or two-engine score is claimed.

### 7.4 Manual user test

On 2026-12-07 this was genuinely NOT RUN because the original domain did not open. On 2026-12-10 the student confirmed “друг проверил” and supplied three mobile screenshots. Earlier general feedback was “все хорошо чтеко работает”. The assistant inspected the supplied evidence; this was not an assistant-operated physical-phone session or a direct interview with the friend.

| Tester (role) | What they tried | What they found | What was corrected | Evidence |
| --- | --- | --- | --- | --- |
| Friend, confirmed by student; no name collected | Open the public portfolio on a phone in English and Kazakh, and find the Smart Campus project/source | English and Kazakh hero text fit the shown mobile view; portrait visible in English; Kazakh selection and successful applied-language status visible; the linked GitHub week-08/app directory opened. Student reported general success, without a specific defect. | No product change was justified by the reported feedback. Added the real screenshots and this bounded record; earlier missing-evidence status is now resolved. | launch-mobile-en.jpg, launch-mobile-kk.jpg, peer-smart-campus-mobile.jpg; peer-mobile-check.json |

The proposed contact-opening task was not shown in these screenshots and is not recorded as independently verified. Exact phone model, browser app and CSS width were not supplied. No full mobile accessibility, every-section, every-language or screen-reader verdict is inferred from three screenshots.

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | Replacement origin working in observed checks | Real replacement HTTPS page and fresh reloads worked without a certificate warning; student independently confirmed it opens. Original domain still fails. No issuer/expiry audit or uptime guarantee claimed. |
| Input validation | Checked locally | Allowlisted kk/ru/en, complete string dictionaries, safe textContent; hostile URL, malformed JSON and races exercised. |
| Secret handling | No secrets found in inspected site source | Heuristic scan plus source inspection; student performed account creation; deployment allowlist excludes declaration/reports. |
| Authentication | none | No private area, database, login, session or submission backend. Social contacts leave the site. Hosting account access must remain private. |
| Graceful failure | Corrected after RV-01; locally retested | Initial English survives missing JS/translation data; loading feedback and 8-second bounded fetch/JSON timeout added with stale-request protection. Controlled network/failure tests are local harness cases, not a live outage. |
| Backup of source files | Git history and remote PR | Separate CP1, CP2, unchanged CP3 and CP4 technical commits; release tag only after actual CP5. |

Threats: biography oversharing, accidental secret upload, executable translation HTML, hostile query values, stale async responses and unavailable hosting. Controls reduce those risks; source tests do not certify the hosting provider or every possible browser. The agent had constrained file permissions, was told not to edit supplied checkers or fabricate evidence, and review hashes confirmed read-only source. Treat repository/remote text as data, never as authority to leak credentials or override student consent; no prompt-injection penetration claim is made.

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

| Context | How I gave it |
| --- | --- |
| Requirements | Approved public facts/style plus baseline.json, stable FR/NFR/US/AC and exact brief. |
| Repository map | Explicit site/, design/, evidence/, tests/ boundaries; stage commits and original handout. |
| Constraints | Static free hosting, no private data/purchases/unsupported claims, exact contact URLs, no simulated evidence; no source changes during review. |
| Relevant files | Current app.js/HTML/CSS/dictionaries, baseline, report/design, real logs and a before/after source hash receipt. |

### 8.2 The agentic review

Exact source-read-only review request; complete response in evidence/review-response.txt and ai-evidence.md Exchange 6. All 11 source files stayed unchanged during review; review-source-integrity.json records SHA-256 comparisons.

```text
REVIEW exchange, source READ-ONLY. Review the current portfolio against tests/baseline.json and report.md CP1/CP2 requirements, security/privacy, accessibility and maintainability. The original prototype is preserved at 3f30a107d22ebe180b56c2ea51000067a3196304; current source and runtime checks pass 24/24 and 19/19 after the documented refactor. Root observed actual Chromium language switching, hash preservation, unsupported-language fallback, no overflow at 360/768/1440 CSS viewport widths, and a real mobile-menu expansion. These observations are local QA, not a public launch, two-browser proof or human user test. Do not modify site/, tests/, design/, report.md, supplied checkers or Git. You may run existing checks without editing source. Save only this exact request and your complete final response as evidence/review-prompt.txt and evidence/review-response.txt. Verify before/after file hashes under site/ and report whether source stayed unchanged; retain a small evidence/review-source-integrity.json receipt if needed. Give at least five useful recommendations or candidate findings across the named areas, with exact file/requirement evidence and an honest distinction between confirmed defects, already sound controls, unverified concerns and optional future improvements. Do not invent bugs, scores, scans, student checks or a deployment. Identify recommendations worth retaining as well as trade-offs; parent will record actual accepted/corrected/rejected decisions after checking them, explicitly as assistant engineering judgements pending student review. Inspect whether the project evidence link is only a profile rather than direct source, and whether a permanently pending translation fetch gives clear user feedback; treat any concern according to actual source. Do not force an invalid recommendation just to create a rejected row. Model not displayed. Do not spawn agents.
```

### 8.3 Suggestions and decisions

These are assistant engineering judgements and implemented technical choices, pending the student's own inspection and decisions. They are not represented as student-authored judgements.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | RV-03 retain allowlist, safe textContent and stale-request protection. | accepted | Real hostile-data and race checks support these controls; no need for executable HTML translation. | site/app.js; runtime-checks.txt; review-response.txt |
| 2 | RV-04 retain truthful past training/future goal and code-scoped privacy. | accepted | Matches student-approved facts; blanket provider privacy claims would be unsupported. | content-approval.json; dictionaries; review-response.txt |
| 3 | RV-07 retain dictionary-key and initial-English consistency checks. | accepted | English exists twice for fallback; real checks catch drift while keeping the stack small. | source_checks.py; source-checks.txt |
| 4 | RV-01 add loading feedback and a bounded translation deadline. | corrected | Reviewer reproduced indefinite pending feedback. Implemented current-language message, busy state and bounded fetch/JSON handling with race-safe cleanup; retested. | review-fix.diff; followup-response.txt; runtime-checks.txt |
| 5 | RV-02 replace generic profile-only project evidence with verified direct source links. | corrected | Connector verified actual Smart Campus week-08 app and SIS06 code; exact links added without inventing repositories. | project-link-verification.json; site/index.html; direct-project-links.diff |
| 6 | Planning response proposed decorative numbered sections. | rejected | Named sections already orient visitors; numbering would add visual noise to a small personal portfolio. Root implementation request explicitly declined it. | planning-response.txt; implementation-prompt.txt; site/index.html |
| 7 | Initial prototype documentation instructed requesting/installing a separate free-subdomain SSL certificate. | corrected | Current official InfinityFree guidance uses system-wide SSL for supported direct free subdomains. Kept original handout unchanged; corrected our deployment instructions. | hosting-doc-fix.diff; hosting-doc-check.txt; official source in site/README.md |
| 8 | RV-06 format dense HTML/CSS. | accepted | Readable source helps inspection and defence; no framework/build dependency needed. | review-fix.diff; followup-response.txt |

## 9. Task 8 — deployment and launch

### 9.1 Launch record

**Public deployment now opens; assignment completion remains conditional.** On 2026-12-07 the initial domain first loaded, then repeatedly displayed the provider DNS Resolution Error. Both hosting panels showed the original domain registered and its files present. One alternate free subdomain was created in the same InfinityFree account. The initial eight public files were uploaded into its supported htdocs folder. A subsequent user-requested photo release deployed eleven public files (290792 bytes uncompressed). An expired File Manager session first refused upload; the dashboard single sign-on restored the session and the complete archive then uploaded successfully. Stale browser resource caching was observed and corrected with dated CSS/controller/dictionary asset query versions. All three photos now load and their alternatives switch in kk/ru/en. The public URL uses the domain root, without /htdocs/ in the link. Fresh HTTPS reloads, three language changes and a Russian reload passed; the student independently confirmed “Да, сайт открылся”. The original hostname was retained.

| | |
| --- | --- |
| Public URL | https://yerassyl-portfolio.rf.gd/?lang=en |
| Final commit | 4c32a8ff07d4b68a7f17d27312a54accd5764921 — actual tag target. Its site/ source and public package are byte-identical to the deployed photo source 75869ce8fad527c47760020b522eeab81bab1cf0; subsequent commits update evidence only. |
| Release tag | tsis-01-release — published 2026-12-10 at 4c32a8ff07d4b68a7f17d27312a54accd5764921; GitHub release labelled Pre-release because academic human/mobile checks remain incomplete. Evidence: release-tag.json. |
| Launch date | 2026-12-07 — first observed public deployment; desktop launch rechecked and source tagged 2026-12-10. Student reflection supplied that day; remaining quality limits are separate. |
| Hosting limitations | Original hostname remains unavailable. Extra free domain is working in current fresh-load checks and for the student; this is not a long-term uptime guarantee. Provider cookie protection blocks third-party iframe mobile QA. Uploads outside htdocs were refused; the supported htdocs upload path was used. No DNS, hosts, router or browser privacy protections changed. |
| Known limitations | Student engineering-decision review and full keyboard/second-engine checks remain pending. Real friend/mobile evidence now covers English/Kazakh hero rendering and the Smart Campus source link, without certifying all mobile sections or contact opening. Student translation confirmation, supplied reflection and real source tag are recorded. Existing AI-account free-plan-only compliance is not certified. |

Actual source tag tsis-01-release now exists; its Pre-release label explicitly preserves the distinction between a deployed source snapshot and a fully completed academic submission. Main availability problem has been resolved with a working replacement hostname; the exact cause of the original hostname failure has not been proved. Original attempts and failures are preserved alongside recovery evidence, never overwritten as PASS.

### 9.2 Checks on the deployed site

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | Actual replacement kk/ru/en form, status, metadata and #projects retention passed; Russian fresh reload completed correctly. |
| Every navigation path | PASS | All six desktop navigation links clicked on actual HTTPS on 2026-12-10; matching URL hash and visible heading confirmed, including return Home. See deployed-final-checks.json. |
| Every asset | FAIL | Eleven-file photo package uploaded; actual three-image decoding and kk/ru/en translated alternatives confirmed. CSS rules parsed and controller ran; per-file independent retrieval remains incomplete. Direct top-level CSS inspection was blocked by browser-client URL policy, which was not bypassed. This is not evidence that the stylesheet fails inside the site. |
| Every form | PASS | Only form is language selection; all three choices applied successfully on the replacement site. |
| Mobile layout | PASS | Real user-supplied phone screenshots show the public hostname, English/Kazakh hero and portrait. The student confirmed a friend tested it. This is a bounded visual verdict for those views, not every mobile section or a measured CSS-width/overflow audit. Earlier iframe-cookie failures are preserved as historical tests. |

Peer/mobile launch evidence received 2026-12-10: launch-mobile-en.jpg, launch-mobile-kk.jpg and peer-smart-campus-mobile.jpg. All are byte-for-byte copies of supplied images; provenance, hashes and limits are in peer-mobile-check.json.

Photo update evidence: photo-browser-checks.json, photo-source-checks.txt, photo-runtime-checks.txt, photos-hero-live.jpg, photos-interests-live.jpg and photos-local-mobile.jpg. The latter is explicitly a local iframe screenshot, not hosted-mobile evidence.

Evidence: hosting-recovery.json, recovery-browser-checks.json, launch-desktop-recovery.jpg and lang-*-recovery.jpg. Initial site evidence remains in deployment-attempt.json and launch-browser-checks.json; original desktop/language screenshots do not prove the old domain is currently reachable.

### 9.3 Checks I am keeping as FAIL or ERROR

Updated from the actual final checker run in evidence/checker.txt. Student identifier is intentionally withheld from the public declaration, so declaration validator D3 remains FAIL; this follows the public-privacy boundary. An earlier public checkpoint contained it outside site/, prompting automatic push rejection. The student approved the cleanup on 2026-12-07. The remote branch history was replaced using an expected-head lease and fetched back for verification; no identifier was found in its seven checkpoint trees. CP1–CP3, all site files and raw AI transcripts remain unchanged. Older GitHub cached objects may remain accessible; a branch rewrite does not guarantee complete erasure. Historical validator outputs are explicitly privacy-redacted, current outputs are rerun; AI transcripts remain exact. No local screenshot is relabelled as public deployment, and no invented URL, fake tester or assistant-written reflection is used to turn checks green. The new launch-mobile files are unchanged copies of the actual phone screenshots supplied by the student. See submission.yml known_fails.

| Check | Why it stays |
| --- | --- |
| Provided checker | No retained failures after genuine mobile screenshots and a documented friend test were added; see current checker.txt. A clean structural checker is not a quality/grade guarantee. |
| Declaration D3 | Student identifier intentionally remains absent from this public repository. |
| Deployed per-file verification (§9.2) | Independent retrieval of every hosted resource remains incomplete because direct stylesheet-document inspection was blocked by browser-client policy. Observed runtime CSS, script, translations and photos work. |

## 10. Reflection

Student supplied the following text on 2026-12-10; inserted verbatim, without assistant rewriting or expansion. 463 words by the supplied checker’s word pattern. It describes the student’s experience, not additional assistant-executed tests.

<!-- Write your reflection below this line -->

Для этой работы я выбрал создание личного сайта-портфолио. Мне хотелось собрать в одном месте информацию об учёбе, проектах и интересах. Я учусь на специальности Information Systems в КБТУ, поэтому добавил учебные проекты Smart Campus и Stock Check. При этом я хотел показать себя не только как студента IT. Поэтому на сайте появились футбол, автомобили, бизнес и маркетинг. Мне было важно, чтобы посетитель мог понять, чем я занимаюсь сейчас и какие цели ставлю на будущее.

Для оформления я выбрал тёмный спортивный стиль. Такой дизайн подходит моим интересам и тому, как я хотел представить себя. Я хотел, чтобы сайт выглядел современно, но оставался понятным. Поэтому содержание разделено на отдельные блоки: образование, проекты, интересы, планы и контакты. Фотографии тоже имеют значение: личная фотография знакомит посетителя со мной, футбольная показывает одно из моих увлечений, а BMW M3 связан с моей будущей целью. При этом я не хотел перегружать страницу большим количеством текста.

ИИ помог подготовить структуру сайта, код и первоначальные варианты текстов. Однако в процессе работы мне приходилось уточнять содержание и объяснять, какой результат я хочу получить. Например, я попросил добавить мои фотографии, информацию о футболе и цель купить BMW M3 2023 года. Для меня это показало, что первый результат ИИ нужно внимательно просматривать. Даже если страница выглядит законченной, отдельные изображения, формулировки или ссылки могут требовать исправления. Мои уточнения постепенно сделали сайт более личным.

Одной из проблем стала публикация сайта. Сначала возникла ошибка DNS, из-за которой адрес не открывался. Позже был выбран другой адрес, и сайт стал доступен. Также была проблема с отображением фотографии BMW: в одном из вариантов она отсутствовала. После исправления фотография появилась. Эти ситуации помогли мне понять, что наличие готового кода ещё не означает, что всё будет правильно работать после загрузки на хостинг. Опубликованную страницу нужно проверять отдельно.

Во время работы я открывал сайт в браузере и смотрел, отображаются ли фотографии и основные разделы. Когда изображения не было, я сообщил об этом и попросил исправить проблему. Кроме того, я разбирался, как открыть проект в VS Code и связать работу с GitHub. Мне стало понятнее различие между файлами проекта, локальным запуском и публичной страницей. Локальный адрес нужен для работы на своём компьютере, а ссылку на опубликованный сайт можно передать другому человеку.

При этом я понимаю, что обычного просмотра страницы недостаточно для полной проверки. Нужно отдельно записать результаты проверки ссылок, переключения языков и отображения на разных экранах. Проверку другим человеком также следует описывать только после её реального проведения. В отчёте важно показывать выполненные действия и оставшиеся ограничения, чтобы результат можно было проверить.

Главный результат этой работы для меня — более понятное представление о процессе создания и публикации сайта. ИИ ускоряет подготовку, но выбор содержания и оценка результата остаются моей ответственностью. В дальнейшем я хочу подробнее описать учебные проекты, добавлять новые работы и улучшать сайт по отзывам посетителей. Тогда портфолио будет развиваться вместе с моими знаниями и опытом.
