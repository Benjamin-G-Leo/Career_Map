# Graph Report - Career_Map  (2026-12-04)

## Corpus Check
- Corpus is ~5,518 words - fits in a single context window. You may not need a graph.

## Summary
- 113 nodes · 174 edges · 8 communities
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- NPM Scripts
- TypeScript Config
- Wizard and Results UI
- OpenRouter Client
- App Shell and Loader
- Layout and Fonts
- Wizard and Results UI
- Dev Dependencies

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `Home()` - 13 edges
3. `ResultCards()` - 7 edges
4. `FieldInput()` - 6 edges
5. `react` - 6 edges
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
- `Home()` --calls--> `ResultCards()`  [EXTRACTED]
  app/page.tsx → components/ResultCards.tsx
- `Home()` --calls--> `ThemeToggle()`  [EXTRACTED]
  app/page.tsx → components/ThemeToggle.tsx
- `Home()` --calls--> `Wizard()`  [EXTRACTED]
  app/page.tsx → components/Wizard.tsx

## Import Cycles
- None detected.

## Communities (8 total, 0 thin omitted)

### Community 0 - "NPM Scripts"
Cohesion: 0.10
Nodes (20): eslintConfig, dependencies, next, react, react-dom, name, private, scripts (+12 more)

### Community 1 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 2 - "Wizard and Results UI"
Cohesion: 0.21
Nodes (14): ChipsInput(), ChoiceInput(), clean(), FieldInput(), fmt(), SalaryInput(), Wizard(), Profile (+6 more)

### Community 3 - "OpenRouter Client"
Cohesion: 0.24
Nodes (13): Home(), connect(), find(), checkKey(), isFree(), listFreeModels(), normalize(), ORModel (+5 more)

### Community 4 - "App Shell and Loader"
Cohesion: 0.23
Nodes (6): Phase, ConnectScreen(), MappingLoader(), NODES, ThemeToggle(), react

### Community 5 - "Layout and Fonts"
Cohesion: 0.18
Nodes (7): body, display, metadata, csp, nextConfig, securityHeaders, next

### Community 6 - "Wizard and Results UI"
Cohesion: 0.39
Nodes (6): isUrl(), outlookKind(), parsePay(), ResultCards(), scaleFor(), Career

### Community 7 - "Dev Dependencies"
Cohesion: 0.29
Nodes (7): devDependencies, eslint, eslint-config-next, @types/node, @types/react, @types/react-dom, typescript

## Knowledge Gaps
- **5 isolated node(s):** `react-dom`, `@types/node`, `@types/react`, `@types/react-dom`, `typescript`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 57 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `App Shell and Loader` to `NPM Scripts`, `Wizard and Results UI`?**
  _High betweenness centrality (0.345) - this node is a cross-community bridge._
- **What connects `react-dom`, `@types/node`, `@types/react` to the rest of the system?**
  _5 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `NPM Scripts` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Why does `next` connect `Layout and Fonts` to `NPM Scripts`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **Should `TypeScript Config` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `devDependencies` connect `Dev Dependencies` to `NPM Scripts`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._