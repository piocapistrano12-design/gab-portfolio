# Taste + Ponytail pass (2026-12-13)

## Taste (tasteskill 2.5, consistency.mjs, copy-lint)
Run as a check on the built page, not a rebuild. Taste's company-site plan (one section per screen, no tilt, no captions, dealt palettes) conflicts with gab's brief, which wins.
- Fixed: the cursor switch and the skill filter tabs had faint or invisible keyboard focus. Added a navy + cyan double ring that shows on light and dark grounds. Same for the marquee buttons, pause button and thumbnails.
- Fixed: there was no skip link. Added "Skip to content", which jumps to #main.
- Fixed: every section faded in on scroll. The fade now stays on the brief and skills only, the reveal gab asked for.
- Fixed: screen readers now hear the current project's name when the stack moves.
- Kept, because gab asked for them: 3D project stack (spill/tilt), skill tilt, intro, captions that mark 3D renders as renders, the h1 "Gab", the hero layout, and the skill count tabs (copy-stat-strip WARN; these are real counts).

## Ponytail review
- Deleted 39 lines of dead CSS left from the removed tech-stack panel (#pd, .pdw, .sg, .pdn, .vbtn, .pshots, .pthumbs and others).
- Deleted dead '#pd.open' checks in Skills.tsx and dead targets in Fx.tsx.
- Fixed a clash: the new skip link reused the intro's '.skip' class. Renamed it to '.skiplink'.

## Rechecks
axe 0 violations; no overflow or small targets at 390, 820, 1180 and 1440; no console errors. Impeccable detect shows only the 3 documented exceptions. Graphify map refreshed.
