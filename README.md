# Gab portfolio (Next.js + Tailwind CSS)

Personal portfolio: web developer, designer and TESDA Computer Systems Servicing NC II technician.
Midnight (#1a2238) and cyan (#22d3ee) theme, Sora headings, Inter body text.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

`next.config.mjs` uses `output: 'export'`, so `out/` can go on Vercel, Netlify or GitHub Pages as is.
On Vercel, just import the repo: it detects Next.js.

## Where things live

| What | File |
|---|---|
| Projects, tech stacks, skills | `lib/data.ts` |
| Project illustrations (SVG) | `lib/arts.ts` |
| Terminal intro, cursor build, roaming cursors | `components/Intro.tsx` |
| Cover (name, photo, facts) | `components/Hero.tsx` |
| Keycap skills, click sound, "Try me" cursor | `components/Skills.tsx` |
| 3D project stack, "Drag me" cursor | `components/Work.tsx` |
| Full tech stack panel | `components/ProjectPanel.tsx` |
| About, Training, Contact | `components/About.tsx`, `Training.tsx`, `Contact.tsx` |
| Theme tokens and effect styles | `app/globals.css` (Tailwind `@theme` at the top) |
| Photo | `public/photo.webp` |

To add a project, add an entry to `projects` in `lib/data.ts` and, if you like, a picture in `lib/arts.ts`.
