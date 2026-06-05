# Divine Flowers Website

Static multi-page website for Divine Flowers, a premium landscaping and floral design brand.

Tagline: **Where Gardens Become Divine.**

## What This Repo Contains

This is a Hostinger-friendly static site. It uses plain HTML, CSS, and JavaScript only:

- No build step.
- No framework runtime.
- No database.
- No Node server.
- No package install required for hosting.

Upload the site files directly to Hostinger `public_html`.

## Pages

| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | Premium brand entry point, hero, services preview, featured work, process, CTA |
| What We Create | `services.html` | Detailed service sections for landscaping, florals, events, and care |
| Browse Work | `browse.html` | Filterable sample portfolio / gallery |
| Our Story | `about.html` | Brand story, orchid meaning, studio positioning |
| Journal | `journal.html` | Editorial preview content for care, inspiration, and events |
| Contact | `contact.html` | Studio details and quote request form |

## Folder Structure

```text
.
├── index.html
├── services.html
├── browse.html
├── about.html
├── journal.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   └── app.js
├── Images/
│   ├── Divine Flowers Logo.png
│   └── placeholders/
├── docs/
└── tests/
    └── site-static.test.js
```

## Local Preview

From the project root:

```powershell
python -m http.server 8024 --bind 127.0.0.1
```

Open:

```text
http://127.0.0.1:8024/
```

## Verification

Run the static smoke test:

```powershell
node tests/site-static.test.js
```

Current verified behavior:

- All six HTML pages exist.
- Navigation points to real pages.
- Browse filters work.
- Contact form validates required fields.
- Mobile menu opens.
- Networked demo images load in browser verification.
- No visible `[PLACEHOLDER]` or `[DRAFT]` labels remain on live pages.

## Deployment To Hostinger

Upload these to `public_html`:

- All `.html` files in the root.
- `css/`
- `js/`
- `Images/`

Usually keep `docs/` and `tests/` in GitHub only, not on production hosting.

## Important Before Launch

Replace sample content and demo details with final business content:

- Final phone number, email, WhatsApp, address, service area, and hours.
- Real service descriptions and package/pricing decisions.
- Real project photography.
- Final testimonials.
- Legal pages: Privacy Policy, Terms, Cookie Notice, Accessibility Statement.
- Real social links.
- Production quote form handling.
- Analytics and conversion tracking.

See `docs/LAUNCH_CHECKLIST.md` for the full list.

## Design Direction

The site follows the Divine Flowers PRD:

- Ivory cream background.
- Antique gold accents.
- Orchid lilac and deep plum brand tones.
- Elegant serif headings.
- Warm, graceful body copy.
- Luxury feel through restraint, space, and botanical imagery.

## Documentation

Full documentation lives in [`docs/`](docs/README.md). Start with:

- [`docs/PROJECT_BRAIN.md`](docs/PROJECT_BRAIN.md) — product vision, brand rules, and build scope
- [`docs/EDITING_GUIDE.md`](docs/EDITING_GUIDE.md) — how to edit copy, services, portfolio, and design tokens
- [`docs/LAUNCH_CHECKLIST.md`](docs/LAUNCH_CHECKLIST.md) — pre-launch tasks before going live
