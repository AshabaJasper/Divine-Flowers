# Hostinger Deployment

This site is intentionally static and easy to host on Hostinger.

## Upload Method

Upload these items to Hostinger `public_html`:

- `index.html`
- `css/`
- `js/`
- `Images/`
- Optional: `docs/` if the client wants documentation available on the server. Usually keep docs local/private.

No `npm install`, build command, Node server, database, or framework runtime is required.

After any site update, re-upload all HTML files plus the full `css/` and `js/` folders so social icons and the WhatsApp button stay in sync.

## Local Preview

From the project root:

```powershell
python -m http.server 8000
```

Then open:

```text
http://localhost:8000/
```

## Production Notes

- Replace placeholder contact details before launch.
- Connect the quote form to real form handling before launch.
- Add favicon and Open Graph images from the orchid mark once final logo exports are available.
- Add `sitemap.xml`, `robots.txt`, legal pages, and analytics only after the final domain and business details are confirmed.
