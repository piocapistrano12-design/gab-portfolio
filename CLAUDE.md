# Gab portfolio

Next.js static export with Tailwind. No backend. Read `PRODUCT.md` (who it is for, facts) and `DESIGN.md` (look and motion) before changing the site. `README.md` lists which file holds what.

```bash
npm ci
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
npm test         # tests ./out in a browser, so build first
```

## Gab's decisions

Improve the design, do not restart it. These win over any skill's advice.

Keep:
- Midnight `#1a2238`, cyan `#22d3ee`, Sora headings
- Terminal intro and the four roaming cursors
- Keycap skills, 3D overlapping project stack, logo strip with cursor spotlight
- Particle PORTFOLIO headline, dot-matrix picture reveal
- Light and dark mode, following the visitor's system first
- Lanyard ID badge in Contact
- Soft fades between sections, and animations that replay when scrolling back up

Do not bring back: purple or violet, the Patch Panel redesign, the warp grid cursor, Tornilyo in Projects, the large tech stack panel, the hero facts list.

Rules:
- Never cover Gab's face with tiles, and never AI-generate it.
- Never invent contact details, dates, clients, statistics or project facts.
- Ask before deleting, paying, signing up or sending anything.
- Keep replies short and in plain English. Use they/them for Gab.

## Shipping a change

1. Branch from the latest `main`. GitHub is the only source: do not save numbered builds elsewhere.
2. Make one small change. Run `npm run build` and `npm test`.
3. For a visual change, take before and after screenshots on phone (390 px) and desktop (1440 px), in light and dark.
4. Open a pull request. The Check workflow must pass; Vercel builds a preview. Never skip or loosen a test to get a pass.
5. Merging to `main` updates https://gab-portfolio-rho.vercel.app. Gab has approved publishing portfolio updates.
6. The Claude artifact is a separate copy. `design-research/pack.sh` builds the files for it in `out-artifact/`; publishing them is a manual step.

## Which skill for what

- Impeccable, Taste, UI/UX Pro Max: design review
- Ponytail: code review
- Graphify: code map in `design-research/graphify/`. Refresh it after larger code changes, then copy it to Gab's Obsidian vault.
- Caveman: short replies
