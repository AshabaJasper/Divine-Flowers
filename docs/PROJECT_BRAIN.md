# Project Brain

Central reference for the Divine Flowers website. For editing steps, deployment, and launch tasks, follow the links in [Documentation Index](README.md).

---

## Table Of Contents

1. [Purpose](#purpose)
2. [Brand Identity](#brand-identity)
3. [Current Build Scope](#current-build-scope)
4. [Site Structure](#site-structure)
5. [UX Priorities](#ux-priorities)
6. [Technical Priorities](#technical-priorities)
7. [What Is Still Demo Content](#what-is-still-demo-content)
8. [Related Documentation](#related-documentation)

---

## Purpose

Divine Flowers is a premium landscaping and floral design website. The site must make a luxurious first impression, showcase gardens and floral installations, and convert visitors into quote or consultation requests.

| | |
|---|---|
| **Tagline** | Where Gardens Become Divine. |
| **Descriptor** | Luxury landscaping, garden design and orchid-inspired floral styling. |
| **Audience** | Homeowners, event planners, and estate clients seeking high-end garden design, florals, and grounds care. |
| **Primary goal** | Drive quote and consultation requests. |

---

## Brand Identity

### Feel

Elegant, serene, artisanal, warm, botanical, feminine-leaning.

### Colour System

| Role | Direction |
|---|---|
| Background | Ivory cream — never pure white |
| Primary accents | Antique gold and orchid lilac |
| Text | Plum ink for contrast and readability |

**Gold rule:** Gold is precious. Use it for CTAs, dividers, key lines, and highlights — not long body text.

### Typography

- **Headings:** Refined serif
- **Body:** Humanist sans
- **Script:** Rare flourish only

### Signature Motif

The orchid mark is the brand signature. Use it subtly — bloom animation, divider, favicon direction, or faint texture.

### Voice

Quiet, botanical, and craft-led. Avoid generic luxury clichés. Copy should read like real editorial content, not bracketed placeholders.

---

## Current Build Scope

This repository is a **static, Hostinger-friendly** implementation:

- Plain HTML, CSS, and JavaScript
- No build step, package manager, backend, database, CMS, or framework
- Upload directly to Hostinger `public_html`

### Delivered Pages

| Page | File | Role |
|---|---|---|
| Home | `index.html` | Premium entry point — hero, services preview, featured work, process, CTA |
| What We Create | `services.html` | Detailed service sections |
| Browse Work | `browse.html` | Filterable portfolio / gallery |
| Our Story | `about.html` | Brand and studio story |
| Journal | `journal.html` | Draft editorial previews |
| Contact | `contact.html` | Studio details and quote form |

### Included Features

- Unique footer with Instagram, Facebook, and WhatsApp social icons (sample links)
- Networked royalty-free demo imagery (Unsplash-style URLs)
- Client-side quote form validation with honeypot and consent checkbox
- Browse Work filter chips (residential, events, floral, hardscaping, maintenance)
- Mobile navigation with accessible toggle
- Reduced-motion fallbacks for animations

See [Site Map And Information Architecture](SITE_MAP.md) for navigation and page-level intent.

---

## Site Structure

```text
.
├── index.html
├── services.html
├── browse.html
├── about.html
├── journal.html
├── contact.html
├── css/
│   └── style.css          Design system and layout
├── js/
│   └── app.js             Interactions and progressive enhancement
├── Images/
│   ├── Divine Flowers Logo.png
│   └── placeholders/
├── docs/                  This documentation set
└── tests/
    └── site-static.test.js
```

**CTA consistency:** Use `Request a Quote`, `See Our Work`, and `Begin Your Garden` across pages.

---

## UX Priorities

1. **Quote request is always easy to find** — persistent nav CTA to `contact.html#quote`.
2. **Portfolio imagery sells quality** before long explanations do.
3. **Motion reveals and clarifies** — never distracts. Content must remain visible if JavaScript fails.
4. **Mobile is the priority** experience.
5. **Sample content reads as real content** — no visible `[PLACEHOLDER]` or `[DRAFT]` labels on live pages.

---

## Technical Priorities

| Priority | Detail |
|---|---|
| Hosting | Static files only — Hostinger-compatible |
| HTML | Accessible, semantic landmarks and form labels |
| CSS | Responsive, no required build pipeline |
| JavaScript | Vanilla JS for progressive enhancement only |
| Motion | Clear `prefers-reduced-motion` fallbacks |
| Imagery | Temporary network images documented in [Image Manifest](IMAGE_MANIFEST.md) |
| Navigation | Multi-page — not homepage-only anchor sections |
| Verification | Run `node tests/site-static.test.js` after structural changes |

---

## What Is Still Demo Content

These items are intentional placeholders and must be replaced before launch:

- Sample phone, email, WhatsApp, address, hours, and service area
- Networked Unsplash demo photography
- Social links pointing to `#`
- Quote form — client-side validation only, no server delivery
- Journal articles — draft preview copy
- Legal pages — Privacy Policy, Terms, Cookie Notice, Accessibility Statement not yet added
- SEO extras — `robots.txt`, `sitemap.xml`, schema markup, canonical URLs

Full checklist: [Launch Checklist](LAUNCH_CHECKLIST.md)

---

## Related Documentation

| Topic | Document |
|---|---|
| How to edit the site | [Editing Guide](EDITING_GUIDE.md) |
| Content fields and patterns | [Content Model](CONTENT_MODEL.md) |
| Demo images and replacements | [Image Manifest](IMAGE_MANIFEST.md) |
| Quote form production wiring | [Form Integration Guide](FORM_INTEGRATION.md) |
| SEO and accessibility | [SEO And Accessibility Notes](SEO_ACCESSIBILITY.md) |
| Deploy to Hostinger | [Hostinger Deployment](HOSTINGER_DEPLOYMENT.md) |
| AI and editor rules | [AI Instructions](AI_INSTRUCTIONS.md) |
| Change history | [Changelog](CHANGELOG.md) |
