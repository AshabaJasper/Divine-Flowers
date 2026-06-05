import fs from "node:fs";

const SOCIAL = `<div class="social-row footer-social" aria-label="Social media">
            <a href="https://instagram.com/divineflowers.studio" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5A5.5 5.5 0 1 1 6.5 13 5.5 5.5 0 0 1 12 7.5zm0 2A3.5 3.5 0 1 0 15.5 13 3.5 3.5 0 0 0 12 9.5zm5.75-3.9a1.25 1.25 0 1 1-1.25 1.25 1.25 1.25 0 0 1 1.25-1.25z"/></svg></a>
            <a href="https://facebook.com/divineflowers.studio" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.2-1.5 1.5-1.5H17V5.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V11H8v3h2.3v8h3.2z"/></svg></a>
            <a href="https://wa.me/256780456123" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.7 14.9L2 22l5.3-1.4A10 10 0 1 0 12 2zm0 2a8 8 0 0 1 6.8 12.1l-.3.5-.2.7.3 1.8-1.9-.5-.7-.2-.5.3A8 8 0 1 1 12 4zm-2.9 4.2c-.2 0-.5.1-.7.4-.3.3-1 1-1 2.4s1 2.8 1.1 3c.1.2 1.9 3 4.7 4.1 2.3.9 2.8.7 3.3.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.1-1.4-.1-.1-.2-.1-.5-.2s-1.4-.7-1.6-.8-.4-.1-.6.1-.7.8-.8 1-.3.2-.6.1c-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.5-1.7-1.6-2-.2-.3 0-.4.1-.6.1-.1.3-.3.4-.5.1-.2.1-.3.2-.5.1-.2 0-.4 0-.5s-.7-1.7-1-2.3c-.2-.6-.5-.5-.7-.5z"/></svg></a>
          </div>`;

for (const file of fs.readdirSync(".").filter((name) => name.endsWith(".html"))) {
  let source = fs.readFileSync(file, "utf8");

  source = source.replace(/\n          <div class="social-row footer-social"[\s\S]*?<\/div>\n        <\/div>\n        <nav class="footer-col"/, `\n        </div>\n        <nav class="footer-col"`);

  source = source.replace(
    /(<div class="footer-bottom">\n        <span>&copy; 2026 Divine Flowers\. All rights reserved\.<\/span>\n)(        <nav class="footer-legal")/,
    `$1        <div class="footer-bottom-end">\n${SOCIAL}\n$2`
  );

  source = source.replace(
    /(<\/nav>\n      <\/div>\n    <\/footer>)/,
    `</nav>\n        </div>\n      </div>\n    </footer>`
  );

  if (!source.includes('src="js/icons.js"')) {
    source = source.replace(
      '<script src="js/app.js" defer></script>',
      '<script src="js/icons.js"></script>\n    <script src="js/app.js" defer></script>'
    );
  }

  fs.writeFileSync(file, source);
  console.log(`Updated ${file}`);
}
