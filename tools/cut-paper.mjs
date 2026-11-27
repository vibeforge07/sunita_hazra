// Lift coloured art off cream paper: the paper goes transparent, the art stays.
// node tools/cut-paper.mjs <src.webp> <out.webp> <x,y,w,h> [maxWidth]
import sharp from 'sharp';

const [src, out, box, maxW = '1920'] = process.argv.slice(2);
const [left, top, width, height] = box.split(',').map(Number);
const smooth = (a, b, v) => Math.min(1, Math.max(0, (v - a) / (b - a)));

const { data, info } = await sharp(src).extract({ left, top, width, height }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const rgba = Buffer.alloc(info.width * info.height * 4);
for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
  const r = data[i], g = data[i + 1], b = data[i + 2];
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const v = max / 255;
  const s = max ? (max - min) / max : 0;
  // saturated (marigold, leaves, string, brass) or dark (ink lines) is art
  const a = Math.max(smooth(0.34, 0.52, s), smooth(0.8, 0.55, v));
  rgba[j] = r;
  rgba[j + 1] = g;
  rgba[j + 2] = b;
  rgba[j + 3] = Math.round(255 * a ** 1.4);
}
await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } })
  .trim({ threshold: 1 })
  .resize({ width: +maxW, withoutEnlargement: true })
  .webp({ quality: 86, alphaQuality: 90 })
  .toFile(out);
console.log('wrote', out);
