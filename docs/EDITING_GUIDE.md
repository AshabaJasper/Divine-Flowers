# Editing Guide

## Basic Rule

This is a static site. Edit the HTML files directly for copy and page structure, `css/style.css` for visual design, and `js/app.js` for interactions.

## Common Edits

### Change The Phone Number

Update these locations:

- `index.html` footer contact block.
- `contact.html` studio details block.

Search:

```text
+256 700 123 456
```

### Change The Email

Search:

```text
hello@divineflowers.studio
```

Replace with the final business email.

### Change Social Links

The social icons currently use `href="#"`. Replace each with the real profile or WhatsApp link:

```html
<a aria-label="Instagram" href="https://instagram.com/...">
```

For WhatsApp, use:

```text
https://wa.me/256XXXXXXXXX
```

### Add A Portfolio Project

In `browse.html`, duplicate a `.project-card`:

```html
<article class="project-card reveal" data-tags="residential floral">
  <img src="..." alt="...">
  <div>
    <p>Residential Garden</p>
    <h2>Project Name</h2>
    <a class="text-link" href="contact.html#quote">Start a similar project</a>
  </div>
</article>
```

Supported filter tags:

- `residential`
- `events`
- `floral`
- `hardscaping`
- `maintenance`

Multiple tags can be separated with spaces.

### Add A Service

In `services.html`, duplicate a `.service-feature` article and give it a unique `id`.

In `index.html`, add a matching service preview card if the service should appear on the homepage.

### Add A Journal Article Preview

In `journal.html`, duplicate a `.journal-card`.

If full article pages are later needed, create files like:

```text
journal-orchid-care.html
journal-seasonal-borders.html
```

Then update each preview link.

## Visual Tokens

Edit colors in `css/style.css` under `:root`.

Key tokens:

- `--color-gold`
- `--color-gold-deep`
- `--color-orchid`
- `--color-orchid-deep`
- `--color-plum`
- `--color-cream`
- `--color-ink`

Keep body text in dark plum/ink for accessibility. Avoid gold body text on cream backgrounds.

## Image Guidance

Use warm, editorial images:

- Gardens in soft light.
- Lush borders.
- Orchid/floral arrangements.
- Event tablescapes.
- Artisan hands at work.
- Grounds care scenes.

Avoid:

- Harsh saturation.
- Generic business stock photos.
- Images with heavy text overlays.
- Busy photos behind small text.
