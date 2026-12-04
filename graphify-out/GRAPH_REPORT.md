# Graph Report - Career_Map  (2026-12-04)

## Corpus Check
- Corpus is ~2,295 words - fits in a single context window. You may not need a graph.

## Summary
- 71 nodes · 80 edges · 8 communities (7 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- TypeScript Config
- Career Search UI and OpenRouter Client
- Package and Lint Setup
- Layout and Next Config
- Dev Dependencies
- NPM Scripts
- Runtime Dependencies
- tsconfig Includes

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `Home()` - 5 edges
3. `listFreeModels()` - 5 edges
4. `recommend()` - 5 edges
5. `scripts` - 5 edges
6. `next` - 3 edges
7. `connect()` - 2 edges
8. `go()` - 2 edges
9. `Profile` - 2 edges
10. `Career` - 2 edges

## Surprising Connections (you probably didn't know these)
- `connect()` --calls--> `listFreeModels()`  [EXTRACTED]
  app/page.tsx → lib/openrouter.ts
- `go()` --calls--> `recommend()`  [EXTRACTED]
  app/page.tsx → lib/openrouter.ts
- `Home()` --calls--> `listFreeModels()`  [EXTRACTED]
  app/page.tsx → lib/openrouter.ts
- `Home()` --calls--> `recommend()`  [EXTRACTED]
  app/page.tsx → lib/openrouter.ts

## Import Cycles
- None detected.

## Communities (8 total, 1 thin omitted)

### Community 0 - "TypeScript Config"
Cohesion: 0.12
Nodes (16): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+8 more)

### Community 1 - "Career Search UI and OpenRouter Client"
Cohesion: 0.25
Nodes (11): Home(), connect(), go(), Career, isFree(), listFreeModels(), ORModel, Profile (+3 more)

### Community 2 - "Package and Lint Setup"
Cohesion: 0.17
Nodes (11): eslintConfig, name, private, version, eslint, eslint-config-next, react-dom, @types/node (+3 more)

### Community 3 - "Layout and Next Config"
Cohesion: 0.22
Nodes (5): geistMono, geistSans, metadata, nextConfig, next

### Community 4 - "Dev Dependencies"
Cohesion: 0.29
Nodes (7): devDependencies, eslint, eslint-config-next, @types/node, @types/react, @types/react-dom, typescript

### Community 5 - "NPM Scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

### Community 6 - "Runtime Dependencies"
Cohesion: 0.50
Nodes (4): dependencies, next, react, react-dom

## Knowledge Gaps
- **5 isolated node(s):** `react-dom`, `@types/node`, `@types/react`, `@types/react-dom`, `typescript`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 47 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Career Search UI and OpenRouter Client` to `Package and Lint Setup`?**
  _High betweenness centrality (0.205) - this node is a cross-community bridge._
- **What connects `react-dom`, `@types/node`, `@types/react` to the rest of the system?**
  _5 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `TypeScript Config` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Why does `next` connect `Layout and Next Config` to `Package and Lint Setup`?**
  _High betweenness centrality (0.147) - this node is a cross-community bridge._
- **Why does `devDependencies` connect `Dev Dependencies` to `Package and Lint Setup`?**
  _High betweenness centrality (0.118) - this node is a cross-community bridge._