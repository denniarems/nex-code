# Project Roadmap

**Project**: NexusAI Investor Pitch Video
**Core Value**: A visually striking, programmatic 3D pitch deck rendered deterministically at 30fps with Remotion and R3F.

## Phases

- [x] **Phase 1: Foundation & Shared Architecture** (2026-02-28) - Establish the deterministic two-layer video environment and shared assets.
- [ ] **Phase 2: Introduction & Problem Framing** - Render the initial scenes that capture attention and frame the problem.
- [ ] **Phase 3: Market, Product & Architecture** - Render the core business and technical explanation scenes.
- [ ] **Phase 4: Business, Strategy & Conclusion** - Render the final scenes concluding the pitch deck and the full timeline.

## Phase Details

### Phase 1: Foundation & Shared Architecture

**Goal**: Establish the deterministic two-layer video environment and shared assets.
**Depends on**: None
**Requirements**: ARCH-01, ARCH-02, ARCH-03, UTIL-01, UTIL-02, UTIL-03
**Success Criteria**:

1. Developer can start the Remotion studio and see a split 3D/2D layer setup without errors.
2. Shared UI components (AccentBar, Chip, StatCard, TierCard) render correctly in isolation with brand typography.
3. 3D animations progress deterministically when scrubbing the Remotion timeline, driven by `useCurrentFrame`.
4. Heavy 3D assets load reliably without premature frame capture via `delayRender`.
   **Plans**: TBD

### Phase 2: Introduction & Problem Framing

**Goal**: Render the initial scenes that capture attention and frame the problem.
**Depends on**: Phase 1
**Requirements**: SCN-01, SCN-02, SCN-03, SCN-04
**Success Criteria**:

1. User watching the video sees the introductory scenes (1-4) flow sequentially.
2. Visual transitions smoothly connect the Cover, Tagline, Problem, and Solution scenes using the TransitionOverlay.
3. 3D geometry (torus knot, shards, icosahedra) renders seamlessly without flickering or non-deterministic motion.
   **Plans**:

- [x] 02-01: Implement 3D backgrounds for Scenes 1 & 2. (2026-02-27)
- [x] 02-02: Implement 3D backgrounds for Scenes 3 & 4. (2026-02-27)
- [x] 02-03: Assemble Scenes 1-4 and orchestrate within MainComposition. (2026-02-27)

### Phase 3: Market, Product & Architecture

**Goal**: Render the core business and technical explanation scenes.
**Depends on**: Phase 2
**Requirements**: SCN-05, SCN-06, SCN-07, SCN-08
**Success Criteria**:

1. User watching the video sees the core business scenes (5-8) flow sequentially.
2. Market charts, product tiers, and tech architecture 3D elements render with accurate representation.
3. Text overlays for these scenes are crisp and perfectly synchronized with the underlying 3D backgrounds.
   **Plans**:

- [x] 03-01: Implement Scene05 Market Opportunity with 3D bar chart. (2026-02-27)
- [x] 03-02: Implement Scene06 Pricing Tiers with glassmorphism cards. (2026-02-27)
- [x] 03-03: Implement Scene07 Model Catalog with glowing spheres. (2026-02-27)
- [x] 03-04: Implement Scene08 Architecture Diagram. (2026-02-27)
- [x] 03-05: Assemble Scenes 5-8 and orchestrate within MainComposition. (2026-02-27)

### Phase 4: Business, Strategy & Conclusion

**Goal**: Render the final scenes concluding the pitch deck and the full timeline.
**Depends on**: Phase 3
**Requirements**: SCN-09, SCN-10, SCN-11, SCN-12, SCN-13, SCN-14
**Success Criteria**:

1. User watching the video sees the final scenes (9-14) flow sequentially from strategy to the outro.
2. The full 4.5-minute video can be seamlessly exported via Remotion without missing assets or dropped frames.
3. The video concludes with the final ask and outro nebula animations correctly timed.
   **Plans**: TBD

## Progress

| Phase                               | Plans Complete | Status      | Completed  |
| ----------------------------------- | -------------- | ----------- | ---------- |
| 1. Foundation & Shared Architecture | 4/4            | Complete    | 2026-02-27 |
| 2. Introduction & Problem Framing   | 3/3            | Complete    | 2026-02-27 |
| 3. Market, Product & Architecture   | 5/5            | Complete    | 2026-02-27 |
| 4. Business, Strategy & Conclusion  | 0/0            | Not started | -          |
