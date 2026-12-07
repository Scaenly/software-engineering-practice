# Yerassyl Arystanbek — personal learning portfolio

AI-assisted first usable prototype. Static HTML, CSS and JavaScript; complete English HTML with separate Kazakh, Russian and English JSON dictionaries. Translation review by the student is still required. No test results or deployment are claimed by this source snapshot.

## Run locally

From this directory, run `python -m http.server 8000`, then open `http://localhost:8000/`. Stop the server with Ctrl+C. Use an HTTP server: opening the HTML as a local file can prevent translation fetches. No installation, package manager, build or external runtime dependency is required.

## Files

- `index.html`: semantic content, English fallback, six anchored sections and native language form.
- `styles.css`: responsive dark/lime visual design and reduced-motion support.
- `app.js`: mobile menu, safe translations and URL state.
- `lang/en.json`, `lang/kk.json`, `lang/ru.json`: matching translation dictionaries.
- `assets/`: original decorative SVG artwork and favicon.

The language form uses only `?lang=kk`, `?lang=ru` or `?lang=en`; switching preserves the path, other query parameters and current hash. No cookies, browser storage, analytics, login or message collection. Profile links leave the site. Hosting providers and external services may process their own access data.

## Deploy to InfinityFree when authorized

1. Create a free InfinityFree account and free subdomain without using a private identifier. Buy nothing.
2. Request the free SSL certificate early and finish the control-panel instructions. Keep credentials out of source and screenshots.
3. Upload `index.html`, `styles.css`, `app.js`, `assets/` and `lang/` to the domain's `htdocs` directory, preserving structure. These are already deployable static files. README and agent instructions are documentation and need not be uploaded.
4. Open the HTTPS URL. Verify SSL, mixed content, every section, all languages, feedback, profile links and phone-width layout on the hosted site.
5. Capture real launch evidence only after deployment. Do not record local checks as public-site checks.

## Licensing and provenance

No copied template, framework, icon set, third-party photo, club/car logo, hosted font or runtime library is used. System fonts are provided by the visitor's device. The illustration is original geometric pitch/car-line art created for this project, not a rendering of owned property. Code, translations and artwork are AI-assisted project output and require student review. No third-party asset licence is required for these original assets. Brand and club names appear only in truthful biographical context; no endorsement is claimed. This snapshot does not grant an additional public reuse licence.

## Known limitations

Project evidence links to the approved public GitHub profile rather than unverified individual repositories. Prototypes are coursework; no production capabilities are asserted. Translations, browser compatibility, contrast, performance and deployment still require actual checks. English stays readable if JavaScript or translation loading fails.
