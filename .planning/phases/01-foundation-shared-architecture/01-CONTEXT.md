# Phase 1: Foundation & Shared Architecture - Context

**Gathered:** 2026-02-28
**Status:** Ready for planning

<domain>
## Phase Boundary

Establish the deterministic two-layer video environment and shared assets. This includes configuring Remotion with React Three Fiber (`<ThreeCanvas>`), setting up global tokens, base 2D components, and deterministic 3D utilities for use in later scenes.

</domain>

<decisions>
## Implementation Decisions

### Project Structure & Layering
- The video utilizes a strict two-layer approach: `<ThreeCanvas>` handles the 3D WebGL background, and an overlaying absolute DOM layer renders the typography and HTML cards.
- Design tokens from the specification (`C` object and fonts) will be statically exported in `src/tokens.ts` and `src/fonts.ts`.

### Determinism & Animation
- All animations must rely entirely on `useCurrentFrame()` and `useVideoConfig()`. `useFrame()` from standard R3F is strictly forbidden.
- We will construct reusable utility hooks (e.g., `useSpring`, `useProgress`, `osc`) to compute values safely relative to the video frame index.

### Asset Pipeline
- Heavy textures, models, and fonts must be wrapped with `delayRender()` and `continueRender()` semantics so the video does not export blank/popping frames.

### Claude's Discretion
- Code file layout and folder scaffolding within the limits of standard Remotion boilerplate.
- The exact configuration parameters passed to Tailwind CSS (so long as the design specs are met).

</decisions>

<specifics>
## Specific Ideas

- The Remotion Root component must correctly instantiate a top-level `<Composition>` matching the pitch's required width (1920), height (1080), framerate (30), and total duration.

</specifics>

<deferred>
## Deferred Ideas

- Individual complex scene rendering (e.g. shards, spheres, timelines) are explicitly deferred to Phases 2-4.
- Zod schema for dynamic text overrides.

</deferred>

---

*Phase: 01-foundation-shared-architecture*
*Context gathered: 2026-02-28*