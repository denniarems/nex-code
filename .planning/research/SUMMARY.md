# Project Research Summary

**Project:** nex-code
**Domain:** Programmatic 3D Video Generation
**Researched:** 2025-03-01
**Confidence:** HIGH

## Executive Summary

This product is a programmatic 3D video generation system built with Remotion and React Three Fiber (R3F). Experts in this domain construct these systems by strictly adhering to deterministic rendering principles, where every animation frame is perfectly synchronized with a specific index, ignoring real-time browser clocks entirely. 

The recommended approach relies on a "Two-Layer Architecture": a crisp, resolution-independent 2D DOM layer (HTML/Tailwind) placed directly on top of a 3D WebGL background (`<ThreeCanvas>`). This ensures UI and typography remain legible and easy to dynamically update, while offloading complex visuals to Three.js without the anti-aliasing issues of 3D text. All motion and state changes must be pure mathematical functions of the `useCurrentFrame()` hook.

The primary risk in this architecture is the "Determinism Trap"—using standard R3F patterns like `useFrame` deltas or `Math.random()`, which cause non-deterministic rendering, flickering, and broken exports. This is mitigated by strictly enforcing Remotion's frame-driven hooks and seeded randomness utilities. Another major risk is "Premature Frame Capture" where 3D assets pop in late; this is solved by heavy use of Remotion's `delayRender()` API to pause headless rendering until the GPU is ready.

## Key Findings

### Recommended Stack

The stack relies on bleeding-edge stable versions of React and Three.js bridged by Remotion's specialized tools.

**Core technologies:**
- **Remotion (4.0.429+):** Video rendering & timeline engine — The industry standard for deterministic, frame-by-frame programmatic video generation in React.
- **@react-three/fiber (9.2.0+):** React reconciler for Three.js — Declaratively build 3D scenes using React components.
- **Three.js (0.178.0+):** Core WebGL 3D engine — The underlying rendering engine that powers R3F.
- **@remotion/three (4.0.429+):** Remotion to Three.js bridge — Absolutely essential for synchronizing the WebGL render loop with Remotion's frame extraction.

### Expected Features

**Must have (table stakes):**
- Deterministic Frame Rendering — Core requirement for Remotion; animations must look identical on every render.
- Two-Layer Composition (DOM + R3F) — Uses HTML/CSS for typography/UI overlays and an R3F `<ThreeCanvas>` for the 3D background.
- Asset Preloading — Heavy use of preloaders to prevent popping models or missing textures.
- Dynamic Data Injection — Passing JSON props to drive both 2D text and 3D scenes dynamically.

**Should have (competitive):**
- Zod-Powered Visual Editing — Exposes composition props via schemas for non-technical users in Remotion Studio.
- Data-Driven 3D Geometry — Converts abstract data into procedural 3D elements.

**Defer (v2+):**
- Deployable Studio Editor — Defer until there is a need for external client self-service.
- Programmatic Pre-computation — Defer until external API integration is strictly required.

### Architecture Approach

The architecture separates the video into distinct, relative-timed scenes managed by a root orchestrator.

**Major components:**
1. **Root Composition** — Defines overall video parameters (FPS, dimensions, duration) and orchestrates the timeline via `<Series>`.
2. **Foreground Layer (2D DOM)** — Renders crisp text, UI elements, and layout using standard React/HTML components.
3. **Background Layer (3D R3F)** — Renders high-performance 3D visuals using `@remotion/three`'s `<ThreeCanvas>`.

### Critical Pitfalls

1. **The "Determinism" Trap** — Avoid time-based or delta-based animations in `useFrame`. Drive all animations purely using Remotion's `useCurrentFrame()`.
2. **Invalid Component Nesting** — Placing Remotion's `<Sequence>` inside a `<ThreeCanvas>` crashes the app. Always pass the `layout="none"` prop to `<Sequence>` or `<Series>` when using them inside the 3D layer.
3. **Premature Frame Capture** — Renders drop frames or models pop in late. Implement Remotion's `delayRender()` and `continueRender()` to pause the rendering process until all Three.js assets are loaded.

## Implications for Roadmap

Based on research, suggested phase structure:

### Phase 1: Core Architecture & Setup
**Rationale:** The fundamental two-layer structure and Remotion configuration must be validated before visual work begins.
**Delivers:** Root composition, Remotion Studio configuration, global design tokens, and the base Two-Layer scene wrapper.
**Uses:** Remotion, React 19, R3F, Tailwind-v4.
**Avoids:** Invalid Component Nesting (establishes standard layouts).

### Phase 2: Deterministic Animation & Asset Pipeline
**Rationale:** Shared hooks and loaders are prerequisites for building consistent scenes.
**Delivers:** Custom `useCurrentFrame` math hooks, seeded random utilities, and a global asset preloading wrapper (`delayRender` implementation).
**Addresses:** Deterministic Frame Rendering, Asset Preloading.
**Avoids:** The "Determinism Trap", Premature Frame Capture.

### Phase 3: Scene Implementation
**Rationale:** Can be parallelized once the core architecture and utilities are verified.
**Delivers:** Individual scenes (e.g., Cover, Tagline) utilizing both 3D backgrounds and 2D HTML typography overlays.
**Implements:** Foreground and Background Scene Components.

### Phase 4: Timeline Orchestration & Data Injection
**Rationale:** Connects the isolated scenes together and enables dynamic content generation.
**Delivers:** Final timeline assembly using `<Series>`, Zod schema definitions for video props, and dynamic data injection into the Root composition.
**Addresses:** Dynamic Data Injection, Zod-Powered Visual Editing.

### Phase Ordering Rationale

- **Dependencies:** The rigid determinism requirements of headless rendering mean utilities (math hooks, asset loaders) MUST precede scene development.
- **Architecture:** Grouping scenes into an isolated implementation phase ensures they can be tested independently of the master timeline.
- **Pitfalls:** Front-loading the asset pipeline directly mitigates the most common Remotion bugs (black screens and popping assets).

### Research Flags

Phases likely needing deeper research during planning:
- **Phase 4:** Dynamic Data Injection may require research into the exact JSON schema and business logic mapping needed for this specific video payload.

Phases with standard patterns (skip research-phase):
- **Phases 1-3:** Rely entirely on well-documented, established patterns for Remotion + R3F.

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | Validated against official Remotion v4 documentation and standard React 19 / R3F constraints. |
| Features | HIGH | Clear MVP boundary established for headless programmatic video. |
| Architecture | HIGH | The Two-Layer Pattern is the definitive solution for crisp typography in WebGL. |
| Pitfalls | HIGH | Headless rendering failure modes are well-documented and predictable. |

**Overall confidence:** HIGH

### Gaps to Address

- **Dynamic Payload Structure:** The specific structure of the dynamic data (JSON schema) injected into the video needs to be defined based on the target business requirements.
- **Scene Inventory:** The exact list of scenes to be implemented in Phase 3 needs to be detailed in the requirements phase.

## Sources

### Primary (HIGH confidence)
- Official Remotion Docs (remotion.dev) — `@remotion/three` best practices, `ThreeCanvas`, `delayRender`, and declarative animation patterns.
- Project `package.json` — Current validated working versions of React 19, R3F 9, and Remotion 4.
- React Three Fiber (`@react-three/fiber`) — Performance guidelines for headless environments.

### Secondary (MEDIUM confidence)
- Community Web Search (Reddit/Medium) — Verification of standard R3F 2025 stack recommendations including `@react-three/drei` and separation of 2D/3D layers.

---
*Research completed: 2025-03-01*
*Ready for roadmap: yes*