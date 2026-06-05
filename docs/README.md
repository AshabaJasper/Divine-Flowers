# Divine Flowers — Documentation

Working memory for the Divine Flowers static website. Update these files whenever site structure, brand rules, content, deployment, or editing conventions change.

**Tagline:** Where Gardens Become Divine.

---

## Start Here

| If you are… | Read this first |
|---|---|
| New to the project | [`PROJECT_BRAIN.md`](PROJECT_BRAIN.md) |
| Editing copy or pages | [`EDITING_GUIDE.md`](EDITING_GUIDE.md) |
| Using AI to work on the site | [`AI_INSTRUCTIONS.md`](AI_INSTRUCTIONS.md) |
| Preparing for launch | [`LAUNCH_CHECKLIST.md`](LAUNCH_CHECKLIST.md) |

---

## Document Index

### Core Reference

| Document | Purpose |
|---|---|
| [`PROJECT_BRAIN.md`](PROJECT_BRAIN.md) | Product vision, brand rules, build scope, and priorities |
| [`SITE_MAP.md`](SITE_MAP.md) | Navigation, page intent, and information architecture |
| [`CONTENT_MODEL.md`](CONTENT_MODEL.md) | Editable content patterns for services, portfolio, forms, and journal |

### Editing & Development

| Document | Purpose |
|---|---|
| [`EDITING_GUIDE.md`](EDITING_GUIDE.md) | How to change contact details, services, portfolio, journal, and design tokens |
| [`AI_INSTRUCTIONS.md`](AI_INSTRUCTIONS.md) | Rules for AI agents and future editors working on the codebase |
| [`CHANGELOG.md`](CHANGELOG.md) | Implementation decisions and site change history |

### Assets & Imagery

| Document | Purpose |
|---|---|
| [`IMAGE_MANIFEST.md`](IMAGE_MANIFEST.md) | Every demo image in use, where it lives, and what to replace it with |
| [`PLACEHOLDER_ASSETS.md`](PLACEHOLDER_ASSETS.md) | Temporary assets policy and supplied brand files |

### Launch & Production

| Document | Purpose |
|---|---|
| [`LAUNCH_CHECKLIST.md`](LAUNCH_CHECKLIST.md) | Full pre-launch checklist: content, imagery, forms, SEO, analytics, testing |
| [`FORM_INTEGRATION.md`](FORM_INTEGRATION.md) | Quote form behaviour today and Hostinger-compatible production options |
| [`SEO_ACCESSIBILITY.md`](SEO_ACCESSIBILITY.md) | SEO foundations, local SEO notes, and accessibility requirements |
| [`HOSTINGER_DEPLOYMENT.md`](HOSTINGER_DEPLOYMENT.md) | Static upload steps, local preview, and production notes |

---

## Site At A Glance

**Stack:** Plain HTML, CSS, and JavaScript — no build step, no framework, no database.

**Pages:**

| Page | File |
|---|---|
| Home | `index.html` |
| What We Create | `services.html` |
| Browse Work | `browse.html` |
| Our Story | `about.html` |
| Journal | `journal.html` |
| Contact | `contact.html` |

**Key files:**

```text
css/style.css    Design system, layout, responsive rules, motion
js/app.js        Filters, menu, form validation, progressive enhancement
Images/          Local brand assets (logo and future photography)
tests/           Static smoke tests
```

---

## Quick Commands

**Local preview** (from project root):

```powershell
python -m http.server 8024 --bind 127.0.0.1
```

Open `http://127.0.0.1:8024/`

**Run smoke tests:**

```powershell
node tests/site-static.test.js
```

---

## Maintenance Rule

When you change the site, update the doc that matches the change:

- Structure or navigation → `SITE_MAP.md`
- Brand or scope → `PROJECT_BRAIN.md`
- New demo images → `IMAGE_MANIFEST.md` and `PLACEHOLDER_ASSETS.md`
- Form behaviour → `FORM_INTEGRATION.md`
- Any shipped change → `CHANGELOG.md`
