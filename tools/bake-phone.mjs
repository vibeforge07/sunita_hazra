// Phone art, made from the finished public/img pictures (runs after `npm run img`):
//  - public/img/m/*.webp   the same pictures at phone size
//  - event-*-soft.webp     event scenes with the soft oval edge and the cloth tint baked in
//  - alpona-gold/-light    the alpona ring already coloured, so no live CSS masks
// The list of phone pictures goes to src/lib/phone-art.json, which <Img> reads.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(import.meta.dirname, '..');
const IMG = path.join(ROOT, 'public/img');
const OUT = path.join(IMG, 'm');
const has = (n) => fs.existsSync(path.join(IMG, `${n}.webp`));
const src = (n) => path.join(IMG, `${n}.webp`);
fs.mkdirSync(OUT, { recursive: true });

/* ---------- event scenes: oval fade + cloth colour ---------- */
const CLOTH = [248 / 255, 235 / 255, 206 / 255];
for (const f of fs.readdirSync(IMG).filter((n) => /^event-[a-z]+\.webp$/.test(n))) {
  const name = f.replace('.webp', '');
  const W = 1200;
  const H = 900;
  const { data } = await sharp(src(name)).resize(W, H, { fit: 'cover' }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      const r = Math.hypot((x + 0.5) / W - 0.5, (y + 0.5) / H - 0.5) * 2;
      const a = Math.min(1, Math.max(0, (1 - r) / 0.34));
      for (let c = 0; c < 3; c++) data[i + c] = Math.round(data[i + c] * CLOTH[c]);
      data[i + 3] = Math.round(data[i + 3] * a);
    }
  await sharp(data, { raw: { width: W, height: H, channels: 4 } }).webp({ quality: 82 }).toFile(src(`${name}-soft`));
}

/* ---------- the alpona ring in two golds ---------- */
for (const [n, rgb] of [['alpona-gold', '#AE7C24'], ['alpona-light', '#EDC56A']]) {
  const { data: a, info } = await sharp(src('alpona-ring')).resize({ width: 760 }).ensureAlpha().extractChannel(3).raw().toBuffer({ resolveWithObject: true });
  await sharp({ create: { width: info.width, height: info.height, channels: 3, background: rgb } })
    .joinChannel(a, { raw: { width: info.width, height: info.height, channels: 1 } })
    .webp({ quality: 80, alphaQuality: 80 })
    .toFile(src(n));
}

/* ---------- phone sizes ---------- */
const SIZE = {
  'opening-bg': [900, 78], 'alpona-ring': [640, 80], 'sindoor-disc': [480, 80],
  'props-left': [480, 82], 'props-right': [480, 82],
  'kone-hero': [1080, 78], 'bor-hero': [1080, 78], 'bride-bg': [1080, 78], 'groom-bg': [1080, 78],
  mukut: [380, 82], topor: [320, 82], gaatchhora: [900, 80], valance: [900, 80],
  toran: [1000, 80], 'family-bride': [560, 84], 'family-groom': [560, 84], 'mangal-ghat': [320, 82],
  'topor-mukut': [420, 82], 'bride-portrait': [420, 80], 'groom-portrait': [420, 80],
  finale: [1080, 78],
};
for (const f of fs.readdirSync(IMG)) {
  if (/^event-[a-z]+-soft\.webp$/.test(f)) SIZE[f.replace('.webp', '')] = [880, 80];
  if (/^petal-\d+\.webp$/.test(f)) SIZE[f.replace('.webp', '')] = [72, 82];
  if (/^phool-strand-\d+\.webp$/.test(f)) SIZE[f.replace('.webp', '')] = [110, 80];
}
const list = [];
for (const [n, [w, q]] of Object.entries(SIZE)) {
  if (!has(n)) continue;
  await sharp(src(n)).resize({ width: w, withoutEnlargement: true }).webp({ quality: q, alphaQuality: 85, effort: 6 }).toFile(path.join(OUT, `${n}.webp`));
  list.push(n);
}
fs.writeFileSync(path.join(ROOT, 'src/lib/phone-art.json'), JSON.stringify(list.sort(), null, 2) + '\n');

const kb = (d, names) => Math.round(names.reduce((s, n) => s + fs.statSync(path.join(d, `${n}.webp`)).size, 0) / 1024);
console.log(`phone art: ${list.length} pictures, ${kb(IMG, list)} KB -> ${kb(OUT, list)} KB`);
