# 01. Design

## Feel in one line

A Bengali wedding card you scroll through like a picture storybook: cream handmade paper, sindoor red, a little gold, white alpona, and two characters (the bride and the groom) who show up in every scene.

## Colours (put these in `src/styles/tokens.css` as CSS variables)

| Token | Hex | Use |
| --- | --- | --- |
| `--sindoor` | `#B3121B` | Titles, key lines, the deep red base |
| `--alta` | `#D7263D` | Hover, accents, footprints |
| `--maroon` | `#6E0F14` | Dark text on cream, deep backgrounds |
| `--cream` | `#F6E9CC` | Main page paper |
| `--ivory` | `#FFF8E7` | Cards, letter paper |
| `--haldi` | `#E9A800` | Gaye holud section, small highlights |
| `--paan` | `#2F6B2F` | Rare accents only |
| `--gold` | `#B88A2C` | Thin rules, frame lines, small ornaments |
| `--ink` | `#3A1F14` | Body text |

Rule: cream is the page, red is the voice, gold is the jewellery (thin, never big blocks).

## Fonts

| Use | Font | Notes |
| --- | --- | --- |
| Big Bangla titles (শুভ বিবাহ, section names) | **Galada** | Hand-lettered look. Only for titles, never for paragraphs. |
| Bangla body, names, letter text, dates | **Tiro Bangla** | Serif, reads well small. |
| English headings (Programme view) | **Pinyon Script** | Only for 1 to 3 words. |
| English body | **Cormorant Garamond** 500/600 | |

Sizes (phone / desktop): hero title 64 / 120 px, section title 44 / 72 px, names 26 / 34 px, body 18 / 21 px, small labels never under 14 px. Line height 1.6 for Bangla body.

## Motifs (all from generated images, not code)

- **Alpona**: white rice-paste patterns. Faint, large, behind sections, slowly drawn in (mask reveal) as you scroll.
- **Toran / hanging strings**: mango leaves and marigold at the top of the opening.
- **Shola**: white topor (groom) and mukut (bride).
- **Sindoor, shankha-pola, paan-supari, boron dala, mangal ghat**: the props.
- **Prajapati (butterfly)**: the old symbol of Bengali wedding cards. It flies in to open the letter.
- **Gaatchhora**: the cloth knot tying bride and groom. A thin red thread (code-drawn SVG line) connects sections near it.
- **Kantha stitch**: section dividers are dashed red running-stitch lines (code, `stroke-dasharray`), slightly wavy.
- **Alta footprints**: the scroll progress indicator (see Global extras in `02-sections.md`).

## Art style (the same in every image)

Warm Bengali storybook illustration: clean ink outlines, soft painterly colour, a little influence from Kalighat pat painting (bold curved outlines, almond eyes), modern and gentle. Not chibi, not Disney, not 3D, not photoreal. The exact style line is repeated in every prompt in `03-image-prompts.md`.

## Layout

- Each section is at least one screen tall (`min-height: 100svh`). Some are pinned for a scroll range (`position: sticky` inside a taller wrapper, e.g. `height: 220vh`) so a scroll-driven animation can play.
- **Phone (< 768 px):** full-bleed 9:16 art, text over or under it, 20 px side padding.
- **Desktop (>= 1024 px):** use the 16:9 `-wide` image where one exists. Sections that are "art + text" go side by side (art 55%, text 45%), alternating left and right down the page. Events become a 2-row grid instead of a single column. The letter sits centred at 640 px wide with props on both sides.
- Between 768 and 1023: phone layout with wider padding.

## Motion language

- Entrances: fade + rise 24 px, 0.7 s, ease `[0.22, 1, 0.36, 1]`. Lists stagger by 0.08 s.
- Scroll-driven: shutters, banana tree, card flaps, the knot. Map scroll progress 0 to 1 with `useTransform`, no springs bouncing.
- Slow ambient: the alpona ring in the opening rotates very slowly (one turn per 90 s). Nothing else idles.
- Lenis: `lerp: 0.09`, `smoothWheel: true`. Phone touch scroll stays native.
- Never animate `width`/`height`/`top`; use transforms and opacity.

## Things that make it feel cheap (avoid)

Gradient text, glow, neon, drop shadows on everything, emoji, generic "Save the date" stock lines, stretched phone column on desktop, text inside images, more than two fonts on one screen.
