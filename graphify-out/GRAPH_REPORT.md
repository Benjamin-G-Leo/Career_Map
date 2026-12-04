# Graph Report - Career_Map  (2026-12-04)

## Corpus Check
- Corpus is ~10,756 words - fits in a single context window. You may not need a graph.

## Summary
- 130 nodes · 200 edges · 7 communities
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Package, Dependencies and Lint Setup
- Wizard and Option Inputs
- App State and OpenRouter Client
- Page Shell, Backgrounds and Loader
- TypeScript Config
- Theme, Layout and Security Config
- Results Cards

## God Nodes (most connected - your core abstractions)
1. `Home()` - 16 edges
2. `compilerOptions` - 16 edges
3. `ResultCards()` - 7 edges
4. `react` - 7 edges
5. `FieldInput()` - 6 edges
6. `Wizard()` - 5 edges
7. `listFreeModels()` - 5 edges
8. `recommend()` - 5 edges
9. `scripts` - 5 edges
10. `ConnectScreen()` - 4 edges

## Surprising Connections (you probably didn't know these)
- `Home()` --calls--> `ConnectScreen()`  [EXTRACTED]
  app/page.tsx → components/ConnectScreen.tsx
- `Home()` --calls--> `MappingLoader()`  [EXTRACTED]
  app/page.tsx → components/MappingLoader.tsx
- `Home()` --calls--> `Splash()`  [EXTRACTED]
  app/page.tsx → components/MountainArt.tsx
- `Home()` --calls--> `ResultCards()`  [EXTRACTED]
  app/page.tsx → components/ResultCards.tsx
- `Home()` --calls--> `ThemeToggle()`  [EXTRACTED]
  app/page.tsx → components/ThemeToggle.tsx

## Import Cycles
- None detected.

## Communities (7 total, 0 thin omitted)

### Community 0 - "Package, Dependencies and Lint Setup"
Cohesion: 0.07
Nodes (27): eslintConfig, dependencies, next, react, react-dom, devDependencies, eslint, eslint-config-next (+19 more)

### Community 1 - "Wizard and Option Inputs"
Cohesion: 0.14
Nodes (20): ChipsInput(), ChoiceInput(), clean(), FieldInput(), fmt(), SalaryInput(), Wizard(), ABOUT_ME (+12 more)

### Community 2 - "App State and OpenRouter Client"
Cohesion: 0.15
Nodes (16): Home(), connect(), find(), AuroraBackground(), Career, checkKey(), isFree(), listFreeModels() (+8 more)

### Community 3 - "Page Shell, Backgrounds and Loader"
Cohesion: 0.17
Nodes (10): Phase, ConnectScreen(), LETTERS, MappingLoader(), NODES, TICKS, MountainArt(), Splash() (+2 more)

### Community 4 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 5 - "Theme, Layout and Security Config"
Cohesion: 0.18
Nodes (7): body, display, metadata, csp, nextConfig, securityHeaders, next

### Community 6 - "Results Cards"
Cohesion: 0.48
Nodes (5): isUrl(), outlookKind(), parsePay(), ResultCards(), scaleFor()

## Knowledge Gaps
- **5 isolated node(s):** `react-dom`, `@types/node`, `@types/react`, `@types/react-dom`, `typescript`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 69 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Page Shell, Backgrounds and Loader` to `Package, Dependencies and Lint Setup`, `Wizard and Option Inputs`?**
  _High betweenness centrality (0.345) - this node is a cross-community bridge._
- **What connects `react-dom`, `@types/node`, `@types/react` to the rest of the system?**
  _5 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Package, Dependencies and Lint Setup` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._
- **Why does `next` connect `Theme, Layout and Security Config` to `Package, Dependencies and Lint Setup`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **Should `Wizard and Option Inputs` be split into smaller, more focused modules?**
  _Cohesion score 0.1383399209486166 - nodes in this community are weakly interconnected._
- **Should `App State and OpenRouter Client` be split into smaller, more focused modules?**
  _Cohesion score 0.14761904761904762 - nodes in this community are weakly interconnected._
- **Should `TypeScript Config` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._