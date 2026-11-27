# 06. Art for the extraordinary pass (2026-11-14)

The code for these is already in the site and waits for the images. Every piece switches on by itself the moment its `.webp` exists, and until then the page uses its current look. **You only generate images. You do not touch code.**

| Image | What it switches on |
| --- | --- |
| `finale` + `finale-wide` | The last screen ("আসবেন কিন্তু।") becomes the two of them walking away down a lit lane |
| `drishti` + `paan-hands` | A new scene between the groom and গাঁটছড়া: two paan leaves hide the bride's face, scrolling lowers them and she looks at you. The scene stays hidden until all three processed files exist |
| `petals` | Real flowers fall over the whole site, and every tap throws a handful. Until then it is gold dust and foil |
| `curtain` | The গাঁটছড়া stage curtains become real Benarasi silk instead of drawn stripes |
| `valance` | The red frill at the top of that stage becomes a real jhalar with bells |

## Files you may touch

| Allowed | Why |
| --- | --- |
| `art/raw/finale.png`, `art/raw/finale-wide.png`, `art/raw/drishti.png`, `art/raw/paan-hands.png`, `art/raw/petals.png`, `art/raw/curtain.png`, `art/raw/valance.png` | Raw generator output, exactly these names |
| `public/img/finale.webp`, `finale-wide.webp`, `drishti.webp`, `paan-left.webp`, `paan-right.webp`, `petal-1.webp` to `petal-12.webp`, `curtain.webp`, `valance.webp` | Written only by `npm run img`, never by hand |
| `STATUS.md` | One entry at the end |

## Off limits

- Everything in `src/`, `tools/`, `docs/`, `index.html`, `package.json`, `package-lock.json`.
- Every image that already exists in `art/raw/` or `public/img/`. Do not regenerate, rename or delete any of them.
- `docs/reference/`: never open it for this task and never attach it.
- No text, letters or numbers inside any image.

## Order (if the generator runs out of quota, stop after a whole pair)

1. `finale` and `finale-wide`
2. `drishti` and `paan-hands`
3. `petals`
4. `curtain`
5. `valance`

Every prompt below already contains the STYLE and NO TEXT lines. Use the whole block as written. Attach the character sheet the heading names.

---

### `finale` (9:16, 1080x1920) attach `char-bride` and `char-groom`
```
The bride and groom from the attached character sheets seen from behind, walking away together down a narrow old north-Kolkata lane at night, side by side, very close. The end of her red Benarasi saree is tied in a knot to the end of his cream uttariyo, and the tied cloth hangs between them where we can clearly see it. She wears her white shola mukut, he wears his tall white topor. Old houses with green wooden shutters and small balconies on both sides, little clay pradip lamps glowing on every doorstep, a few strings of tiny warm lights and marigold garlands crossing the lane high above, a few marigold petals floating in the air around them. The couple is small to medium size, in the lower middle of the picture, their feet at about 85% from the top. The upper 30% of the picture is calm deep blue-maroon night sky and soft dark shadow with no busy detail, because white text will sit there. Warm lamp glow at the bottom, cool dark at the top. STYLE: Warm Bengali storybook illustration with clean dark-brown ink outlines and soft painterly colour, gently inspired by Kalighat pat painting (bold flowing outlines, graceful curves) but modern and tender. Palette: sindoor red, alta red, ivory and cream, turmeric yellow, a little leaf green, antique gold, deep maroon night. Not chibi, not Disney, not anime, not 3D, not photorealistic. No text, no letters, no numbers, no signature, no watermark, no logo.
```

### `finale-wide` (16:9, 1920x1080) attach `char-bride` and `char-groom`
Make it after `finale` and attach `finale` too, then use:
```
The same scene as the attached vertical picture, recomposed as a wide 16:9 picture: the bride and groom seen from behind walking away together down the lamp-lit north-Kolkata lane, the knot tying her red saree to his uttariyo clearly visible between them, pradip lamps on the doorsteps, strings of tiny lights and marigold garlands above, a few petals in the air. The couple is in the lower centre, small to medium size. The upper 35% is calm dark night sky with no busy detail, because white text will sit there. STYLE: Warm Bengali storybook illustration with clean dark-brown ink outlines and soft painterly colour, gently inspired by Kalighat pat painting but modern and tender. Palette: sindoor red, ivory and cream, turmeric yellow, antique gold, deep maroon night. Not 3D, not photorealistic. No text, no letters, no numbers, no signature, no watermark, no logo.
```

### `drishti` (4:5, 1080x1350) attach `char-bride`
```
A close portrait of the bride from the attached character sheet at the moment of subho drishti, the first look at the wedding. Head and shoulders only, face centred left to right, her eyes at about 38 to 40% from the top of the picture, her face filling roughly the middle third of the picture width. She looks straight into the viewer's eyes, a shy warm smile, chin slightly lowered. White shola mukut with fine cut-work, white chandan dots above her eyebrows, small red bindi, gold jhumka earrings and a gold choker. She wears a red Benarasi saree with gold zari, its end drawn softly over the back of her head like a veil. Her hands are NOT in the picture and nothing covers her face. Behind her, warm darkness: the glow of a brass lamp from low left lights her face, with soft out-of-focus lamp flames and marigold strings far behind in deep maroon-brown shadow. STYLE: Warm Bengali storybook illustration with clean dark-brown ink outlines and soft painterly colour, gently inspired by Kalighat pat painting (bold flowing outlines, almond-shaped eyes, graceful curves) but modern and tender. Palette: sindoor red, alta red, ivory and cream, antique gold, warm lamp light. Not chibi, not Disney, not anime, not 3D, not photorealistic. No text, no letters, no numbers, no signature, no watermark, no logo.
```

### `paan-hands` (16:9, 1920x1080, KEY BLUE) attach `char-bride`
The leaves are green, so this one is on **blue**, not green.
```
Two pairs of a young Bengali bride's hands seen from the front, each pair holding one large heart-shaped betel (paan) leaf upright by its stalk, the leaf pointing up like a small fan held in front of a face. The left pair with its leaf fills the left half of the picture, the right pair with its leaf fills the right half, the two mirror each other, and there is a clear empty gap down the middle so they never touch. Each leaf is fresh glossy green with clear veins and a slightly wavy edge, as wide as two palms, slightly tilted outward. The hands are shown only from the fingertips down to the wrists, and the wrists reach the bottom edge of the picture. Warm wheat-brown skin, alta red on the fingertips and along the edges of the palms, fine mehendi on the backs of the hands, a white shankha bangle, a red pola bangle and a thin gold bangle on each wrist, one gold ring. Alone on a completely flat pure #0000FF blue background with no shadows on the background. STYLE: Warm Bengali storybook illustration with clean dark-brown ink outlines and soft painterly colour, modern and tender. Not 3D, not photorealistic. No text, no letters, no numbers, no signature, no watermark, no logo.
```

### `petals` (1:1, 1200x1200, KEY GREEN)
```
A loose scatter of exactly ten separate wedding flowers and petals seen from directly above, each one far apart from the others with plenty of empty space between them, none touching or overlapping, all about the same size: three small whole orange marigold heads, two yellow marigold heads, two single long ruffled orange marigold petals, two deep red rose petals curling slightly, and one small white jasmine flower with five petals. No leaves, no stems, no shadows. On a completely flat pure #00FF00 green background. STYLE: Warm Bengali storybook illustration with clean dark-brown ink outlines and soft painterly colour, not 3D, not photorealistic. No text, no letters, no numbers, no signature, no watermark, no logo.
```

### `curtain` (9:16, 1080x1920, fills the frame)
```
One tall panel of heavy red Benarasi silk hanging straight down in deep vertical folds, filling the whole picture from edge to edge, nothing else visible: no rod, no ceiling, no floor, no tassel. Rich sindoor red with darker crimson in the folds and a soft sheen on the ridges, small woven gold buta (paisley) motifs scattered evenly across the red, and one wide antique-gold zari border running down the RIGHT edge only. Soft even light from the front. STYLE: Warm Bengali storybook illustration with clean dark-brown ink outlines and soft painterly colour, modern and tender. Not 3D, not photorealistic. No text, no letters, no numbers, no signature, no watermark, no logo.
```

### `valance` (16:9, 1920x1080, KEY GREEN)
```
A straight horizontal stage frill (jhalar) seen flat and straight on, running the full width of the picture from the left edge to the right edge, sitting in the top third of the picture: deep red velvet with a gold zari band along its top, its lower edge cut into a row of round scallops, a thin gold fringe along every scallop and one small brass bell hanging from the tip of each scallop. Everything below and around it is completely flat pure #00FF00 green with no shadows. STYLE: Warm Bengali storybook illustration with clean dark-brown ink outlines and soft painterly colour. Not 3D, not photorealistic. No text, no letters, no numbers, no signature, no watermark, no logo.
```

---

## After generating

1. Save each raw file in `art/raw/` with the exact name above (`.png`).
2. Run:
   ```
   npm run img -- finale finale-wide drishti paan-left paan-right petal curtain valance
   ```
   `paan-left` and `paan-right` are cut from `paan-hands.png`, and `petal` cuts `petals.png` into `petal-1.webp`, `petal-2.webp` and so on.
3. Check the outputs: the paan leaves must be whole and green with no blue fringe, every petal file must hold one flower, and the valance must have no green left at the edges.

## CHECKPOINT

Stop and show the owner:
- the seven raw images and the processed `.webp` files,
- screenshots at 390x844 and 1440x900 of: the new শুভদৃষ্টি scene (scroll past the groom), the গাঁটছড়া curtains half open, and the last screen,
- one screenshot right after tapping an empty part of the page (flowers should burst from the finger).

Then write the STATUS.md entry and commit only the allowed files with the message `Art: finale, drishti, petals, curtain, valance`. Do not push.
