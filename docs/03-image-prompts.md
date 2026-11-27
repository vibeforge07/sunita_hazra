# 03. Image prompts

How to use:
- Generate in the order below. **The two character sheets come first** and the owner must approve them. After that, attach `art/raw/char-bride.png` and/or `art/raw/char-groom.png` to every prompt that shows them (the prompt says which).
- Save raw output as `art/raw/<file>.png`. Then `npm run img`.
- Every prompt already ends with the shared STYLE and NO-TEXT lines. Use the whole block.
- Size: `9:16` = 1080x1920, `16:9` = 1920x1080, `4:3` = 1440x1080, `1:1` = 1200x1200. Keyed cut-outs: any size, subject centred, 8% empty margin.
- Never attach or describe anything from `docs/reference/`.

Shared lines (already inside each prompt):
- **STYLE:** Warm Bengali storybook illustration with clean dark-brown ink outlines and soft painterly colour, gently inspired by Kalighat pat painting (bold flowing outlines, almond-shaped eyes, graceful curves) but modern and tender. Palette: sindoor red, alta red, ivory and cream, turmeric yellow, a little leaf green, antique gold. Fabrics show red-bordered white Bengali saree weave and fine zari. Not chibi, not Disney, not anime, not 3D, not photorealistic.
- **NO TEXT:** No text, no letters, no numbers, no signature, no watermark, no logo.

---

## Step 2: characters (approve before anything else)

### `char-bride` (16:9, plain cream background)
```
Character reference sheet of one young Bengali bride, early twenties, shown three times side by side on a plain flat cream background: front view standing, three-quarter view, and a close-up of her face smiling shyly. Same person in all three. Oval face, warm wheat-brown skin, large almond eyes with kohl, small red bindi, no sindoor in her hair parting yet, long thick wavy black hair in a loose low braid with white jasmine. She wears a white Bengali saree with a broad red border and small red motifs, red blouse, white shola mukut (crown) with fine cut-work, white chandan dots above her eyebrows, gold choker and jhumka earrings, red-and-white shankha-pola bangles, alta on her feet. Calm, kind, a little mischievous expression. STYLE: Warm Bengali storybook illustration with clean dark-brown ink outlines and soft painterly colour, gently inspired by Kalighat pat painting (bold flowing outlines, almond-shaped eyes, graceful curves) but modern and tender. Palette: sindoor red, alta red, ivory and cream, turmeric yellow, a little leaf green, antique gold. Fabrics show red-bordered white Bengali saree weave and fine zari. Not chibi, not Disney, not anime, not 3D, not photorealistic. No text, no letters, no numbers, no signature, no watermark, no logo.
```

### `char-groom` (16:9, plain cream background)
```
Character reference sheet of one young Bengali groom, late twenties, shown three times side by side on a plain flat cream background: front view standing, three-quarter view, and a close-up of his face grinning. Same person in all three. Slim build, warm brown skin, short curly black hair, clean-shaven, friendly eyes, chandan dots on his forehead. He wears a cream silk panjabi, a white dhuti with a thin red border, a red-bordered cream uttariyo over one shoulder, a tall white conical shola topor on his head sitting very slightly tilted, a thin gold chain. Playful, warm expression. STYLE: Warm Bengali storybook illustration with clean dark-brown ink outlines and soft painterly colour, gently inspired by Kalighat pat painting (bold flowing outlines, almond-shaped eyes, graceful curves) but modern and tender. Palette: sindoor red, alta red, ivory and cream, turmeric yellow, a little leaf green, antique gold. Fabrics show red-bordered white Bengali saree weave and fine zari. Not chibi, not Disney, not anime, not 3D, not photorealistic. No text, no letters, no numbers, no signature, no watermark, no logo.
```

---

## Step 3: opening

### `opening-bg` (9:16) and `opening-bg-wide` (16:9)
Make the 9:16 first, then ask for "the same scene recomposed as 16:9" for the wide one.
```
Vertical 9:16 background for a Bengali wedding invitation. Warm cream handmade paper with soft fibres and a very faint orange-pink glow at the edges. Across the very top, a toran of fresh mango leaves and small orange marigolds on a red thread, gently scalloped. From the top corners, two long strings of marigolds with tiny brass bells hang straight down the left and right edges. The whole centre and bottom of the picture are empty plain paper, because a title and objects will be placed there. Symmetrical. STYLE: Warm Bengali storybook illustration with clean dark-brown ink outlines and soft painterly colour, gently inspired by Kalighat pat painting but modern and tender. Palette: sindoor red, ivory and cream, marigold orange, leaf green, antique gold. Not 3D, not photorealistic. No text, no letters, no numbers, no signature, no watermark, no logo.
```

### `alpona-ring` (1:1, KEY GREEN)
```
A single round Bengali alpona design painted in thick white rice paste, seen flat from directly above, perfectly centred: an outer ring of lotus petals, an inner ring of curling vines and small dots, and an empty plain circle in the very middle (about 40% of the diameter) left empty. Hand-painted look with slightly uneven brush edges. Only the white alpona, on a completely flat pure #00FF00 green background with no shadows and no texture. No text, no letters, no watermark.
```

### `sindoor-disc` (1:1, KEY GREEN)
```
A round splash of loose red sindoor powder seen from directly above, a soft-edged disc with a slightly grainy, powdery rim and a few scattered specks around it, deep vermilion red, the middle smooth and even so text can sit on it. On a completely flat pure #00FF00 green background with no shadows. No text, no letters, no watermark.
```

### `props-left` (4:3, KEY BLUE)
```
A Bengali wedding boron dala: a round woven bamboo tray painted with white alpona, holding a lit brass pradip, a small heap of paddy and durba grass, a white conch shell, a little mound of sindoor and a few marigolds, seen from a three-quarter angle. Alone on a completely flat pure #0000FF blue background, no shadows on the background. STYLE: Warm Bengali storybook illustration with clean dark-brown ink outlines and soft painterly colour, modern and tender, not 3D, not photorealistic. No text, no letters, no watermark.
```

### `props-right` (4:3, KEY BLUE)
```
A small still life for a Bengali wedding: a brass plate with folded paan leaves and betel nuts, a round red-lacquered sindoor kouto with its lid open, a pair of white shankha bangles and red pola bangles leaning against it, and two white rajanigandha stems. Three-quarter angle. Alone on a completely flat pure #0000FF blue background, no shadows on the background. STYLE: Warm Bengali storybook illustration with clean dark-brown ink outlines and soft painterly colour, modern and tender, not 3D, not photorealistic. No text, no letters, no watermark.
```

---

## Step 4: bride and groom (attach the character sheet named)

### `bride-bg` (9:16) and `bride-bg-wide` (16:9): attach `char-bride`
```
Use the attached character sheet: the same bride, same face, saree and shola mukut. Vertical 9:16 scene: the outer wall of an old North Kolkata house, warm lime-washed yellow plaster with a little peeling, a tall arched window with an iron grille pattern at the top and a wooden frame. The left half of the window is open; the bride leans in that opening, peeking out shyly with a small smile, one hand holding the edge of the frame. The right half of the window is empty dark interior (a shutter will be added later over it). Along the top of the window: a string of marigolds and tiny warm bulbs. A potted tulsi on the sill. Soft afternoon light. Keep the upper 22% of the picture as calm plain wall for a title. STYLE: Warm Bengali storybook illustration with clean dark-brown ink outlines and soft painterly colour, gently inspired by Kalighat pat painting (bold flowing outlines, almond-shaped eyes, graceful curves) but modern and tender. Palette: sindoor red, alta red, ivory and cream, turmeric yellow, a little leaf green, antique gold. Not chibi, not Disney, not anime, not 3D, not photorealistic. No text, no letters, no numbers, no signature, no watermark, no logo.
```

### `window-shutter` (9:16, KEY MAGENTA)
```
One single tall wooden window shutter of an old Kolkata house, front view, flat: blue-green painted wooden louvres (khorkhori) in a frame, a small iron latch, paint slightly faded and chipped at the edges, an arched top that matches a tall arched window. Only the shutter, filling the height, on a completely flat pure #FF00FF magenta background with no shadows. STYLE: Warm Bengali storybook illustration with clean dark-brown ink outlines and soft painterly colour, not 3D, not photorealistic. No text, no letters, no watermark.
```

### `groom-bg` (9:16) and `groom-bg-wide` (16:9): attach `char-groom`
```
Use the attached character sheet: the same groom, same face, panjabi, uttariyo and shola topor. Vertical 9:16 scene: a Bengali courtyard prepared as a chhadnatola, white alpona on the floor, a red cloth canopy above, banana trees at the corners tied with red thread, brass lamps. The groom stands in the middle right, half turned, one hand lifting his slightly crooked topor, grinning as if caught. Keep the upper 22% of the picture calm for a title, and keep the left 40% of the scene simple (a banana tree will slide over it). STYLE: Warm Bengali storybook illustration with clean dark-brown ink outlines and soft painterly colour, gently inspired by Kalighat pat painting (bold flowing outlines, almond-shaped eyes, graceful curves) but modern and tender. Palette: sindoor red, alta red, ivory and cream, turmeric yellow, a little leaf green, antique gold. Not chibi, not Disney, not anime, not 3D, not photorealistic. No text, no letters, no numbers, no signature, no watermark, no logo.
```

### `banana-tree` (9:16, KEY BLUE)
```
One single tall banana plant for a Bengali wedding chhadnatola, front view: a straight smooth trunk tied with a red thread and a short marigold string, broad green leaves at the top, slightly torn at the edges. Only the plant, full height, on a completely flat pure #0000FF blue background with no shadows. STYLE: Warm Bengali storybook illustration with clean dark-brown ink outlines and soft painterly colour, not 3D, not photorealistic. No text, no letters, no watermark.
```

---

## Step 5: গাঁটছড়া (attach both sheets)

### `gaatchhora` (9:16) and `gaatchhora-wide` (16:9)
```
Use the attached character sheets: the same bride and groom, same faces and clothes. Vertical 9:16 scene: they sit side by side on two low wooden piri painted with white alpona, under a chhadnatola with banana trees and a red canopy, warm lamp light. They glance at each other and smile. The end of her saree is tied in a clear knot to the end of his uttariyo (the gaatchhora), and the knot rests between them in the front, easy to see. Keep the upper 25% calm and plain for a title. STYLE: Warm Bengali storybook illustration with clean dark-brown ink outlines and soft painterly colour, gently inspired by Kalighat pat painting (bold flowing outlines, almond-shaped eyes, graceful curves) but modern and tender. Palette: sindoor red, alta red, ivory and cream, turmeric yellow, a little leaf green, antique gold. Not chibi, not Disney, not anime, not 3D, not photorealistic. No text, no letters, no numbers, no signature, no watermark, no logo.
```

---

## Step 6: দুই বাড়ি

### `wall-bg` (9:16) and `wall-bg-wide` (16:9)
```
Vertical 9:16 background: the inside wall of an old Bengali home, soft lime-washed cream-yellow plaster with gentle texture, a dark wooden shelf edge near the bottom with a small brass lamp, a long string of white rajanigandha flowers hanging in a loose curve from the top corners, soft afternoon light from the left. The centre of the wall is empty for a photo frame. STYLE: Warm Bengali storybook illustration with clean dark-brown ink outlines and soft painterly colour, not 3D, not photorealistic. No text, no letters, no numbers, no watermark.
```

### `frame-wood` (3:4, KEY GREEN)
```
An empty ornate carved dark rosewood photo frame, portrait orientation, front view, flat: carved lotus and vine border, a thin antique gold inner edge, a small carved crest at the top. The opening in the middle is completely empty and filled with flat pure #00FF00 green, and the background outside the frame is also flat pure #00FF00 green. No shadows. STYLE: Warm Bengali storybook illustration with clean ink outlines, not 3D, not photorealistic. No text, no letters, no watermark.
```

### `family-bride` (3:4, KEY GREEN): attach `char-bride`
```
Use the attached character sheet: the same bride. Family portrait, standing, knee-up, front view: the bride in the middle in her red-bordered white saree and mukut, her mother on the left (fifties, red-bordered white saree with sindoor and shankha-pola, gentle smile, a few grey hairs), her father on the right (late fifties, cream panjabi and dhuti, spectacles, moustache, hand on her shoulder). Warm, proud, a little emotional. On a completely flat pure #00FF00 green background, no shadows. STYLE: Warm Bengali storybook illustration with clean dark-brown ink outlines and soft painterly colour, gently inspired by Kalighat pat painting (almond-shaped eyes, graceful outlines) but modern and tender. Not chibi, not 3D, not photorealistic. No text, no letters, no watermark.
```

### `family-groom` (3:4, KEY GREEN): attach `char-groom`
```
Use the attached character sheet: the same groom. Family portrait, standing, knee-up, front view: the groom in the middle in his panjabi, uttariyo and topor, his father on the left (sixties, white panjabi and a shawl, bald with a grey moustache, warm laugh), his mother on the right (late fifties, cream saree with a deep green border, sindoor, glasses on a chain, arm linked with his). Happy and relaxed. On a completely flat pure #00FF00 green background, no shadows. STYLE: Warm Bengali storybook illustration with clean dark-brown ink outlines and soft painterly colour, gently inspired by Kalighat pat painting (almond-shaped eyes, graceful outlines) but modern and tender. Not chibi, not 3D, not photorealistic. No text, no letters, no watermark.
```
Note: her border is green here, so if the key bleeds, regenerate with KEY MAGENTA `#FF00FF`.

---

## Step 7: অনুষ্ঠান (4:3 each, attach both sheets, plain cream background)

Shared ending for all five (already included): `...on a soft plain cream background that fades out at the edges. STYLE ... NO TEXT.`

### `event-aiburobhat`
```
Use the attached character sheets: the same bride and groom. A 4:3 picture split down the middle by a thin carved gold border. Left half: the bride at her family home, sitting on a floor mat before a large kansa (bell-metal) thala of rice ringed by many small bowls of fish curry, dal, shukto, payesh and sweets, with a lit lamp; her mother's hands serve from the side. Right half: the groom at his home, in the same pose with the same kind of thala, his aunt's hands serving. Both smiling, mirroring each other. On a soft plain cream background that fades out at the edges. STYLE: Warm Bengali storybook illustration with clean dark-brown ink outlines and soft painterly colour, gently inspired by Kalighat pat painting but modern and tender. Not chibi, not 3D, not photorealistic. No text, no letters, no numbers, no watermark.
```

### `event-mehendi`
```
Use the attached character sheets: the same bride and groom, in simple festive home clothes (she in a pink-and-orange cotton saree, he in a light kurta), sitting side by side on floor cushions, both holding up their palms to the viewer. Her hands are covered in fine mehendi patterns. His left palm has one small mehendi design, and he looks very proud of it while she laughs. Marigold garlands behind. On a soft plain cream background that fades out at the edges. STYLE: Warm Bengali storybook illustration with clean dark-brown ink outlines and soft painterly colour, gently inspired by Kalighat pat painting but modern and tender. Not chibi, not 3D, not photorealistic. No text, no letters, no numbers, no watermark.
```

### `event-gayeholud`
```
Use the attached character sheets: the same bride and groom, both dressed in yellow (she in a yellow saree with a red border and flower jewellery, he in a yellow panjabi), sitting on two low wooden piri side by side, laughing with eyes half closed while hands coming in from both sides smear turmeric paste on their cheeks. Brass bowls of turmeric, mango leaves and a conch in front. On a soft plain cream background that fades out at the edges. STYLE: Warm Bengali storybook illustration with clean dark-brown ink outlines and soft painterly colour, gently inspired by Kalighat pat painting but modern and tender. Not chibi, not 3D, not photorealistic. No text, no letters, no numbers, no watermark.
```

### `event-biye`
```
Use the attached character sheets: the same bride and groom in full wedding dress. Subhodrishti moment: the bride sits on a wooden piri lifted up by unseen helpers (only their hands at the piri edges), slowly lowering two paan leaves from in front of her eyes; the groom stands below in his topor looking up at her, both meeting each other's eyes with soft smiles. Warm lamp light and a few falling marigold petals. On a soft plain cream background that fades out at the edges. STYLE: Warm Bengali storybook illustration with clean dark-brown ink outlines and soft painterly colour, gently inspired by Kalighat pat painting but modern and tender. Not chibi, not 3D, not photorealistic. No text, no letters, no numbers, no watermark.
```

### `event-bouvat`
```
Use the attached character sheets: the same bride and groom. Bhaat-kapor moment at the groom's home: the bride sits in a red Banarasi saree with sindoor in her parting, the groom offers her a brass plate of white rice with a folded new saree on it, both smiling. Behind them, a blurred row of guests eating on banana leaves. On a soft plain cream background that fades out at the edges. STYLE: Warm Bengali storybook illustration with clean dark-brown ink outlines and soft painterly colour, gently inspired by Kalighat pat painting but modern and tender. Not chibi, not 3D, not photorealistic. No text, no letters, no numbers, no watermark.
```

---

## Step 8: নিমন্ত্রণপত্র

### `card-cover` (3:4)
```
The flat front of a folded Bengali wedding card, front view filling the whole frame: deep sindoor red textured card stock, a fine antique gold alpona pattern of lotus and vines framing it, and one small gold-and-red butterfly motif in the exact centre. No text anywhere. STYLE: clean flat illustration with fine gold line work, not 3D, not photorealistic. No text, no letters, no numbers, no watermark.
```

### `card-paper` (3:4)
```
Flat ivory handmade paper sheet filling the whole frame, soft fibres, a thin red border with a fine gold line just inside it and a small red lotus corner ornament in each corner. The inner area is completely plain for printed text. Front view, no shadows. No text, no letters, no numbers, no watermark.
```

### `butterfly` (1:1, KEY GREEN)
```
A small decorative prajapati butterfly in the Bengali wedding card tradition, wings fully open, seen from above: red wings with gold outlines, little white alpona dots and a curled gold antenna pair. On a completely flat pure #00FF00 green background, no shadows. STYLE: Warm Bengali storybook illustration with clean ink outlines, not 3D, not photorealistic. No text, no letters, no watermark.
```

### `mangal-ghat` (3:4, KEY BLUE)
```
A Bengali mangal ghat: a round brass pot with a swastika drawn in sindoor, five mango leaves in its mouth and a green coconut on top, a red thread tied around the neck, two marigolds at its foot. Three-quarter view. On a completely flat pure #0000FF blue background, no shadows. STYLE: Warm Bengali storybook illustration with clean dark-brown ink outlines and soft painterly colour, not 3D, not photorealistic. No text, no letters, no watermark.
```

### `topor-mukut` (4:3, KEY GREEN)
```
A white shola topor (tall conical groom's crown) and a white shola mukut (bride's crown) placed side by side, fine cut-work patterns, a few red thread details, three-quarter view. On a completely flat pure #00FF00 green background, no shadows. STYLE: Warm Bengali storybook illustration with clean ink outlines and soft colour, not 3D, not photorealistic. No text, no letters, no watermark.
```

---

## Step 10: global extras

### `footprint` (1:1, KEY GREEN)
```
One single left footprint printed in red alta dye on paper, seen from directly above, the natural print of a woman's bare foot with slightly uneven, rough paint edges and soft paint texture, pointing straight up. On a completely flat pure #00FF00 green background, no shadows. No text, no letters, no watermark.
```

### `alpona-tile` (1:1, seamless)
```
A seamless repeating tile of white Bengali alpona motifs (small lotuses, conch shapes, dotted vines) painted in rice paste on a completely flat pure black background, evenly spread so it tiles without visible seams. Flat, seen from above. No text, no letters, no watermark.
```
(The image script turns black into transparency for this one: luminance becomes alpha.)
