# 02. Sections, top to bottom

All names, dates and places below are **placeholders**. The real couple's details will replace them later, only in `src/content/invite.ts`. Copy every Bangla string exactly.

Order on the page:

1. Opening: শুভ বিবাহ
2. Bride: তিতলির বিয়ে
3. Groom: সৌম্যর বিয়ে
4. গাঁটছড়া (their little story)
5. দুই বাড়ি (bride's family / groom's family)
6. অনুষ্ঠান (5 rituals, bride and groom in each)
7. নিমন্ত্রণপত্র (the letter)
8. দিনক্ষণ (dates, times, venue, countdown)
9. Footer (one line). Map and RSVP come later, not now.

---

## 1. Opening: শুভ বিবাহ

**Reference idea:** screenshot 01 (cream paper, top border, side hangings, red round title in a white pattern ring, props at the bottom). Our version changes the objects and adds a tap.

**Picture (layers, back to front):**
- `opening-bg` (9:16) / `opening-bg-wide` (16:9): cream handmade paper, a toran of mango leaves and marigold across the top, two strings of marigold and small brass bells hanging down the sides. Empty centre.
- `alpona-ring`: a white alpona circle (rice-paste style), centred, ~80% of the width on phone. Rotates slowly.
- `sindoor-disc`: a round splash of red sindoor powder inside the ring. The title sits on it.
- `props-left`: a boron dala (bamboo tray with pradip, dhaan-durbo, conch) at bottom left.
- `props-right`: paan-supari on a brass plate, a sindoor kouto, red-and-white shankha-pola at bottom right.

**Text (live, on the sindoor disc and below it):**
- small, top: `॥ শ্রী শ্রী প্রজাপতয়ে নমঃ ॥`
- title on the disc, two lines, Galada, ivory: `শুভ` / `বিবাহ`
- under the ring: `তিতলি ও সৌম্যদীপ`
- under that: `২৬শে অগ্রহায়ণ ১৪৩৩`
- bottom hint, small: `নিচে নামুন`

**Motion:**
- Load: paper fades in, toran slides down 30 px, side strings drop in with a small sway (one damped swing, then still), ring scales from 0.85 to 1 and starts its slow turn, sindoor disc "pops" (scale 0.6 to 1, opacity 0 to 1), title letters fade in one line after the other, props rise from below.
- Tap anywhere on the disc: a small burst of red sindoor specks (6 to 10 tiny red dots, motion, 0.6 s) and the page scrolls (Lenis `scrollTo`) to section 2.
- Scroll away: ring and disc scale up slightly and fade, props slide out to the sides (parallax).

## 2. Bride: তিতলির বিয়ে

**Reference idea:** screenshot 02 (bride peeking from behind a door). **Ours:** she peeks out of an old Kolkata **khorkhori window** (wooden louvred shutters), and the shutter opens as you scroll.

**Picture:**
- `bride-bg` (9:16) / `bride-bg-wide` (16:9): an old lime-washed North Kolkata house wall with a window opening; inside the window, the bride in a red-bordered white saree with shola mukut, leaning slightly, peeking out shyly; a string of marigold and tiny warm bulbs along the window top.
- `window-shutter`: one green-blue wooden louvred shutter panel (the shutter is blue-green, so its background is KEY MAGENTA). It sits over the right half of the window and swings open in 3D.

**Text:**
- title (Galada, sindoor): `আমাদের তিতলির বিয়ে`
- line under it (Tiro Bangla): `লজ্জা পাচ্ছে, তাই জানলার আড়ালে।`

**Motion (pinned, wrapper 200vh):** scroll 0 to 0.6: the shutter rotates on its left hinge (`rotateY` 0 to -105deg, `transformPerspective: 1200`), revealing her. Bulbs: a soft opacity flicker on, one by one (CSS opacity via motion, once). Title fades up at 0.3. Desktop: art left, text right.

## 3. Groom: সৌম্যর বিয়ে

**Ours (new, not in the reference):** the groom peeks from behind a decorated **banana tree of the chhadnatola**, holding his shola topor, slightly crooked on his head.

**Picture:**
- `groom-bg` (9:16) / `groom-bg-wide` (16:9): a courtyard with the chhadnatola (four banana trees, alpona on the ground, a red cloth canopy); the groom in cream dhuti-panjabi with a red-bordered uttariyo, one hand adjusting the topor, grinning.
- `banana-tree`: one tall banana tree trunk with leaves, tied with a red thread and a small marigold string. KEY BLUE.

**Text:**
- title: `আমাদের সৌম্যর বিয়ে`
- line: `টোপরটা এখনও সোজা করে পরতে শেখেনি।`

**Motion (pinned, 200vh):** the banana tree starts in front of the groom and slides right (`x` 0 to 70%) with a small tilt, the groom image moves left 4% (parallax). Desktop: text left, art right (mirror of section 2).

## 4. গাঁটছড়া

**Reference idea:** screenshot 03 ("বিবাহ গাথা", couple sitting on a stage). **Ours:** the couple sits on two wooden piri under the chhadnatola, and the **gaatchhora** (her saree end tied to his uttariyo) is the thread of their story.

**Picture:** `gaatchhora` (9:16) / `gaatchhora-wide` (16:9): bride and groom sitting side by side on low decorated wooden piri, glancing at each other and smiling, his uttariyo knotted to the end of her saree, the knot clearly visible between them. Behind them a soft alpona floor and banana trees. Calm space above them for the title.

**Text:**
- title: `গাঁটছড়া`
- line: `দুজনের গল্প, তিন লাইনে`
- three beats (each its own card):
  1. `প্রথম দেখা` / `কলেজ স্ট্রিটের এক বইয়ের দোকানে, একই বই দুজনে একসঙ্গে টেনে ধরেছিল।`
  2. `তারপর` / `অনেক কাপ চা, অনেক তর্ক, অনেক বৃষ্টির বিকেল।`
  3. `এবার` / `সাত পাক, আর বাকি রাস্তাটা একসঙ্গে।`

**Motion:** a thin red SVG thread (the gaatchhora) runs down the left side past the three beat cards and draws itself with scroll (`pathLength` 0 to 1). Each beat card fades up when the thread reaches it. Desktop: picture left (sticky), beats on the right.

## 5. দুই বাড়ি

**Reference idea:** screenshots 04 and 05 (family portraits on a curtain stage). **Ours:** a framed family photo hanging on an old house wall, with a two-way switch. The frame flips like turning a photo over.

**Picture:**
- `wall-bg` (9:16) / `wall-bg-wide` (16:9): lime-washed wall, a wooden shelf edge, a hanging rajanigandha garland, soft afternoon light. Empty centre for the frame.
- `frame-wood`: an ornate carved dark-wood photo frame with a thin gold inner edge, empty hollow centre. KEY GREEN (both outside and the hollow centre).
- `family-bride`: the bride with her mother and father, standing, illustrated. KEY GREEN.
- `family-groom`: the groom with his mother and father. KEY GREEN.

**Text (switch at top: `কনের বাড়ি` | `বরের বাড়ি`):**

Bride side:
- `কনে` : `কল্যাণীয়া তিতলি`
- `পিতা` : `শ্রী অমলেন্দু বন্দ্যোপাধ্যায়`
- `মাতা` : `শ্রীমতী শর্মিষ্ঠা বন্দ্যোপাধ্যায়`
- `নিবাস` : `বেহালা, কলকাতা`

Groom side:
- `বর` : `কল্যাণীয় সৌম্যদীপ`
- `পিতা` : `শ্রী দেবাশিস মুখোপাধ্যায়`
- `মাতা` : `শ্রীমতী মৌসুমী মুখোপাধ্যায়`
- `নিবাস` : `চন্দননগর, হুগলি`

**Motion:** switching flips the frame (`rotateY` 0 to 180 with `AnimatePresence`, the family image and names swap at 90deg). The garland swings once on switch. The switch is a pill with a sliding red highlight. Default: bride's side. Desktop: frame left, names right.

## 6. অনুষ্ঠান

**Reference idea:** screenshot 06 (only the bride, four rituals stacked). **Ours:** five rituals, and **every picture shows both** the bride and the groom.

Title: `অনুষ্ঠান` / line: `পাঁচটা দিন, দুজনে একসঙ্গে`

| # | Image | Name | When (Bangla) | What the picture shows |
| --- | --- | --- | --- | --- |
| 1 | `event-aiburobhat` | `আইবুড়ো ভাত` | `শুক্রবার, ২৪শে অগ্রহায়ণ` / `দুপুর ১টা` | Split picture with a carved border down the middle: left, the bride at her home; right, the groom at his; both seated on the floor before a kansa thala with many small bowls, family hands serving. |
| 2 | `event-mehendi` | `মেহেন্দি` | `শনিবার, ২৫শে অগ্রহায়ণ` / `সন্ধে ৬টা` | Both sitting side by side showing their palms: hers full of mehendi, his with one small design, him looking proud of it. |
| 3 | `event-gayeholud` | `গায়ে হলুদ` | `রবিবার, ২৬শে অগ্রহায়ণ` / `সকাল ৯টা` | Both on piri, in yellow clothes, laughing as turmeric is smeared on their cheeks by hands coming from the sides. |
| 4 | `event-biye` | `বিয়ে` | `রবিবার, ২৬শে অগ্রহায়ণ` / `লগ্ন রাত ৮টা ১২ মিনিট` | Subhodrishti: bride lifted on a piri, lowering two paan leaves from her eyes, the groom looking up at her. |
| 5 | `event-bouvat` | `বউভাত` | `মঙ্গলবার, ২৮শে অগ্রহায়ণ` / `রাত ৮টা থেকে` | Bhaat-kapor: the groom handing the bride a plate of rice and a folded new saree, both smiling. |

**Layout:** phone: one column, each event = picture (4:3) + name + date + time, alternating image side on wider phones. Desktop: 3 on the top row, 2 centred on the bottom row.

**Motion:** each card enters with fade + rise, staggered. The gaye holud card's picture is revealed by a yellow wipe (a `--haldi` coloured block slides off it). Hover on desktop: card lifts 4 px.

## 7. নিমন্ত্রণপত্র

**Reference idea:** screenshot 07 (letter on paper with props). **Ours:** a real folded card. Two flaps open like card doors, the butterfly flies in, then the letter is readable.

**Picture:**
- `card-cover`: the front of a folded card, red with fine gold alpona and a small butterfly motif in the middle, no text. Used twice (left flap and right flap, each showing its half via `object-position`).
- `card-paper`: ivory handmade paper with a thin red and gold border, inner area plain.
- `butterfly`: a small red-and-gold prajapati, wings open. KEY GREEN.
- `mangal-ghat`: a brass mangal ghat with mango leaves and a green coconut, swastika in sindoor. KEY BLUE.
- `topor-mukut`: a white shola topor and mukut side by side. KEY GREEN.

**Text (Tiro Bangla, centred, on `card-paper`):**

```
॥ শ্রী শ্রী প্রজাপতয়ে নমঃ ॥

সবিনয় নিবেদন

মহাশয় / মহাশয়া,

প্রজাপতির আশীর্বাদে আগামী ২৬শে অগ্রহায়ণ ১৪৩৩, রবিবার (ইং ১৩ ডিসেম্বর ২০২৬) আমাদের একমাত্র কন্যা কল্যাণীয়া তিতলির সঙ্গে চন্দননগর নিবাসী শ্রী দেবাশিস মুখোপাধ্যায় ও শ্রীমতী মৌসুমী মুখোপাধ্যায়ের পুত্র কল্যাণীয় সৌম্যদীপের শুভ বিবাহ স্থির হয়েছে।

এই শুভদিনে আপনি সপরিবারে এসে নবদম্পতিকে আশীর্বাদ করলে আমরা খুশি হব।

পত্র দ্বারা নিমন্ত্রণের ত্রুটি মার্জনীয়।

বিনীত
শ্রী অমলেন্দু বন্দ্যোপাধ্যায়
শ্রীমতী শর্মিষ্ঠা বন্দ্যোপাধ্যায়
```

Personal greeting: if the URL has `?to=<name>`, replace `মহাশয় / মহাশয়া,` with `প্রিয় <name>,` (decode the URL value; max 40 characters; plain text only).

**Motion (pinned, 220vh):** 0 to 0.35: both flaps open outward (`rotateY` left 0 to -110deg on its left edge, right 0 to 110deg on its right edge). 0.3 to 0.5: butterfly flies in on a curved path from top right and settles above the first line (small wing flutter: `scaleX` 1 to 0.6 to 1, three times). 0.45 onwards: letter lines fade in, top to bottom. Props: mangal ghat bottom left and topor-mukut bottom right rise in. Desktop: card centred 640 px wide, props bigger on the sides.

## 8. দিনক্ষণ

**Reference idea:** screenshot 08 (English programme) and the স্মারকলিপি scene. **Ours:** one section with a `বাংলা | English` switch, a live countdown and a calendar button.

**Bangla view:**
- title: `দিনক্ষণ`
- `শুভ বিবাহ` : `রবিবার, ২৬শে অগ্রহায়ণ ১৪৩৩` / `লগ্ন রাত ৮টা ১২ মিনিট`
- `স্থান` : `রজনীগন্ধা ভবন, বেহালা, কলকাতা`
- `প্রীতিভোজ (বউভাত)` : `মঙ্গলবার, ২৮শে অগ্রহায়ণ ১৪৩৩` / `রাত ৮টা থেকে`
- `স্থান` : `মুখোপাধ্যায় বাড়ি, চন্দননগর, হুগলি`

**English view:**
- title: `Programme`
- `Wedding` : `Sunday, 13 December 2026` / `Muhurat 8:12 pm`
- `Venue` : `Rajanigandha Bhawan, Behala, Kolkata`
- `Reception` : `Tuesday, 15 December 2026` / `8 pm onwards`
- `Venue` : `Mukherjee Bari, Chandannagar, Hooghly`

**Countdown** to `2026-12-13T20:12:00+05:30`: four boxes `দিন` `ঘণ্টা` `মিনিট` `সেকেন্ড`, digits in Bangla numerals (০১২৩৪৫৬৭৮৯) in the Bangla view and Latin digits in English. After the time passes, show `আজ বিয়ে!` for 24 hours, then `শুভ বিবাহ সম্পন্ন`. Update once per second with `setInterval` in a `useEffect` (this is a website, not a video, so timers are fine here).

**Button:** `ক্যালেন্ডারে রাখুন` / `Add to calendar`: downloads a generated `.ics` with both events (wedding and reception), IST times.

**Motion:** the switch cross-fades the text (`AnimatePresence`, 0.3 s). Countdown boxes flip their digit on change (a small `y` slide).

## 9. Footer

One centred line: `আসবেন কিন্তু।` and under it, small: `তিতলি ও সৌম্যদীপ`. A short kantha-stitch line above.

---

## Global extras (step 10)

- **Alta footprints scroll progress:** on the left edge (phone: right edge, small), red footprints (`footprint`, mirrored for left and right foot) appear one by one as the page scrolls, about 14 steps from top to bottom, pointing down the page. Fixed position, `pointer-events: none`, 60% opacity.
- **Alpona backdrop:** `alpona-tile` repeats faintly (opacity 0.07) on the cream page behind sections 4 to 8.
- **Kantha stitch dividers** between sections: SVG path, `stroke: var(--sindoor)`, `stroke-dasharray: 10 8`, drawn in with `pathLength` on enter.

## `src/content/invite.ts` shape

```ts
export const invite = {
  couple: { bride: "তিতলি", groom: "সৌম্যদীপ", groomShort: "সৌম্য" },
  opening: { blessing, titleTop, titleBottom, names, dateBn, hint },
  bride: { title, line },
  groom: { title, line },
  story: { title, line, beats: [{ label, text }, ...] },
  families: { tabs: { bride, groom }, bride: [{ label, value }...], groom: [...] },
  events: { title, line, items: [{ id, image, name, day, time }...] },
  letter: { blessing, heading, salutation, paragraphs: [...], closing, signers: [...] },
  schedule: { bn: {...}, en: {...}, countdownTarget: "2026-12-13T20:12:00+05:30", ics: [...] },
  footer: { line, names },
} as const;
```

Every string above lives in this file. Placeholders are marked with a `// PLACEHOLDER` comment.
