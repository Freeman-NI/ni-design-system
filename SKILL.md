---
name: national-instruments-ni-design-system
description: Generate on-brand National Instruments (NI) artifacts — GTM decks, partner materials, internal tools, and product UI. Use when the task targets NI, LabVIEW, TestStand, DIAdem, PXI/CompactDAQ/mioDAQ/FieldDAQ, or Emerson Test & Measurement branding. Provides the extracted NI palette (green-heroed), Financier/Founders/Space-Mono type system, 3×3 grid, component rules, and preserved brand assets.
user-invocable: true
---

# National Instruments (NI) Design System — Skill

## What's inside

- `DESIGN.md` — canonical rules: color, typography, spacing, layout, components, motion, voice, anti-patterns.
- `colors_and_type.css` — reusable tokens (evidenced hex + derived states) and font stacks; import it directly.
- `preview/` — focused review cards (colors, typography, spacing, radius, shadows, components, brand assets).
- `assets/` + `build/` — preserved NI logos, Emerson+NI lockups, email headers, product banners, and runtime-style icons.
- `fonts/` — Financier Display + Founders Grotesk OTF (Klim **trial** cuts) bound via active `@font-face` in `colors_and_type.css`; swap in a licensed cut using the same filenames (see `fonts/README.md`).
- `source_examples/` — substantive reference components: `NIButton.tsx`, `NIProductCard.tsx`, `NIDataGraphic.tsx`.
- `ui_kits/app/` — runnable applied kit (NI Measurement Workspace) composing role components.
- `context/` — `source-context.md` + `provenance/extraction-notes.md` (full extraction trail).

## Source context

Extracted entirely from a **local brand-asset upload** — primarily `assets_NI_Brand_Guidelines_Full.md` (full NI Brand Guidelines text) plus logos, lockups, email headers, and CompactDAQ / mioDAQ / FieldDAQ / LabVIEW marketing assets. No GitHub repo, local code, or Figma was linked. NI is part of Emerson's Test & Measurement Group; brand persona is "the expert connector," tagline **Engineer Ambitiously™**. Evidenced palette: NI Green `#03B585`, NI Forest Green `#044123`, NI Pale Green `#CCDCC8`, NI Off-White `#F6F6F6`, UI Charcoal `#262626`, White. Type: Financier Display / Founders Grotesk / Space Mono / Noto Sans.

## When to use this skill

Use it whenever the work is NI-branded or NI-adjacent:
- GTM / sales decks and partner-facing materials (NI Partner Network, ATP).
- NI product marketing (banners, flyers, email headers, landing pages).
- Internal tools and product UI for measurement/test workflows.
- Anything mentioning LabVIEW, TestStand, DIAdem, SystemLink, PXI, CompactDAQ, mioDAQ, FieldDAQ, or Emerson T&M.

Do **not** use it for non-NI brands or when a different active design system is specified.

## How to use

1. Read `README.md` for the package map and Preview Manifest.
2. Read `DESIGN.md` for the rules — especially §2 Color, §3 Typography, §6 Components, §9 Anti-patterns.
3. Import `colors_and_type.css` (or paste its `:root` into your first `<style>`); reference tokens, never hard-code hex.
4. Check `preview/` cards to see tokens/components rendered before you build.
5. Reuse `assets/` and `build/` for real logos and marks; `fonts/` binds Financier + Founders (trial cuts) — swap in a licensed cut with the same filenames for production.
6. Study `source_examples/*.tsx` and `ui_kits/app/` for implementation patterns, then compose your artifact.

## Design system highlights

- **Green is the hero.** NI Green `#03B585` for actions; Forest Green `#044123` for dark grounds and headings; Pale Green `#CCDCC8` for soft panels. **Black is text-only — never a background.**
- **Type:** Financier Display (serif headers), Founders Grotesk (body), Space Mono (uppercase data/labels, tabular), Noto Sans (quotes).
- **Grid:** 3×3 construction derived from the NI logo; 8px spacing base; product radii 8–24px, marketing shapes 160/200/320.
- **Data graphics:** two-color — white + NI Power Green — on Forest-Green grounds; 2px stroke; animate meaningfully.
- **Icons:** geometric, single-weight, NI-block-based, utilitarian only — never illustrative or a logo substitute.
- **Motion:** calm, 150–240ms, `cubic-bezier(0.16,1,0.3,1)`, no bounce; honor reduced-motion.
- **Anti-patterns:** no purple/beige AI washes, no black backgrounds, no Dark-Green+Dark-Blue pairing, no Power Green in print, no diagonal diagram lines, no emoji icon rows.
