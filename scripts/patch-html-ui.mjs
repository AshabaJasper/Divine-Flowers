import fs from "node:fs";

const WHATSAPP_HREF =
  "https://wa.me/256780456123?text=" +
  encodeURIComponent("Hello Divine Flowers, I'd like to enquire about your services.");

const SOCIAL_BLOCK = `<div class="social-row footer-social" aria-label="Social media">
            <a class="social-link" href="https://instagram.com/divineflowers.studio" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><svg class="social-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5A5.5 5.5 0 1 1 6.5 13 5.5 5.5 0 0 1 12 7.5zm0 2A3.5 3.5 0 1 0 15.5 13 3.5 3.5 0 0 0 12 9.5zm5.75-3.9a1.25 1.25 0 1 1-1.25 1.25 1.25 1.25 0 0 1 1.25-1.25z"/></svg></a>
            <a class="social-link" href="https://facebook.com/divineflowers.studio" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><svg class="social-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.2-1.5 1.5-1.5H17V5.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V11H8v3h2.3v8h3.2z"/></svg></a>
            <a class="social-link" href="https://wa.me/256780456123" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><svg class="social-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.7 14.9L2 22l5.3-1.4A10 10 0 1 0 12 2zm0 2a8 8 0 0 1 6.8 12.1l-.3.5-.2.7.3 1.8-1.9-.5-.7-.2-.5.3A8 8 0 1 1 12 4zm-2.9 4.2c-.2 0-.5.1-.7.4-.3.3-1 1-1 2.4s1 2.8 1.1 3c.1.2 1.9 3 4.7 4.1 2.3.9 2.8.7 3.3.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.1-1.4-.1-.1-.2-.1-.5-.2s-1.4-.7-1.6-.8-.4-.1-.6.1-.7.8-.8 1-.3.2-.6.1c-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.5-1.7-1.6-2-.2-.3 0-.4.1-.6.1-.1.3-.3.4-.5.1-.2.1-.3.2-.5.1-.2 0-.4 0-.5s-.7-1.7-1-2.3c-.2-.6-.5-.5-.7-.5z"/></svg></a>
          </div>`;

const FLOATING_BLOCK = `    <div class="scroll-progress" aria-hidden="true"><span></span></div>
    <div class="floating-actions">
      <button type="button" class="fab fab-top" data-back-to-top aria-label="Back to top">
        <svg class="fab-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M12 19V5M6 12l6-6 6 6"/></svg>
      </button>
      <a class="fab fab-whatsapp" href="${WHATSAPP_HREF}" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <svg class="fab-icon fab-icon-whatsapp" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path fill="#ffffff" d="M16 3C9.383 3 4 8.383 4 15c0 2.385.667 4.605 1.824 6.512L4 29l7.688-1.792A11.934 11.934 0 0 0 16 27c6.617 0 12-5.383 12-12S22.617 3 16 3zm6.605 16.961c-.182.513-.978.943-1.384 1.003-.354.051-.813.071-1.314-.078-.302-.078-.694-.18-1.197-.352-2.108-.73-3.489-2.437-3.593-2.553-.101-.116-.854-1.019-.854-1.944 0-.925.487-1.383.659-1.572.172-.19.376-.237.501-.237.126 0 .251.001.361.007.116.006.272-.044.425.324.151.361.515 1.258.561 1.349.046.091.077.197.015.318-.061.121-.091.197-.182.303-.091.106-.191.237-.273.318-.091.091-.186.19-.08.373.106.182 1.029 1.698 2.476 2.466 1.006.547 1.794.702 2.045.781.252.078.394.067.539-.041.145-.106 1.237-1.141 1.417-1.432.181-.29.362-.242.609-.145.247.097 1.553.732 1.819.866.266.135.443.202.509.313.067.112.067.649-.115 1.162z"/></svg>
      </a>
    </div>`;

for (const file of fs.readdirSync(".").filter((name) => name.endsWith(".html"))) {
  let source = fs.readFileSync(file, "utf8");

  source = source.replace(/\s*<link rel="stylesheet" href="https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/font-awesome[^>]+>\n?/g, "\n");

  source = source.replace(/<div class="social-row footer-social"[\s\S]*?<\/div>\s*/g, `${SOCIAL_BLOCK}\n`);

  source = source.replace(/\s*<div class="scroll-progress"[\s\S]*?<\/div>\s*<div class="floating-actions"[\s\S]*?<\/div>\s*/g, "\n");

  source = source.replace(/\s*<script src="js\/icons\.js"><\/script>\n?/g, "");

  source = source.replace(
    /(\s*)<script src="js\/app\.js" defer><\/script>\n\s*<\/body>/,
    `\n${FLOATING_BLOCK}\n    <script src="js/app.js" defer></script>\n  </body>`
  );

  fs.writeFileSync(file, source);
  console.log(`Patched ${file}`);
}
