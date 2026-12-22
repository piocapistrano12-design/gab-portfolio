# Graph Report - gab-portfolio  (2026-12-22)

## Corpus Check
- 27 files · ~12,009 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 118 nodes · 179 edges · 15 communities (10 shown, 5 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- ref_lib
- ref_react
- Skills.tsx
- Work.tsx
- Contact.tsx
- layout.tsx
- Intro.tsx
- Training.tsx
- scroll.ts
- ThemeToggle.tsx
- data.ts
- Hero.tsx
- motionOK
- colors.ts

## God Nodes (most connected - your core abstractions)
1. `Work()` - 12 edges
2. `Skills()` - 11 edges
3. `Cursor` - 7 edges
4. `motionOK()` - 6 edges
5. `Intro()` - 6 edges
6. `Contact()` - 5 edges
7. `cursorsOff()` - 5 edges
8. `inView()` - 5 edges
9. `placeOn()` - 5 edges
10. `ping()` - 5 edges

## Surprising Connections (you probably didn't know these)
- `Intro()` --calls--> `Cursor`  [EXTRACTED]
  components/Intro.tsx → components/Cursor.tsx
- `Skills()` --calls--> `Cursor`  [EXTRACTED]
  components/Skills.tsx → components/Cursor.tsx
- `Skills()` --calls--> `motionOK()`  [EXTRACTED]
  components/Skills.tsx → components/Cursor.tsx
- `Work()` --calls--> `motionOK()`  [EXTRACTED]
  components/Work.tsx → components/Cursor.tsx
- `Skills()` --calls--> `cursorsOff()`  [EXTRACTED]
  components/Skills.tsx → components/Cursor.tsx

## Import Cycles
- None detected.

## Communities (15 total, 5 thin omitted)

### Community 0 - "ref_lib"
Cohesion: 0.16
Nodes (8): About(), chips, quick, steps, COLORS, code, parts, LitText()

### Community 2 - "Skills.tsx"
Cohesion: 0.23
Nodes (11): inView(), lastInput, ping(), placeOn(), clack(), count(), Group, Kit (+3 more)

### Community 3 - "Work.tsx"
Cohesion: 0.29
Nodes (6): Case, noteOf(), Cursor, cursorsOff(), Marquee(), Work()

### Community 4 - "Contact.tsx"
Cohesion: 0.27
Nodes (6): Contact(), info, live, Row(), SOCIALS, IdBadge()

### Community 5 - "layout.tsx"
Cohesion: 0.25
Nodes (4): display, metadata, text, viewport

### Community 6 - "Intro.tsx"
Cohesion: 0.32
Nodes (7): crew, Intro(), clearAll(), finishTerm(), later(), script, Step

### Community 7 - "Training.tsx"
Cohesion: 0.38
Nodes (4): Sheet(), certs, rays, Training()

### Community 8 - "scroll.ts"
Cohesion: 0.40
Nodes (3): clamp(), glide(), ramp()

### Community 9 - "ThemeToggle.tsx"
Cohesion: 0.50
Nodes (3): os(), ThemeToggle(), flip()

### Community 10 - "data.ts"
Cohesion: 0.40
Nodes (4): Project, projects, skillInfo, skills

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Work()` connect `Work.tsx` to `Skills.tsx`, `motionOK`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `ref_react` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `Intro()` connect `Intro.tsx` to `Skills.tsx`, `Work.tsx`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._