import fs from "node:fs";

const SOCIAL = `          <div class="social-row footer-social" aria-label="Social media">
            <a href="https://instagram.com/divineflowers.studio" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i class="fa-brands fa-instagram" aria-hidden="true"></i></a>
            <a href="https://facebook.com/divineflowers.studio" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i class="fa-brands fa-facebook-f" aria-hidden="true"></i></a>
            <a href="https://wa.me/256780456123" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i></a>
          </div>`;

const brandBlock = (ctaHref) => `        <div class="footer-brand">
          <a class="footer-logo" href="index.html" aria-label="Divine Flowers home">
            <img src="Images/Divine%20Flowers%20Logo.png" alt="Divine Flowers logo">
          </a>
          <p class="footer-tagline">Where Gardens Become Divine.</p>
${SOCIAL}
        </div>`;

const oldBlock = /        <div class="footer-brand">[\s\S]*?        <\/div>\n        <nav class="footer-col"/g;

for (const file of fs.readdirSync(".").filter((name) => name.endsWith(".html"))) {
  let source = fs.readFileSync(file, "utf8");
  const ctaHref = file === "contact.html" ? "#quote" : "contact.html#quote";
  const next = source.replace(oldBlock, `${brandBlock(ctaHref)}\n        <nav class="footer-col"`);

  if (next !== source) {
    fs.writeFileSync(file, next);
    console.log(`Updated ${file}`);
  }
}
