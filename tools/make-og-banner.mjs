// Generates public/og-banner.jpg (1200x630) for WhatsApp / Open Graph link previews
// using the couple's gaatchhora painting and Bengali-only invitation typography.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(import.meta.dirname, '..');
const IMG = path.join(ROOT, 'public', 'img');
const OUT = path.join(ROOT, 'public', 'og-banner.jpg');

const W = 1200;
const H = 630;
const ART_W = 560;

// Base deep maroon-sindoor backdrop with gold alpona watermark on the left
const bgSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <radialGradient id="bg" cx="28%" cy="48%" r="75%">
      <stop offset="0%" stop-color="#8B1119"/>
      <stop offset="55%" stop-color="#5E0B10"/>
      <stop offset="100%" stop-color="#3B0609"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
</svg>`;

// Prepare the couple painting (gaatchhora) with a smooth left-edge fade into maroon
const artBuf = await sharp(path.join(IMG, 'gaatchhora.webp'))
  .resize(ART_W, H, { fit: 'cover', position: 'centre' })
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

for (let y = 0; y < H; y++) {
  for (let x = 0; x < ART_W; x++) {
    const i = (y * ART_W + x) * 4;
    // Softly blend the left 130px of the painting into the maroon backdrop
    const fade = Math.min(1, x / 130);
    const smooth = fade * fade * (3 - 2 * fade);
    artBuf.data[i + 3] = Math.round(artBuf.data[i + 3] * smooth);
  }
}

const artLayer = await sharp(artBuf.data, {
  raw: { width: ART_W, height: H, channels: 4 },
}).png().toBuffer();

// Subtle gold alpona behind the text panel
let alponaLayer = null;
const alponaPath = path.join(IMG, 'alpona-gold.webp');
if (fs.existsSync(alponaPath)) {
  const rawAlpona = await sharp(alponaPath)
    .resize(620, 620)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  for (let i = 3; i < rawAlpona.data.length; i += 4) {
    rawAlpona.data[i] = Math.round(rawAlpona.data[i] * 0.14);
  }
  alponaLayer = await sharp(rawAlpona.data, {
    raw: { width: 620, height: 620, channels: 4 },
  }).png().toBuffer();
}

// Bengali-only invitation text & ornate gold border overlay
const textSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="goldLine" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#E9C982" stop-opacity="0"/>
      <stop offset="50%" stop-color="#E9C982" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#E9C982" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <!-- Double ornate gold frame -->
  <rect x="18" y="18" width="${W - 36}" height="${H - 36}" rx="6" fill="none" stroke="#E9C982" stroke-opacity="0.7" stroke-width="2"/>
  <rect x="28" y="28" width="${W - 56}" height="${H - 56}" rx="4" fill="none" stroke="#E9C982" stroke-opacity="0.28" stroke-width="1"/>

  <!-- Sacred blessing -->
  <text x="345" y="118" text-anchor="middle" font-family="Nirmala UI, Vrinda, sans-serif" font-size="22" fill="#F6DE9C" letter-spacing="1">॥ শ্রী শ্রী প্রজাপতয়ে নমঃ ॥</text>

  <!-- Main Title -->
  <text x="345" y="212" text-anchor="middle" font-family="Nirmala UI, Vrinda, sans-serif" font-weight="700" font-size="74" fill="#F2D58F">শুভ বিবাহ</text>

  <!-- Gold ornament divider -->
  <rect x="145" y="242" width="400" height="2" fill="url(#goldLine)"/>
  <polygon points="345,235 353,243 345,251 337,243" fill="#E9C982"/>

  <!-- Couple names -->
  <text x="345" y="334" text-anchor="middle" font-family="Nirmala UI, Vrinda, sans-serif" font-weight="700" font-size="56" fill="#FFF8E7">সুনিতা ও শৌভিক</text>

  <!-- Date, Lagna, Venue -->
  <text x="345" y="408" text-anchor="middle" font-family="Nirmala UI, Vrinda, sans-serif" font-size="30" fill="#F2D58F">রবিবার, ৮ই ফাল্গুন ১৪৩৩</text>
  <text x="345" y="454" text-anchor="middle" font-family="Nirmala UI, Vrinda, sans-serif" font-size="25" fill="#FBE7C6">লগ্ন সন্ধ্যা ৫টা ৪৫ মিনিট</text>
  <text x="345" y="512" text-anchor="middle" font-family="Nirmala UI, Vrinda, sans-serif" font-size="24" fill="#E9C982">উৎসব ভবন, কদমতলা, হাওড়া</text>
  <text x="345" y="560" text-anchor="middle" font-family="Nirmala UI, Vrinda, sans-serif" font-size="20" fill="#F6DE9C" fill-opacity="0.85">সপরিবারে আপনার সাদর নিমন্ত্রণ রইল</text>
</svg>`;

const layers = [];
if (alponaLayer) layers.push({ input: alponaLayer, left: 35, top: 5 });
layers.push({ input: artLayer, left: W - ART_W, top: 0 });
layers.push({ input: Buffer.from(textSvg), left: 0, top: 0 });

await sharp(Buffer.from(bgSvg))
  .composite(layers)
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(OUT);

const kb = Math.round(fs.statSync(OUT).size / 1024);
console.log(`[OK] ${OUT} (${W}x${H}, ${kb} KB)`);
