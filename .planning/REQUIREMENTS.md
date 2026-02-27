# Requirements: NexusAI Investor Pitch Video

**Defined:** 2026-02-28
**Core Value:** A visually striking, programmatic 3D pitch deck rendered deterministically at 30fps with Remotion and R3F.

## v1 Requirements

### Core Architecture

- [x] **ARCH-01**: Implement two-layer architecture (`<ThreeCanvas>` for 3D, DOM layer for text)
- [x] **ARCH-02**: Establish global design tokens (Colors, Spacing) and typography (Sora, IBM Plex Mono, Inter)
- [ ] **ARCH-03**: Create base `TransitionOverlay` for scene-to-scene transitions

### Shared Utilities

- [ ] **UTIL-01**: Implement deterministic R3F hooks (e.g., `useSpring`, `useProgress`, `osc`) using `useCurrentFrame`
- [ ] **UTIL-02**: Implement 2D UI components (AccentBar, Chip, StatCard, TierCard)
- [x] **UTIL-03**: Set up strict `delayRender` and `continueRender` mechanics for asset loading

### Scene Implementation

- [x] **SCN-01**: Build Scene 01 (Cover) with Particle Nebula and Torus Knot
- [x] **SCN-02**: Build Scene 02 (Tagline) with 3D Text Geometry
- [ ] **SCN-03**: Build Scene 03 (The Problem) with Fragmented Shards and Fog
- [ ] **SCN-04**: Build Scene 04 (Our Solution) with Orbiting Crystalline Icosahedra
- [ ] **SCN-05**: Build Scene 05 (Market Opportunity) with Extruded 3D Bar Chart
- [ ] **SCN-06**: Build Scene 06 (Product Tiers) with Floating Plane Cards
- [ ] **SCN-07**: Build Scene 07 (Model Catalog) with Two Glowing Spheres
- [ ] **SCN-08**: Build Scene 08 (Tech Architecture) with Data-Flow Particles
- [ ] **SCN-09**: Build Scene 09 (Competitive Landscape) with Node-Graph Network
- [ ] **SCN-10**: Build Scene 10 (Business Model) with Extruded Donut Segments
- [ ] **SCN-11**: Build Scene 11 (Legal Strategy) with Glowing Tube Timeline
- [ ] **SCN-12**: Build Scene 12 (Future Roadmap) with Three Portal Rings
- [ ] **SCN-13**: Build Scene 13 (The Ask) with Ascending Crystal and Particle Burst
- [ ] **SCN-14**: Build Scene 14 (Outro) with Full Nebula and Logo Reformation

## v2 Requirements

### Dynamic Data

- **DYN-01**: Zod schemas for dynamic video payload injection

## Out of Scope

| Feature                 | Reason                                    |
| ----------------------- | ----------------------------------------- |
| Audio & Voiceover       | Not included in the current specification |
| Real-time interactivity | Project is an exported video format       |

## Traceability

| Requirement | Phase   | Status   |
| ----------- | ------- | -------- |
| ARCH-01     | Phase 1 | Complete |
| ARCH-02     | Phase 1 | Complete |
| ARCH-03     | Phase 1 | Pending  |
| UTIL-01     | Phase 1 | Pending  |
| UTIL-02     | Phase 1 | Pending  |
| UTIL-03     | Phase 1 | Complete |
| SCN-01      | Phase 2 | Complete |
| SCN-02      | Phase 2 | Complete |
| SCN-03      | Phase 2 | Pending  |
| SCN-04      | Phase 2 | Pending  |
| SCN-05      | Phase 3 | Pending  |
| SCN-06      | Phase 3 | Pending  |
| SCN-07      | Phase 3 | Pending  |
| SCN-08      | Phase 3 | Pending  |
| SCN-09      | Phase 4 | Pending  |
| SCN-10      | Phase 4 | Pending  |
| SCN-11      | Phase 4 | Pending  |
| SCN-12      | Phase 4 | Pending  |
| SCN-13      | Phase 4 | Pending  |
| SCN-14      | Phase 4 | Pending  |

**Coverage:**

- v1 requirements: 20 total
- Mapped to phases: 20
- Unmapped: 0 ✓

---

_Requirements defined: 2026-02-28_
_Last updated: 2026-02-28 after initial definition_
