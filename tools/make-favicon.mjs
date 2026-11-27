// Builds the site icons in public/: favicon-32.png, favicon-192.png, favicon-512.png
// and apple-touch-icon.png (180).
// If art/raw/favicon.png exists (docs/07-cute-art.md), it is used as the icon.
// Otherwise the icon is the cut-out topor, standing a little crooked on a
// sindoor-red badge with a gold ring. One bold shape, so it still reads at 16 px.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const PUB = path.join(ROOT, 'public');
const RAW = path.join(ROOT, 'art', 'raw', 'favicon.png');
const S = 512;

const disc = (inner) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}">
    <defs><radialGradient id="g" cx="50%" cy="42%" r="60%">
      <stop offset="0" stop-color="#D42A22"/><stop offset="1" stop-color="#8E0F16"/>
    </radialGradient></defs>
    ${inner ? '' : `<circle cx="256" cy="256" r="246" fill="url(#g)"/>`}
    <circle cx="256" cy="256" r="${inner ? 236 : 233}" fill="none" stroke="#E9C982" stroke-width="${inner ? 20 : 18}"/>
    ${inner ? '' : `<circle cx="256" cy="256" r="211" fill="none" stroke="#E9C982" stroke-opacity="0.45" stroke-width="4"/>`}
  </svg>`);

async function piece(file, h, angle) {
  const img = await sharp(path.join(PUB, 'img', file)).resize({ height: h }).png().toBuffer();
  return sharp(img).rotate(angle, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
}

async function fromParts() {
  const topor = await piece('topor.webp', 372, -9);
  const t = await sharp(topor).metadata();
  const shadow = (buf) => sharp(buf).ensureAlpha().linear([0, 0, 0, 0.45], [40, 0, 0, 0]).blur(6).png().toBuffer();
  const tl = { left: Math.round(256 - t.width / 2), top: Math.round(262 - t.height / 2) };
  return sharp({ create: { width: S, height: S, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([
      { input: disc(false) },
      { input: await shadow(topor), left: tl.left + 6, top: tl.top + 10 },
      { input: topor, ...tl },
      { input: disc(true) },
    ])
    .png()
    .toBuffer();
}

async function fromRaw() {
  // keep it round: crop to a square and mask a circle so corners stay transparent
  const sq = await sharp(RAW).resize(S, S, { fit: 'cover' }).png().toBuffer();
  const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}"><circle cx="256" cy="256" r="254" fill="#fff"/></svg>`);
  return sharp(sq).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
}

const icon = fs.existsSync(RAW) ? await fromRaw() : await fromParts();
for (const [name, size] of [['favicon-32.png', 32], ['favicon-192.png', 192], ['favicon-512.png', 512], ['apple-touch-icon.png', 180]]) {
  let img = sharp(icon).resize(size, size);
  // iOS paints transparent corners black: give the touch icon a maroon ground
  if (name.startsWith('apple')) img = img.flatten({ background: '#5C0F14' });
  await img.png({ compressionLevel: 9 }).toFile(path.join(PUB, name));
}
console.log(`[OK] icons from ${fs.existsSync(RAW) ? 'art/raw/favicon.png' : 'the topor'} -> public/favicon-*.png, apple-touch-icon.png`);
