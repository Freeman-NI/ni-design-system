# source_examples/

**Provenance note.** The uploaded evidence for this design system is a **brand-guidelines + marketing/asset package** (`assets_NI_Brand_Guidelines_Full.md`, logos, flyers, ad banners) — there was **no application or component source code** in the intake snapshots. There is therefore nothing captured to preserve verbatim here.

To keep the package reusable, this folder instead holds **substantive reference implementations** of the highest-signal NI components, written directly from the rules in `../DESIGN.md` and the tokens in `../colors_and_type.css`. They are production-shaped React + TypeScript, not stubs, and use design tokens rather than hard-coded hex.

| File | Component | Why it is high-signal |
|------|-----------|-----------------------|
| `NIButton.tsx` | Primary / secondary / CTA button | Encodes the button + hit-target + Power-Green-CTA rules |
| `NIProductCard.tsx` | Product card (outer radius, sharp inner media) | Encodes the Product-Specific-UI card rule + Space Mono spec table |
| `NIDataGraphic.tsx` | Two-color waveform data graphic | Encodes the "white + NI Power Green" data-graphic rule |

If real NI app source is added later, preserve it here byte-for-byte alongside these references.
