# Antigravity: read this first, every time

You are building **"গাঁটছড়া"**, a Bengali wedding invitation website, in React. The owner (Arpon) gives you one step at a time. Each step lives in `docs/04-steps.md`. Do **only** that step, then stop at its checkpoint and report.

## Files in this kit

| File | What it is |
| --- | --- |
| `ANTIGRAVITY.md` | This file. Rules for every step. |
| `docs/01-design.md` | The look: colours, fonts, motifs, motion, desktop vs phone. |
| `docs/02-sections.md` | Every section, top to bottom: layout, exact Bangla text, animation, which images. |
| `docs/03-image-prompts.md` | Every image to generate: file name, size, background key colour, full prompt. |
| `docs/04-steps.md` | The build, step by step. Each step has an allowed-files list and a checkpoint. |
| `docs/reference/` | 8 screenshots of someone else's published reel. **Style reference only.** Read the rules below. |
| `STATUS.md` | You append one short entry here at the end of each step. |

## The reference rule (most important)

`docs/reference/` is another creator's published work. We take the **idea and the mood** (Bengali wedding card told as a story, red and cream, illustrated characters, one scene per screen). We do **not** copy:

- their characters, faces, poses or drawings,
- their exact compositions (the bride behind a green door, the red stage curtains, the sitting couple, the women in a stacked list, the kalash with paan-leaf hands),
- their text, names, title lettering or wording.

Every section in `docs/02-sections.md` has already been changed to an original idea (window shutter instead of door, banana tree for the groom, gaatchhora knot, framed family photo on a wall, both bride and groom in every event, a folded card that opens, and so on). Build what the docs say, not what the screenshots show. Never put a reference screenshot into `public/` or `src/`, and never pass one to the image generator.

## Stack (do not add other libraries without asking)

- **Vite + React 19 + TypeScript**, npm.
- **`lenis`** for smooth scrolling (`lenis/react`, `<ReactLenis root>`).
- **`motion`** for all animation (`import { motion, useScroll, useTransform, AnimatePresence } from "motion/react"`).
- **`@fontsource/galada`**, **`@fontsource/tiro-bangla`**, **`@fontsource/cormorant-garamond`**, **`@fontsource/pinyon-script`** for fonts. If one of these packages does not exist, use the Google Fonts `<link>` for that font instead and say so.
- **`sharp`** (dev dependency) only for the image script in `tools/`.
- Plain CSS (CSS Modules or one `.css` per component). No Tailwind, no UI kits, no GSAP, no three.js.
- Write exact versions in `package.json` (no `^` or `~`).
- Node on this machine is 20.19. If the newest `create-vite` refuses that Node, use `npm create vite@6`.

## Hard rules

1. **Only touch the files the current step lists.** If you think another file must change, stop and ask.
2. **Never delete** anything in `art/raw/`, `docs/`, or `public/img/`. Never overwrite an image the owner already approved. New versions get `-v2` in the name.
3. **All Bangla and English text comes from `src/content/invite.ts`.** Components never hard-code wedding text. Copy the strings in `docs/02-sections.md` into that file exactly, character for character. Do not "improve" them, translate them or add new lines.
4. **No text inside images.** Image generators write broken Bangla. Every title, name and date is live text on the page.
5. **No music, no sound effects, no emoji.** Icons, if any, are small inline SVGs.
6. **No code-drawn flowers, mandalas or characters.** Art comes from generated images. Code only draws simple lines (borders, the kantha stitch dashes, the gaatchhora thread).
7. **Everything animates with `motion`**, tied to scroll (`useScroll` + `useTransform`) or to the element entering view (`whileInView`, `once: true`). Respect `prefers-reduced-motion`: then show the end state, no movement.
8. **Phone first, desktop real.** Check every step at 390x844 and at 1440x900. On desktop do not show a stretched phone column: use the wide (16:9) images and the desktop layouts described in `docs/01-design.md`.
9. **Images:** raw generator output goes to `art/raw/<name>.png`. Run `npm run img` to make the web copies in `public/img/<name>.webp`. Pages load only from `public/img/`.
10. **Dev server on port 5240** (`npm run dev -- --port 5240`).
11. **Commit at the end of each step**: `git add` the named files only (never `git add -A`), message `Step N: <what>`. Do not push unless the owner says.
12. At each **CHECKPOINT**, stop. Tell the owner what you made, show the images or a screenshot, list anything you could not do, and wait.

## When you generate images

- Use the prompt in `docs/03-image-prompts.md` **as written**, plus the attached reference image it names (the approved character sheet), so faces stay the same in every picture.
- Backgrounds marked **KEY GREEN** must be flat pure `#00FF00`; **KEY BLUE** flat pure `#0000FF` (used when the subject itself has green, like paan or banana leaves); **KEY MAGENTA** flat pure `#FF00FF` (when the subject has both green and blue). `tools/process-images.mjs` turns that colour into transparency.
- If your image tool cannot set the size, generate the closest size and say so; `npm run img` crops to the target.
- If the tool cannot attach a reference image, say so at the checkpoint before generating the rest, because faces will not match.
- Show every new image to the owner at the checkpoint before you wire it in.

## STATUS.md entry format

```
## Step N: <title> (date)
- Done: ...
- Files: ...
- Not done / problems: ...
```
