# National Instruments (NI) Design System

> Category: Custom · Surface: web, GTM/partner collateral, internal tools
> Source of truth extracted from the full NI Brand Guidelines (`assets_NI_Brand_Guidelines_Full.md`) and the uploaded logo / marketing / product assets.

This is the canonical rules document. When generating any NI-related artifact — partner-facing material, GTM decks, internal tools, product UI — read this file first, then paste `colors_and_type.css` into the first `<style>` block and match the component shapes below.

---

## 1. Product Context & Atmosphere

**Who NI is.** National Instruments (NI) is a test & measurement and industrial software/hardware company, now part of Emerson's Test & Measurement Group. Core product families evidenced in the source assets: **LabVIEW** (graphical programming), **DIAdem** (data management/analysis), **TestStand** (test sequencing), **SystemLink**, and hardware lines **PXI**, **CompactDAQ / mioDAQ / FieldDAQ**, and DAQ modules. The brand is currently in an **Emerson transition** — NI marks are paired with the Emerson logo and a transition message.

**Brand persona.** NI positions itself as **"the expert connector"** that bridges different worlds — humans/technology, engineering/business, hardware/software — to help customers realize their ideas. The visual identity encodes this as *a balance of hard and soft*: rational and creative, intellect and emotion, hardware and software.

**Atmosphere the system must create.** Technical but approachable. Engineering-credible without being cold or clinical. The palette deliberately "transcends the tropes of technology and pushes the brand into a more human, everyday, natural space." Green is the hero. Photography is documentary, warm, and human. Data graphics are precise, two-color, and legible. Nothing should feel like generic SaaS chrome or stock-photo tech.

**Voice, in one line:** Engaged · Sharp · Optimistic · Passionate · Inclusive. Tagline: **Engineer Ambitiously™**.

---

## 2. Color

All primary values below are extracted directly from the NI brand guidelines (co-marketing palette + product UI specs). Do not invent tokens outside this palette; extend only by deriving tints with `oklch()`/`color-mix()`.

### Primary palette (the heroes — evidenced hex)

| Token | Hex | Role |
|-------|-----|------|
| **NI Green** | `#03B585` | Primary brand green. Hero color, primary actions, functional accent. |
| **NI Forest Green** (Dark Green) | `#044123` | Deep brand green. Dark backgrounds, headings on light, highlight boxes. |
| **NI Pale Green** | `#CCDCC8` | Soft green surface. Panel/section backgrounds, technical-illustration grounds. |
| **NI Off-White** | `#F6F6F6` | Primary light surface / page background. |
| **White** | `#FFFFFF` | Cards, product-UI ground, max-contrast surface. |
| **UI Charcoal** | `#262626` | Product-specific UI dark ground (per Product-Specific UI spec). Text-strong on light. |
| **Black** | `#000000` | **Text only** (100% black for print). Never a background. |

### Derived / functional tokens (honest derivations from the heroes — labeled as such)

These are not verbatim from the guidelines (the source names but does not hex-spec Bright/Power Green, Silver, Dark Blue). They are derived in OKLch from the evidenced greens so the system has working interactive states. Treat as provisional until a brand-exact value is supplied.

| Token | Value | Role |
|-------|-------|------|
| **NI Power/Bright Green** (web-only) | `oklch(78% 0.19 158)` ≈ `#37E39E` | High-contrast web accent to drive clicks (Commercialize level). **Web only — never print CMYK.** |
| **NI Green Hover** | `oklch(from #03B585 calc(l - 0.06) c h)` | Hover/active for primary green. |
| **Silver** | `#C9CCCB` | Interaction/button neutral, borders. |
| **Light Gray** | `#E4E7E5` | Background neutral, dividers. |
| **Dark Blue** | `#12324B` | Background contrast (Commercialize). **Never combine with NI Forest Green** — too close in brightness. |

### Semantic roles (bind these in UI)

- `--bg` = NI Off-White `#F6F6F6` · `--surface` = White `#FFFFFF` · `--surface-alt` = NI Pale Green `#CCDCC8`
- `--fg` = UI Charcoal `#262626` · `--fg-strong` = Black `#000000` · `--muted` = `#5B615D`
- `--border` = Silver `#C9CCCB` · `--accent` = NI Green `#03B585` · `--accent-strong` = NI Forest Green `#044123`
- Status (secondary palette, technical illustrations): `--success` green, `--danger` red — reserved for positive/negative indicators only.
- Dark theme: `--bg` = NI Forest Green `#044123` or Charcoal `#262626`, `--fg` = Off-White, accent = NI Green / Power Green.

### Color rules (from the guidelines — non-negotiable)
- **Hero the green.** Contrast vibrant greens against darker values and grays.
- **Bright/Power Green is web-only.** Do not use it in print CMYK.
- **Black is text-only**, never a background fill.
- **Never pair Dark Green with Dark Blue** (too similar in brightness).
- Data/software graphics are **predominantly two-color: white + NI Power Green**, monotone white acceptable when more readable. Approved grounds: White/Power Green on Forest Green; Forest+NI Green on Pale Green; all-white on photography.
- Always meet **WCAG AA (4.5:1)**. Large text = 14pt bold+ or 18pt+.

---

## 3. Typography

The NI brand type system (evidenced across Typography, Infographics, and Technical Illustration specs):

| Role | Brand typeface | Fallback stack | Usage |
|------|----------------|----------------|-------|
| **Display / headers** | **Financier Display** | `'Financier Display', 'Canela', Georgia, 'Times New Roman', serif` | Headlines, technical-illustration headers (sentence case, ~14pt in print), quote text. |
| **Body / supporting** | **Founders Grotesk** | `'Founders Grotesk', 'Inter', -apple-system, 'Segoe UI', system-ui, sans-serif` | Body copy, subheads, longer supporting text (sentence case). |
| **Data / numeric / labels** | **Space Mono** | `'Space Mono', 'IBM Plex Mono', ui-monospace, Menlo, monospace` | Numerical values, legends, figure numbers, icon/arrow labels, accolade names — **UPPERCASE, tabular**. |
| **Quotes / UI utility** | **Noto Sans** | `'Noto Sans', -apple-system, system-ui, sans-serif` | Quote styling (Noto Sans Regular/Medium), general product-UI text where Founders is unavailable. |

**Web reality:** Financier Display and Founders Grotesk are licensed foundry faces (Klim). The package ships Klim **trial ("Test") cuts** under `fonts/` (`FinancierDisplay-{Regular,Medium,Semibold}.otf`, `FoundersGrotesk-{Regular,Medium,Semibold,Bold}.otf`), and `colors_and_type.css` binds them with active `@font-face` blocks; the stacks still fall to high-quality web fallbacks (serif for display, Inter for body, Space Mono / IBM Plex Mono for data) where a weight is missing. **Trial cuts are for internal review only — not for production.** To install a licensed cut, replace the OTF files in `fonts/` using the same canonical filenames (a drop-in swap, no CSS edits); supply WOFF2 by adding a `woff2` `src` line before the `otf` line. `preview/typography-specimens.html` shows a live loaded/fallback badge per face. See `fonts/README.md`.

**Type rules (from guidelines):**
- Numbers set **1pt smaller** than adjacent Founders Grotesk text to visually match.
- Space Mono is always **UPPERCASE** for legends, labels, and figure numbers; `font-variant-numeric: tabular-nums`.
- Quote color = Emerson/NI dark green; author name in medium weight, title right-aligned.
- Display sizes use tight tracking; body stays sentence case, relaxed leading (~1.5).

### Type scale (web)
`--fs-display: clamp(40px, 6vw, 88px)` · `--fs-h1: 44px` · `--fs-h2: 32px` · `--fs-h3: 24px` · `--fs-body: 17px` · `--fs-small: 14px` · `--fs-mono: 13px`.

---

## 4. Spacing

The NI grid derives from the **same 3×3 construction as the NI logo** — a balance of hard/soft, canvas-size agnostic.

- **Base unit:** 8px. Scale: `4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96`.
- **Module system:** divide any canvas into a square grid (thirds), leave **one module's width** between the square block and the outer margin; use **1–4 modules** per layout.
- **Radius (from Digital UI / Product-Specific UI spec):** outer container gets radius, inner screen stays sharp. NI.com scale: **X-Small 24px · Small 160px · Mid 200px · Large 320px** for large marketing shapes; product UI uses **8 / 12 / 16 / 24px** for controls and cards. Corner radii scale in **multiples of 6** (e.g. 24px at 600px → 12px at 300px).
- **Density:** generous whitespace at Company/Connect level; denser, tabular density for data/tools.

---

## 5. Layout & Composition

- **The Grid:** 3×3 square logic, modular and adaptable. Horizontal or vertical square placement with a one-module margin.
- **Structural elements:** the arc, floating horizontal guides, full-bleed vertical guides, the NI bit logo, container shapes, grid lines, 3D grid pattern, diagrammatic lines (vertical/horizontal only — **no diagonals**, square edges or small outlined circle nodes, never arrows/diamonds/triangles).
- **NI block cropping:** images are cropped with the NI block/arc forms — a distinct brand attribute. Never crop into a full arc or cut through faces/focal points.
- **Responsive:** mobile 360–430px, tablet 768–1024px, desktop 1280–1920px. Redesign layouts per breakpoint; never merely shrink desktop cards. No horizontal scroll at 360px.
- **Commercialization levels ("the 4 C's")** drive treatment: Company/Connect & Credibility favor hero greens + whitespace; Commercialize favors high-contrast (Dark Blue, Bright Green) to drive engagement.

---

## 6. Components

Product-UI patterns, tuned to the NI palette and grid:

- **Buttons.** Primary: NI Green `#03B585` fill, white text, radius 8px, Space-Mono-optional label. Hover darkens ~6% L. Secondary: Silver/Light-Gray fill or Forest-Green outline. High-contrast CTA (Commercialize): Power Green. Min hit target 44px.
- **Cards.** White surface, Silver hairline border, radius 12–16px, soft shadow. Outer container radius + sharp inner media edge for product cards. Optional NI Pale Green ground for grouped/technical panels.
- **Inputs.** White field, Silver border, radius 8px, focus ring in NI Green (2px). Label in Founders Grotesk; helper/error small.
- **Tables / data.** Hairline Silver borders, no zebra striping, tabular Space Mono numerics, uppercase mono column headers. Status pills (success green / danger red) with restrained tinted grounds.
- **Navigation.** Off-White or White bar, NI logo left (clear space = front piece of the 'n'; min 12px width), Founders Grotesk nav, NI Green active indicator. Emerson lockup where transition branding applies.
- **Charts / infographics.** Two-color (white + Power Green) default; secondary palette for multi-series; Space Mono legends (uppercase, color swatch), rounded corners in multiples of 6, 2px stroke on an 600–800px grid.
- **Accolade / quote block.** Lower-right container; name in Space Mono bold; quote text in Financier Display / Noto Sans; dark-green vertical rule.
- **Modals/sheets.** White surface, radius 16px, shadow, dimmed Charcoal scrim.

See `ui_kits/app/` for an applied, composed example (app shell + sidebar + product rail + workspace + composer + message).

---

## 7. Motion & Interaction

- Calm, purposeful, engineering-credible. Standard transitions **150–240ms**, easing `cubic-bezier(0.16, 1, 0.3, 1)`. No bounce/elastic.
- **NI bits in motion** indicate a subject is "connected" — used sparingly as a connective flourish, not decoration.
- Data graphics animate meaningfully: growing numerics, drawing/pulsing graph lines; keep visuals onscreen **2–3s minimum**.
- Hover: subtle elevation on interactive cards; darken green fills. Focus: 2px NI Green ring, always visible.
- Honor `prefers-reduced-motion: reduce` — drop transforms, keep opacity only.

---

## 8. Voice & Brand

- **Five voice attributes:** Engaged (inviting, supportive), Sharp (clear, confident, clever — not authoritative), Optimistic (forward-looking — not cheery/whimsical), Passionate (energetic — not proud), Inclusive (global, collaborative, down-to-earth — not soft).
- **Pronouns:** "Let's" for partnership moments; "You" for directive guidance to newcomers; "We" when telling NI's own story ("At NI, we Engineer Ambitiously").
- **Capitalization:** product/brand names as trademarked (LabVIEW, TestStand, DIAdem, CompactRIO, FlexLogger, VeriStand). Sentence case for body and most headers.
- **"Expert connector"** is **internal-only** framing — never used as an external label; only as a benefit statement, sparingly.
- Trademarks: LabVIEW, TestStand, DIAdem, NI, Engineer Ambitiously, etc. are trademarks of National Instruments Corporation. TM symbol per the logo trademark rules (not on owned properties/products, not below 30px).

---

## 9. Anti-patterns (never do these)

- ❌ Aggressive purple/violet or rainbow gradient backgrounds. NI heroes **green**.
- ❌ Warm beige/cream/peach/pink/orange AI-canvas washes — off-brand entirely.
- ❌ Black as a background fill (Black is text-only). Use Charcoal `#262626` or Forest Green for dark grounds.
- ❌ Pairing NI Forest/Dark Green with Dark Blue (brightness clash).
- ❌ Bright/Power Green in print CMYK (web only).
- ❌ Generic emoji feature icons or an icon next to every heading. NI icons are geometric, single-weight, NI-block-based, utilitarian only — never illustrative/ornamental, never a stand-in for a logo.
- ❌ Inter/Roboto/Arial as a **display** face (fine as body fallback for Founders Grotesk).
- ❌ Diagonal diagrammatic lines, or arrow/diamond/triangle nodes (use square edges / outlined circle nodes).
- ❌ Full software screenshots outside vector frames; software placed in front of hardware; mismatched software/hardware angles.
- ❌ Device chrome in product-UI illustrations; over-abstraction past recognizability.
- ❌ Invented metrics without a source; filler "Feature One / Feature Two" copy.
- ❌ Exposing design-process/metadata (viewport toggles, target counts, "demo controls") inside a product artifact.
