# 07. Wedding-invite art: regenerate every element (2026-11-15)

The owner wants the whole card redrawn in one style: the elegant, grown-up wedding-invitation look of his reference picture `art/raw/style-ref.webp` (a bride with long open hair peeking from behind a teal door, a warm yellow wall with a faint gold mandala, a red alpana floor, টুনি lights). **Attach `style-ref` to every prompt that shows people, as a style reference only**: match its drawing style, faces, proportions and finish, never copy the picture itself or its lettering. The first try (`sheet-bride`, `sheet-groom`, 2026-11-15) came out chibi and childlike: the owner rejected it. Grown-up faces and bodies only.

The code for every image below is already in the site. Each picture switches on by itself the moment its `.webp` exists in `public/img/`. Until then the site keeps its current art. **You only generate images and run one command. You do not touch code.**

## Files you may touch

| Allowed | Why |
| --- | --- |
| `art/raw/<name>.png` for exactly the names in this file | Raw generator output |
| `art/raw/style-ref.webp` | Read and attach only. Never edit, move or delete it |
| `art/raw/old/` | Before you overwrite a raw file that already exists, move the old one here. `art/raw/` is not in git, so this is the only copy |
| `public/img/*.webp`, `public/favicon-*.png`, `public/apple-touch-icon.png` | Written only by `npm run img` and `npm run favicon`, never by hand |
| `STATUS.md` | One entry at the end |

## Off limits

- Everything in `src/`, `tools/`, `docs/`, `index.html`, `package.json`, `package-lock.json`.
- Do not delete or rename any file in `public/img/`.
- `docs/reference/`: never open it and never attach it.
- No text, letters or numbers inside any image. The site writes all text itself.

## Clean cut-outs (this is why the old art had green and blue rims)

Images marked **CUT-OUT** are single objects or people that sit on top of the page. Make them one of two ways:

1. **ChatGPT (best):** ask for a *transparent background PNG*. Add this line to the prompt: `Background: fully transparent, PNG with alpha. No floor, no shadow, no glow.` The tool sees the transparency and only trims and resizes.
2. **Antigravity or any generator without transparency:** use the flat key colour the prompt names, exactly:
   - **MAGENTA `#FF00FF`** for anything with leaves, grass or green clothes in it.
   - **GREEN `#00FF00`** for everything else.
   - Never blue. The key colour must be one flat colour edge to edge: no gradient, no texture, no vignette, no shadow on it, no glow or soft halo around the subject, and the subject itself must not use that colour or anything near it (no pink or purple on a magenta key, no green on a green key).
   - The subject keeps an empty margin of about 8% on every side and never touches the edge.

The tool reads the key colour from the corners, so it does not matter which of the two you used as long as it is pure.

Pictures marked **FULL** fill the frame edge to edge and have no key colour.

## The two shared lines (already inside every prompt below)

- **STYLE:** Elegant Indian wedding-invitation illustration, a polished semi-realistic digital painting like a premium Bengali e-invite (match the attached style-ref). Grown-up people with real adult proportions (head about 1 to 7 of the body height), slender graceful figures, long necks, adult faces with defined cheekbones and jaw. Large expressive almond-shaped eyes with thick dark lashes and winged kajal, shaped brows, a fine nose, full softly tinted lips, a light natural blush; romantic, shy or confident expressions, never childlike. Women have long, thick, glossy, wavy black hair. Clean confident outlines, soft painterly shading with smooth gradients and gentle highlights, warm lamp light. Rich Bengali wedding details. Palette: sindoor red, ivory white, marigold orange, turmeric yellow, teal green, antique gold, deep maroon. Not chibi, not kawaii, not big-headed, not childlike, not 3D, not photorealistic, not anime.
- **NO TEXT:** No text, no letters, no numbers, no signature, no watermark, no logo.

## Order (if the generator runs out of quota, stop after a whole group)

1. Character sheets `sheet-bride`, `sheet-groom` → **CHECKPOINT: stop and show the owner.** Go on only after he says yes.
2. `kone-hero`, `kone-hero-desk`
3. `bor-hero`, `bor-hero-desk`
4. `mukut`, `topor`, `phool-strands`
5. `family-bride`, `family-groom`
6. `favicon`
7. `props-left`, `props-right`, `mangal-ghat`, `toran`, `toran-wide`
8. `bride-portrait`, `groom-portrait`
9. The five `event-*`
10. `gaatchhora`, `gaatchhora-wide`, `finale`, `finale-wide`, `opening-bg`, `opening-bg-wide`
11. `curtain`, `valance`, `petals`

After each group: `npm run img -- <the names>` (and `npm run favicon` after step 6), open the new `.webp` files on a dark background and look at the edges. A coloured rim means the key was not flat: regenerate that one.

---

## 1. Characters (reference only, never shown on the site)

### `sheet-bride` (16:9, 1920x1080, FULL, plain cream) attach `style-ref`
```
Character reference sheet of one Bengali bride, a grown woman of about 25, drawn in the same style as the attached style-ref picture, shown three times side by side on a plain flat cream background: front view standing full body, three-quarter view standing, and a close-up of her face and shoulders. Same woman in all three, tall and slender with adult proportions. Oval face with defined cheekbones, warm wheat-brown skin, large almond eyes with thick lashes and winged kajal, a small red bindi, a fine curve of white and red chandan dots above her brows, red lips, a soft side-glance smile, shy and a little playful. Very long, thick, glossy, wavy black hair worn open, falling past her waist, a few white jasmine buds tucked in. She wears an ivory-white Bengali saree with a broad red border and red floral buti all over, a red blouse, a red-and-white shola mukut (Bengali bridal crown) with fine cut-work and a gold maang-tikka, a gold choker and a pearl necklace, small jhumka earrings, white shankha and red pola bangles with gold churi, alta on her hands and feet. STYLE: Elegant Indian wedding-invitation illustration, a polished semi-realistic digital painting like a premium Bengali e-invite (match the attached style-ref). Grown-up people with real adult proportions (head about 1 to 7 of the body height), slender graceful figures, long necks, adult faces with defined cheekbones and jaw. Large expressive almond-shaped eyes with thick dark lashes and winged kajal, shaped brows, a fine nose, full softly tinted lips, a light natural blush; romantic, shy or confident expressions, never childlike. Women have long, thick, glossy, wavy black hair. Clean confident outlines, soft painterly shading with smooth gradients and gentle highlights, warm lamp light. Rich Bengali wedding details. Palette: sindoor red, ivory white, marigold orange, turmeric yellow, teal green, antique gold, deep maroon. Not chibi, not kawaii, not big-headed, not childlike, not 3D, not photorealistic, not anime. No text, no letters, no numbers, no signature, no watermark, no logo.
```

### `sheet-groom` (16:9, 1920x1080, FULL, plain cream) attach `style-ref` and `sheet-bride`
```
Character reference sheet of one Bengali groom, a grown man of about 28, drawn in the same style as the attached pictures and clearly a match for the attached bride, shown three times side by side on a plain flat cream background: front view standing full body, three-quarter view standing, and a close-up of his face and shoulders. Same man in all three, tall with a lean adult build and broad shoulders. Handsome face with a defined jaw, warm brown skin, neatly styled black hair, a well-trimmed thin moustache and light stubble, large expressive eyes with thick lashes, chandan dots on his forehead, a warm confident half-smile, a little nervous. He wears an ivory silk panjabi with fine gold buttons, a white dhuti with a thin red border, a red-bordered ivory uttariyo over one shoulder, a garland of white jasmine and orange marigold, and a tall white conical shola topor with gold and red trim, sitting very slightly tilted. STYLE: Elegant Indian wedding-invitation illustration, a polished semi-realistic digital painting like a premium Bengali e-invite (match the attached style-ref). Grown-up people with real adult proportions (head about 1 to 7 of the body height), slender graceful figures, long necks, adult faces with defined cheekbones and jaw. Large expressive almond-shaped eyes with thick dark lashes and winged kajal, shaped brows, a fine nose, full softly tinted lips, a light natural blush; romantic, shy or confident expressions, never childlike. Women have long, thick, glossy, wavy black hair. Clean confident outlines, soft painterly shading with smooth gradients and gentle highlights, warm lamp light. Rich Bengali wedding details. Palette: sindoor red, ivory white, marigold orange, turmeric yellow, teal green, antique gold, deep maroon. Not chibi, not kawaii, not big-headed, not childlike, not 3D, not photorealistic, not anime. No text, no letters, no numbers, no signature, no watermark, no logo.
```

**CHECKPOINT.** Show both sheets to the owner. If either looks like a child or a chibi cartoon, redo it before showing. From here on, attach `sheet-bride` and/or `sheet-groom` to every prompt that names them, and start each such prompt with "Use the attached character sheet: the same person, same face, same clothes."

---

## 2. কনে (the bride's scene)

On the phone this picture fills the whole screen and the title sits in its top part. Painted teal doors open in front of it when the guest scrolls.

### `kone-hero` (9:16, 1080x1920, FULL) attach `sheet-bride` and `style-ref`
```
Use the attached character sheet: the same bride, same face, same clothes, in the style of the attached style-ref picture (same mood and finish, a new picture, no lettering). Vertical 9:16 scene inside an old north-Kolkata house on the wedding day. An old teal-green wooden door with weathered paint, carved panels and a round brass ring knocker fills the right 45% of the picture from 28% below the top down to the floor, half open towards us; the tall old wall goes on above it. The bride leans out from behind its left edge, seen from the waist up, her head tilted, her long open wavy hair falling over one shoulder, one hand with alta and bangles holding the door edge; she gives the viewer a shy, playful side glance with a soft smile. Behind her on the left: a warm turmeric-yellow wall with a faint golden mandala and alpana pattern; a string of round warm tuni lights runs in a soft swag across the wall just above the door. Floor: red with a white alpana border. Her face sits at about 48% from the top, at about 35% from the left edge. The top 28% of the picture, edge to edge, holds only the calm yellow wall with its faint mandala and the tuni lights, nothing else, because a title will be written there. STYLE: Elegant Indian wedding-invitation illustration, a polished semi-realistic digital painting like a premium Bengali e-invite (match the attached style-ref). Grown-up people with real adult proportions (head about 1 to 7 of the body height), slender graceful figures, long necks, adult faces with defined cheekbones and jaw. Large expressive almond-shaped eyes with thick dark lashes and winged kajal, shaped brows, a fine nose, full softly tinted lips, a light natural blush; romantic, shy or confident expressions, never childlike. Women have long, thick, glossy, wavy black hair. Clean confident outlines, soft painterly shading with smooth gradients and gentle highlights, warm lamp light. Rich Bengali wedding details. Palette: sindoor red, ivory white, marigold orange, turmeric yellow, teal green, antique gold, deep maroon. Not chibi, not kawaii, not big-headed, not childlike, not 3D, not photorealistic, not anime. No text, no letters, no numbers, no signature, no watermark, no logo.
```

### `kone-hero-desk` (4:5, 1080x1350, FULL) attach `sheet-bride`, `kone-hero` and `style-ref`
On a computer this picture covers the left half of the screen, cropped a little at the sides on narrow screens.
```
The same scene as the attached vertical picture, recomposed as a 4:5 picture: the bride with her long open hair leaning out from behind the left edge of the half-open teal-green door and giving a shy side glance, the yellow wall with a faint gold mandala on the left, tuni lights across the door, red alpana floor. The door takes the right 40% of the picture. Her face at about 42% from the top and 38% from the left; nothing important in the outer 12% on each side. No empty title area is needed in this one. STYLE: Elegant Indian wedding-invitation illustration, a polished semi-realistic digital painting like a premium Bengali e-invite (match the attached style-ref). Grown-up people with real adult proportions (head about 1 to 7 of the body height), slender graceful figures, long necks, adult faces with defined cheekbones and jaw. Large expressive almond-shaped eyes with thick dark lashes and winged kajal, shaped brows, a fine nose, full softly tinted lips, a light natural blush; romantic, shy or confident expressions, never childlike. Women have long, thick, glossy, wavy black hair. Clean confident outlines, soft painterly shading with smooth gradients and gentle highlights, warm lamp light. Rich Bengali wedding details. Palette: sindoor red, ivory white, marigold orange, turmeric yellow, teal green, antique gold, deep maroon. Not chibi, not kawaii, not big-headed, not childlike, not 3D, not photorealistic, not anime. No text, no letters, no numbers, no signature, no watermark, no logo.
```

## 3. বর (the groom's scene)

A curtain of marigold strings parts in front of this picture when the guest scrolls. Same layout rules as the bride.

### `bor-hero` (9:16, 1080x1920, FULL) attach `sheet-groom` and `style-ref`
```
Use the attached character sheet: the same groom, same face, same clothes. Vertical 9:16 scene at night in a Bengali wedding pandal. The groom stands in the lower middle, seen from the knees up, one hand holding his slightly crooked topor straight, the other hand giving a small shy wave, a cheeky nervous grin, big glossy eyes looking at the viewer. Behind him: deep maroon and red pandal cloth gathered in soft pleats, strings of tiny warm tuni lights in swags, two banana plants and two tall brass lamps glowing on either side, a few marigold petals in the air. His face sits at about 50% from the top. The top 28% of the picture holds only calm dark maroon pandal cloth and the tuni lights, nothing else, because a title will be written there. STYLE: Elegant Indian wedding-invitation illustration, a polished semi-realistic digital painting like a premium Bengali e-invite (match the attached style-ref). Grown-up people with real adult proportions (head about 1 to 7 of the body height), slender graceful figures, long necks, adult faces with defined cheekbones and jaw. Large expressive almond-shaped eyes with thick dark lashes and winged kajal, shaped brows, a fine nose, full softly tinted lips, a light natural blush; romantic, shy or confident expressions, never childlike. Women have long, thick, glossy, wavy black hair. Clean confident outlines, soft painterly shading with smooth gradients and gentle highlights, warm lamp light. Rich Bengali wedding details. Palette: sindoor red, ivory white, marigold orange, turmeric yellow, teal green, antique gold, deep maroon. Not chibi, not kawaii, not big-headed, not childlike, not 3D, not photorealistic, not anime. No text, no letters, no numbers, no signature, no watermark, no logo.
```

### `bor-hero-desk` (4:5, 1080x1350, FULL) attach `sheet-groom`, `bor-hero` and `style-ref`
On a computer this covers the right half of the screen.
```
The same scene as the attached vertical picture, recomposed as a 4:5 picture: the groom from the knees up holding his topor straight and waving shyly, maroon pandal cloth, tuni lights, banana plants and brass lamps either side. He fills the middle 70% of the width; the outer 15% on each side holds only pandal. His face at about 40% from the top. No empty title area is needed in this one. STYLE: Elegant Indian wedding-invitation illustration, a polished semi-realistic digital painting like a premium Bengali e-invite (match the attached style-ref). Grown-up people with real adult proportions (head about 1 to 7 of the body height), slender graceful figures, long necks, adult faces with defined cheekbones and jaw. Large expressive almond-shaped eyes with thick dark lashes and winged kajal, shaped brows, a fine nose, full softly tinted lips, a light natural blush; romantic, shy or confident expressions, never childlike. Women have long, thick, glossy, wavy black hair. Clean confident outlines, soft painterly shading with smooth gradients and gentle highlights, warm lamp light. Rich Bengali wedding details. Palette: sindoor red, ivory white, marigold orange, turmeric yellow, teal green, antique gold, deep maroon. Not chibi, not kawaii, not big-headed, not childlike, not 3D, not photorealistic, not anime. No text, no letters, no numbers, no signature, no watermark, no logo.
```

## 4. মুকুট, টোপর and the flower strings

### `mukut` (4:3, CUT-OUT, GREEN `#00FF00`)
The site drops this onto the bride's name.
```
One white Bengali bridal shola mukut (crown) alone, front view, upright: a wide arched crown of white sholapith with fine lace-like cut-work, a pointed centre peak, small red and gold accents and tiny hanging white beads along the lower edge. Soft glossy cartoon shading. Alone on a completely flat pure #00FF00 green background, no shadow, no glow, 8% empty margin on every side. STYLE: Elegant Indian wedding-invitation illustration, polished semi-realistic digital painting, clean confident outlines, soft painterly shading with smooth gradients and gentle highlights. Not 3D, not photorealistic. No text, no letters, no numbers, no signature, no watermark, no logo.
```

### `topor` (3:4, CUT-OUT, GREEN `#00FF00`)
The site drops this onto the groom's name.
```
One tall white conical Bengali groom's shola topor alone, front view, upright: white sholapith with fine cut-work patterns, gold and red trim bands, a small fan-shaped crest at the top, two short white tassels at the sides. Soft glossy cartoon shading. Alone on a completely flat pure #00FF00 green background, no shadow, no glow, 8% empty margin on every side. STYLE: Elegant Indian wedding-invitation illustration, polished semi-realistic digital painting, clean confident outlines, soft painterly shading with smooth gradients and gentle highlights. Not 3D, not photorealistic. No text, no letters, no numbers, no signature, no watermark, no logo.
```

### `phool-strands` (9:16, 1080x1920, CUT-OUT, MAGENTA `#FF00FF`)
The site cuts this into five strings and hangs them as a curtain in front of the groom.
```
Five separate long hanging strings of marigold flowers (genda phool lohori), each one hanging straight down, side by side with wide empty gaps between them so they never touch, spaced evenly across the picture. Each string runs from 6% below the top edge to 6% above the bottom edge and is made of tightly packed round orange and yellow marigold heads, with a small green mango leaf every few flowers, and ends at the bottom in a small brass bell. All five the same length and width. Alone on a completely flat pure #FF00FF magenta background, no shadow, no glow, nothing pink or purple in the flowers. STYLE: Elegant Indian wedding-invitation illustration, polished semi-realistic digital painting, clean confident outlines, soft painterly shading with smooth gradients and gentle highlights. Not 3D, not photorealistic. No text, no letters, no numbers, no signature, no watermark, no logo.
```

## 5. দুই বাড়ি (the two families)

They walk into a red courtyard and stand on the floor, so they must be full body with feet visible. They are living people at a wedding: happy, colourful, standing close. Never a framed photo.

### `family-bride` (3:4, CUT-OUT, MAGENTA `#FF00FF`) attach `sheet-bride` and `style-ref`
```
Use the attached character sheet: the same bride, same face, same clothes. A happy Bengali family standing together, full body from head to feet, front view: the bride in the middle in her red saree and mukut, her mother on the left (fifties, a red-and-gold Benarasi saree, sindoor, shankha-pola, a proud teary smile, holding a small boron dala with a pradip), her father on the right (late fifties, a cream panjabi and dhuti, round spectacles, moustache, one arm around the bride, beaming), and her cheeky little brother (about ten, yellow panjabi) in front blowing a white conch shell. Everyone is drawn in the same elegant grown-up style as the bride and groom. Alone on a completely flat pure #FF00FF magenta background, no floor, no shadow, no glow, nothing pink or purple in the clothes, 8% empty margin on every side. STYLE: Elegant Indian wedding-invitation illustration, a polished semi-realistic digital painting like a premium Bengali e-invite (match the attached style-ref). Grown-up people with real adult proportions (head about 1 to 7 of the body height), slender graceful figures, long necks, adult faces with defined cheekbones and jaw. Large expressive almond-shaped eyes with thick dark lashes and winged kajal, shaped brows, a fine nose, full softly tinted lips, a light natural blush; romantic, shy or confident expressions, never childlike. Women have long, thick, glossy, wavy black hair. Clean confident outlines, soft painterly shading with smooth gradients and gentle highlights, warm lamp light. Rich Bengali wedding details. Palette: sindoor red, ivory white, marigold orange, turmeric yellow, teal green, antique gold, deep maroon. Not chibi, not kawaii, not big-headed, not childlike, not 3D, not photorealistic, not anime. No text, no letters, no numbers, no signature, no watermark, no logo.
```

### `family-groom` (3:4, CUT-OUT, MAGENTA `#FF00FF`) attach `sheet-groom` and `style-ref`
```
Use the attached character sheet: the same groom, same face, same clothes. A happy Bengali family standing together, full body from head to feet, front view: the groom in the middle in his panjabi, uttariyo and topor, his father on the left (sixties, white panjabi and a brown shawl, bald with a grey moustache, laughing), his mother on the right (late fifties, a cream saree with a deep green and gold border, sindoor, glasses, arm linked with his, holding a brass plate with a sweet), and his grandmother in front (white-and-red-bordered saree, tiny and smiling, holding a marigold garland up for him). Everyone is drawn in the same elegant grown-up style as the bride and groom. Alone on a completely flat pure #FF00FF magenta background, no floor, no shadow, no glow, nothing pink or purple in the clothes, 8% empty margin on every side. STYLE: Elegant Indian wedding-invitation illustration, a polished semi-realistic digital painting like a premium Bengali e-invite (match the attached style-ref). Grown-up people with real adult proportions (head about 1 to 7 of the body height), slender graceful figures, long necks, adult faces with defined cheekbones and jaw. Large expressive almond-shaped eyes with thick dark lashes and winged kajal, shaped brows, a fine nose, full softly tinted lips, a light natural blush; romantic, shy or confident expressions, never childlike. Women have long, thick, glossy, wavy black hair. Clean confident outlines, soft painterly shading with smooth gradients and gentle highlights, warm lamp light. Rich Bengali wedding details. Palette: sindoor red, ivory white, marigold orange, turmeric yellow, teal green, antique gold, deep maroon. Not chibi, not kawaii, not big-headed, not childlike, not 3D, not photorealistic, not anime. No text, no letters, no numbers, no signature, no watermark, no logo.
```

## 6. Favicon

### `favicon` (1:1, 1024x1024, FULL)
It is shown as small as 16 px, so it must read as one bold shape.
```
A bold round app icon: a solid sindoor-red circle with a thick antique-gold ring around its edge, filling the whole square. In the middle, a white groom's shola topor and a white bride's shola mukut lean towards each other and touch, tied together at their base by a small red-and-gold knot of cloth. Big simple shapes, thick clean outlines, no thin lines, no tiny details, no background outside the circle except flat deep maroon. Flat bold icon style. No text, no letters, no numbers, no watermark, no logo.
```
Then run `npm run favicon`.

## 7. Props, ghot and toran

### `props-left` (4:3, CUT-OUT, MAGENTA `#FF00FF`)
```
A Bengali wedding boron dala: a round woven bamboo tray painted with white alpona, holding a lit brass pradip, a small heap of paddy and durba grass, a white conch shell, a little mound of red sindoor and a few orange marigolds, three-quarter view, richly detailed with a soft shine on the brass. Alone on a completely flat pure #FF00FF magenta background, no shadow, no glow, nothing pink or purple, 8% empty margin on every side. STYLE: Elegant Indian wedding-invitation illustration, polished semi-realistic digital painting, clean confident outlines, soft painterly shading with smooth gradients and gentle highlights. Not 3D, not photorealistic. No text, no letters, no numbers, no signature, no watermark, no logo.
```

### `props-right` (4:3, CUT-OUT, MAGENTA `#FF00FF`)
```
A small Bengali wedding still life: a brass plate with folded paan leaves and betel nuts, a round red-lacquered sindoor kouto with its lid open, a pair of white shankha bangles and red pola bangles leaning against it, and a small heap of orange marigolds. No white tuberose. Three-quarter view, richly detailed with a soft shine on the brass. Alone on a completely flat pure #FF00FF magenta background, no shadow, no glow, nothing pink or purple, 8% empty margin on every side. STYLE: Elegant Indian wedding-invitation illustration, polished semi-realistic digital painting, clean confident outlines, soft painterly shading with smooth gradients and gentle highlights. Not 3D, not photorealistic. No text, no letters, no numbers, no signature, no watermark, no logo.
```

### `mangal-ghat` (3:4, CUT-OUT, MAGENTA `#FF00FF`)
```
A Bengali mangal ghot: a round shiny brass pot with a red swastika drawn in sindoor, five mango leaves in its mouth and a green coconut on top, a red thread tied around the neck, two orange marigolds at its foot. Three-quarter view, richly detailed with a soft shine on the brass. Alone on a completely flat pure #FF00FF magenta background, no shadow, no glow, nothing pink or purple, 8% empty margin on every side. STYLE: Elegant Indian wedding-invitation illustration, polished semi-realistic digital painting, clean confident outlines, soft painterly shading with smooth gradients and gentle highlights. Not 3D, not photorealistic. No text, no letters, no numbers, no signature, no watermark, no logo.
```

### `toran` (1:1, 1200x1200, CUT-OUT, MAGENTA `#FF00FF`)
```
A Bengali wedding toran seen straight on: across the top, a full-width scalloped garland of mango leaves and orange and yellow marigolds on a red thread, from the left edge to the right edge; from its two ends, two long strings of marigolds with small brass bells hang straight down the left and right sides to about 90% of the picture height. Everything else, the whole middle and bottom, is completely flat pure #FF00FF magenta, no shadow, no glow, nothing pink or purple in the flowers. STYLE: Elegant Indian wedding-invitation illustration, polished semi-realistic digital painting, clean confident outlines, soft painterly shading with smooth gradients and gentle highlights. Not 3D, not photorealistic. No text, no letters, no numbers, no signature, no watermark, no logo.
```

### `toran-wide` (5:2, 1920x770, CUT-OUT, MAGENTA `#FF00FF`) attach `toran`
```
The same toran as the attached picture, made wide: the scalloped mango-leaf and marigold garland runs the full width across the top, and the two marigold strings with brass bells hang down the far left and far right edges to about 85% of the picture height. Everything else is completely flat pure #FF00FF magenta, no shadow, no glow. STYLE: Elegant Indian wedding-invitation illustration, polished semi-realistic digital painting, clean confident outlines, soft painterly shading with smooth gradients and gentle highlights. Not 3D, not photorealistic. No text, no letters, no numbers, no signature, no watermark, no logo.
```

## 8. Portraits on the গাঁটছড়া stage

### `bride-portrait` (3:4, 1080x1440, FULL) attach `sheet-bride` and `style-ref`
```
Use the attached character sheet: the same bride, same face, same clothes. Waist-up portrait, face centred, at about 35% from the top, looking at the viewer with a shy happy smile, holding a small bunch of marigolds near her chin. Soft warm spotlight from above. Background: plain warm cream that softly fades to deeper warm orange at the edges, no objects, no frame. STYLE: Elegant Indian wedding-invitation illustration, a polished semi-realistic digital painting like a premium Bengali e-invite (match the attached style-ref). Grown-up people with real adult proportions (head about 1 to 7 of the body height), slender graceful figures, long necks, adult faces with defined cheekbones and jaw. Large expressive almond-shaped eyes with thick dark lashes and winged kajal, shaped brows, a fine nose, full softly tinted lips, a light natural blush; romantic, shy or confident expressions, never childlike. Women have long, thick, glossy, wavy black hair. Clean confident outlines, soft painterly shading with smooth gradients and gentle highlights, warm lamp light. Rich Bengali wedding details. Palette: sindoor red, ivory white, marigold orange, turmeric yellow, teal green, antique gold, deep maroon. Not chibi, not kawaii, not big-headed, not childlike, not 3D, not photorealistic, not anime. No text, no letters, no numbers, no signature, no watermark, no logo.
```

### `groom-portrait` (3:4, 1080x1440, FULL) attach `sheet-groom` and `style-ref`
```
Use the attached character sheet: the same groom, same face, same clothes. Waist-up portrait, face centred, at about 35% from the top, his topor slightly crooked, grinning at the viewer and giving a small thumbs-up. Soft warm spotlight from above. Background: plain warm cream that softly fades to deeper warm orange at the edges, no objects, no frame. STYLE: Elegant Indian wedding-invitation illustration, a polished semi-realistic digital painting like a premium Bengali e-invite (match the attached style-ref). Grown-up people with real adult proportions (head about 1 to 7 of the body height), slender graceful figures, long necks, adult faces with defined cheekbones and jaw. Large expressive almond-shaped eyes with thick dark lashes and winged kajal, shaped brows, a fine nose, full softly tinted lips, a light natural blush; romantic, shy or confident expressions, never childlike. Women have long, thick, glossy, wavy black hair. Clean confident outlines, soft painterly shading with smooth gradients and gentle highlights, warm lamp light. Rich Bengali wedding details. Palette: sindoor red, ivory white, marigold orange, turmeric yellow, teal green, antique gold, deep maroon. Not chibi, not kawaii, not big-headed, not childlike, not 3D, not photorealistic, not anime. No text, no letters, no numbers, no signature, no watermark, no logo.
```

## 9. অনুষ্ঠান (4:3, 1440x1080, FULL each) attach both sheets and `style-ref`

All five end with: `On a soft plain cream background that fades out at the edges.` plus STYLE and NO TEXT (already included).

### `event-aiburobhat`
```
Use the attached character sheets: the same bride and groom. A 4:3 picture split down the middle by a thin gold border. Left: the bride at her family home sitting on a floor mat before a big kansa thala of rice ringed by little bowls of fish curry, dal, payesh and sweets, a lit lamp beside it, her mother feeding her a bite with a loving smile. Right: the groom at his home in the same pose, his aunt feeding him, his cheeks puffed full. Both mirror each other. On a soft plain cream background that fades out at the edges. STYLE: Elegant Indian wedding-invitation illustration, a polished semi-realistic digital painting like a premium Bengali e-invite (match the attached style-ref). Grown-up people with real adult proportions (head about 1 to 7 of the body height), slender graceful figures, long necks, adult faces with defined cheekbones and jaw. Large expressive almond-shaped eyes with thick dark lashes and winged kajal, shaped brows, a fine nose, full softly tinted lips, a light natural blush; romantic, shy or confident expressions, never childlike. Women have long, thick, glossy, wavy black hair. Clean confident outlines, soft painterly shading with smooth gradients and gentle highlights, warm lamp light. Rich Bengali wedding details. Palette: sindoor red, ivory white, marigold orange, turmeric yellow, teal green, antique gold, deep maroon. Not chibi, not kawaii, not big-headed, not childlike, not 3D, not photorealistic, not anime. No text, no letters, no numbers, no signature, no watermark, no logo.
```

### `event-mehendi`
```
Use the attached character sheets: the same bride and groom, in festive home clothes (she in a pink-and-orange cotton saree, he in a light kurta), sitting side by side on floor cushions, both holding up their palms to the viewer. Her hands are covered in fine mehendi; his palm has one tiny lopsided mehendi heart and he looks very proud of it while she laughs. Marigold garlands and tuni lights behind. On a soft plain cream background that fades out at the edges. STYLE: Elegant Indian wedding-invitation illustration, a polished semi-realistic digital painting like a premium Bengali e-invite (match the attached style-ref). Grown-up people with real adult proportions (head about 1 to 7 of the body height), slender graceful figures, long necks, adult faces with defined cheekbones and jaw. Large expressive almond-shaped eyes with thick dark lashes and winged kajal, shaped brows, a fine nose, full softly tinted lips, a light natural blush; romantic, shy or confident expressions, never childlike. Women have long, thick, glossy, wavy black hair. Clean confident outlines, soft painterly shading with smooth gradients and gentle highlights, warm lamp light. Rich Bengali wedding details. Palette: sindoor red, ivory white, marigold orange, turmeric yellow, teal green, antique gold, deep maroon. Not chibi, not kawaii, not big-headed, not childlike, not 3D, not photorealistic, not anime. No text, no letters, no numbers, no signature, no watermark, no logo.
```

### `event-gayeholud`
```
Use the attached character sheets: the same bride and groom, both in yellow (she in a yellow saree with a red border and flower jewellery, he in a yellow panjabi), sitting on two low wooden piri side by side, giggling with eyes squeezed shut while hands coming in from both sides dab turmeric paste on their cheeks. Brass bowls of turmeric, mango leaves and a conch in front. On a soft plain cream background that fades out at the edges. STYLE: Elegant Indian wedding-invitation illustration, a polished semi-realistic digital painting like a premium Bengali e-invite (match the attached style-ref). Grown-up people with real adult proportions (head about 1 to 7 of the body height), slender graceful figures, long necks, adult faces with defined cheekbones and jaw. Large expressive almond-shaped eyes with thick dark lashes and winged kajal, shaped brows, a fine nose, full softly tinted lips, a light natural blush; romantic, shy or confident expressions, never childlike. Women have long, thick, glossy, wavy black hair. Clean confident outlines, soft painterly shading with smooth gradients and gentle highlights, warm lamp light. Rich Bengali wedding details. Palette: sindoor red, ivory white, marigold orange, turmeric yellow, teal green, antique gold, deep maroon. Not chibi, not kawaii, not big-headed, not childlike, not 3D, not photorealistic, not anime. No text, no letters, no numbers, no signature, no watermark, no logo.
```

### `event-biye`
```
Use the attached character sheets: the same bride and groom in full wedding dress. Subho drishti: the bride sits on a wooden piri lifted by unseen helpers (only their hands at the piri edges), lowering two paan leaves from in front of her eyes; the groom stands below in his topor looking up at her; their eyes meet and both blush. Warm lamp light and a few falling marigold petals. On a soft plain cream background that fades out at the edges. STYLE: Elegant Indian wedding-invitation illustration, a polished semi-realistic digital painting like a premium Bengali e-invite (match the attached style-ref). Grown-up people with real adult proportions (head about 1 to 7 of the body height), slender graceful figures, long necks, adult faces with defined cheekbones and jaw. Large expressive almond-shaped eyes with thick dark lashes and winged kajal, shaped brows, a fine nose, full softly tinted lips, a light natural blush; romantic, shy or confident expressions, never childlike. Women have long, thick, glossy, wavy black hair. Clean confident outlines, soft painterly shading with smooth gradients and gentle highlights, warm lamp light. Rich Bengali wedding details. Palette: sindoor red, ivory white, marigold orange, turmeric yellow, teal green, antique gold, deep maroon. Not chibi, not kawaii, not big-headed, not childlike, not 3D, not photorealistic, not anime. No text, no letters, no numbers, no signature, no watermark, no logo.
```

### `event-bouvat`
```
Use the attached character sheets: the same bride and groom. Bhaat-kapor at the groom's home: the bride in a red Benarasi saree with sindoor in her parting, the groom offering her a brass plate of white rice with a folded new saree on it, both smiling; behind them a happy row of guests eating on banana leaves, one uncle asking for more fish. On a soft plain cream background that fades out at the edges. STYLE: Elegant Indian wedding-invitation illustration, a polished semi-realistic digital painting like a premium Bengali e-invite (match the attached style-ref). Grown-up people with real adult proportions (head about 1 to 7 of the body height), slender graceful figures, long necks, adult faces with defined cheekbones and jaw. Large expressive almond-shaped eyes with thick dark lashes and winged kajal, shaped brows, a fine nose, full softly tinted lips, a light natural blush; romantic, shy or confident expressions, never childlike. Women have long, thick, glossy, wavy black hair. Clean confident outlines, soft painterly shading with smooth gradients and gentle highlights, warm lamp light. Rich Bengali wedding details. Palette: sindoor red, ivory white, marigold orange, turmeric yellow, teal green, antique gold, deep maroon. Not chibi, not kawaii, not big-headed, not childlike, not 3D, not photorealistic, not anime. No text, no letters, no numbers, no signature, no watermark, no logo.
```

## 10. Big scenes (make the 9:16 first, then ask for "the same scene recomposed as 16:9" with the 9:16 attached)

### `gaatchhora` (4:5, 1080x1350) and `gaatchhora-wide` (16:9) attach both sheets and `style-ref`
```
Use the attached character sheets: the same bride and groom, same faces and clothes. They sit side by side on two low wooden piri painted with white alpana under a chhadnatola with banana plants and a red canopy, warm lamp light. They glance at each other and smile shyly. The end of her saree is tied in a clear knot to the end of his uttariyo, and the knot rests between them in front, easy to see. Keep the upper 25% calm and plain for a title. STYLE: Elegant Indian wedding-invitation illustration, a polished semi-realistic digital painting like a premium Bengali e-invite (match the attached style-ref). Grown-up people with real adult proportions (head about 1 to 7 of the body height), slender graceful figures, long necks, adult faces with defined cheekbones and jaw. Large expressive almond-shaped eyes with thick dark lashes and winged kajal, shaped brows, a fine nose, full softly tinted lips, a light natural blush; romantic, shy or confident expressions, never childlike. Women have long, thick, glossy, wavy black hair. Clean confident outlines, soft painterly shading with smooth gradients and gentle highlights, warm lamp light. Rich Bengali wedding details. Palette: sindoor red, ivory white, marigold orange, turmeric yellow, teal green, antique gold, deep maroon. Not chibi, not kawaii, not big-headed, not childlike, not 3D, not photorealistic, not anime. No text, no letters, no numbers, no signature, no watermark, no logo.
```

### `finale` (9:16) and `finale-wide` (16:9) attach both sheets and `style-ref`
```
Use the attached character sheets: the same bride and groom, seen from behind, walking away together down a narrow old north-Kolkata lane at night, side by side, very close, her head slightly on his shoulder. The end of her red saree is tied in a knot to his uttariyo and the tied cloth hangs between them where we can clearly see it. Old houses with green wooden shutters and small balconies, clay pradips glowing on every doorstep, tuni lights and marigold garlands crossing high above, a few petals in the air. The couple is small to medium size in the lower middle, their feet at about 85% from the top. The upper 30% is calm deep blue-maroon night sky with no busy detail, because text will sit there. STYLE: Elegant Indian wedding-invitation illustration, a polished semi-realistic digital painting like a premium Bengali e-invite (match the attached style-ref). Grown-up people with real adult proportions (head about 1 to 7 of the body height), slender graceful figures, long necks, adult faces with defined cheekbones and jaw. Large expressive almond-shaped eyes with thick dark lashes and winged kajal, shaped brows, a fine nose, full softly tinted lips, a light natural blush; romantic, shy or confident expressions, never childlike. Women have long, thick, glossy, wavy black hair. Clean confident outlines, soft painterly shading with smooth gradients and gentle highlights, warm lamp light. Rich Bengali wedding details. Palette: sindoor red, ivory white, marigold orange, turmeric yellow, teal green, antique gold, deep maroon. Not chibi, not kawaii, not big-headed, not childlike, not 3D, not photorealistic, not anime. No text, no letters, no numbers, no signature, no watermark, no logo.
```

### `opening-bg` (9:16) and `opening-bg-wide` (16:9)
```
Vertical 9:16 background for a Bengali wedding invitation. Warm cream handmade paper with soft fibres and a faint orange-pink glow at the edges. Across the very top, a lush toran of fresh mango leaves and orange marigolds on a red thread, gently scalloped. From the top corners, two long strings of marigolds with tiny brass bells hang straight down the left and right edges. The whole centre and bottom are empty plain paper, because a title and objects will be placed there. Symmetrical. STYLE: Elegant Indian wedding-invitation illustration, polished semi-realistic digital painting, clean confident outlines, soft painterly shading with smooth gradients and gentle highlights. Palette: sindoor red, marigold orange, turmeric yellow, ivory, leaf green, antique gold. Not 3D, not photorealistic. No text, no letters, no numbers, no signature, no watermark, no logo.
```

## 11. Stage cloth and petals

### `curtain` (9:16, 1080x1920, FULL)
```
One tall panel of heavy red Benarasi silk hanging straight down in deep vertical folds, filling the whole picture edge to edge, nothing else visible: no rod, no floor, no tassel. Rich sindoor red with darker crimson in the folds, a soft sheen on the ridges, small woven gold buta motifs scattered evenly, and one wide antique-gold zari border down the RIGHT edge only. STYLE: Elegant Indian wedding-invitation illustration, polished semi-realistic digital painting, clean confident outlines, soft painterly shading with smooth gradients and gentle highlights. Not 3D, not photorealistic. No text, no letters, no numbers, no signature, no watermark, no logo.
```

### `valance` (16:9, 1920x1080, CUT-OUT, GREEN `#00FF00`)
```
A straight horizontal stage frill (jhalar) seen flat and straight on, running the full width from the left edge to the right edge, in the top third of the picture: deep red velvet with a gold zari band along its top, its lower edge cut into a row of round scallops, a thin gold fringe along every scallop and one small brass bell hanging from each scallop tip. Everything below and around it is completely flat pure #00FF00 green, no shadow, no glow. STYLE: Elegant Indian wedding-invitation illustration, polished semi-realistic digital painting, clean confident outlines, soft painterly shading with smooth gradients and gentle highlights. Not 3D, not photorealistic. No text, no letters, no numbers, no signature, no watermark, no logo.
```

### `petals` (1:1, 1200x1200, CUT-OUT, GREEN `#00FF00`)
```
A loose scatter of exactly ten separate wedding flowers and petals seen from directly above, each far apart with plenty of empty space between them, none touching, all about the same size: three small whole orange marigold heads, two yellow marigold heads, two single ruffled orange marigold petals, two deep red rose petals, and one small white jasmine flower. No leaves, no stems, no shadows. On a completely flat pure #00FF00 green background. STYLE: Elegant Indian wedding-invitation illustration, polished semi-realistic digital painting, clean confident outlines, soft painterly shading with smooth gradients and gentle highlights. Not 3D, not photorealistic. No text, no letters, no numbers, no signature, no watermark, no logo.
```

---

## Checkpoint at the end

1. `npm run img` and `npm run favicon` ran with no `[ERROR]` line.
2. Every new cut-out was looked at on a dark background: no green, blue or pink rim.
3. `npm run build` passes.
4. One entry at the end of `STATUS.md`: which names you made, which you skipped and why.

## Short message to paste into Antigravity

```
Open docs/07-cute-art.md in this repo and follow it exactly. The style is the grown-up wedding-invite look of art/raw/style-ref.webp: attach it to every prompt with people. No chibi or childlike faces. Generate only the images it lists, save each raw file as art/raw/<name>.png (move an existing raw file to art/raw/old/ first), then run npm run img -- <names> and npm run favicon. Do not edit anything in src/, tools/, docs/, index.html or package files. Stop after the two character sheets and show them to me before going on.
```
