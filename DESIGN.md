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

## Page order
Hero, layers scene, Projects, Skills, About, Certification, Contact.

## Components
Fixed menu with a sliding cyan marker; hero with the name left, disc portrait centre with the hair overlapping the headline, pitch and buttons right; layers scene (StreetWrapping comes apart into site, wireframe, code and PC, then closes); logo strip with a cursor spotlight; 3D overlapping project stack, where the section takes the front project's colour and a card opens into a full-screen project page (native `<dialog>`) that has its own address, so it can be shared and Back closes it; keycap skills on one keyboard with toolkit tabs; About with words that light up on scroll and a "How I work" rail; the NC II certificate as a live 3D scene, where a PC opens up, joins a network, gets a server and is repaired, one competency at a time (text list on the left, still picture without motion or WebGL); real certificate images that open the PDF; contact with large type, site links with hover previews, and a lanyard ID badge that can be pulled. The floating buttons hide while scrolling down. On phones the contact buttons come before the badge.

## Motion
Opening: the terminal boot and cursors assembling the hero, about 4 to 5 seconds, once per visitor and skippable. Signature scenes, tied to scroll position: the layers scene for the web side and the 3D PC for the hardware side. Elsewhere: headline particles gather and blow apart, the keyboard tips up and a pressed key sends out light, a project picture grows into its page (View Transitions, plain open where unsupported), the badge swings on a spring, sections fade softly and replay when scrolling back up. Scroll-tied effects share `glide` in `lib/scroll.ts`. All of it turns off under `prefers-reduced-motion`.

## Rules
No labels above headings, no glass decoration, no fake contact details or invented stats, drawn SVG icons (no unicode arrows), images captioned when illustrative.
