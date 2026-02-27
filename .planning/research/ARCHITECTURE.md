# Architecture Research

**Domain:** Programmatic 3D Video Generation (Remotion + React Three Fiber)
**Researched:** 2024-05-15
**Confidence:** HIGH

## Standard Architecture

### System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                   Remotion Engine Layer                      │
│   (Provides frame index, fps, duration, and resolution)      │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────┐    │
│  │               Root Composition (<Composition>)       │    │
│  └────────────────┬───────────────────────┬────────────┘    │
│                   │                       │                 │
├───────────────────┴───────────────────────┴─────────────────┤
│                  Timeline / Scene Orchestrator               │
│                  (<Series> / <Sequence>)                     │
├─────────────────────────────────────────────────────────────┤
│                        Scene Components                      │
│  ┌────────────────────────┐   ┌────────────────────────┐    │
│  │ Foreground Layer (2D)  │   │ Background Layer (3D)  │    │
│  │ (HTML/CSS DOM Elements)│   │ (<ThreeCanvas> R3F)    │    │
│  │ - Typography           │   │ - Geometries / Meshes  │    │
│  │ - UI Cards / Stats     │   │ - Particles / Lights   │    │
│  └──────────┬─────────────┘   └───────────┬────────────┘    │
│             │                             │                 │
├─────────────┴─────────────────────────────┴─────────────────┤
│                   Deterministic Utilities                    │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐   │
│  │ Spring Hooks │  │ Interpolate  │  │ Seeded Random    │   │
│  └──────────────┘  └──────────────┘  └──────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### Component Responsibilities

| Component | Responsibility | Typical Implementation |
|-----------|----------------|------------------------|
| **Root Composition** | Defines overall video parameters (FPS, dimensions, duration). | `<Composition>` from `remotion` with registered configs. |
| **Scene Orchestrator** | Manages entry/exit times of individual scenes along the timeline. | Remotion's `<Series>` or stacked `<Sequence>` wrappers. |
| **Foreground (2D DOM)** | Renders crisp text, UI elements, and layout. Avoids WebGL anti-aliasing issues. | React HTML/CSS components with absolute positioning. |
| **Background (3D R3F)** | Renders high-performance 3D visuals, particles, and environments. | `@remotion/three` `<ThreeCanvas>` with R3F `mesh` and `materials`. |
| **TransitionOverlay** | Manages visual transitions between scenes (e.g., fades, wipes). | Shared overlay component animating opacity/transforms via `interpolate`. |

## Recommended Project Structure

```
src/
├── Root.tsx                # Remotion entry point, registers compositions
├── config/                 # Global design tokens (fonts, colors, spacing)
├── components/             # Shared standard React DOM components
│   ├── 2d/                 # Typography, Cards, Chips, AccentBars
│   └── 3d/                 # Shared R3F components, Materials, Lights
├── hooks/                  # Animation & deterministic utilities
│   └── useDeterministicAnimation.ts
├── scenes/                 # Individual scenes (isolated logic)
│   ├── Scene01_Cover/      # Scene-specific 3D background + 2D foreground
│   ├── Scene02_Tagline/    # ...
│   └── index.ts            # Scene exports
└── utils/                  # Math, seeded random, and layout helpers
```

### Structure Rationale

- **`scenes/`:** Scenes are highly isolated to prevent memory leaks and keep timelines manageable. Each scene can be worked on independently.
- **`components/2d/` and `components/3d/`:** Clear separation of WebGL context components and standard DOM components, reinforcing the two-layer architecture.
- **`hooks/`:** Centralizing animation logic ensures all 3D transforms strictly follow Remotion's `useCurrentFrame` rather than non-deterministic clocks.

## Architectural Patterns

### Pattern 1: Two-Layer Scene Structure

**What:** Separating a scene into a bottom `<ThreeCanvas>` layer for 3D elements and a top HTML/CSS layer for text/UI.
**When to use:** Always, when combining 3D graphics with typography.
**Trade-offs:** Requires synchronizing animations between two contexts (WebGL vs DOM), but guarantees crisp, resolution-independent text which is notoriously difficult to achieve purely in Three.js.

**Example:**
```tsx
export const Scene01 = () => {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {/* Background 3D Layer */}
      <ThreeCanvas style={{ position: 'absolute', inset: 0 }}>
        <NebulaBackground />
      </ThreeCanvas>
      
      {/* Foreground 2D Layer */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 10 }}>
        <TitleText text="NexusAI" />
      </div>
    </div>
  );
};
```

### Pattern 2: Frame-Driven Animation Strategy

**What:** Calculating all motion (rotations, scales, positions) strictly as a mathematical function of the current frame number, completely ignoring real-time clocks.
**When to use:** Mandatory for all Remotion integrations.
**Trade-offs:** Requires functional math thinking (e.g., sine waves based on frames) instead of standard stateful updates (`val += delta`), but guarantees perfect frame-by-frame rendering for video export.

**Example:**
```tsx
import { useCurrentFrame } from 'remotion';

const OrbitingSphere = () => {
  const frame = useCurrentFrame();
  // 1 frame = 0.05 radians of rotation. Deterministic.
  const rotationY = frame * 0.05; 

  return (
    <mesh rotation={[0, rotationY, 0]}>
      <sphereGeometry />
      <meshStandardMaterial />
    </mesh>
  );
};
```

## Data Flow

### Frame Injection & Animation Flow

```
[Remotion Engine]
    ↓ (injects frame number & video config)
[Scene / Context] 
    ↓ (reads useCurrentFrame, useVideoConfig)
[Animation Hooks] → (calculate exact values via interpolate/spring)
    ↓ (pass deterministic values as props/refs)
[Three.js Geometries / DOM Elements] → (Render frame exactly)
```

### Key Data Flows

1. **Timeline Data Flow:** `Root` passes start times and duration down to `<Sequence>` components. Scenes only know their *relative* frame (starting from 0 for the scene), allowing scenes to be moved on the timeline without breaking internal animations.
2. **Animation Value Flow:** Frame indices are mapped through `interpolate()` functions (e.g., mapping frames 0-30 to opacity 0-1) and applied directly to styles or 3D properties. No local `useState` is used for animation over time.

## Recommended Build Order

1. **Infrastructure:** Set up `Root.tsx`, register global design tokens (fonts, spacing), and verify the Remotion configuration.
2. **Shared Utilities:** Build deterministic hooks (`useCurrentFrame` math helpers) and standard 2D components (`<AccentBar>`, `<StatCard>`).
3. **Transition System:** Implement the global `TransitionOverlay` for smooth scene-to-scene transitions.
4. **Isolated Scenes:** Build scenes 1 through 14 individually. (This allows parallel development).
5. **Timeline Orchestration:** Assemble the final timeline in `Root.tsx` using `<Series>`.

## Anti-Patterns

### Anti-Pattern 1: Non-Deterministic `useFrame`
**What people do:** Using R3F's standard `useFrame((state, delta) => { ref.current.rotation.y += delta })`.
**Why it's wrong:** Remotion renders frames non-sequentially or at variable speeds depending on CPU. Relying on `delta` or `Date.now()` causes the exported video frame to differ from the preview, leading to stuttering or broken physics.
**Do this instead:** Use `useCurrentFrame()` from Remotion to calculate absolute positions based on frame index. If you must use `useFrame` for performance (avoiding React re-renders), ignore the clock/delta and calculate based on the Remotion frame.

### Anti-Pattern 2: 3D Text Overuse
**What people do:** Attempting to render all text via `@react-three/drei`'s `Text` or `Text3D` components inside the WebGL context.
**Why it's wrong:** 3D text often suffers from poor anti-aliasing, incorrect kerning, and lower legibility at 1080p video compression compared to standard web text. 
**Do this instead:** Utilize the Two-Layer Scene Structure. Render static or 2D-animated text in absolute-positioned HTML/CSS `<div>`s overlaying the `<ThreeCanvas>`. Reserve 3D text *only* for moments when text must physically interact with the 3D environment (e.g., Scene 02: 3D Text Geometry).

### Anti-Pattern 3: Unseeded Randomness
**What people do:** Using `Math.random()` to generate particle positions or procedural geometry.
**Why it's wrong:** Every time Remotion seeks to a frame, the random values regenerate, causing particles to "jitter" or change position on every render.
**Do this instead:** Use `random(seed)` from `remotion` to generate seeded, consistent random values based on element indices or frame counts.

## Integration Points

### Internal Boundaries

| Boundary | Communication | Notes |
|----------|---------------|-------|
| Remotion ↔ React Three Fiber | `@remotion/three` `<ThreeCanvas>` | Automatically disables R3F's internal loop and forces it to synchronize with Remotion's frame steps. |
| Master Timeline ↔ Scenes | `<Sequence>` / `<Series>` | Scenes should accept `durationInFrames` as a prop if they need to adjust exit animations dynamically, otherwise they rely on their internal relative timeline. |

## Sources

- [Remotion `@remotion/three` Documentation](https://www.remotion.dev/docs/three)
- [React Three Fiber Determinism Considerations](https://www.remotion.dev/docs/three/canvas)

---
*Architecture research for: Programmatic 3D Video Generation*
*Researched: 2024-05-15*