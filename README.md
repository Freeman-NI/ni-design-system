# National Instruments (NI) Design System

A reusable Open Design design-system package extracted from National Instruments' brand guidelines and marketing assets. Use it to generate on-brand NI artifacts — partner-facing materials, GTM decks, internal tools, and product UI — without re-deriving the palette, type, or component rules each time.

**Canonical rules live in [`DESIGN.md`](./DESIGN.md). Tokens live in [`colors_and_type.css`](./colors_and_type.css). Read both before generating.**

---

## Product Overview

**National Instruments (NI)** is a test & measurement and industrial software/hardware company, now part of **Emerson's Test & Measurement Group**. The brand positions itself as **"the expert connector"** — bridging humans and technology, engineering and business, hardware and software — under the tagline **Engineer Ambitiously™**.

**Primary product families** evidenced in the source material:
- **Software:** LabVIEW (graphical programming), TestStand (test sequencing), DIAdem (data management/analysis), SystemLink.
- **Hardware:** PXI systems, CompactDAQ, mioDAQ (USB-C), FieldDAQ, and DAQ modules.

**Primary UI / brand surfaces this system serves** (from the guidelines' collateral + digital-UI sections):
- Marketing & GTM: pull-up banners, flyers, email headers, ad banners, brochure/report covers, NI.com pages.
- Partner-facing: NI Partner Network / Tools Network co-marketing materials and badges.
- Product & internal tools: measurement/test workspaces, dashboards, technical illustrations, infographics.

**Core capabilities the visual system encodes:** a green-heroed palette that feels "human, everyday, natural"; a 3×3 grid derived from the NI logo; a serif-display / grotesk-body / mono-data type system; two-color data graphics (white + NI Power Green); documentary, warm photography; and a geometric, single-weight icon set built on NI block forms.

**Source basis:** local brand-asset upload — primarily `assets_NI_Brand_Guidelines_Full.md` (full brand-guidelines text export) plus logos, Emerson+NI lockups, email headers, and product ad banners. No GitHub repo, local code, or Figma file was linked (see `context/source-context.md`). Full extraction trail in [`context/provenance/extraction-notes.md`](./context/provenance/extraction-notes.md).

---

## Package Contents

```
.
├── DESIGN.md                 ← canonical rules (color, type, spacing, layout, components, motion, voice, anti-patterns)
├── colors_and_type.css       ← reusable design tokens + font stacks (import this)
├── README.md                 ← this guide
├── SKILL.md                  ← agent-usable skill entry
├── assets/                   ← preserved logos, lockups, email headers, product banners (byte-for-byte)
├── build/                    ← NI brand marks as runtime-style icons (icon.png, logo.png, lockup.png)
├── fonts/                    ← Financier Display + Founders Grotesk OTF (Klim trial cuts), bound via @font-face; see fonts/README.md
├── preview/                  ← focused review cards (see Preview Manifest)
├── source_examples/          ← substantive reference components (NIButton / NIProductCard / NIDataGraphic)
├── ui_kits/app/              ← runnable applied UI kit (NI Measurement Workspace)
└── context/                  ← source-context.md + provenance/extraction-notes.md
```

The original uploaded files remain in the project root as `assets_*` (unmodified); `assets/` and `build/` hold clean-named copies for reuse.

---

## Preview Manifest

Each card is standalone HTML that imports `../colors_and_type.css`. Open any in a browser or the right-side **Design System** tab.

| Path | What to inspect | Source-backed pieces demonstrated |
|------|-----------------|-----------------------------------|
| `preview/colors-primary.html` | The hero palette as swatches with roles | Evidenced hex: NI Green `#03B585`, Forest `#044123`, Pale `#CCDCC8`, Off-White `#F6F6F6`, Charcoal `#262626`; derived Power Green |
| `preview/colors-theme-light.html` | Light semantic roles applied to a card | `--bg / --surface / --surface-alt / --accent` tokens |
| `preview/colors-theme-dark.html` | Dark theme on Forest-Green/Charcoal grounds | `[data-theme="dark"]`, Power-Green CTA, "never black background" rule |
| `preview/typography-specimens.html` | Display / body / data / quote specimens, Financier + Founders weight ladders, and a live per-face **loaded / fallback** badge | `fonts/*.otf` `@font-face` bindings, Financier Display + Founders Grotesk (trial cuts), Space Mono, Noto Sans stacks + quote rule |
| `preview/spacing-tokens.html` | 8px spacing scale + 3×3 grid demo | `--sp-*` scale; NI-logo-derived grid logic |
| `preview/spacing-radius.html` | Control radii + NI.com marketing shape scale | `--radius-*` (8–24) + 160/200/320 marketing shapes |
| `preview/spacing-shadows.html` | Green-tinted elevation levels | `--shadow-sm/md/lg` |
| `preview/components-buttons.html` | Primary / secondary / CTA buttons + status pills | Button rules, Power-Green CTA, technical-illustration status colors |
| `preview/components-inputs.html` | Inputs, product card, spec table | Focus ring, Product-Specific-UI card (outer radius/sharp media), tabular Space Mono table |
| `preview/brand-assets.html` | **Real preserved files** from `build/` + `assets/` | `build/icon.png`, `build/logo.png`, `build/lockup.png`, NI logos, email headers, product banners |

---

## Reuse Workflow

1. **Read** `DESIGN.md` (rules) and skim `colors_and_type.css` (tokens).
2. **Import tokens:** add `<link rel="stylesheet" href="colors_and_type.css">` (or copy the `:root` block into your first `<style>`), then reference `var(--accent)`, `var(--font-display)`, etc. — never hard-code hex.
3. **Match components** to `DESIGN.md §6` and the `preview/components-*.html` cards.
4. **Compose** using the running example in `ui_kits/app/` (`index.html`).
5. **Honor anti-patterns** in `DESIGN.md §9` — hero green, never black backgrounds, no beige/purple washes, Power Green web-only.
6. **Fonts:** Financier Display + Founders Grotesk are bound from `fonts/*.otf` via active `@font-face` (Klim **trial** cuts — internal review only). For production, replace those OTFs with a licensed cut using the same canonical filenames; it's a drop-in swap. See `fonts/README.md`.

---

## Applied UI Kit

`ui_kits/app/` is a runnable **NI Measurement Workspace** (React + Babel standalone, no build step). It composes role components — `Sidebar`, `DeviceList` (rail), `MeasurementArea` (workspace), `CommandBar` (composer), `LogEntry` (message) — into one product surface driven by `colors_and_type.css`. See `ui_kits/app/README.md`.

## Notes & Honesty

- The brand's true display/body faces are licensed foundry fonts. The package ships Klim **trial ("Test") cuts** in `fonts/` (bound via `@font-face`) for internal review only — replace with a licensed cut for production. Missing weights fall back to high-quality web stacks.
- No NI product screenshots were in the upload, so component patterns are reconstructed from the documented brand rules, not traced from live product UI.
- Values labeled "derived" are computed from the evidenced greens; swap in brand-exact hex when available.
