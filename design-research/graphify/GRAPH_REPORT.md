# Graph Report - gsrc  (2026-12-22)

## Corpus Check
- 22 files · ~10,241 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 101 nodes · 148 edges · 11 communities (9 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Skills.tsx
- ref_react
- ref_lib
- Contact.tsx
- Intro.tsx
- layout.tsx
- Hero.tsx
- ThemeToggle.tsx
- data.ts
- colors.ts

## God Nodes (most connected - your core abstractions)
1. `Skills()` - 11 edges
2. `Work()` - 9 edges
3. `Cursor` - 7 edges
4. `IdBadge()` - 6 edges
5. `Intro()` - 6 edges
6. `motionOK()` - 5 edges
7. `cursorsOff()` - 5 edges
8. `inView()` - 5 edges
9. `placeOn()` - 5 edges
10. `ping()` - 5 edges

## Surprising Connections (you probably didn't know these)
- `Intro()` --calls--> `Cursor`  [EXTRACTED]
  components/Intro.tsx → components/Cursor.tsx
- `Skills()` --calls--> `ping()`  [EXTRACTED]
  components/Skills.tsx → components/Cursor.tsx
- `Contact()` --calls--> `IdBadge()`  [EXTRACTED]
  components/Contact.tsx → components/IdBadge.tsx
- `Skills()` --calls--> `Cursor`  [EXTRACTED]
  components/Skills.tsx → components/Cursor.tsx
- `Work()` --calls--> `Cursor`  [EXTRACTED]
  components/Work.tsx → components/Cursor.tsx

## Import Cycles
- None detected.

## Communities (11 total, 2 thin omitted)

### Community 0 - "Skills.tsx"
Cohesion: 0.19
Nodes (16): Cursor, cursorsOff(), inView(), lastInput, motionOK(), placeOn(), clack(), count() (+8 more)

### Community 1 - "ref_react"
Cohesion: 0.13
Nodes (4): Brief(), Line(), lines, Scramble

### Community 2 - "ref_lib"
Cohesion: 0.15
Nodes (6): chips, quick, steps, COLORS, certs, rays

### Community 3 - "Contact.tsx"
Cohesion: 0.21
Nodes (6): Contact(), info, live, Row(), SOCIALS, IdBadge()

### Community 4 - "Intro.tsx"
Cohesion: 0.31
Nodes (8): ping(), crew, Intro(), clearAll(), finishTerm(), later(), script, Step

### Community 5 - "layout.tsx"
Cohesion: 0.25
Nodes (4): display, metadata, text, viewport

### Community 6 - "Hero.tsx"
Cohesion: 0.60
Nodes (3): Hero(), links, ParticleMast()

### Community 7 - "ThemeToggle.tsx"
Cohesion: 0.50
Nodes (3): os(), ThemeToggle(), flip()

### Community 8 - "data.ts"
Cohesion: 0.40
Nodes (4): Project, projects, skillInfo, skills

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Intro()` connect `Intro.tsx` to `Skills.tsx`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Should `ref_react` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._