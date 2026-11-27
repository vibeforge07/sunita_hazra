# Status log

## Step 0: kit written (2026-11-13)
- Done: ANTIGRAVITY.md, docs/01-04, reference screenshots in docs/reference (git-ignored).
- Next: Step 1.

## Step 1: project setup, all sections as placeholders (2026-11-13)
- Done: Scaffolding Vite + React 19 + TypeScript with exact versions; design tokens and global styles (fonts: Galada, Tiro Bangla, Cormorant Garamond, Pinyon Script); all wedding strings copied into src/content/invite.ts; Bengali digits and guest name helper (src/lib/bn.ts); Img component with picture element and fallback placeholder boxes; image processing script with sharp and full images.json manifest; all 9 section components (Opening, Bride, Groom, Story, Families, Events, Letter, Schedule, Footer) with responsive phone and desktop layouts wrapped in ReactLenis; dev server running on port 5240; screenshots captured at phone (390x844) and desktop (1440x900).
- Files: package.json, package-lock.json, index.html, vite.config.ts, tsconfig.json, tsconfig.app.json, tsconfig.node.json, public/img/.gitkeep, tools/images.json, tools/process-images.mjs, src/vite-env.d.ts, src/main.tsx, src/App.tsx, src/styles/tokens.css, src/styles/global.css, src/lib/bn.ts, src/content/invite.ts, src/components/Img.tsx, src/components/Img.css, src/sections/Opening.tsx, src/sections/Opening.css, src/sections/Bride.tsx, src/sections/Bride.css, src/sections/Groom.tsx, src/sections/Groom.css, src/sections/Story.tsx, src/sections/Story.css, src/sections/Families.tsx, src/sections/Families.css, src/sections/Events.tsx, src/sections/Events.css, src/sections/Letter.tsx, src/sections/Letter.css, src/sections/Schedule.tsx, src/sections/Schedule.css, src/sections/Footer.tsx, src/sections/Footer.css, STATUS.md.
- Not done / problems: None. Production build succeeds with 0 TypeScript errors. Dev server active on port 5240.

## Step 2: the two characters (2026-11-13)
- Done: Generated character reference sheets for the bride (char-bride) and groom (char-groom) from docs/03-image-prompts.md. Converted and saved to art/raw/char-bride.png and art/raw/char-groom.png. Not processed or wired into public/img/ yet, pending owner review and approval.
- Files: art/raw/char-bride.png, art/raw/char-groom.png, STATUS.md.
- Not done / problems: None. Awaiting owner approval at Checkpoint 2 before generating scene images in Step 3.

## Step 3: opening section (2026-11-13)
- Done: Processed 6 opening images (opening-bg, opening-bg-wide, alpona-ring, sindoor-disc, props-left, props-right) into public/img/*.webp with clean chroma keying; implemented full Opening component with load entrance animations, slow ambient rotation of alpona ring (90s linear), tap particle burst on sindoor disc with smooth Lenis scroll to section 2, and scroll-driven parallax; verified production build; captured 4 checkpoint screenshots.
- Files: public/img/opening-bg.webp, public/img/opening-bg-wide.webp, public/img/alpona-ring.webp, public/img/sindoor-disc.webp, public/img/props-left.webp, public/img/props-right.webp, src/sections/Opening.tsx, src/sections/Opening.css, tools/process-images.mjs, STATUS.md.
- Not done / problems: None. Build passes with zero errors. Dev server verified live.

## Step 4: bride and groom sections (2026-11-13)
- Done: Generated bride-bg and bride-bg-wide in 9:16 and 16:9 maintaining face consistency from char-bride; processed into public/img/*.webp; built pinned 200vh scroll animation for Bride (3D wooden shutter swinging open 0 to -105deg on left hinge to reveal bride, glowing fairy bulbs, title fade up at scroll 0.3); built pinned 200vh scroll animation for Groom (banana tree slides 70% right with tilt, groom subtle parallax shift, mirrored desktop layout); verified TypeScript and Vite production build; captured screenshots at scroll 0, 0.3, and 0.6 for phone and desktop.
- Files: art/raw/bride-bg.png, art/raw/bride-bg-wide.png, public/img/bride-bg.webp, public/img/bride-bg-wide.webp, src/sections/Bride.tsx, src/sections/Bride.css, src/sections/Groom.tsx, src/sections/Groom.css, STATUS.md.
- Not done / problems: The image generator API hit its quota limit (429 RESOURCE_EXHAUSTED) after producing bride-bg and bride-bg-wide. The remaining 4 images (window-shutter, groom-bg, groom-bg-wide, banana-tree) are temporarily represented with styled placeholder boxes in the pinned 3D and sliding animation containers until the quota resets.

## Step 5: gaatchhora story (2026-11-13)
- Done: Implemented pinned 220vh track for Story section with sticky media frame, responsive 3-beat storytelling cards with golden milestone nodes and active glow states, and an organic SVG red thread (sindoor/alta red) drawn dynamically by scroll position using motion useScroll and useSpring pathLength; verified zero TypeScript errors; captured screenshots at progress 0.2, 0.5, and 0.8 on phone (390x844) and desktop (1440x900).
- Files: src/sections/Story.tsx, src/sections/Story.css, STATUS.md.
- Not done / problems: Image generator quota is exhausted (429 RESOURCE_EXHAUSTED, resets in ~3h 35m); gaatchhora and gaatchhora-wide are temporarily represented by styled placeholder boxes with exact aspect ratios until the quota resets.

## Step 6: families section (2026-11-14)
- Done: Generated all 5 scene images (wall-bg, wall-bg-wide, frame-wood, family-bride, family-groom) following char-bride and char-groom reference sheets; chroma-keyed green backgrounds and hollow frame center with verified 0 corner/center alpha; processed into public/img/*.webp; built Families section with 3D double-sided coin flip (preserve-3d rotating 180deg with backface-visibility: hidden), swinging rajanigandha garland with damped pendulum physics triggered on switch, sliding layoutId pill highlight on tab toggle, and coordinated text transition; verified clean production build with 0 TypeScript errors; captured screenshots for phone and desktop on both bride and groom family states.
- Files: public/img/wall-bg.webp, public/img/wall-bg-wide.webp, public/img/frame-wood.webp, public/img/family-bride.webp, public/img/family-groom.webp, src/sections/Families.tsx, src/sections/Families.css, STATUS.md.
- Not done / problems: None. All 5 images generated, keyed, wired, and verified in live builds.

## Step 7: events section (2026-11-14)
- Done: Generated all 5 event ritual scenes (event-aiburobhat, event-mehendi, event-gayeholud, event-biye, event-bouvat) following char-bride and char-groom character reference sheets; processed into public/img/*.webp (1440x1080 cover-crop); built Events section with responsive 6-column CSS grid (3 cards top row, 2 cards centered bottom row on desktop; single column on phone), oval radial edge feather mask melting pictures into ivory cards, horizontal turmeric yellow wipe animation on the gaye holud card revealed upon scroll into view, staggered entrance, and 4px hover lift; verified zero TypeScript errors; captured phone and desktop screenshots.
- Files: public/img/event-aiburobhat.webp, public/img/event-mehendi.webp, public/img/event-gayeholud.webp, public/img/event-biye.webp, public/img/event-bouvat.webp, src/sections/Events.tsx, src/sections/Events.css, STATUS.md.
- Not done / problems: None. All 5 event illustrations generated, processed, wired, and verified.

## Step 8: letter section (2026-11-14)
- Done: Generated card-cover and card-paper assets; processed into public/img/*.webp; built Letter section with pinned 220vh track, 3D french door flaps swinging open 0 to -110deg (left) and 0 to 110deg (right) with center gold seam, scroll-interpolated Prajapati butterfly flight path with ambient wing flutter, sequential staggered fade-in of formal wedding lines, rising corner props, fluid parchment sheet with clamp() font sizing and overflow protection, and dynamic personalized greeting supporting ?to= parameter; verified zero TypeScript errors; captured closed and open screenshots on phone and desktop with ?to=পিসিমা.
- Files: public/img/card-cover.webp, public/img/card-paper.webp, src/sections/Letter.tsx, src/sections/Letter.css, STATUS.md.
- Not done / problems: The image generator API hit its rate limit (429 RESOURCE_EXHAUSTED) after producing card-cover and card-paper. The 3 remaining decorative prop cutouts (butterfly, mangal-ghat, topor-mukut) are styled and positioned with aspect-ratio fallbacks in the animation timeline until the quota resets.

## Step 9: schedule section (2026-11-14)
- Done: Built Schedule section with interactive বাংলা / English switch pill (animating with Motion layoutId highlight), live multi-stage countdown with smooth micro slide-and-fade numeral ticking using tabular numerals to prevent layout jitter, Bengali numerals (০-৯) in Bengali mode and Latin numerals (0-9) in English mode, post-wedding / post-reception dynamic messages, and RFC 5545 compliant .ics file generation in src/lib/ics.ts featuring both events in UTC (Z) with Asia/Kolkata timing, unique UIDs, summary, location, and description; verified zero TypeScript errors; captured screenshots in both languages on phone and desktop and extracted downloaded .ics content.
- Files: src/sections/Schedule.tsx, src/sections/Schedule.css, src/lib/ics.ts, STATUS.md.
- Not done / problems: None. All countdown, language toggle, and calendar download capabilities are fully operational.

## Rebuild by Claude (2026-11-14)
- Done: rebuilt every section for phone and desktop. Removed DeferredSection, lazy-loading, the pinned 200vh scenes and debug placeholders. New image keying modes (flood, white, red) in tools/process-images.mjs; all art reprocessed. Shared PersonScene for bride/groom, Reveal helper, `?still` dev flag for screenshots.
- Rule from now on: never reintroduce DeferredSection, lazy sections or pinned scroll tracks. Sections must look finished when an image is missing.
- Not done: 4 images still missing (gaatchhora, groom-bg, mangal-ghat, topor-mukut). Prompts and steps in docs/05-missing-art.md.

## Reel-style scenes by Claude (2026-11-14)
- Done: bride, groom, গাঁটছড়া and দুই বাড়ি are now pinned full-screen scenes driven by scroll (src/components/Scene.tsx): doors swing open (or tap the knocker), the groom's arch opens out (tap him), stage curtains part and the story plays as captions, the family frame flips from কনেপক্ষ to বরপক্ষ (or tap the names). Events are a zig-zag with no cards; দিনক্ষণ is plain ornate type like a printed programme. Titles are "written" in with an ink wipe. Family images rekeyed with the new `holes` option.
- Rule: no white cards, pills or kicker lines; every section is a full illustrated scene. Never add DeferredSection or lazy sections.

## Extraordinary pass by Claude (2026-11-14)
- Done: the opening is now a scroll film: the sindoor disc floods the whole screen red, the ring turns, names and date turn gold, the seal leans to the mouse on desktop, a tap on the seal throws gold and plays the scene, and `?to=Name` greets the guest by name. A gold প্রজাপতি (cut from card-cover) follows the guest down the page, flaps faster when they scroll fast and loops when tapped. One canvas layer carries gold dust, foil flakes and (once the art exists) falling flowers; any tap on the page throws a handful. অনুষ্ঠান is a pata scroll: two wooden rollers start closed in the middle, roll apart, and the five ceremonies slide past, resting on each one. The last screen is full-screen with ফুল ছড়ান (a flower shower) and নিমন্ত্রণ পাঠান (share sheet, or copy link). Paper grain over the whole card, pressed-in titles.
- Waiting for art (docs/06-extraordinary-art.md): finale, finale-wide, drishti, paan-hands, petals, curtain, valance. The new শুভদৃষ্টি scene stays hidden until drishti + paan-left + paan-right exist; everything else falls back to its current look.
- Tools: process-images gained `gold` and `red` keys, `extract: "left-half" | "right-half"`, and `split` (one sheet into numbered cut-outs). Tested on dummy art.
- Placeholder: footer `shareText` names are the sample couple; change them with the real names.

## Extraordinary art (2026-11-14)
- Done: generated finale, finale-wide, drishti, paan-hands, petals, curtain; processed to webp with paan-left, paan-right, petal-1..12, curtain, finale, finale-wide. All live scenes and tap petal bursts verified with screenshots at 390px and 1440px wide.
- Files: art/raw/{finale, finale-wide, drishti, paan-hands, petals, curtain}.png, public/img/{finale, finale-wide, drishti, paan-left, paan-right, petal-*, curtain}.webp, STATUS.md.
- Not done / problems: valance paused due to gemini-3.1-flash-image quota exhaustion (resets at ~18:19 UTC); site falls back seamlessly to CSS valance per docs/06-extraordinary-art.md graceful stop rule.

## Mature Wedding-Invite Art Pass (docs/07-cute-art.md) (2026-11-15)
- Done:
  - Characters: generated and approved `sheet-bride` and `sheet-groom` in mature wedding-invite digital painting style matching `art/raw/style-ref.webp` (adult proportions ~1:7, no chibi or childlike faces).
  - Group 2 (কনে): generated `kone-hero` and `kone-hero-desk`; processed to `public/img/kone-hero.webp` and `public/img/kone-hero-desk.webp`.
  - Group 3 (বর): generated `bor-hero` and `bor-hero-desk`; processed to `public/img/bor-hero.webp` and `public/img/bor-hero-desk.webp`.
  - Group 4 (মুকুট, টোপর, ফুল): generated `mukut`, `topor`, and `phool-strands`; processed to `public/img/mukut.webp`, `public/img/topor.webp`, and `public/img/phool-strand-1.webp` through `phool-strand-5.webp` with 0 fringe pixels.
  - Group 5 (দুই বাড়ি): generated `family-bride` (full-body bride family cut-out on pure #FF00FF magenta); processed to `public/img/family-bride.webp` with 0 fringe pixels.
  - Verification: `npm run build` passes cleanly (tsc + vite).
- Files:
  - `art/raw/{sheet-bride, sheet-groom, kone-hero, kone-hero-desk, bor-hero, bor-hero-desk, mukut, topor, phool-strands, family-bride}.png`
  - `art/raw/old/{cute-bride, cute-groom}.png`
  - `public/img/{kone-hero, kone-hero-desk, bor-hero, bor-hero-desk, mukut, topor, phool-strand-1..5, family-bride}.webp`
- Not done / problems:
  - `family-groom` and subsequent groups (6. favicon, 7. props/toran, 8. portraits, 9. events, 10. big scenes, 11. stage cloth) were paused due to model quota exhaustion (429 RESOURCE_EXHAUSTED; resets in ~4 hours at ~20:43 UTC).


