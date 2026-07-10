# NI Design System — Provenance & Extraction Notes

## Evidence source
This design system was extracted **entirely from locally uploaded brand assets** in the project workspace. There were no linked GitHub repositories, local code folders, or Figma files (`context/source-context.md` confirms: GitHub "None linked", Local Code "none", Figma "none").

Primary evidence file: **`assets_NI_Brand_Guidelines_Full.md`** — the full NI Brand Guidelines text export (Visual Identity, Color, Typography, Photography, Layout, Iconography, Infographics, Video, Software Branding, Co-Marketing).

Supporting evidence: uploaded logos, Emerson+NI transition lockups, email headers, product ad banners (CompactDAQ, mioDAQ, FieldDAQ), and LabVIEW marketing assets.

## Color extraction (verbatim from guidelines)
`grep -oE '#[0-9A-Fa-f]{6}'` on `assets_NI_Brand_Guidelines_Full.md` yielded the evidenced palette:

| Hex | Name | Where in source |
|-----|------|-----------------|
| `#03B585` | NI Green | Co-Marketing → NI Partner Network palette |
| `#044123` | NI Forest Green | Co-Marketing → NI Partner Network palette |
| `#CCDCC8` | NI Pale Green | Co-Marketing → NI Partner Network palette |
| `#F6F6F6` | NI Off-White | Co-Marketing → NI Partner Network palette |
| `#262626` | UI Charcoal | Art/Illustration → Product Specific UI (background color) |
| `#FFFFFF` | White | Product Specific UI |

**Derived (not verbatim):** Power/Bright Green, Green-hover, Silver, Light Gray, Dark Blue. The guidelines *name* these but do not hex-spec them; they are derived in OKLch from the evidenced greens and are labeled "derived" in `colors_and_type.css` and `DESIGN.md`. Replace with brand-exact values when supplied.

> Note: a prior slide project recorded NI green as `#03B584`; the authoritative Brand Guidelines export spells it **`#03B585`**, which is used as canonical here.

## Typography extraction
Named across Typography / Infographics / Technical-Illustration specs:
- **Financier Display** — headers, quotes (14pt, sentence case)
- **Founders Grotesk** — body / supporting copy
- **Space Mono** — numerical values, legends, figure numbers, labels (uppercase)
- **Noto Sans** — quote styling

These are licensed Klim foundry faces. Klim **trial ("Test") cuts** were later uploaded and are preserved in `fonts/` as `FinancierDisplay-{Regular,Medium,Semibold}.otf` and `FoundersGrotesk-{Regular,Medium,Semibold,Bold}.otf`, bound via active `@font-face` in `colors_and_type.css`. Trial cuts are for internal review only; a licensed cut replaces them via a same-filename drop-in swap. Space Mono / Noto Sans / Inter still load from Google Fonts, and unbound weights fall back to serif / Inter / system stacks. Source: `mrd6lxf*-TestFinancier*.otf` (root) + `mrd6kwb5-founders-grotesk-font-family.zip`.

## Assets preserved
- `build/icon.png`, `build/logo.png`, `build/lockup.png` — NI marks + Emerson lockup, byte-for-byte copies of the uploaded logo files (nearest thing to runtime brand icons in this asset-only package).
- `assets/*` — clean-named byte-for-byte copies of representative logos, lockups, email headers, and product banners.

## Not represented (honest gaps)
- No product UI screenshots were in the upload, so component patterns in `DESIGN.md §6` and `ui_kits/app/` are **reconstructed from the brand rules** (grid, radii, color, iconography, data-graphic specs), not traced from a live NI product.
- Metallic brand colors (Silver, Platinum, Gold) are named in Co-Marketing but not hex-specified; omitted rather than invented.
