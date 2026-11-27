# 04. Build steps

Do one step per request. Read `ANTIGRAVITY.md` before each one. Each step lists the **only** files you may create or change. Stop at the CHECKPOINT.

Every step ends with: run `npm run build` (must pass with no TypeScript errors), check at 390x844 and 1440x900 on port 5240, append to `STATUS.md`, commit the named files with `Step N: <what>`.

---

## Step 1: project setup, all sections as placeholders

**Do:**
1. In this folder (it already has `docs/`, `ANTIGRAVITY.md`, `.gitignore`), scaffold Vite React TS into the current folder without deleting existing files. Easiest: scaffold into a temp folder `_scaffold`, copy its files here, delete `_scaffold`.
2. Install: `react`, `react-dom`, `motion`, `lenis`, `@fontsource/galada`, `@fontsource/tiro-bangla`, `@fontsource/cormorant-garamond`, `@fontsource/pinyon-script`; dev: `sharp`. Write exact versions (no `^`).
3. Scripts in `package.json`: `"dev": "vite --port 5240"`, `"build": "tsc -b && vite build"`, `"preview": "vite preview --port 5241"`, `"img": "node tools/process-images.mjs"`.
4. `src/styles/tokens.css` (colours, fonts, sizes from `01-design.md`), `src/styles/global.css` (reset, cream body, font loading, `.section` base with `min-height: 100svh`).
5. `src/content/invite.ts` with **every** string from `02-sections.md`, in the shape shown there. Mark placeholders.
6. `src/lib/bn.ts`: `toBnDigits(n | string)`, and `useGuestName()` that reads `?to=` (decode, trim, max 40 chars).
7. `src/App.tsx`: `<ReactLenis root options={{ lerp: 0.09, smoothWheel: true }}>` wrapping the sections in order.
8. One component per section in `src/sections/`: `Opening.tsx`, `Bride.tsx`, `Groom.tsx`, `Story.tsx`, `Families.tsx`, `Events.tsx`, `Letter.tsx`, `Schedule.tsx`, `Footer.tsx`, each with its own `.css`. For now each shows its real live text (from `invite.ts`) and **coloured placeholder boxes** where images will go, labelled with the image file name. Layout already responsive (phone + desktop as in `01-design.md`). No animation yet except simple fade-up on enter.
9. `src/components/Img.tsx`: `<Img name="opening-bg" wide="opening-bg-wide" alt="" />` that uses `<picture>` with the wide image at `(min-width: 1024px)`, falls back to a placeholder box if the file is missing (so the page works before art exists), `loading="lazy"` except section 1.
10. `tools/process-images.mjs` with `sharp`: reads `tools/images.json` (list of `{ name, key: "green"|"blue"|"magenta"|"black"|null, size: [w,h] }`), for each `art/raw/<name>.(png|jpg|webp)` that exists: if `key` is a colour, make pixels near that colour transparent with a soft edge (distance threshold ~90, feather ~40) and remove the colour spill on edge pixels; if `key` is `black`, use luminance as alpha and make RGB white; `fit: "cover"` resize to `size` for backgrounds, `fit: "inside"` for keyed cut-outs; save `public/img/<name>.webp` (quality 82, alpha kept). Print a line per file. Skip missing files without failing.
11. `tools/images.json` listing every image in `03-image-prompts.md` with its key and size.
12. `index.html`: `lang="bn"`, title `শুভ বিবাহ | তিতলি ও সৌম্যদীপ`, theme-color `#B3121B`, a description meta.

**Files allowed:** `package.json`, `package-lock.json`, `index.html`, `vite.config.ts`, `tsconfig*.json`, `eslint.config.js`, `src/**`, `tools/**`, `public/` (empty `img/` folder with `.gitkeep`), `STATUS.md`, `README.md`.

**CHECKPOINT 1:** send the owner screenshots of the whole page at phone and desktop size with placeholders. Wait.

---

## Step 2: the two characters

**Do:** generate `char-bride` and `char-groom` from `03-image-prompts.md`. Save to `art/raw/`. Do not process or wire them; they are references only.

**Files allowed:** `art/raw/char-bride.png`, `art/raw/char-groom.png`, `STATUS.md`. (`art/raw/` is git-ignored on purpose, so only `STATUS.md` gets committed. The same goes for raw files in later steps: commit the `public/img/*.webp` copies.)

**CHECKPOINT 2 (important):** show both images. The owner approves or asks for changes. Every later image depends on these faces, so do not continue without a clear OK.

---

## Step 3: opening section

**Do:** generate `opening-bg`, `opening-bg-wide`, `alpona-ring`, `sindoor-disc`, `props-left`, `props-right`. **Show them and wait for OK** before wiring. Then `npm run img`, check the cut-outs have clean edges (no green halo; if there is one, raise the threshold for that file in `images.json`). Build the full Opening per `02-sections.md`: layers, load animation, slow ring rotation, tap burst + scroll to section 2, scroll-away parallax.

**Files allowed:** `art/raw/` (those 6), `public/img/` (their webp), `tools/images.json` (thresholds only), `src/sections/Opening.tsx`, `src/sections/Opening.css`, `STATUS.md`.

**CHECKPOINT 3:** a short screen recording or 4 screenshots (load start, load end, tap burst, scrolled halfway away).

---

## Step 4: bride and groom sections

**Do:** generate `bride-bg`, `bride-bg-wide`, `window-shutter`, `groom-bg`, `groom-bg-wide`, `banana-tree` (attach the character sheets). Show, wait for OK. Process. Build `Bride` (pinned 200vh, shutter swings open on its hinge, bulbs come on) and `Groom` (pinned 200vh, banana tree slides away, parallax). The shutter must line up with the right half of the window in both phone and desktop images: position it with percentages measured on the image, and keep the image and shutter in the same aspect-ratio box so they never drift.

**Files allowed:** those images in `art/raw/` and `public/img/`, `tools/images.json`, `src/sections/Bride.*`, `src/sections/Groom.*`, `STATUS.md`.

**CHECKPOINT 4:** screenshots at scroll 0, 0.3, 0.6 of each section, phone and desktop.

---

## Step 5: গাঁটছড়া

**Do:** generate `gaatchhora`, `gaatchhora-wide`. Show, OK, process. Build `Story`: sticky picture, three beat cards, red SVG thread drawn by scroll.

**Files allowed:** those images, `src/sections/Story.*`, `STATUS.md`.

**CHECKPOINT 5.**

---

## Step 6: দুই বাড়ি

**Do:** generate `wall-bg`, `wall-bg-wide`, `frame-wood`, `family-bride`, `family-groom`. Show, OK, process. Build `Families`: the switch, the frame flip with the family and names swapping at the half turn, garland swing.

**Files allowed:** those images, `tools/images.json`, `src/sections/Families.*`, `STATUS.md`.

**CHECKPOINT 6.**

---

## Step 7: অনুষ্ঠান

**Do:** generate the five event pictures. Show, OK, process (no key, cover-crop to 1440x1080; add a CSS radial mask so the edges melt into the cream page). Build `Events`: phone single column, desktop 3 + 2 grid, staggered entry, yellow wipe on gaye holud, hover lift.

**Files allowed:** those images, `src/sections/Events.*`, `STATUS.md`.

**CHECKPOINT 7.**

---

## Step 8: নিমন্ত্রণপত্র

**Do:** generate `card-cover`, `card-paper`, `butterfly`, `mangal-ghat`, `topor-mukut`. Show, OK, process. Build `Letter`: pinned 220vh, flaps open, butterfly flight and flutter, lines fade in, props rise, `?to=` greeting. The letter text must stay inside the paper's border at every screen size: scale the font with `clamp()`, and if it still overflows on small phones, let the paper grow taller rather than shrinking text under 15 px.

**Files allowed:** those images, `tools/images.json`, `src/sections/Letter.*`, `src/lib/bn.ts` (only if `useGuestName` needs a fix), `STATUS.md`.

**CHECKPOINT 8:** include a screenshot with `?to=পিসিমা`.

---

## Step 9: দিনক্ষণ

**Do:** build `Schedule`: বাংলা / English switch, countdown with Bangla digits, the post-wedding messages, `.ics` download (both events, `Asia/Kolkata` times written as UTC with `Z`, a `UID` per event, `SUMMARY`, `LOCATION`, `DESCRIPTION`). No new images.

**Files allowed:** `src/sections/Schedule.*`, `src/lib/ics.ts`, `src/lib/bn.ts`, `STATUS.md`.

**CHECKPOINT 9:** open the downloaded `.ics` and paste its text into the report.

---

## Step 10: global polish

**Do:** generate `footprint` and `alpona-tile`; process. Add: alta footprints scroll progress, alpona backdrop, kantha-stitch dividers (`src/components/`). Then: preload the opening images, `prefers-reduced-motion` check on every section, no layout shift when images load (fixed aspect-ratio boxes), keyboard focus visible on the two switches and buttons, every image has a sensible `alt` (decorative ones `alt=""`). Run Lighthouse on mobile: aim for Performance 85+, Accessibility 95+. Report the numbers.

**Files allowed:** those two images, `src/components/**`, `src/App.tsx`, `src/styles/**`, small fixes in `src/sections/*` (list each one in STATUS), `index.html`, `STATUS.md`.

**CHECKPOINT 10:** full-page screenshots phone + desktop, Lighthouse numbers.

---

## Later (do not start until the owner asks)

- Google Map for both venues, RSVP / blessings wall, real couple details and family photos turned into illustrations, deploy to Vercel, share preview image (`og:image`).
