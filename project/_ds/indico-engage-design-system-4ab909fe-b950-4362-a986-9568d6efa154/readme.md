# Indico — "Engage" Design System

**Engage v.7.1** is the design system for **Indico**'s client portal — a desktop-first
admin / management web application (dashboards, user & account management, files,
mail, chat, calendar, kanban, e-commerce, invoicing, blog/jobs/tours). It is built
on the structural foundation of the **Minimal** UI kit and re-themed with Indico's
brand identity: a confident **raspberry** primary, **Public Sans** for UI text, and
**Barlow** for display headlines.

> Brand stack: **Indico** is the company/product. **Engage** is the name of this
> design system. **Minimal** is the underlying UI-kit framework it extends.

## Source of truth

- **Figma:** "Design System Client Portal Indico.fig" (attached, mounted read-only).
  Key pages: `Cover`, `Setups-foundations-components` (palette / typography / shadow /
  every component), `Overview` (dashboard app shells: App, Analytics, Banking,
  Booking, Course, Ecommerce, File), `Auth`, `User-Account`,
  `File-Mail-Chat-Calendar-Kanban`, `Product-Checkout-Order-Invoice`,
  `Blog-Job-Tour`, `Graphics-logo-icons-background`.
- No code repository was provided; this system is reconstructed from the Figma file.

If you have access, open the Figma file for pixel-level reference. The token values,
type scale and component anatomy in this project were transcribed directly from it.

---

## CONTENT FUNDAMENTALS

How Indico's product copy reads:

- **Voice — plain, warm, direct.** Microcopy is short and task-focused: "Welcome
  back", "View all", "Create", "Upload file", "Mark as paid". No marketing fluff
  inside the app.
- **Person — second person for actions, first-name for greetings.** The product
  addresses the user as "you" ("If you are going to…") and greets them by name
  ("Welcome back, Hudson Alvarez").
- **Casing — sentence case everywhere** for labels, buttons, headings and menu
  items ("Total active users", "New invoices", "Top installed countries"). The one
  exception is **OVERLINE / section eyebrows**, which are ALL-CAPS with 1px tracking
  ("OVERVIEW", "MANAGEMENT", "FEATURED APP").
- **Numbers are hero content.** Dashboards lead with big metrics ("8.2k", "86.6k",
  "73.9k", "12,987") set in bold display weight, with a small delta line beneath
  ("8.2% last 7 days"). Compact notation (k) is preferred over long integers.
- **Status language is a fixed vocabulary** surfaced as color-coded labels: `Paid`
  (success), `Out of date` (error), `Progress` / `Pending` (warning), `Draft`
  (default/grey). Keep these exact words.
- **Tone — professional, never jokey.** No exclamation overload, no slang.
- **Emoji — not used** in product UI. (Figma layer names use 🔸/👁️ as internal
  organizational markers only; never ship emoji in the interface.)
- **Punctuation — minimal.** Labels and buttons omit trailing punctuation; helper
  text and body sentences use normal punctuation.

---

## VISUAL FOUNDATIONS

- **Color vibe.** A crisp, neutral-grey canvas (white surfaces on `--grey-100`
  page backgrounds) lit by one saturated accent: Indico raspberry `#C72C65`.
  Semantic colors (cyan info, green success, amber warning, vermilion error,
  violet secondary) appear only as status signals, never decoration. Hero / welcome
  blocks invert to a near-black `--grey-800` surface with a subtle radial raspberry
  glow.
- **Type.** Display headlines (Hero, H1) in **Barlow Bold** — tight, condensed,
  energetic. Everything else (H2–H6, body, labels, buttons) in **Public Sans**.
  Buttons are bold (700) and **not** uppercase. Eyebrows/overlines are the only
  uppercase text. Big numeric KPIs use bold Public Sans / Barlow.
- **Spacing.** Strict **8px grid**. Card padding is typically 24px; section gaps
  24–40px; tight control padding 8–12px.
- **Corner radii.** Buttons / inputs / chips **8px**, menus & small cards **12px**,
  cards / dialogs **16px**, large feature blocks **24px**, avatars & FABs fully
  round. Nothing is sharp-cornered.
- **Cards.** White fill, **16px** radius, **no border** — separated from the page by
  the signature soft shadow `--shadow-card`
  (`0 0 2px grey-500/.2, 0 12px 24px -4px grey-500/.12`). Cards almost never use a
  hard 1px border; the shadow + background contrast does the work.
- **Borders & dividers.** When a line is needed it is a translucent grey
  (`--grey-500-20` / `-32`), never a solid dark rule. Inputs use a `--grey-500-32`
  hairline that turns `--text-primary` on hover and `--primary-main` (with a soft
  ring) on focus.
- **Shadows.** Two systems: a **neutral z-scale** (z1→z24, all grey-500 tinted) for
  elevation, and **colored shadows** (`--shadow-primary`, etc.) used sparingly to
  lift a primary CTA or an accent stat card. Dropdowns/menus use the larger,
  offset `--shadow-dropdown`.
- **Backgrounds.** Mostly flat. Imagery is illustration-led (3D characters,
  app/marketplace illustrations) rather than photography. The marketing cover uses
  a warm diagonal gradient (red→amber over a blurred photo); inside the product,
  gradients are reserved for the dark hero banners (raspberry radial glow) and the
  donut/progress accent charts.
- **Transparency & blur.** Used for overlay scrims, glassy status chips on imagery,
  and tinted state layers (8–24% grey or primary). Backdrop-blur appears only on
  marketing/cover surfaces, not core product chrome.
- **Animation.** Restrained and functional. Short eased transitions
  (160–240ms, `cubic-bezier(.4,0,.2,1)`) on hover/expand/menu. Fades and gentle
  slides; **no bounce, no spring, no looping decorative motion** in product UI.
- **Hover states.** Surfaces get an 8% grey state layer; primary buttons darken to
  `--primary-dark`; text/ghost buttons get a primary-8 tint; links underline.
- **Press / active states.** Slightly deeper state layer (16%); no scale-shrink in
  product chrome (FABs/marketing may dip subtly). Focus is a 3px `--primary-24` ring.
- **Layout rules.** Fixed 280px left nav (collapsible to an 88px mini-rail or a
  horizontal top-nav variant), a sticky 72px top header, content max ~1200px with
  responsive card grids. Avatars carry a small online-status dot.

---

## ICONOGRAPHY

- **Primary set: Iconify "Solar".** The portal uses the **Solar** icon family
  (the Minimal v6 default) — predominantly the **Bold Duotone** and **Bold** styles
  for nav and actions, **Linear / Outline** for secondary/inactive states. A handful
  of **Eva** icons (`eva:*`) appear for chevrons/arrows/stars and small carets.
- **Delivery.** Icons are vector (SVG), rendered at 20 / 24px in UI, 18px for dense
  tables. In these design-system files icons are loaded from the **Iconify CDN** via
  the `iconify-icon` web component — no substitution, this is the genuine set:

  ```html
  <script src="https://code.iconify.design/iconify-icon/2.1.0/iconify-icon.min.js"></script>
  <iconify-icon icon="solar:home-angle-bold-duotone" width="24"></iconify-icon>
  <iconify-icon icon="eva:arrow-ios-forward-fill" width="20"></iconify-icon>
  ```

- **Color.** Icons inherit `currentColor`; duotone icons render their secondary layer
  at reduced opacity automatically. Active nav icons take `--primary-main`.
- **Flags & brand glyphs.** Country flags (language switcher, "Top countries") and
  app/marketplace logos are full-color raster/SVG, not from the icon font.
- **Emoji are NOT used** as iconography anywhere in the product.

---

## INDEX / MANIFEST

Root files
- `styles.css` — global entry (import this one file). `@import`s every token + base file.
- `tokens/` — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `shadows.css`, `base.css`.
- `assets/logos/` — Indico wordmark (white / dark / primary; the mark uses `currentColor`).
- `SKILL.md` — Agent-Skill manifest for using this system in Claude Code.

Foundations
- Specimen cards live beside the tokens and across `guidelines/`; they populate the
  Design System tab (groups: Type, Colors, Spacing, Brand).

Components — `components/` (reusable React primitives)
- See each group's card HTML for live states.

UI kits — `ui_kits/`
- `client-portal/` — the Indico portal: dashboard, users, invoices, mail/chat etc.

_This README is the design guide. When in doubt, the Figma file is authoritative._
