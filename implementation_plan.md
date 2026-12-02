# NAFIS Private Digital Lookbook v2: Implementation Plan

Status: awaiting founder approval. Nothing below is built yet.

## 1. Asset audit (read before planning)
| Asset | Source in project | Status |
| :--- | :--- | :--- |
| Nun & Needle logo kit (SVG + PNG, gold `#C7A340`, black, white, avatars) | `02_Visual_Identity_System/assets/Nun_Needle_Logo_Kit/` | Ready |
| 01 Midnight Accord: hero (896x1200), blueprint (1200x896), macro (1200x896) | `04_Visual_Studio/03_NanoBanana_Editorials/Midnight_Accord_Package/02_Campaign_Visuals/` | Ready |
| 02 Obsidian Nocturne: hero (896x1200) | `05_Digital_Lookbook_Platform/assets/SUIT_03_HERO.jpg` | Interim, see issues |
| 03 Smoked Cashmere: hero | none | Missing, placeholder panel |
| Hero film loop | `04_Visual_Studio/04_GoogleFlow_Cinematics/` (empty) | Missing, fallback to Midnight Accord still with 20s scale |
| Copy reference | `Midnight_Accord_Package/04_Copywriting_And_Prompts/NAFIS_Midnight_Accord_Copy_And_Prompts.txt` | Ready |

Issues found:
1. Obsidian Nocturne image shows a barathea tuxedo, not silk velvet; the model's face differs from the Midnight Accord model; the background has an illuminated geometric light fixture that reads close to neon.
2. All imagery is at most 1200px on the long edge. Full-bleed at 1440px means about 1.6x upscaling (visible softness). Recommended: re-export masters at 2400px or more.
3. The earlier Brand Bible and Tech Packs describe a 6-suit collection with different names. This site follows the 3-piece Winter 2026 trilogy in the brief as the source of truth; the Bible will be reconciled afterwards.

## 2. Location and structure
Project root: `NAFIS_Rebranding_2026/05_Digital_Lookbook_Platform/`. The current vanilla site (`index.html`, `styles.css`, `app.js`, `assets/`) moves to `_legacy_v1/`; the python server on port 8080 is stopped.
```
05_Digital_Lookbook_Platform/
  design.md, implementation_plan.md, .env.example (VITE_CONCIERGE_NUMBER=201000000000)
  brand/  (copy text file + README pointing to 01_Brand_Strategy_Bible)
  scripts/optimize-images.mjs  (sharp: 480/768/1200 webp + jpg, og-image 1200x630)
  public/
    favicon.png, og-image.jpg
    assets/brand/        (Nun & Needle icon SVG gold/white/black + avatar PNG)
    assets/pieces/01_midnight_accord/  hero, blueprint, macro (+ variants)
    assets/pieces/02_obsidian_nocturne/ hero (+ variants)
    assets/pieces/03_smoked_cashmere/  .gitkeep
    assets/film/         .gitkeep
  src/
    main.tsx, App.tsx, index.css (Tailwind v4 @theme tokens from design.md)
    content/ar.json, en.json, collection.json
    i18n/LanguageProvider.tsx  (sets html lang + dir, persists `nafis.lang`, supports ?lang=en)
    components/ Nav, Hero, House, Collection, Chapter, AtelierDrawer, EditionGauge,
                ImageSequence, ResponsiveImage, PlaceholderPanel, Ritual, Concierge,
                Footer, Reveal, icons/*
    lib/whatsapp.ts, lib/storage.ts
```

## 3. Stack
Vite + React + TypeScript + Tailwind CSS v4 (`@tailwindcss/vite`). Framer Motion (`motion`). Fonts via `@fontsource/amiri`, `@fontsource/ibm-plex-sans-arabic`, `@fontsource/cormorant-garamond`, `@fontsource/inter`. Dev: `sharp`. No UI kits, no icon libraries, no i18n library (small custom context).

## 4. Data: `collection.json`
Remaining = `editionCap - allocated`. Demo values: 01 allocated 3 of 5 (2 remaining), 02 allocated 2 of 3 (1 remaining), 03 allocated 2 of 5 (3 remaining).
Each piece: `id`, `number`, `name{ar,en}`, `line{ar,en}`, `editionCap`, `allocated`, `images{hero, blueprint?, macro?}` (each with `src` base path, `w`, `h`, `focal`, `alt{ar,en}`, optional `interim: true`), `atelier{fabric, construction, shoulder, lapel, closure, pockets, lining, trousers}` each `{ar,en}`.

Atelier content:
- 01 «الميثاق الليلي» The Midnight Accord, Boardroom «مجالس الإدارة», cap 5
  - fabric: صوف ميرينو Super 160s بنسيج عين الطائر، 290 جراماً، منسوج في بييلا بلون كحلي ليلي مطفي. / Super 160s birdseye merino wool, 290 GSM, woven in Biella, matte midnight navy.
  - construction: حشو كامل عائم من شعر الخيل، وفتحتان جانبيتان في الظهر. / Full floating horsehair canvas, double side vents.
  - shoulder: كتف مهيكل بنعومة على طريقة سافيل رو. / Softly structured Savile Row shoulder.
  - lapel: ياقة مدببة بعرض 9.5 سم بعروة ميلانية مخيطة باليد. / 9.5 cm peak lapel, hand-sewn Milanese buttonhole.
  - closure: صفّان من الأزرار 6×2 من القرن الداكن المطفي. / 6×2 double-breasted, matte dark horn buttons.
  - pockets: جيب صدري بارشيتا وجيبان جانبيان بحواف مخفية. / Barchetta chest pocket, jetted hip pockets.
  - lining: بطانة بيمبرغ كوبرو تحمل ختم النون والإبرة ورقم الإصدار واسم المقتني. / Bemberg cupro lining with the Nun & Needle seal, edition number and the collector's name.
  - trousers: خصر بلا حزام بمشابك جانبية، طية أمامية واحدة، وثنية سفلية 4.5 سم. / Beltless waistband with side adjusters, single forward pleat, 4.5 cm turn-up.
- 02 «سكون المخمل» Obsidian Nocturne, Evening «السهرة», cap 3
  - fabric: مخمل حريري بلون الأوبسيديان. / Obsidian silk velvet.
  - construction (proposed): حشو كامل عائم، وظهر بلا فتحات. / Full floating canvas, ventless back.
  - shoulder (proposed): كتف طبيعي للسهرة بحشو خفيف. / Natural evening shoulder, lightly padded.
  - lapel: ياقة شال بعرض 10 سم من حرير الغروغران المطفي. / 10 cm shawl lapel in matte silk grosgrain.
  - closure: زر واحد مكسو بالحرير. / Single silk-covered button.
  - pockets (proposed): جيوب بحواف من الغروغران. / Jetted pockets piped in grosgrain.
  - lining (proposed): بطانة بيمبرغ كوبرو سوداء بختم النون والإبرة. / Black Bemberg cupro lining with the Nun & Needle seal.
  - trousers: بنطلون من صوف الباراثيا بشريط حريري جانبي واحد. / Barathea trousers with a single silk side stripe.
- 03 «الوقار الدافئ» The Smoked Cashmere, Private Leisure «الرفاهية الخاصة», cap 5
  - fabric: كشمير خالص 100%، 340 جراماً، بلون الجوز المدخن. / 100% cashmere, 340 GSM, smoked walnut.
  - construction: بلا هيكل داخلي. / Unconstructed.
  - shoulder: كتف نابوليتاني طبيعي. / Natural Neapolitan shoulder.
  - lapel: ياقة بشق بعرض 9 سم. / 9 cm notch lapel.
  - closure: زرّان من القرن المطفي. / Two matte horn buttons.
  - pockets (proposed): جيوب خارجية مرقّعة. / Patch pockets.
  - lining (proposed): نصف بطانة من بيمبرغ كوبرو بختم النون والإبرة. / Half-lined in Bemberg cupro with the Nun & Needle seal.
  - trousers: فلانيل من الصوف والكشمير، طية أمامية واحدة، وثنية سفلية 4.5 سم. / Wool-cashmere flannel, single forward pleat, 4.5 cm turn-up.

## 5. Sections and copy (all strings in ar.json / en.json)
1. **Hero**: film if present in `/assets/film/`, else Midnight Accord still with 20s scale. Centered gold Nun & Needle mark. «الحضور الحقيقي لا يحتاج إلى ضجيج.» / "True presence needs no noise." CTA «اطلب موعداً خاصاً» / "Request a Private Appointment" scrolls to Concierge. Hero image preloaded.
2. **The House** «الدار»:
   - «الفخامة الهادئة» Quiet Luxury: لا شعارات على القطعة ولا ألوان تستعرض. الهيبة تسكن القَصّة والخامة والغرزة التي لا يراها إلا من يعرف. / No logos on the garment, no colour that performs. Authority lives in the cut, the cloth and the stitch only the initiated notice.
   - «الندرة المطلقة» Absolute Scarcity: خمس قطع مرقّمة على الأكثر لكل تصميم، ولا يُعاد قص القماش مرة أخرى. يحمل كل إصدار اسم مقتنيه داخل البطانة. / Five numbered pieces at most per design, and the cloth is never cut again. Each edition carries its collector's name inside the lining.
   - «التخصيص الخاص» Private Allocation: لا عرض للعامة. يبدأ كل شيء بموعد خاص في مكتبكم أو في صالوننا المغلق. / Nothing is shown in public. Everything begins with a private appointment at your office or in our closed salon.
3. **The Collection** «الهيبة الهادئة | شتاء 2026» / "Quiet Gravitas, Winter 2026": three full-screen chapters (number tick in gold, name, line, image sequence, edition gauge, «بطاقة الأتيليه» / "Atelier Card" button opening the drawer). Labels: القماش Fabric, البناء Construction, الكتف Shoulder, الياقة Lapel, الإغلاق Closure, الجيوب Pockets, البطانة Lining, البنطلون Trousers.
4. **The Ritual** «طقس التخصيص»:
   1. «استشارة خاصة» Private consultation: لقاء هادئ مع مستشاركم الخاص لفهم حضوركم ومناسباتكم. / A quiet conversation with your private advisor about your presence and occasions.
   2. «صندوق العينات والقياس» Swatch Box & fitting: تصلكم عينات الأقمشة الأصلية، ثم يزوركم كبير الخياطين لأخذ القياسات. / The original cloths reach you, then our master tailor visits to take your measurements.
   3. «تخصيص قطعتكم المرقّمة» Allocation of your numbered piece: يُحجز لكم رقم إصداركم، وتُبنى القطعة يدوياً على مقاسكم وحدكم. / Your edition number is reserved and the piece is built by hand to your measure alone.
   4. «التسليم الخاص» Private delivery: تُسلَّم القطعة شخصياً، وداخل بطانتها اسمكم ورقم إصداركم. / Delivered in person, with your name and edition number inside the lining.
   No money, percentages or timelines.
5. **Private Allocation Concierge** «طلب تخصيص خاص»: intro «اتركوا بياناتكم، وسيتواصل معكم مستشاركم الخاص بالطريقة والوقت اللذين تفضّلونهما.» Fields: الاسم الكامل; الصفة والمؤسسة; المدينة (القاهرة، الرياض، دبي، أخرى); القطعة محل الاهتمام (three pieces + المجموعة كاملة); الوقت المفضل للتواصل (صباحاً، بعد الظهر، مساءً); نوع الطلب (موعد خاص / صندوق العينات). Submit «إرسال الطلب إلى الكونسيرج». On submit: save to localStorage key `nafis.concierge.submissions`, build message in the active language, open `https://wa.me/${VITE_CONCIERGE_NUMBER}?text=<encoded>` in a new tab, show «سيتواصل معكم مستشاركم الخاص في «نفيس» شخصياً.» with a collapsible preview of the message.
   AR message template:
   ```
   تحية طيبة،
   أتقدم بطلب {نوع الطلب} لدى دار «نفيس».
   الاسم: {name}
   الصفة والمؤسسة: {title}
   المدينة: {city}
   القطعة محل الاهتمام: {piece}
   الوقت المفضل للتواصل: {time}
   مع خالص التقدير.
   ```
6. **Footer**: small gold mark, «بموعد مسبق فقط» / "By appointment only", «القاهرة · الرياض · دبي» / "Cairo · Riyadh · Dubai", language toggle.

## 6. Quality bar
Responsive at 390 / 1024 / 1440. RTL mirrors nav, drawer side, gauge direction, step order. `srcset` 480/768/1200 (webp + jpg), lazy below the fold, hero `<link rel="preload">`. Gold focus rings. `prefers-reduced-motion` respected. Semantic landmarks, `lang`/`dir` on `<html>`, meta description, Open Graph using a 1200x630 crop of the Midnight Accord hero. Targets: Lighthouse Performance 90+, Accessibility 95+.

## 7. Verification
1. `npm run dev`, open in the built-in browser.
2. Screenshots of every section at 1440, 1024, 390 in Arabic and English.
3. Checks: no horizontal overflow (`scrollWidth <= clientWidth`), no broken images, no clipped Arabic glyphs; `grep -rniE 'USD|EGP|price|سعر|currency|cart|checkout' src index.html` empty; `grep -rn '\$' src/content index.html` empty; rendered `document.body.innerText` contains none of `$`, `USD`, `EGP`, `ج.م`, `سعر`; `grep -n '[—–]' src/content/*.json` empty.
4. Concierge end to end in both languages, generated WhatsApp message shown to the founder.
5. Lighthouse on `npm run build && npm run preview`.

## 8. Placeholders (expected at delivery)
Smoked Cashmere imagery, hero film, concierge WhatsApp number, demo edition counts, Obsidian Nocturne interim image, atelier fields marked "proposed".

## 9. Decisions needed from the founder
1. Use the Arabic Nun & Needle icon alone everywhere (no Latin "NAFIS" lockup), in line with the Arabic-first direction?
2. Obsidian Nocturne: use the tuxedo image as interim (barathea, different face, lit fixture in background), or show the placeholder until a correct velvet image exists?
3. Confirm demo edition status: 01 two of five, 02 one of three, 03 three of five.
4. Concierge WhatsApp number (can stay as placeholder for now).

## 10. Founder decisions (2026-12-02)
1. Logo: only the Nun & Needle icon (`NAFIS_Nun_Icon_Only_Gold.svg`) everywhere. No Latin "NAFIS" wordmark or lockup anywhere visible (alt text and `<title>` may contain the name).
2. Imagery: only piece 01 uses real images. Every missing slot (02 hero/blueprint/macro, 03 hero/blueprint/macro) shows an illustrative placeholder panel that describes exactly what will be shot. `SUIT_03_HERO.jpg` and `SUIT_02_HERO.jpg` are not used.
3. Scarcity values chosen by marketing psychology: 01 allocated 3 of 5 (2 remaining), 02 allocated 1 of 3 (2 remaining), 03 allocated 2 of 5 (3 remaining).
4. WhatsApp number stays placeholder `201000000000` via `VITE_CONCIERGE_NUMBER`.

## 11. Scarcity display rationale
- Scarcity + social proof (Cialdini): every piece shows at least one allocation as proof of demand.
- No piece shows "last one": overused, erodes credibility in luxury, and leaves nothing to allocate after the first conversation.
- The flagship (01) carries the strongest demand signal to anchor the collection.
- Pieces without final photography show lower allocation to stay credible.
- Counts change only with real allocations; no countdowns or timers ever.

## 12. Hero composition
When no film exists, the still hero uses an asymmetric split on screens 1024px and wider (image full-bleed to the inline-end edge, 7 of 12 columns; mark, line and CTA centered in the remaining columns) so no UI covers face, lapels or buttons. On mobile the image is full-bleed with content at the bottom over the trousers area. When a film is added, the hero switches to full-bleed with centered content as in the brief.
