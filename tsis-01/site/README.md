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
2. Use the direct, non-www free subdomain. Supported free subdomains have automatic system-wide SSL; do not request or install a custom certificate for them, because custom free-subdomain certificates are not supported. The system-wide certificate does not cover www or other sub-subdomains. Keep credentials out of source and screenshots.
3. Upload `index.html`, `styles.css`, `app.js`, `assets/` and `lang/` to the domain's `htdocs` directory, preserving structure. These are already deployable static files. README and agent instructions are documentation and need not be uploaded.
4. Open the actual direct-subdomain HTTPS URL and verify its certificate before sharing it. SSL availability does not automatically force HTTP traffic to HTTPS. Use and publish the verified HTTPS URL; check any separately configured redirect on the real host. Verify mixed content, every section, all languages, feedback, profile links and phone-width layout on the hosted site.
5. Capture real launch evidence only after deployment. Do not record local checks as public-site checks.

Source: [InfinityFree Admin, “Changes to SSL for free subdomains”](https://forum.infinityfree.com/t/changes-to-ssl-for-free-subdomains/110169/), announcement and admin clarification, checked 2026-12-07. This describes supported free subdomains; it is not evidence that this portfolio has been hosted or that its certificate has been verified.

## Licensing and provenance

No copied template, framework, icon set, hosted font or runtime library is used. User-approved portrait/football photos and a CC0 BMW reference photo are documented in PHOTO_CREDITS.md; their inclusion was explicitly requested after the initial prototype. System fonts are provided by the visitor's device. The illustration is original geometric pitch/car-line art created for this project, not a rendering of owned property. Code, translations and original vector artwork are AI-assisted project output and require student review. Personal photos are user-supplied, and the car photo is a credited CC0 work; these photos are not AI-generated. The BMW photograph is a third-party CC0 work; see the exact source, author and licence in PHOTO_CREDITS.md and its visible caption. Brand and club names appear only in truthful biographical context; no endorsement is claimed. This snapshot does not grant an additional public reuse licence.

## Known limitations

Project cards link to the verified Smart Campus week-08 app and SIS06 code in the student repository; the profile remains a separate contact. Prototypes are coursework; no production capabilities are asserted. Translations, browser compatibility, contrast, performance and deployment still require actual checks. English stays readable if JavaScript or translation loading fails.
