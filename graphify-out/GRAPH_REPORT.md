# Graph Report - Career_Map  (2026-12-04)

## Corpus Check
- Corpus is ~4,911 words - fits in a single context window. You may not need a graph.

## Summary
- 108 nodes · 163 edges · 9 communities
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- OpenRouter Client
- TypeScript Config
- Runtime Dependencies
- Layout and Fonts
- Wizard and Results UI
- OpenRouter Client
- Wizard and Results UI
- Dev Dependencies
- NPM Scripts

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `Home()` - 13 edges
3. `ResultCards()` - 7 edges
4. `Wizard()` - 5 edges
5. `listFreeModels()` - 5 edges
6. `recommend()` - 5 edges
7. `scripts` - 5 edges
8. `react` - 5 edges
9. `ConnectScreen()` - 4 edges
10. `ThemeToggle()` - 4 edges

## Surprising Connections (you probably didn't know these)
- `Home()` --calls--> `ResultCards()`  [EXTRACTED]
  app/page.tsx → components/ResultCards.tsx
- `Home()` --calls--> `Wizard()`  [EXTRACTED]
  app/page.tsx → components/Wizard.tsx
- `Home()` --calls--> `recommend()`  [EXTRACTED]
  app/page.tsx → lib/openrouter.ts
- `find()` --calls--> `recommend()`  [EXTRACTED]
  app/page.tsx → lib/openrouter.ts
- `Home()` --calls--> `ConnectScreen()`  [EXTRACTED]
  app/page.tsx → components/ConnectScreen.tsx

## Import Cycles
- None detected.

## Communities (9 total, 0 thin omitted)

### Community 0 - "OpenRouter Client"
Cohesion: 0.18
Nodes (12): Home(), connect(), find(), Phase, ConnectScreen(), MappingLoader(), NODES, ThemeToggle() (+4 more)

### Community 1 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 2 - "Runtime Dependencies"
Cohesion: 0.12
Nodes (15): eslintConfig, dependencies, next, react, react-dom, name, private, version (+7 more)

### Community 3 - "Layout and Fonts"
Cohesion: 0.18
Nodes (7): body, display, metadata, csp, nextConfig, securityHeaders, next

### Community 4 - "Wizard and Results UI"
Cohesion: 0.33
Nodes (8): FieldInput(), Wizard(), canContinue(), DEFAULT_PAY, Field, FieldKind, Step, STEPS

### Community 5 - "OpenRouter Client"
Cohesion: 0.29
Nodes (9): Career, isFree(), normalize(), ORModel, Profile, recommend(), recommendOnce(), str() (+1 more)

### Community 6 - "Wizard and Results UI"
Cohesion: 0.48
Nodes (5): isUrl(), outlookKind(), parsePay(), pct(), ResultCards()

### Community 7 - "Dev Dependencies"
Cohesion: 0.29
Nodes (7): devDependencies, eslint, eslint-config-next, @types/node, @types/react, @types/react-dom, typescript

### Community 8 - "NPM Scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

## Knowledge Gaps
- **5 isolated node(s):** `react-dom`, `@types/node`, `@types/react`, `@types/react-dom`, `typescript`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 57 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `OpenRouter Client` to `Runtime Dependencies`, `Wizard and Results UI`?**
  _High betweenness centrality (0.339) - this node is a cross-community bridge._
- **What connects `react-dom`, `@types/node`, `@types/react` to the rest of the system?**
  _5 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `TypeScript Config` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `next` connect `Layout and Fonts` to `Runtime Dependencies`?**
  _High betweenness centrality (0.142) - this node is a cross-community bridge._
- **Should `Runtime Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Why does `devDependencies` connect `Dev Dependencies` to `Runtime Dependencies`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._