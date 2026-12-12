# Design

Recorded from the shipped code (Impeccable `document`, done by hand). Mode: **Experience** (a portfolio: the work leads, chrome recedes).

## World
A personal magazine cover for someone who also builds PCs: giant PORTFOLIO masthead behind a real portrait, cover lines either side, then a light blueprint page (grid, circuit traces) carrying the content, with dark navy "night" bands for the work gallery and contact.

## Colour
| Token | Value | Use |
|---|---|---|
| `--cob` / night | #1a2238 | hero, dark bands, primary buttons |
| night-deep | #0d1220 | gradients, footer |
| `--led` / cyan | #22d3ee | single accent: focus, selection, signals, active states |
| `--bg` | #ffffff / #0a0d18 dark | page canvas (backdrop draws #f7f9fd to #eef2f9) |
| `--ink` / `--mut` | #0b0d14 / #4a5170 | text, secondary text |
| Toolkit colours | dev cyan, design pink #f472b6, hardware green #34d399, ops amber #f59e0b | skills deck and cursor labels only (dark text on them) |
No purple or violet anywhere.

## Type
Sora 600/700 for display and headings; Inter for body; monospace only for the terminal and the keyboard LCD (real readouts). Body measure kept near 65-75ch.

## Components
Hero masthead + disc portrait + floating dark badges; terminal brief; keycap skills deck with LCD and toolkit tabs; 3D overlapping project stack with a detail panel (picture switcher, full stack, links); About with a four-step "How I work" rail; certification timeline; contact in two panels (personal info, GitHub repos).

## Motion
One authored moment: the terminal boot and cursors assembling the hero. Elsewhere: opacity-only section reveal, the How I work rail drawing itself, slow cyan signals on the backdrop, pointer spotlight on fine pointers. All of it turns off under `prefers-reduced-motion`.

## Rules
No labels above headings, no glass decoration, no fake contact details or invented stats, drawn SVG icons (no unicode arrows), images captioned when illustrative.
