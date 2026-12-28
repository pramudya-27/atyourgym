# AT YOUR GYM — Design System Reference

> Source of truth extracted directly from Google Stitch MCP (`stitch_StitchMCP`) on 2026-12-28.  
> Covers both accessible `DESIGN_V2` projects:
> - **Public Website:** `AT YOUR GYM Public Website` (`projects/2459126133823706807`) — *Dark Premium Athletic Editorial*
> - **Admin Dashboard:** `AT YOUR GYM Admin Dashboard` (`projects/13481533038943789884`) — *Modern Light Sports Analytics Dashboard*

No backend code, API keys, or frontend source edits were performed during Stage 0.

---

## 1. Brand Color Palette

Red, orange, and crimson are strictly excluded from brand accents on both applications.

### A. Public Website (`DESIGN.md` — Editorial Athletic)

| Token | Hex | Role |
| --- | --- | --- |
| `deep-charcoal` | `#141714` | Primary canvas background |
| `dark-surface` | `#1C211D` | Secondary tonal section surface |
| `card-surface` | `#222923` | Elevated card & panel surface |
| `surface-high` | `#2B322D` | High-contrast recessed surface / disabled button fill |
| `primary-emerald` | `#16A36A` | Primary CTAs, active nav indicator, brand mark |
| `on-primary-emerald` | `#141714` | High-contrast text on primary emerald buttons (Stitch spec) |
| `bright-green` | `#24C77A` | Hover, focus, active eyebrow labels & highlights |
| `lime-highlight` | `#B8E65A` | Selective editorial emphasis & key micro-indicators |
| `primary-text` | `#F4F5F2` | Headlines and primary copy |
| `secondary-text` | `#A0A8A2` | Body paragraphs and supporting descriptions |
| `muted-text` | `#7E8982` | Dates, metadata, and subtle labels |
| `outline` | `#3D4A41` | Input borders, secondary button strokes |
| `outline-variant` | `#27332B` | Hairline dividers and subtle card borders |
| `error` | `#FF5449` | Form validation errors only |
| `on-error` | `#410002` | Text on error surface |

### B. Admin Dashboard (`DESIGN.md` — Modern Light Sports Analytics)

| Token | Hex | Role |
| --- | --- | --- |
| `main-background` | `#F3F4F2` | Low-glare off-white workspace canvas |
| `primary-surface` | `#FFFFFF` | Modular cards, table containers, sidebar/topbar |
| `secondary-surface` | `#E7E9E6` | Table headers, recessed controls, subtle fills |
| `dark-panel` | `#171D19` | Selective high-impact analytics & KPI summary panels |
| `dark-surface` | `#222923` | Nested dark surface & badge background inside dark panels |
| `dark-on-surface` | `#F3F4F2` | Primary text inside dark analytics panels |
| `dark-on-surface-muted` | `#A6ADA6` | Muted text inside dark analytics panels |
| `primary-emerald` | `#16A36A` | Active navigation, chart series, hover primary button |
| `bright-green` | `#24C77A` | Accent indicators & positive trends |
| `lime-highlight` | `#B8E65A` | Unread counters (`badge-numeric`), `Demo Data` pill on dark panels |
| `primary` | `#008857` | Default filled primary button background |
| `on-primary` | `#FFFFFF` | Text on primary admin buttons |
| `primary-container` | `#CCFCDC` | Completed/success status badge background |
| `on-primary-container` | `#002111` | Text on completed/success badge |
| `primary-text` | `#18211C` | Primary headings & table text |
| `secondary-text` | `#69736C` | Supporting labels & secondary text |
| `on-surface-variant` | `#556158` | Recessed labels & muted UI copy |
| `border` / `outline` | `#DCE1DC` | Crisp `1px` hairline card/table borders |
| `danger` / `error` | `#C94D4D` / `#BA1A1A` | Destructive actions & unread error pills |
| `error-container` / `on-error-container` | `#FFEDEC` / `#410008` | Unread badge fill & text |
| `warning` | `#9A6E28` | Pending status accent |
| `warning-container` / `on-warning-container` | `#FEF3C7` / `#78350F` | Pending status pill fill & text |

---

## 2. Typography

### A. Public Website
- **Display & Headings (`font-display` / `font-headline`):** `Barlow Condensed` (700, 800) — uppercase athletic editorial headlines.
- **Body & Titles (`font-body` / `font-title`):** `Lexend` (400, 600) — sentence-case reading copy. *(Alignment note: current local Astro prototype uses `Manrope` alongside `Barlow Condensed`; decide whether to adopt `Lexend` during implementation.)*
- **Metadata & Indices (`font-label`):** `Fragment Mono` (400) — uppercase dates, section indices, tags.

| Scale | Desktop | Mobile | Weight | Line Height / Tracking |
| --- | --- | --- | --- | --- |
| `display-xl` | `72px` | `32px` | 800 | `74px` / `-0.5px` (mob: `36px` / `-0.25px`) |
| `display-lg` | `56px` | `32px` | 700 | `60px` / `-0.25px` (mob: `36px` / `-0.25px`) |
| `headline-lg` | `40px` | `28px` | 700 | `44px` / `0px` (mob: `32px` / `0px`) |
| `headline-md` | `28px` | — | 700 | `32px` / `0.25px` |
| `title-lg` / `title-md` | `20px` / `18px` | — | 600 | `28px` / `26px` |
| `body-lg` / `body-md` / `body-sm` | `18px` / `16px` / `14px` | — | 400 | `28px` / `26px` / `22px` |
| `label-lg` | `14px` | — | 600 | `20px` / `0.5px` |
| `label-md` / `label-sm` | `12px` / `12px` | — | 400 | `16px` / `14px`, tracking `1px` |

### B. Admin Dashboard
- **Display & Headlines:** `Mulish` (700, 800) — geometric KPI figures and page titles.
- **UI, Tables & Forms:** `Instrument Sans` (400, 600) — dense operational text and navigation.
- **Tabular Data:** `Spline Sans Mono` (500) — always use `tabular-nums` for KPIs, counts, dates (`27 Dec 2026`), slugs, and WhatsApp numbers (`+62 812-...`).

| Scale | Size | Weight | Line Height / Tracking |
| --- | --- | --- | --- |
| `display-lg` / `display-lg-mobile` | `36px` / `28px` | 800 | `42px` / `34px`, `-0.5px` / `-0.25px` |
| `headline-lg` | `24px` | 700 | `30px` / `-0.25px` |
| `headline-md` | `18px` | 700 | `24px` / `-0.1px` |
| `title-md` | `15px` | 600 | `20px` / `0px` |
| `body-md` / `body-sm` | `14px` / `13px` | 400 | `20px` / `18px` |
| `label-lg` / `label-sm` | `13px` / `12px` | 600 | `18px` / `16px`, `0.1px` / `0.3px` |
| `mono-md` | `13px` | 500 | `18px` / `0px` |

---

## 3. Spacing & Layout Rules

### Public Website
- **Grid:** 12-column fluid on mobile (`390px`) and tablet (`768px`), expanding to `1280px–1360px` max-width editorial container on laptop (`1280px`) and desktop (`1440px`).
- **Spacing tokens:** `gutter-xs: 4px`, `gutter-sm: 8px`, `gutter-md: 16px`, `gutter-lg: 24px`, `gutter-xl: 32px`, `section-sm: 64px`, `section-lg: 96px`, `page-margin: 24px`.
- **Elevation:** Layered charcoal tonal shifts + `1px` `outline-variant` (`#27332B`) dividers + dark photographic scrims with subtle emerald radial ambient glow. Stitch `DESIGN.md` explicitly discourages heavy drop shadows and excessive `backdrop-blur`.
- **Corner radii:** `sm: 4px`, `DEFAULT: 8px`, `md: 12px`, `lg: 16px`, `full: 9999px` (pills only).

### Admin Dashboard
- **App Shell:** Persistent left sidebar (`248px` desktop, collapsible on tablet, drawer on mobile) + compact topbar (`64px`).
- **Grid:** 12-column modular fluid grid (`16px–24px` gutters) on `#F3F4F2`.
- **Spacing tokens:** `gutter-xs: 4px`, `gutter-sm: 8px`, `gutter-md: 16px`, `gutter-lg: 24px`, `gutter-xl: 32px`, `section: 40px`, `page-margin: 24px`.
- **Elevation:** Flat tonal layering with crisp `1px solid #DCE1DC` hairline borders on light cards and contrast separation on `#171D19` dark panels. No heavy shadows or glassmorphism.
- **Corner radii:** `md: 12px` for dashboard cards & dark analytics panels, `DEFAULT: 8px` for buttons/inputs/table containers, `full: 9999px` for status pills and avatars.

---

## 4. Button Styles

| App | Variant | Styling Summary (from Stitch `components/button.html`) |
| --- | --- | --- |
| Public | `button-primary` | `rounded-sm` (`4px`), `bg-primary-emerald` (`#16A36A`), `text-on-primary-emerald` (`#141714`), hover `bg-bright-green` (`#24C77A`), `focus-visible:ring-2 ring-lime-highlight`, uppercase `label-lg` |
| Public | `button-secondary` | Transparent fill, `border border-outline` (`#3D4A41`), `text-primary-text`, hover `border-bright-green text-bright-green` |
| Public | `button-primary-disabled` | `bg-surface-high` (`#2B322D`), `text-muted-text`, `opacity-60 cursor-not-allowed` |
| Public | `button-icon` | `w-11 h-11 rounded-sm border-outline bg-dark-surface` |
| Public | `button-with-icon` | Primary button paired with trailing Material icon (`arrow_forward`) |
| Admin | `button-primary` | `rounded` (`8px`), `bg-primary` (`#008857`), `text-on-primary` (`#FFFFFF`), hover `bg-primary-emerald` (`#16A36A`) |
| Admin | `button-secondary` | `bg-surface border border-border text-on-surface`, hover `bg-surface-variant` (`#E7E9E6`) |
| Admin | `button-destructive` | `bg-error` (`#BA1A1A`), `text-on-error` (`#FFFFFF`), hover `opacity-90` |
| Admin | `button-icon` | `w-9 h-9 rounded border border-border bg-surface text-on-surface-variant` |
| Admin | `button-with-icon` | Primary button with leading icon (`add`, `download`, `mark_email_read`) |

---

## 5. Form & Input Styles

From Stitch Public `components/input-field.html`:
- **`input-field-text`:** `bg-deep-charcoal` (`#141714`), `border-outline` (`#3D4A41`), `rounded-sm`, `px-4 py-3`, `text-primary-text`, `placeholder:text-muted-text`, focus `border-primary-emerald ring-1 ring-primary-emerald`. Monospace uppercase label (`label-md text-secondary-text`).
- **`input-field-icon`:** Same dark field with leading `material-symbols-outlined` icon (`pl-11 pr-4`), used for Email, WhatsApp, or Blog search.
- Admin inputs (from `table.html` & screens): `bg-main-background` (`#F3F4F2`), `border-border` (`#DCE1DC`), `rounded` (`8px`), emerald focus ring.

---

## 6. Card & Table Styles

### Public Website (`components/card.html`)
- `card-elevated`: `bg-card-surface border border-outline-variant rounded p-gutter-lg` (location details, structured info).
- `card-action`: `bg-card-surface border border-outline-variant rounded p-gutter-lg` with hairline footer action link (`Get Directions ↗`).
- `card-interactive`: `bg-dark-surface border border-outline-variant hover:border-primary-emerald rounded overflow-hidden` (blog cards, training categories).

### Admin Dashboard (`components/card.html`, `badge.html`, `table.html`)
- `card-elevated` (light KPI card): `bg-surface border border-border rounded-md p-gutter-lg` with `display-lg tabular-nums` + pill trend badge.
- `card-dark-panel`: `bg-dark-panel` (`#171D19`), `text-dark-on-surface`, `rounded-md`, `lime-highlight` badge (`Demo Data`).
- `card-action` / `card-interactive` / `card-interactive-2`: Category cards, clickable Free Trial summary rows, Message inspection cards.
- **Badges:** `badge-numeric` (`bg-lime-highlight text-primary-text rounded-full`), `badge-status-completed` (`#CCFCDC`/`#002111`), `badge-status-pending` (`#FEF3C7`/`#78350F`), `badge-status-error` / Unread (`#FFEDEC`/`#410008`), `badge-dot` (`w-2 h-2 rounded-full bg-primary-emerald`).
- **Tables:** `table-standard` (Dashboard recent registrations) and `table-interactive` (search toolbar, sortable `aria-sort` headers on `#E7E9E6`, hairline row dividers, pagination footer).

---

## 7. Navigation

- **Public Website:** Sticky single-page header linking section anchors (`#home`, `#about`, `#facilities`, `#locations`, `#contact`, `#free-trial`) plus independent routes `/blog` and `/blog/[slug]`. Mobile drawer closes automatically on link selection.
- **Admin Dashboard:** Persistent `248px` left sidebar (`#app-sidebar`) with logout confirmation modal, mobile menu trigger (`menu` / `close`), unread numeric badge counters, and `64px` topbar with global search and notifications.

---

## 8. Responsive Behavior

| Breakpoint | Public Website | Admin Dashboard |
| --- | --- | --- |
| Desktop `1440px` / Laptop `1280px` | `1280–1360px` max editorial container, two-column asymmetric hero & forms | Fixed `248px` left sidebar + `64px` topbar + 12-column modular grid |
| Tablet `768px` | 12-col fluid rebalanced splits | Collapsible sidebar, wrapped filter toolbars, horizontal table scroll |
| Mobile `390px` | Single-column stack, simplified hero decorations, hamburger drawer, `0` overflow | Slide-over sidebar drawer, stacked KPI cards, scrollable `overflow-x-auto` tables |

---

## 9. Animation Guidelines

| App | Token | Duration | Easing | Usage |
| --- | --- | --- | --- | --- |
| Public | `state-change` | `180ms` | `ease-out` | CTA, link, border & input state transitions |
| Public | `image-zoom` | `500ms` | `cubic-bezier(0.2, 0, 0, 1)` | Subtle editorial card photo zoom (`scale(1.04)`) |
| Public | `section-reveal` | `450ms` | `cubic-bezier(0.2, 0, 0, 1)` | Scroll-triggered section entrance |
| Admin | `state-change` | `100ms` | `ease-out` | Fast hover/focus/row response |
| Admin | `surface-enter` | `200ms` | `cubic-bezier(0.2, 0, 0, 1)` | Drawers, modals, and editor view switch |
| Admin | `surface-exit` | `150ms` | `cubic-bezier(0.3, 0, 1, 1)` | Closing drawers and dialogs |

All motion animates only `transform`, `opacity`, and color, and respects `prefers-reduced-motion`.
