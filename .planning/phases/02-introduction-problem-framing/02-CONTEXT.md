# Phase 2: Introduction & Problem Framing - Context

**Gathered:** 2026-02-28
**Status:** Ready for planning

<domain>
## Phase Boundary

Render the initial four scenes of the investor pitch video:
- Scene 01: Cover (Particle Nebula + Torus Knot)
- Scene 02: Tagline (3D Text Geometry + Depth)
- Scene 03: The Problem (Fragmented Shards + Fog)
- Scene 04: Our Solution (Orbiting Crystalline Icosahedra)

This includes the 3D backgrounds, 2D text/card overlays, and transitions between these scenes.

</domain>

<decisions>
## Implementation Decisions

### Scene Aesthetics
- **Palette**: Strictly brand-consistent blue and cyan tones for all nebulae, particles, and glowing effects.
- **Motion**: Cinematic, slow-floating motion for the 3D shards in Scene 03 and crystals in Scene 04.
- **Materials**: 3D objects (Torus, Shards, Icosahedra) should use a glass-like refractive material with glowing edges.
- **Density**: Dense, lush particle fields for the nebula and scene backgrounds to create an immersive feel.

### Text & Messaging
- **Tone**: Professional and corporate typography/tone for all overlays.
- **Scene 03 (Problem)**: Display 3-4 key pain points sequentially rather than one single statement.
- **Scene 04 (Solution)**: Focus explicitly on the "NexusAI" brand as the hero of the solution.
- **Entry**: All text and cards must use animated entries (fades or slides) to enter the scene.

### Motion & Transitions
- **Transitions**: Use a 0.5s clean crossfade (TransitionOverlay) between all scenes.
- **Easing**: Snappy spring-based easing for UI elements (cards/chips) to give a modern, high-tension feel.
- **Pacing**: Brisk scene durations (~15-20 seconds per scene).

### Claude's Discretion
- Exact frame timings for individual animation sub-steps.
- Specific typographic sizing and spacing within the "Professional" tone.
- The precise mathematical noise/seed used for particle and shard distribution.

</decisions>

<specifics>
## Specific Ideas

- Scene 01 should feel like a "discovery" with the Torus Knot emerging from the nebula.
- Scene 02 should emphasize depth through the 3D text geometry.

</specifics>

<deferred>
## Deferred Ideas

- None — discussion stayed within the scope of the first four scenes.

</deferred>

---

*Phase: 02-introduction-problem-framing*
*Context gathered: 2026-02-28*
