# Graph Report - g  (2026-12-23)

## Corpus Check
- 34 files · ~17,243 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 170 nodes · 262 edges · 14 communities (12 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Skills.tsx
- ref_lib
- ref_react
- Work
- createMachine
- machine.ts
- Machine.tsx
- [slug]/page.tsx
- Contact.tsx
- data.ts
- ThemeToggle.tsx
- Hero.tsx
- site.ts
- colors.ts

## God Nodes (most connected - your core abstractions)
1. `createMachine()` - 17 edges
2. `Work()` - 14 edges
3. `Skills()` - 11 edges
4. `Cursor` - 7 edges
5. `motionOK()` - 6 edges
6. `Intro()` - 6 edges
7. `Case` - 5 edges
8. `Contact()` - 5 edges
9. `cursorsOff()` - 5 edges
10. `inView()` - 5 edges

## Surprising Connections (you probably didn't know these)
- `Work()` --calls--> `Cursor`  [EXTRACTED]
  components/Work.tsx → components/Cursor.tsx
- `Skills()` --calls--> `motionOK()`  [EXTRACTED]
  components/Skills.tsx → components/Cursor.tsx
- `Work()` --calls--> `cursorsOff()`  [EXTRACTED]
  components/Work.tsx → components/Cursor.tsx
- `Work()` --calls--> `inView()`  [EXTRACTED]
  components/Work.tsx → components/Cursor.tsx
- `Work()` --calls--> `placeOn()`  [EXTRACTED]
  components/Work.tsx → components/Cursor.tsx

## Import Cycles
- None detected.

## Communities (14 total, 2 thin omitted)

### Community 0 - "Skills.tsx"
Cohesion: 0.15
Nodes (20): Cursor, cursorsOff(), inView(), lastInput, ping(), placeOn(), crew, Intro() (+12 more)

### Community 1 - "ref_lib"
Cohesion: 0.10
Nodes (11): display, metadata, text, viewport, dynamic, dynamic, About(), chips (+3 more)

### Community 2 - "ref_react"
Cohesion: 0.09
Nodes (5): COLORS, code, parts, links, Scramble

### Community 3 - "Work"
Cohesion: 0.21
Nodes (11): Case, CaseBody(), NextInner(), noteOf(), motionOK(), Marquee(), Work(), morph() (+3 more)

### Community 4 - "createMachine"
Cohesion: 0.23
Nodes (10): createMachine(), box(), desk(), fan(), group(), mesh(), part(), ramG() (+2 more)

### Community 5 - "machine.ts"
Cohesion: 0.19
Nodes (6): shot(), Tag, V3, clamp(), glide(), ramp()

### Community 6 - "Machine.tsx"
Cohesion: 0.23
Nodes (6): ENDS, Machine(), STOPS, Sheet(), certs, Training()

### Community 7 - "[slug]/page.tsx"
Cohesion: 0.22
Nodes (6): person, dynamicParams, find(), generateMetadata(), ProjectPage(), Props

### Community 8 - "Contact.tsx"
Cohesion: 0.31
Nodes (5): Contact(), info, live, Row(), IdBadge()

### Community 9 - "data.ts"
Cohesion: 0.33
Nodes (6): nameOf(), Project, projects, skillInfo, skills, slugOf()

### Community 10 - "ThemeToggle.tsx"
Cohesion: 0.50
Nodes (3): os(), ThemeToggle(), flip()

### Community 12 - "site.ts"
Cohesion: 0.50
Nodes (3): LINKEDIN, SITE, SOCIALS

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Work()` connect `Work` to `Skills.tsx`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Should `Skills.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1452991452991453 - nodes in this community are weakly interconnected._
- **Why does `Machine()` connect `Machine.tsx` to `ref_lib`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `ref_lib` be split into smaller, more focused modules?**
  _Cohesion score 0.10144927536231885 - nodes in this community are weakly interconnected._
- **Should `ref_react` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._