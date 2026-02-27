# NexusAI Investor Pitch Video

## What This Is

A programmatic 4.5-minute investor pitch video for "NexusAI", built using Remotion and React Three Fiber (R3F). The video features 14 distinct scenes that combine deterministic 3D backgrounds (WebGL/three.js) with 2D HTML/CSS overlays for typography and UI elements, rendered at 1080p 30fps.

## Core Value

A visually striking, fully deterministic programmatic 3D pitch deck that perfectly synchronizes 3D spatial animations with 2D narrative elements to deliver a high-impact investor presentation.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Implement global design tokens and typography (Sora, IBM Plex Mono, Inter)
- [ ] Set up the Remotion + R3F Root Composition structure
- [ ] Build shared 2D components (AccentBar, Chip, StatCard, TierCard, etc.)
- [ ] Build shared 3D utilities for deterministic animations
- [ ] Implement Scene 01: Cover (Particle Nebula + Torus Knot)
- [ ] Implement Scene 02: Tagline (3D Text Geometry + Depth)
- [ ] Implement Scene 03: The Problem (Fragmented Shards + Fog)
- [ ] Implement Scene 04: Solution (Orbiting Crystalline Icosahedra)
- [ ] Implement Scene 05: Market Opportunity (Extruded 3D Bar Chart)
- [ ] Implement Scene 06: Product Tiers (Floating Plane Cards)
- [ ] Implement Scene 07: Model Catalog (Two Glowing Spheres with Orbits)
- [ ] Implement Scene 08: Tech Architecture (Data-Flow Particles Through Layers)
- [ ] Implement Scene 09: Competitive Landscape (Node-Graph Network)
- [ ] Implement Scene 10: Business Model (Extruded Donut Segments)
- [ ] Implement Scene 11: Legal Strategy (Glowing Tube Timeline)
- [ ] Implement Scene 12: Future Roadmap (Three Portal Rings)
- [ ] Implement Scene 13: The Ask (Ascending Crystal + Particle Burst)
- [ ] Implement Scene 14: Outro (Full Nebula with Particle Reformation)
- [ ] Implement global TransitionOverlay for scene transitions

### Out of Scope

- Audio track and voiceover (Not specified in current design document)
- Real-time interaction (Video is pre-rendered deterministically)
- Randomness (All particle effects and movements must be seeded/frame-driven for Remotion)

## Context

The project uses a two-layer structure for every scene: an R3F Canvas for 3D backgrounds and a DOM layer for text/cards. All 3D animations must be driven by `useCurrentFrame()` instead of `useFrame()` to ensure Remotion compatibility and frame-perfect rendering.

## Constraints

- **Tech stack**: Remotion 4.x, React 18, @react-three/fiber, @react-three/drei, three.js
- **Format**: 1920×1080 resolution, 30fps, 16:9 aspect ratio
- **Determinism**: No non-seeded `Math.random()` or real-time clocks during render; all animations must use frame index or springs.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Two-layer scene structure | Separates WebGL background rendering from crisp HTML/CSS typography, solving text resolution issues in 3D | — Pending |
| Frame-driven 3D animations | Ensures deterministic rendering required by Remotion for frame-by-frame export | — Pending |

---
*Last updated: 28 February 2026 after initialization*