# Gab portfolio (Next.js + Tailwind CSS)

Personal portfolio: web developer, designer and TESDA Computer Systems Servicing NC II technician.
Midnight (#1a2238) and cyan (#22d3ee) theme, Sora headings, Inter body text.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
npm test         # browser tests on ./out: phone and desktop, light and dark
```

The tests need Chromium once: `npx playwright install chromium`. GitHub runs the same build and tests on every pull request.

`next.config.mjs` uses `output: 'export'`, so `out/` can go on Vercel, Netlify or GitHub Pages as is.
Vercel publishes `main` to https://gab-portfolio-rho.vercel.app and builds a preview for each pull request.

## Where things live

| What | File |
|---|---|
| Projects and skills | `lib/data.ts` |
| Preview picture for shared links | `app/opengraph-image.jpg` |
| Terminal intro, cursor build, roaming cursors | `components/Intro.tsx` |
| Cover (name, photo, badges), particle headline | `components/Hero.tsx`, `ParticleMast.tsx` |
| Fixed menu | `components/Nav.tsx` |
| Scroll scene that takes StreetWrapping apart | `components/Layers.tsx` |
| Keycap skills, click sound, "Try me" cursor | `components/Skills.tsx` |
| Logo strip, 3D project stack, "Drag me" cursor | `components/Work.tsx` |
| Full-screen project page | `components/Case.tsx` |
| About (words light up on scroll) | `components/About.tsx`, `LitText.tsx` |
| Certification, certificate sheets | `components/Training.tsx`, `Sheet.tsx` |
| Shared scroll progress | `lib/scroll.ts` |
| Email, phone, resume, social links | constants at the top of `components/Contact.tsx` |
| Lanyard ID badge | `components/IdBadge.tsx` |
| Light and dark switch | `components/ThemeToggle.tsx`, boot script in `app/layout.tsx` |
| Page order | `app/page.tsx` |
| Theme tokens and effect styles | `app/globals.css` (Tailwind `@theme` at the top) |
| Photo, project pictures, logos, certificates | `public/` |
| Browser tests | `tests/site.spec.ts` |
| Past audits, render scripts, code map, packing script for the retired artifact copy | `design-research/` |

To add a project, add its pictures to `public/projects/` and an entry to `projects` in `lib/data.ts`.
