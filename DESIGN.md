# Design

Recorded from the shipped code (Impeccable `document`, done by hand). Mode: **Experience** (a portfolio: the work leads, chrome recedes).

## World
A personal magazine cover for someone who also builds PCs: giant PORTFOLIO masthead behind a real portrait, cover lines either side, then a blueprint page (grid, circuit traces) carrying the content. Light and dark themes follow the visitor's system until they use the switch.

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
Hero masthead + disc portrait + floating dark badges; terminal brief; keycap skills deck with LCD and toolkit tabs; logo strip with a cursor spotlight; 3D overlapping project stack, with the front card's details below it (role, tools, features, picture switcher, links); About with a four-step "How I work" rail; certification timeline; contact with a lanyard ID badge. Below 1100 px the floating buttons hide while scrolling down.

## Motion
One authored moment: the terminal boot and cursors assembling the hero, about 4 to 5 seconds, once per visitor and skippable. Elsewhere: opacity-only section reveal, the How I work rail drawing itself, slow cyan signals on the backdrop, pointer spotlight on fine pointers. All of it turns off under `prefers-reduced-motion`.

## Rules
No labels above headings, no glass decoration, no fake contact details or invented stats, drawn SVG icons (no unicode arrows), images captioned when illustrative.
