# 05. Art status (2026-11-14)

All art the site uses now exists, including `gaatchhora`, `groom-bg`, `mangal-ghat` and `topor-mukut`.

Not used, do not generate: `bride-bg-wide` (desktop now shows `bride-bg` as the left half), `groom-bg-wide`, `gaatchhora-wide`, `window-shutter`, `banana-tree`, `butterfly`, `footprint`, `alpona-tile`.

New art brief for the extraordinary pass: `docs/06-extraordinary-art.md` (finale, drishti, paan-hands, petals, curtain, valance).

Optional upgrade later: `door-left` / `door-right` (the bride scene's doors are drawn in CSS until these exist). Ask the owner first.

## Rules for any new image

1. Save the raw file as `art/raw/<file>.png`, then `npm run img -- <file>`. Only `tools/process-images.mjs` + `tools/images.json` decide sizes and keying.
2. Touch only `art/raw/`, `public/img/` and `STATUS.md`. No code changes.
3. Commit `public/img/<file>.webp` + `STATUS.md`.
