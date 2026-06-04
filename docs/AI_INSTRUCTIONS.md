# AI Instructions

Use this file as the self-instructing layer for future work on the Divine Flowers site.

## Non-Negotiables

- Keep the site Hostinger-friendly: plain static files that can be uploaded to `public_html`.
- Do not introduce a build step unless the user explicitly approves it.
- Keep visible copy in the warm, graceful Divine Flowers voice.
- Preserve the orchid/gold/cream/plum brand system unless the user asks for a redesign.
- Mark placeholder content clearly in the UI or docs.
- Verify the site in a browser after visual or interaction changes.

## File Conventions

- `index.html` contains the static page structure.
- `css/style.css` contains the design system, layout, responsive rules, and motion styles.
- `js/app.js` contains progressive enhancement only. The page should still read sensibly if JavaScript fails.
- `Images/` stores local brand imagery supplied by the user.
- `docs/` stores this project brain.
- `tests/` stores lightweight static verification scripts.

## Editing Guidance

- Prefer small, readable sections over clever abstractions.
- Use semantic landmarks and form labels.
- Add new content as data arrays in `js/app.js` only when the content is repeated or interactive.
- Keep CTA labels consistent: `Request a Quote`, `See Our Work`, `Begin Your Garden`.
- Avoid generic luxury cliches. The brand is quiet, botanical, and craft-led.

## Verification Checklist

Before claiming work is complete:

- Run `node tests/site-static.test.js`.
- Serve locally with `python -m http.server 8000` or similar.
- Open the homepage and check desktop and mobile widths.
- Test portfolio filters, before/after slider, quote form validation, menu toggle, and newsletter success state.
- Confirm no required content is hidden behind JavaScript-only rendering.
