# Graph Report - gsrc  (2026-12-12)

## Corpus Check
- 20 files · ~11,802 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 91 nodes · 127 edges · 11 communities (9 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Skills.tsx
- ref_lib
- ref_react
- layout.tsx
- Intro.tsx
- arts.ts
- Contact.tsx
- About.tsx
- data.ts
- colors.ts

## God Nodes (most connected - your core abstractions)
1. `Skills()` - 9 edges
2. `Work()` - 8 edges
3. `Cursor` - 7 edges
4. `Intro()` - 6 edges
5. `motionOK()` - 5 edges
6. `inView()` - 5 edges
7. `placeOn()` - 5 edges
8. `ping()` - 5 edges
9. `Contact()` - 3 edges
10. `lastInput` - 3 edges

## Surprising Connections (you probably didn't know these)
- `Intro()` --calls--> `Cursor`  [EXTRACTED]
  components/Intro.tsx → components/Cursor.tsx
- `Intro()` --calls--> `ping()`  [EXTRACTED]
  components/Intro.tsx → components/Cursor.tsx
- `Skills()` --calls--> `Cursor`  [EXTRACTED]
  components/Skills.tsx → components/Cursor.tsx
- `Work()` --calls--> `Cursor`  [EXTRACTED]
  components/Work.tsx → components/Cursor.tsx
- `Skills()` --calls--> `motionOK()`  [EXTRACTED]
  components/Skills.tsx → components/Cursor.tsx

## Import Cycles
- None detected.

## Communities (11 total, 2 thin omitted)

### Community 0 - "Skills.tsx"
Cohesion: 0.20
Nodes (16): Cursor, inView(), lastInput, motionOK(), ping(), placeOn(), clack(), count() (+8 more)

### Community 1 - "ref_lib"
Cohesion: 0.18
Nodes (6): COLORS, Hero(), links, ParticleMast(), certs, rays

### Community 2 - "ref_react"
Cohesion: 0.20
Nodes (3): Brief(), Line(), lines

### Community 3 - "layout.tsx"
Cohesion: 0.25
Nodes (4): display, metadata, text, viewport

### Community 4 - "Intro.tsx"
Cohesion: 0.32
Nodes (7): crew, Intro(), clearAll(), finishTerm(), later(), script, Step

### Community 5 - "arts.ts"
Cohesion: 0.25
Nodes (6): arts, B, D, L, O, W

### Community 6 - "Contact.tsx"
Cohesion: 0.40
Nodes (4): Contact(), info, repos, Row()

### Community 7 - "About.tsx"
Cohesion: 0.40
Nodes (3): chips, quick, steps

### Community 8 - "data.ts"
Cohesion: 0.40
Nodes (4): Project, projects, skillInfo, skills

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Intro()` connect `Intro.tsx` to `Skills.tsx`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Why does `Cursor` connect `Skills.tsx` to `Intro.tsx`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._