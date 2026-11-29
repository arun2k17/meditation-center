# Northwest Meditation Center website

## Project direction

- This is a static website built with Astro. Keep it lightweight; do not add React or a runtime content system for this site.
- Keep page content separate from implementation in `src/data/content/locales/`. Templates and shared layout live under `src/pages/`, `src/layouts/`, and `src/components/`.
- English (US) is served from the root routes; Thai is served from matching `/th/` routes. Keep both locale bundles complete and language links mapped to the same page when possible.
- Thai translations are a best-effort draft until reviewed by a fluent human. Keep the locale files easy to revise and do not present machine-translated wording as human-approved.
- The layout is intended to stay stable while trusted developers make occasional content updates. Keep content easy to edit and avoid coupling it to visual implementation details.
- The site has no user login and does not collect user data.

## Content and design

- Use information and wording supplied or approved by the center. Do not invent names, biographies, dates, schedules, links, or other center details. Do not add sample or filler content unless explicitly requested.
- Preserve approved wording exactly when asked. In particular, retain the supplied About the center and resident teacher descriptions verbatim unless the user asks to edit them.
- The center is in Ferndale, Washington. Use that location consistently where location is shown.
- Keep the design simple, accessible, and responsive across desktop and mobile browsers. The visual direction is traditional, with restrained Thai and Buddhist floral motifs and blended photography.
- Keep the main navigation uniform: About, Retreats, Teachings, Contact, Support. Do not give Support or another item special highlighting.
- The footer has no navigation or center name. Keep the copyright notice centered.
- On the Home page, the About the center section uses the approved center description. Keep the grounds showcase to photo tiles without showcase copy or a Discover the center link. Place the retreat planning callout before the location section.

## Workflow

- After each requested code or content change, run `ASTRO_TELEMETRY_DISABLED=1 npm run build` and inspect the generated pages or browser preview where available. Confirm all routes build and the changed page renders as expected. Report any preview limitation honestly.
- Check `git diff --check` before committing.
- After verification, commit the requested change and push it to `origin main`; the user has authorized this as the standing workflow. Keep each commit focused on the completed change.
- If repository metadata permissions block Git operations, use the available elevated permission flow to complete the authorized commit and push.
