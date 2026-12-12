# UI/UX Pro Max pass (2026-12-13)

Skill: nextlevelbuilder/ui-ux-pro-max-skill, copied to .claude/skills/ui-ux-pro-max.

## Design-system suggestion: not applied
`--design-system "personal portfolio web developer designer dark"` suggested Brutalism with Archivo / Space Grotesk and a monochrome palette with a blue accent. Not used, because gab chose Midnight navy + cyan with Sora, and the brief bans Space Grotesk.

## Guidelines checked and fixes
- **Auto-rotating content controls (High):** the project logo marquee only paused on hover or focus. Added a Pause/Play button (44px, aria-pressed). The marquee is static under reduced motion.
- **Text under 12px:** four caption sizes raised from 11 or 11.5px to 12px.
- **Hover vs tap (High):** every primary action is a click or tap. The hover-only effects are decorative and turned off on touch: particle headline, card tilt, spotlight.
- **Focus not obscured:** the cursor switch is fixed bottom-right, and the footer has padding so it does not cover "Back to top".
- **Responsive:** checked at 375, 390, 820, 1180 and 1440, plus 812x375 landscape. No horizontal scroll.
- **Reduced motion:** intro skipped. Particles, dot reveal, tilt and marquee animation are off.
- **Accessibility:** axe-core reports 0 violations. Touch targets are 44px or more.
