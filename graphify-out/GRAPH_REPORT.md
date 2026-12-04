# Graph Report - Career_Map  (2026-12-04)

## Corpus Check
- Corpus is ~10,478 words - fits in a single context window. You may not need a graph.

## Summary
- 129 nodes · 198 edges · 8 communities
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Wizard and Option Inputs
- Page Shell, Backgrounds and Loader
- Package and Lint Setup
- TypeScript Config
- App State and OpenRouter Client
- Theme, Layout and Security Config
- Results Cards
- Dev Dependencies

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `Home()` - 15 edges
3. `ResultCards()` - 7 edges
4. `FieldInput()` - 6 edges
5. `react` - 6 edges
6. `Wizard()` - 5 edges
7. `listFreeModels()` - 5 edges
8. `recommend()` - 5 edges
9. `scripts` - 5 edges
10. `ConnectScreen()` - 4 edges

## Surprising Connections (you probably didn't know these)
- `Home()` --calls--> `AuroraBackground()`  [EXTRACTED]
  app/page.tsx → components/AuroraBackground.tsx
- `Home()` --calls--> `ConnectScreen()`  [EXTRACTED]
  app/page.tsx → components/ConnectScreen.tsx
- `Home()` --calls--> `MappingLoader()`  [EXTRACTED]
  app/page.tsx → components/MappingLoader.tsx
- `Home()` --calls--> `Splash()`  [EXTRACTED]
  app/page.tsx → components/MountainArt.tsx
- `Home()` --calls--> `ResultCards()`  [EXTRACTED]
  app/page.tsx → components/ResultCards.tsx

## Import Cycles
- None detected.

## Communities (8 total, 0 thin omitted)

### Community 0 - "Wizard and Option Inputs"
Cohesion: 0.13
Nodes (21): ChipsInput(), ChoiceInput(), clean(), FieldInput(), fmt(), SalaryInput(), Wizard(), Profile (+13 more)

### Community 1 - "Page Shell, Backgrounds and Loader"
Cohesion: 0.14
Nodes (11): Phase, AuroraBackground(), ConnectScreen(), LETTERS, MappingLoader(), NODES, TICKS, MountainArt() (+3 more)

### Community 2 - "Package and Lint Setup"
Cohesion: 0.10
Nodes (20): eslintConfig, dependencies, next, react, react-dom, name, private, scripts (+12 more)

### Community 3 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 4 - "App State and OpenRouter Client"
Cohesion: 0.24
Nodes (13): Home(), connect(), find(), checkKey(), isFree(), listFreeModels(), normalize(), ORModel (+5 more)

### Community 5 - "Theme, Layout and Security Config"
Cohesion: 0.18
Nodes (7): body, display, metadata, csp, nextConfig, securityHeaders, next

### Community 6 - "Results Cards"
Cohesion: 0.39
Nodes (6): isUrl(), outlookKind(), parsePay(), ResultCards(), scaleFor(), Career

### Community 7 - "Dev Dependencies"
Cohesion: 0.29
Nodes (7): devDependencies, eslint, eslint-config-next, @types/node, @types/react, @types/react-dom, typescript

## Knowledge Gaps
- **5 isolated node(s):** `react-dom`, `@types/node`, `@types/react`, `@types/react-dom`, `typescript`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 68 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Page Shell, Backgrounds and Loader` to `Wizard and Option Inputs`, `Package and Lint Setup`?**
  _High betweenness centrality (0.343) - this node is a cross-community bridge._
- **What connects `react-dom`, `@types/node`, `@types/react` to the rest of the system?**
  _5 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Wizard and Option Inputs` be split into smaller, more focused modules?**
  _Cohesion score 0.13043478260869565 - nodes in this community are weakly interconnected._
- **Why does `next` connect `Theme, Layout and Security Config` to `Package and Lint Setup`?**
  _High betweenness centrality (0.125) - this node is a cross-community bridge._
- **Should `Page Shell, Backgrounds and Loader` be split into smaller, more focused modules?**
  _Cohesion score 0.1422924901185771 - nodes in this community are weakly interconnected._
- **Why does `devDependencies` connect `Dev Dependencies` to `Package and Lint Setup`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **Should `Package and Lint Setup` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._