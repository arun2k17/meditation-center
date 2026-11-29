# Site content

The page templates and styles are in `src/pages/`, `src/layouts/`, and `src/styles/`. User-facing wording and repeatable records are in locale-specific JSON files under `src/data/content/locales/`.

Astro imports these JSON modules into the page templates at build time. Their values are rendered into static HTML during `npm run build`; the published site does not fetch content at runtime and does not need a CMS or content API.

## Current locale

- `locales/en-US/site.json` — site name, tagline, contact details, navigation labels, and shared metadata.
- `locales/en-US/pages/*.json` — the page copy and records for Home, About, Retreats, Teachings, FAQ, Contact, and Support.
- `index.ts` — the locale registry and default locale selection.

## Preparing another language

To add Thai, create a matching `locales/th-TH/site.json` and `locales/th-TH/pages/*.json` set with the same keys and record fields, then add those imports to `index.ts`. A later routing change can use `getContent('th-TH')` for Thai pages. Keeping the same structure lets both languages share the Astro templates and CSS.

For content-only updates, edit the JSON file for the relevant page. For a new or renamed field, update the matching Astro template as well. Keep JSON valid; the build will fail if a file cannot be parsed.
