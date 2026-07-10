# fonts/

The NI brand faces are **licensed Klim foundry fonts**:

- **Financier Display** — headers, display, quotes
- **Founders Grotesk** — body, subheads, UI

These are **bound** by `../colors_and_type.css` via `@font-face` from the OTF files in
this folder. The data/utility faces load from Google Fonts in that same CSS:

- **Space Mono** — numeric values, legends, labels
- **Noto Sans** — quotes / UI utility
- **Inter** — body fallback for Founders Grotesk

## Currently shipped (trial)

The files below are Klim **trial ("Test") cuts**, provided for internal review only.
Do not ship them to production or external properties without a valid Klim license.

```
FinancierDisplay-Regular.otf     (400)
FinancierDisplay-Medium.otf      (500)
FinancierDisplay-Semibold.otf    (600)
FoundersGrotesk-Regular.otf      (400)
FoundersGrotesk-Medium.otf       (500)
FoundersGrotesk-Semibold.otf     (600)
FoundersGrotesk-Bold.otf         (700)
```

## Installing a licensed cut (drop-in replace)

Replace the files above with your licensed OTF **using the same canonical filenames** —
no CSS changes are needed. The `@font-face` blocks in `../colors_and_type.css` already
point at these exact names, and the token stacks list `'Financier Display'` /
`'Founders Grotesk'` first, so previews and UI kits switch automatically.

If you have **WOFF2** instead of OTF, either (a) keep the `.otf` filename and swap the
bytes, or (b) add a `woff2` `src` line before the `otf` line in each `@font-face` block:

```css
src: url('./fonts/FinancierDisplay-Regular.woff2') format('woff2'),
     url('./fonts/FinancierDisplay-Regular.otf') format('opentype');
```

`preview/typography-specimens.html` shows a live **loaded / fallback** badge per face, so
you can confirm the licensed face is rendering after you swap the files.
