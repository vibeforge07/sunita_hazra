// Turns raw generator output in art/raw/ into web images in public/img/.
// Config: tools/images.json, one entry per image:
//   name      file name without extension
//   key       null | "green" | "blue" | "magenta" | "black"
//   size      [w, h] target box
//   mode      for keyed images:
//               "global" (default) every key-coloured pixel becomes transparent
//               "flood"  only key colour connected to the image border is removed,
//                        so enclosed areas of the same colour (a blue tray, a green
//                        saree border) survive
//               "white"  white artwork on a key colour: alpha comes from how far the
//                        pixel is from the key colour, colour becomes warm white
//   extract   [left, top, width, height] crop applied to the raw file first,
//             or 'left-half' / 'right-half'
//   holes     flood only: enclosed pixels at least this keyed (e.g. 170) are removed too,
//             for pockets of pure key colour trapped between arm and body
//   split     sheet of separate elements: write <name>-1 .. <name>-n, one per element,
//             ordered top-to-bottom then left-to-right (value = max count)
//   trim      true: cut transparent margins after keying
//   edge      px around the cut-out edge that get the key colour pulled out of them
//             (default 3), so no green or blue rim survives on opaque edge pixels
//   erode     px to shave off the alpha edge (default 0), for stubborn halos
// A raw PNG that already has a transparent background (ChatGPT can export one) is
// used as it is: no keying, only trim and resize.
// The key colour is read from the raw file's corners, so a cut-out made on pure
// green, blue or magenta works whatever `key` says (`key` is the fallback).
// An entry with `src` (a crop of another sheet) uses art/raw/<name>.png instead
// when that file exists, without the crop.
// Keyed images are fitted inside `size`, plain images cover-cropped to it.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const RAW_DIR = path.join(ROOT, 'art', 'raw');
const OUT_DIR = path.join(ROOT, 'public', 'img');
const images = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools', 'images.json'), 'utf-8'));
fs.mkdirSync(OUT_DIR, { recursive: true });

const only = process.argv.slice(2);

function findRaw(name) {
  for (const ext of ['.png', '.jpg', '.jpeg', '.webp']) {
    const p = path.join(RAW_DIR, name + ext);
    if (fs.existsSync(p)) return p;
  }
  return null;
}

// How strongly a pixel looks like the key colour (0 = not at all, ~255 = pure key).
function keyness(key, r, g, b) {
  if (key === 'green') return g - Math.max(r, b);
  if (key === 'blue') return b - Math.max(r, g);
  if (key === 'magenta') return Math.min(r, b) - g;
  if (key === 'red') return r - Math.max(g, b); // flat red card stock behind gold line art
  return 0;
}

function despill(key, d, i) {
  const r = d[i], g = d[i + 1], b = d[i + 2];
  if (key === 'green') d[i + 1] = Math.min(g, Math.max(r, b));
  else if (key === 'blue') d[i + 2] = Math.min(b, Math.max(r, g));
  else if (key === 'magenta') {
    const cap = g + 10;
    if (r > cap && b > cap) { d[i] = Math.max(cap, r - (Math.min(r, b) - g)); d[i + 2] = Math.max(cap, b - (Math.min(r, b) - g)); }
  }
}

const smooth = (lo, hi, v) => (v <= lo ? 0 : v >= hi ? 1 : (v - lo) / (hi - lo));

// Pull the key colour out of every pixel within `r` px of transparency, and
// optionally shave `erode` px off the alpha edge.
function cleanEdges(key, data, W, H, r, erode) {
  const N = W * H;
  let near = new Uint8Array(N);
  for (let p = 0; p < N; p++) if (data[p * 4 + 3] < 250) near[p] = 1;
  for (let e = 0; e < erode; e++) {
    const next = near.slice();
    for (let p = 0; p < N; p++) {
      if (near[p]) continue;
      const x = p % W;
      if ((x > 0 && near[p - 1]) || (x < W - 1 && near[p + 1]) || (p >= W && near[p - W]) || (p < N - W && near[p + W])) {
        next[p] = 1;
        data[p * 4 + 3] = Math.round(data[p * 4 + 3] * 0.35);
      }
    }
    near = next;
  }
  for (let i = 0; i < r; i++) {
    const next = near.slice();
    for (let p = 0; p < N; p++) {
      if (near[p]) continue;
      const x = p % W;
      if ((x > 0 && near[p - 1]) || (x < W - 1 && near[p + 1]) || (p >= W && near[p - W]) || (p < N - W && near[p + W])) next[p] = 1;
    }
    near = next;
  }
  for (let p = 0; p < N; p++) if (near[p] && data[p * 4 + 3]) despill(key, data, p * 4);
}

// Which flat key colour the corners of the raw file show, if any.
async function detectKey(file) {
  const { data, info } = await sharp(file).removeAlpha().resize(64, 64, { fit: 'fill' }).raw().toBuffer({ resolveWithObject: true });
  const W = info.width;
  const votes = {};
  for (const [cx, cy] of [[1, 1], [W - 2, 1], [1, W - 2], [W - 2, W - 2]]) {
    const i = (cy * W + cx) * 3;
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const k = g - Math.max(r, b) > 90 ? 'green' : b - Math.max(r, g) > 90 ? 'blue' : Math.min(r, b) - g > 90 ? 'magenta' : null;
    if (k) votes[k] = (votes[k] || 0) + 1;
  }
  const best = Object.entries(votes).sort((a, b) => b[1] - a[1])[0];
  return best && best[1] >= 3 ? best[0] : null;
}

async function isAlreadyCut(file) {
  const img = sharp(file);
  const m = await img.metadata();
  if (!m.hasAlpha) return false;
  const { data, info } = await img.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height;
  const corners = [0, W - 1, (H - 1) * W, H * W - 1].map((p) => data[p * 4 + 3]);
  return corners.filter((a) => a < 16).length >= 3;
}

async function keyImage(input, item) {
  const { data, info } = await input.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  const key = item.key;
  const lo = item.lo ?? 30; // below this keyness the pixel is kept
  const hi = item.hi ?? 110; // above this keyness the pixel is fully removed

  if (key === 'black') {
    for (let i = 0; i < data.length; i += 4) {
      const lum = Math.round(0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]);
      data[i] = 255; data[i + 1] = 252; data[i + 2] = 245; data[i + 3] = lum;
    }
    return { data, info };
  }

  if (key === 'gold') {
    // gold line art on dark red stock: alpha from the green channel, colour set to one antique gold
    const [cr, cg, cb] = item.color || [168, 118, 34];
    for (let i = 0; i < data.length; i += 4) {
      const a = smooth(item.lo ?? 70, item.hi ?? 150, data[i + 1]);
      data[i] = cr; data[i + 1] = cg; data[i + 2] = cb; data[i + 3] = Math.round(255 * a);
    }
    return { data, info };
  }

  const mode = item.mode || 'global';
  const holes = item.holes ?? 0;
  const k = new Int16Array(W * H);
  for (let p = 0, i = 0; p < W * H; p++, i += 4) k[p] = keyness(key, data[i], data[i + 1], data[i + 2]);

  if (mode === 'red') {
    // red artwork (sindoor) on any pale background: alpha from how red the pixel is
    for (let i = 0; i < data.length; i += 4) {
      const red = data[i] - Math.max(data[i + 1], data[i + 2]);
      data[i + 3] = Math.round(255 * smooth(item.lo ?? 25, item.hi ?? 95, red));
    }
    return { data, info };
  }

  if (mode === 'white') {
    // background keyness measured from the corners
    const bg = Math.max(60, (k[0] + k[W - 1] + k[(H - 1) * W] + k[H * W - 1]) / 4);
    for (let p = 0, i = 0; p < W * H; p++, i += 4) {
      const a = 1 - smooth(bg * 0.12, bg * 0.85, k[p]);
      data[i] = 255; data[i + 1] = 251; data[i + 2] = 242; data[i + 3] = Math.round(255 * a);
    }
    return { data, info };
  }

  let reach = null;
  if (mode === 'flood') {
    reach = new Uint8Array(W * H);
    const stack = [];
    const push = (p) => { if (!reach[p] && k[p] > lo) { reach[p] = 1; stack.push(p); } };
    for (let x = 0; x < W; x++) { push(x); push((H - 1) * W + x); }
    for (let y = 0; y < H; y++) { push(y * W); push(y * W + W - 1); }
    while (stack.length) {
      const p = stack.pop();
      const x = p % W, y = (p / W) | 0;
      if (x > 0) push(p - 1);
      if (x < W - 1) push(p + 1);
      if (y > 0) push(p - W);
      if (y < H - 1) push(p + W);
    }
  }

  for (let p = 0, i = 0; p < W * H; p++, i += 4) {
    if (reach && !reach[p] && !(holes && k[p] >= holes)) continue;
    const a = 1 - smooth(lo, hi, k[p]);
    if (a < 1) {
      data[i + 3] = Math.round(data[i + 3] * a);
      despill(key, data, i);
    }
  }
  cleanEdges(key, data, W, H, item.edge ?? 3, item.erode ?? 0);
  return { data, info };
}

// Bounding boxes of separate elements on a keyed sheet (alpha > 24), merging bits
// closer than ~1.5% of the sheet so a flower and its stem stay together.
function findParts(data, W, H, max) {
  const f = 4, w = Math.ceil(W / f), h = Math.ceil(H / f);
  const m = new Uint8Array(w * h);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (data[(y * W + x) * 4 + 3] > 24) m[((y / f) | 0) * w + ((x / f) | 0)] = 1;
  const r = Math.max(1, Math.round(Math.min(w, h) * 0.015));
  const d = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (m[y * w + x])
    for (let yy = Math.max(0, y - r); yy <= Math.min(h - 1, y + r); yy++) for (let xx = Math.max(0, x - r); xx <= Math.min(w - 1, x + r); xx++) d[yy * w + xx] = 1;
  const seen = new Uint8Array(w * h), boxes = [];
  for (let s0 = 0; s0 < w * h; s0++) {
    if (!d[s0] || seen[s0]) continue;
    let x0 = w, y0 = h, x1 = 0, y1 = 0, n = 0; const st = [s0]; seen[s0] = 1;
    while (st.length) {
      const q = st.pop(), x = q % w, y = (q / w) | 0; n++;
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      for (const nb of [x > 0 ? q - 1 : -1, x < w - 1 ? q + 1 : -1, y > 0 ? q - w : -1, y < h - 1 ? q + w : -1])
        if (nb >= 0 && d[nb] && !seen[nb]) { seen[nb] = 1; st.push(nb); }
    }
    if (n > (w * h) / 2500) boxes.push({ left: x0 * f, top: y0 * f, width: Math.min(W - x0 * f, (x1 - x0 + 1) * f), height: Math.min(H - y0 * f, (y1 - y0 + 1) * f) });
  }
  const band = H / 6;
  boxes.sort((a, b) => Math.floor(a.top / band) - Math.floor(b.top / band) || a.left - b.left);
  return boxes.slice(0, max);
}

async function processOne(item) {
  // a raw file of its own beats a crop from a shared sheet
  const own = item.src ? findRaw(item.name) : null;
  if (own) item = { ...item, src: undefined, extract: undefined };
  const raw = own || findRaw(item.src || item.name); // `src`: use another raw file (for crops)
  if (!raw) return null;
  if (item.key) {
    const seen = await detectKey(raw);
    if (seen && seen !== item.key) item = { ...item, key: seen };
  }
  const [tw, th] = item.size || [1080, 1920];
  let img = sharp(raw);
  if (item.extract) {
    let ex = item.extract;
    if (typeof ex === 'string') {
      // 'left-half' / 'right-half': split a two-up raw image down the middle
      const { width: W, height: H } = await img.metadata();
      const half = Math.floor(W / 2);
      ex = ex === 'left-half' ? [0, 0, half, H] : [half, 0, W - half, H];
    }
    const [left, top, width, height] = ex;
    img = sharp(await img.extract({ left, top, width, height }).png().toBuffer());
  }
  // already transparent (e.g. a ChatGPT PNG export): skip the keying
  const cut = !!item.key && (await isAlreadyCut(raw));
  if (cut) {
    item = { ...item, key: null, keepAlpha: true };
    img = sharp(await img.png().toBuffer()).trim({ threshold: 1 });
  }
  if ((item.key || cut) && item.split) {
    const { data, info } = cut
      ? await img.ensureAlpha().raw().toBuffer({ resolveWithObject: true })
      : await keyImage(img, item);
    const parts = findParts(data, info.width, info.height, item.split);
    const sheet = sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } });
    const sheetPng = await sheet.png().toBuffer();
    let n = 0;
    for (const box of parts) {
      const one = await sharp(sheetPng).extract(box).png().toBuffer();
      await sharp(await sharp(one).trim({ threshold: 1 }).png().toBuffer())
        .resize(tw, th, { fit: 'inside', withoutEnlargement: true, background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .webp({ quality: 84, alphaQuality: 92, effort: 5 })
        .toFile(path.join(OUT_DIR, `${item.name}-${++n}.webp`));
    }
    return `${item.name} -> ${n} parts (${item.name}-1 .. ${item.name}-${n})`;
  }
  if (item.key) {
    const { data, info } = await keyImage(img, item);
    img = sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } });
    if (item.trim) img = sharp(await img.png().toBuffer()).trim({ threshold: 1 });
    img = sharp(await img.png().toBuffer());
  }
  const out = path.join(OUT_DIR, item.name + '.webp');
  await img
    .resize(tw, th, {
      fit: item.key || item.keepAlpha ? 'inside' : 'cover',
      withoutEnlargement: !!(item.key || item.keepAlpha),
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .webp({ quality: 82, alphaQuality: 92, effort: 5 })
    .toFile(out);
  return `${item.name} -> public/img/${item.name}.webp${cut ? ' (already transparent)' : ''}`;
}

for (const item of images) {
  if (only.length && !only.includes(item.name)) continue;
  try {
    const res = await processOne(item);
    console.log(res ? `[OK] ${res}` : `[skip] ${item.name} (no raw file)`);
  } catch (err) {
    console.error(`[ERROR] ${item.name}:`, err.message);
  }
}

// the phone copies follow every change
await import('./bake-phone.mjs');
