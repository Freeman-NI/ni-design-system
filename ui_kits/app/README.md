# NI Measurement Workspace — Applied UI Kit

A runnable, composed product surface that applies the National Instruments (NI) Design System tokens to a realistic NI internal tool: a **test & measurement workspace** where an engineer browses connected NI hardware, watches a live acquisition, runs measurement commands, and reads a run log.

It exists so future agents can see the tokens in `../../colors_and_type.css` and the rules in `../../DESIGN.md` composed into one coherent interface, instead of only reading prose.

## Structure

```
ui_kits/app/
├── index.html                  ← runnable browser entry (React + Babel standalone)
├── app.css                     ← applied layout styles (consumes colors_and_type.css tokens)
├── README.md                   ← this file
└── components/
    ├── App.jsx                 ← shell: composes every role, holds device/log state
    ├── Sidebar.jsx             ← primary product navigation (window.Sidebar)
    ├── DeviceList.jsx          ← list/rail: connected NI hardware + live status (window.DeviceList)
    ├── MeasurementArea.jsx     ← main workspace: live scope + run log (window.MeasurementArea)
    ├── CommandBar.jsx          ← input/composer: run a measurement command (window.CommandBar)
    └── LogEntry.jsx            ← message role: one run-log line w/ status (window.LogEntry)
```

## How it runs

`index.html` loads React 18.3.1, ReactDOM, and Babel standalone, then loads
`../../colors_and_type.css` and `app.css`, mounts a `#root`, loads each
component from `components/`, and renders the composed `App`. Every component
file assigns its browser global (`window.App`, `window.Sidebar`, …) so the
entry can compose them without a bundler. Open `index.html` directly in a
browser — no build step.

## Component roles → design-system mapping

| File | Role | System pieces demonstrated |
|------|------|----------------------------|
| `App.jsx` | App shell | 3-column grid (nav / rail / workspace), state wiring |
| `Sidebar.jsx` | Navigation | NI logo lockup, NI Green active indicator, Founders Grotesk nav, `build/icon.png` |
| `DeviceList.jsx` | List / rail | Status dots (NI Green "connected"), Space Mono meta, selected card w/ border+shadow |
| `MeasurementArea.jsx` | Main workspace | Two-color data graphic (white/NI Green on Forest Green), Financier display title, tabular axes |
| `CommandBar.jsx` | Input / composer | Controlled input, NI Green focus ring, primary + secondary buttons, working submit |
| `LogEntry.jsx` | Message / comment | Success / danger / info status marks, Space Mono timestamps |

## Usage workflow

1. Read `../../DESIGN.md` and `../../colors_and_type.css` first.
2. Copy a component file as a starting point; keep the token references (`var(--accent)`, `var(--font-display)`, etc.) — never hard-code hex.
3. Reuse `app.css` class conventions (`ni-*`) or map them onto your framework.
4. Keep the two-color data-graphic rule for any chart/scope surface.

## Design notes

- Colors, type, radius, and motion all come from `colors_and_type.css`; this kit introduces **no new brand values**.
- The scope waveform is deterministic and illustrative — it is not a real dataset and invents no metrics.
- Dark surfaces use NI Forest Green (`#044123`), never black.

## Source basis

Modeled on the NI product families evidenced in the uploaded assets — **PXIe** scopes, **CompactDAQ**, **mioDAQ** (USB-C), and **FieldDAQ** — and the brand's data-graphic, iconography, and color rules captured in `../../DESIGN.md` from `assets_NI_Brand_Guidelines_Full.md`.
