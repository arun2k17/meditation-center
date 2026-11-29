# Website Layout and Design Guide

This guide describes the current page structure and visual language so that design requests can refer to a page, section, and specific change. It documents the site as it exists today; it is not a redesign brief.

## Shared site frame

Every page uses the same frame from `src/layouts/BaseLayout.astro`:

1. **Header** — center logo and name on the left; About, Retreats, Teachings, Contact, and Support links on the right. On narrow screens, links collapse behind the Menu button. All menu items have the same visual weight.
2. **Page content** — each page supplies its own sections and layout.
3. **Footer** — dark green band with a centered copyright notice only. There is no footer menu or extra center branding.

The global styles live in `src/styles/global.css`. The shared floral line accent is `src/components/FloralAccent.astro` and appears in page headers.

## Page-by-page map

### Home — `/`

**Order from top to bottom**

1. **Hero** (`.hero`) — left: location/tradition eyebrow, large two-line headline, short introduction, Retreats/About links, and the next-retreat note. Right: center entrance photo with a subtle dark tint, lotus branch overlay, and location caption.
2. **Welcome statement** (`.welcome`) — a two-column introduction to the center’s purpose and Practical Approach.
3. **Photo story** (`.place-showcase`) — short location copy with a larger grounds photo and two smaller shrine/garden photos. This is an integrated photo feature, not a separate gallery page.
4. **Retreat format cards** (`.retreat-options`) — short and long retreat concepts, each linking to the Retreats page.
5. **Statement band** (`.quote-band`) — centered retreat message on a softly tinted background.
6. **FAQ callout** (`.support-strip`) — short prompt and a link to the retreat FAQ.

**Good references for change requests:** “Home hero headline,” “Home entrance photo,” “three-photo section,” “retreat cards,” or “FAQ callout.” Page file: `src/pages/index.astro`.

### About — `/about`

**Order from top to bottom**

1. **Page hero** (`.page-hero`) — centered location eyebrow, two-line headline, floral linework, and brief introduction.
2. **Center purpose** (`.content-grid`) — left-side heading paired with the center’s nonprofit, Theravada, mindful-awareness, and liberation statement.
3. **Teacher guidance** (`.people-section`) — a short statement about the resident Vipassana teacher’s experience and Samatha/Vipassana instruction.

**Good references for change requests:** “About hero,” “center purpose text,” or a specific teacher/board profile card. Page file: `src/pages/about.astro`.

### Retreats — `/retreats`

**Order from top to bottom**

1. **Page hero** (`.page-hero`) — centered retreat heading, floral linework, and introduction.
2. **Upcoming schedule** (`.retreat-page-section`) — schedule grouped by month. Each retreat is a card with format, date range, duration, and a short note. Cards sit in two columns on wider screens and one column on phones.
3. **Registration callout** (`.retreat-banner`) — dark green, photo-backed band with a registration prompt and email action.
4. **FAQ link** (`.signup-note`) — a final link to retreat questions.

**Good references for change requests:** “Retreat hero,” “month heading,” “retreat card details,” “registration banner,” or “FAQ link below the banner.” Page file: `src/pages/retreats.astro`.

### Teachings — `/teachings`

**Order from top to bottom**

1. **Page hero** (`.page-hero`) — centered Talks & articles label, heading, introduction, and floral linework.
2. **Teaching cards** (`.teachings-section`, `.teachings-grid`) — three cards in a row on desktop, stacked on mobile. Each card has a colored visual panel, content type, title, and description.

**Good references for change requests:** “Teachings hero” or “the video/article cards.” Page file: `src/pages/teachings.astro`.

### Contact — `/contact`

**Order from top to bottom**

1. **Page hero** (`.page-hero`) — centered contact heading, brief invitation, and floral linework.
2. **Two contact panels** (`.visit-grid`) — left: Ferndale location and center entrance photo; right: email, phone, Facebook link, and retreat contact note.

**Good references for change requests:** “Contact hero,” “location panel/photo,” “email and phone block,” or “Facebook link.” Page file: `src/pages/contact.astro`.

### Support — `/support`

**Order from top to bottom**

1. **Page hero** (`.page-hero`) — Dana/generosity eyebrow, heading, and short explanation.
2. **Giving callout** (`.donation-section`) — full-width dark green panel with support copy and an email action.
3. **Contact link** (`.support-note`) — simple prompt linking to Contact.

**Good references for change requests:** “Support hero,” “dark giving panel,” or “support contact link.” Page file: `src/pages/support.astro`.

### Retreat FAQ — `/faq`

The FAQ has its own page but is reached from Home and Retreats rather than the main menu.

**Order from top to bottom**

1. **Page hero** (`.page-hero`) — centered FAQ heading, introduction, and floral linework.
2. **Question area** (`.faq-section`) — left-side intro and right-side expandable questions. Each question opens in place using the browser’s native disclosure control.
3. **Contact callout** (`.faq-contact`) — pale band with a link to Contact.

**Good references for change requests:** “FAQ intro,” a specific question/answer, “accordion styling,” or “contact callout.” Page file: `src/pages/faq.astro`.

## Visual language and shared behavior

- **Tone:** traditional and calm, with warm parchment backgrounds, deep green text and panels, muted gold details, and serif headlines.
- **Typography:** Georgia-style serif for headlines and cards; a system sans-serif for body copy, navigation, and labels.
- **Floral details:** lotus/flower linework is used as a light page-hero accent and a blended hero overlay. It should remain decorative and leave text clear.
- **Photography:** center photos are cropped into the hero, photo story, contact panel, and retreat callout. The site currently uses these in context instead of a dedicated gallery page.
- **Desktop/mobile:** layouts use grids on larger screens. At widths below about 800px, navigation becomes a menu button and multi-column content stacks. Photo story and retreat cards also adapt to a single-column layout where needed.
- **Accessibility:** pages include a skip link, visible keyboard focus, semantic headings, descriptive photo alt text, and reduced-motion handling.
- **Uniform navigation:** Support is styled like the other menu links; no item gets a special button treatment.

## Where to request or make changes

- **Words, dates, profile details, links:** edit the relevant JSON file under `src/data/content/locales/en-US/`.
- **Section order or markup:** update that page’s `.astro` file.
- **Colors, spacing, typography, grid behavior, and image treatment:** update `src/styles/global.css`.
- **Logo, navigation, page metadata, and footer:** update `src/layouts/BaseLayout.astro`.
- **Shared floral ornament:** update `src/components/FloralAccent.astro` or its styles.
- **Image files:** the current center assets are in `public/images/`; paths are referenced from page markup.

## Content and localization

The default locale is `en-US`. Page templates import a content bundle through `src/data/content/index.ts`; the JSON is bundled during the Astro build and emitted as static HTML. The browser does not request a content API.

- Shared identity, navigation labels, contact details, metadata, and footer text: `src/data/content/locales/en-US/site.json`.
- Page-specific copy and repeatable records: `src/data/content/locales/en-US/pages/`.
- To add another language, create matching JSON files under a new locale folder such as `th-TH`, keep the same keys and object shapes, then register the files in `src/data/content/index.ts`. The future language selector and localized URLs can be added separately without coupling translations to the visual layout.
- Content-only PRs should edit JSON. If a new field or section is needed, update the relevant Astro template as well.

## Request examples

- “On the Home page, make the hero photo taller on desktop and keep the current mobile height.”
- “On Retreats, put duration below the dates and keep the card widths unchanged.”
- “On Contact, move the Facebook link into the contact details block.”
- “Across all pages, make the page-hero title smaller on phones.”
- “Keep the layout; change only the About page copy.”
