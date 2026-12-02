# NAFIS (نفيس) Private Digital Lookbook: Design System

Single source of truth for visual decisions. Nothing outside these tokens may be used.

## 1. Colour tokens
| Token | Hex | Tailwind name | Usage |
| :--- | :--- | :--- | :--- |
| Obsidian | `#0B0C0E` | `obsidian` | Page background |
| Midnight Navy | `#0F1726` | `navy` | Section bands, cards, Atelier drawer |
| Smoked Walnut | `#3A322C` | `walnut` | Warm accent surfaces, image placeholders |
| Plaster Grey | `#8C857C` | `plaster` | Secondary text, hairlines (at 20% opacity) |
| Ivory | `#EDE6DA` | `ivory` | Primary text on dark |
| Antique Gold | `#C7A340` | `gold` | RARE: logo, edition numerals, 1px rules, focus rings only |

Gold rules: never a large fill, never a button background, never body text.
Contrast (WCAG): Ivory on Obsidian about 15:1. Plaster on Obsidian about 5.4:1, on Navy about 5:1 (plaster text minimum 14px). Gold on Obsidian about 8:1.
No gradients, no shadows, no blur, no glassmorphism, no glow, no neon. Hero text legibility uses a flat Obsidian overlay at 35 to 45% opacity.

## 2. Typography
Self-hosted via `@fontsource` (no Google Fonts request).
| Role | Arabic (`:lang(ar)`) | English (`:lang(en)`) |
| :--- | :--- | :--- |
| Display | Amiri 400 | Cormorant Garamond 300 / 400 |
| Body | IBM Plex Sans Arabic 300 / 400 / 500 | Inter 300 / 400 / 500 |
| Numerals (edition 01 / 05) | Cormorant Garamond 400, `lining-nums tabular-nums`, gold | same |

No weight above 600 anywhere.

Scale (fluid):
- `display-xl`: clamp(3rem, 6vw, 6.5rem). Line height 1.1 EN, 1.4 AR.
- `display-l`: clamp(2.25rem, 4vw, 4rem). Line height 1.15 EN, 1.4 AR.
- `display-m`: clamp(1.75rem, 2.6vw, 2.5rem).
- `eyebrow`: 0.75rem. EN: uppercase small caps, letter-spacing 0.32em. AR: NO letter-spacing (it breaks Arabic letter joining).
- `body`: AR 1.0625rem / 1.85, EN 1rem / 1.7.
- `caption`: 0.8125rem, plaster.

Arabic safety: display line height never below 1.35, never `overflow: hidden` on Arabic headings (prevents clipped glyphs and diacritics).

## 3. Layout
- Container max width 1440px, inline padding clamp(24px, 6vw, 120px).
- Section block padding: 160px desktop (1024px and up), 112px tablet, 88px mobile.
- 12-column grid, asymmetric and calm: text spans 4 to 5 columns, imagery 7 columns, alternating sides per chapter.
- Logical properties only (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`) so RTL mirrors automatically.
- Hairlines: 1px `plaster/20`. Gold 1px rule only for: edition gauge, active nav indicator, focus ring, chapter number tick.
- Corner radius 0 everywhere.
- Imagery is the hero: full-bleed, `object-fit: cover` with a per-image focal point so lapels, buttons and faces are never cropped or covered by UI.

## 4. Motion (Framer Motion, package `motion`, import from `motion/react`)
- Durations 600 to 1200ms. Easing `cubic-bezier(0.22, 1, 0.36, 1)` (pure ease-out, no overshoot).
- Patterns: fade-up (max 16px travel), image reveal (opacity plus `clip-path: inset(6% 0 0 0)` to `inset(0)`, 900ms), stagger 120ms, `whileInView` once with margin `-10% 0px`.
- Hero fallback: still image scales 1.0 to 1.04 over 20s, linear, once.
- `prefers-reduced-motion`: no transforms, opacity only (200ms), no film autoplay (poster shown), no scale.
- Forbidden: spring bounce, parallax, cursor followers, marquees, glow, neon.

## 5. Components
- **Nav**: fixed, transparent over hero, becomes solid Obsidian (96%, no blur) with bottom hairline after 80px scroll. Start: Nun & Needle icon (28px, gold). End: The House, The Collection, The Ritual, Private Concierge, language toggle (`EN` / `ع`). Mobile: two-line hairline menu icon opens a full-screen Obsidian sheet.
- **Buttons**: ghost only. 1px `ivory/40` border, ivory text, padding 18px 36px. Hover: border ivory, background navy. Focus: 1px gold outline, offset 4px.
- **Atelier Card drawer**: slides from the inline end (right in LTR, left in RTL), width min(560px, 100vw), Navy background, definition list rows separated by hairlines (label in plaster eyebrow, value in ivory body). Esc closes, focus trapped, focus returns to trigger, `role="dialog"` with `aria-modal`.
- **Edition gauge**: text «متبقٍ 2 من أصل 5» / "2 of 5 remaining for allocation", numerals `02 / 05` in gold. Under it, one 32px x 2px segment per edition: allocated segments `plaster/30`, remaining segments gold. Direction follows `dir`.
- **Image sequence**: hero large, then blueprint and macro as a quiet 2-up row with small captions.
- **Placeholder panel**: Walnut background, Nun & Needle icon at 12% opacity, caption «الصورة التحريرية قيد التصوير» / "Editorial photography in progress", `data-placeholder="true"`, aspect 3:4.
- **Form fields**: underline only (1px `plaster/40`), label above in eyebrow style, gold underline on focus. Native select with custom hairline chevron. Request type as two ghost radio tiles.

## 6. Iconography
Custom inline SVG, 24px grid, 1px stroke, `stroke="currentColor"`, `vector-effect="non-scaling-stroke"`: arrow (mirrored in RTL), close, plus, chevron-down, menu. No icon libraries.

## 7. Logo
Only the Nun & Needle kit. Primary use: `NAFIS_Nun_Icon_Only_Gold.svg` (nav, hero, footer, placeholders). Favicon from `NAFIS_Nun_Avatar_Obsidian_Gold.png`. No other NAFIS logo concept anywhere. No logos on garments.

## 8. Voice
Visitor is a collector («مقتني»), never a buyer. No prices, ranges, currencies, cart, checkout, discounts or badges. Arabic copy never contains long dashes.
