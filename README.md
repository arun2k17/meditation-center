# Buddhist Center Retreat Website

A simple static retreat website starter for a Theravada Buddhist center, built with Astro. Retreat frequency, duration, dates, registration, and practical details in the current copy are examples or planning notes; confirm them before publishing.

## Development

```sh
npm install
npm run dev
```

## Content and layout

- Edit page copy and retreat, teacher, teaching, and FAQ records in `src/data/content/locales/en-US/`.
- Astro imports those JSON files during the build and renders static HTML. The published website does not fetch content at runtime.
- See [`src/data/content/README.md`](src/data/content/README.md) for content updates and localization structure.
- See [`WEBSITE_LAYOUT_GUIDE.md`](WEBSITE_LAYOUT_GUIDE.md) for the page-by-page layout and design map.

## Build

```sh
npm run build
npm run preview
```

## GitHub Pages

The `main` branch workflow in `.github/workflows/deploy.yml` builds the site and publishes Astro's `dist/` output. It uses the repository URL `https://arun2k17.github.io/meditation-center/`; configure the repository's Pages source as **GitHub Actions** under Settings → Pages.

Retreat dates, teachers, teachings, and FAQ copy include planning examples that should be reviewed before publishing. The website is static and does not include accounts or user data collection.
