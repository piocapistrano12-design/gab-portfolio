# Impeccable pass, 12 Dec 2026

Impeccable v4.13.8 (github.com/pbakaus/impeccable). Its engine binary could not run in this sandbox, so the playbooks were followed by hand: init, document, critique, audit, then clarify, layout, adapt, harden, optimize, animate, delight, quieter, polish. Tools used: axe-core, Playwright screenshots at 390/820/1180/1440.

## Audit health (before, then after)
| Dimension | Before | After | Key finding |
|---|---|---|---|
| Accessibility | 3 | 4 | Cursor labels 1.9-2.6:1 contrast; switch outside a landmark. Both fixed; axe now reports 0 violations |
| Performance | 3 | 4 | Two 56vmax blurred, animated orbs on a fixed layer. Now static radial gradients |
| Theming | 3 | 3 | Many hard-coded colours remain in component classes (documented in DESIGN.md) |
| Responsive | 4 | 4 | No overflow or small targets at any width; footer link was hidden behind the cursor switch on desktop (fixed) |
| Implementation integrity | 2 | 4 | Fake email/phone, resume button linking to itself, blank certificate fields, maker notes shown to visitors |
| **Total** | **15/20** | **19/20** | |

## Critique fixes (P1/P2)
- [P1] Fake contact details and a dead resume link: removed; rows appear once real values are set in `components/Contact.tsx` (EMAIL, PHONE, RESUME).
- [P1] Notes meant for Gab shown to visitors (hero note, "replace with your real work", "send the stack"): rewritten for visitors or removed.
- [P1] Labels above headings (banned by Impeccable and by Gab's own brief): removed from every section; certificate kinds moved under their titles.
- [P2] How I work as four same-size icon cards: now a four-step rail that draws itself.
- [P2] Contact as three equal boxes, two nearly empty: now two panels.
- [P2] Unicode arrows as icons: replaced with drawn SVG chevrons.
- [P2] Default browser surfaces: themed selection, caret, accent, scrollbar, focus ring, tabular numerals.
- [P2] Too many simultaneous effects: background orbs no longer move; signals slower.

## Still needs Gab
Email, phone, resume file, NC II date and number, POS details, real photos of hardware jobs.

## Follow-up, 12 Dec 2026 evening
- Theming 3 → 4: every colour in `app/globals.css` now points at a named `--c-*` token (about 60 tokens, near-duplicates merged), components use `var(--c-*)` or `lib/colors.ts`. Only white and black stay literal.
- Leftover orange from the old Cobalt theme removed (project type label, "Try me" cursor); dead `.tag`, `.copy` and `.o` styles deleted.
- Bug found while re-checking: the "View full tech stack" arrow rendered huge on the front project card (an old `.slide svg` rule). Fixed.
- Re-run: axe 0 violations, no overflow or small targets at 390/820/1180/1440, no console errors. **Score 20/20.**

## Polish pass (2026-12-13, plugin launcher)
- Fixed: About heading sat flush on the lead paragraph (0px gap). Added a heading margin.
- Fixed: the About "UI designer" tile touched the ear on phones. Tiles now sit on the suit.
- Fixed: entrance overshoot easings (skill chips, keycaps, How-I-work dots, intro window, cursor switch knob) changed to exponential ease-out.
- Kept on purpose: the click press and badge "boing" overshoot (.pop, .badge.pop). This is tactile click feedback gab asked for.
- Kept on purpose: the grid backdrop (codex-grid-background). gab asked for this background treatment.
- Checks: axe-core 0 violations; no overflow or small targets at 390, 820, 1180 and 1440; no console errors.
