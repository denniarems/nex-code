# Phase 03: Market, Product & Architecture - Research

**Researched:** 2026-02-28
**Domain:** Remotion/R3F 3D data visualization, UI components, scene transitions
**Confidence:** HIGH

## Summary

Phase 3 implements scenes 5-8 covering market data visualization (3D bar charts), product tier presentation (carousel cards), model catalog (glowing spheres), and technical architecture (node graph with particles). All scenes follow the established two-layer architecture (ThreeCanvas + DOM overlay) and use deterministic animations driven by `useCurrentFrame()`.

**Primary recommendation:** Use R3F for 3D elements, SVG/HTML for text overlays, and @remotion/transitions for scene transitions. Leverage existing patterns from Phase 2 scenes.

<user_constraints>

## User Constraints (from CONTEXT.md)

### Locked Decisions

**Market Visualization Style**

- 3D bar/line charts (not holographic or 2D overlays)
- Fully 3D extruded bars (not 2D planes in 3D space)
- Animated on reveal when scene starts
- 2-3 data points per chart (not full datasets)
- Brand palette colors (not finance red/green)
- TAM, SAM, SOM metrics displayed
- Minimal labels (not verbose)
- Same styling as Scenes 1-4 (consistent brand)
- Number animation easing for reveals
- Realistic projections (not optimistic)
- Slow camera drift (not static)
- Large hero numbers prominent
- Wireframe/grid floor beneath charts
- Custom materials (not library defaults)
- Clean modern aesthetic (not high-contrast effects)
- Brief explanatory text alongside charts

**Product Tier Presentation**

- Horizontal carousel layout (not side-by-side grid)
- Animated reveal on scene start
- Pro tier visually highlighted in center
- Compact info: tier name, price, 3-5 key features
- Glassmorphism card styling
- User-controlled carousel pace
- Pro tier in center position
- Icons + text for features
- 5-7 seconds per tier in focus
- Pricing most prominent on cards
- Standard 2D sliding (not 3D rotating)
- Tier-specific colors (not uniform)

**Architecture Visualization**

- 3D node graph (not data flow animation)
- Layered/organized structure (not organic)
- Sequential node animation/connections
- 4+ layers in diagram
- Technology icons for nodes
- Animated particle/glowing connections
- 5-7 nodes total
- Interactive hover effects on nodes

**Scene Transitions**

- Crossfade transitions
- Same duration for all transitions
- 2 seconds per transition
- With effects (particles/glow) — not minimal
- Left-to-right direction
- Ease-in-out easing
- Consistent across all scene types
- Fade out + fade in (not simultaneous crossfade)

### Claude's Discretion

- Specific 3D bar chart library/approach
- Exact particle system for architecture scene
- Carousel interaction model details

### Deferred Ideas (OUT OF SCOPE)

- Interactive elements (Phase 4 or later)
- 3D product models (future phase)

</user_constraints>

<phase_requirements>

## Phase Requirements

| ID     | Description                                                    | Research Support                                                                  |
| ------ | -------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| SCN-05 | Build Scene 05 (Market Opportunity) with Extruded 3D Bar Chart | Use R3F BoxGeometry with brand colors, grid floor, useCurrentFrame for animations |
| SCN-06 | Build Scene 06 (Product Tiers) with Floating Plane Cards       | Use HTML/CSS carousel with glassmorphism, 2D sliding animations                   |
| SCN-07 | Build Scene 07 (Model Catalog) with Two Glowing Spheres        | Use R3F SphereGeometry with emissive materials, point lights                      |
| SCN-08 | Build Scene 08 (Tech Architecture) with Data-Flow Particles    | Use R3F for 3D node graph, particle system for connections                        |

</phase_requirements>

## Standard Stack

### Core

| Library               | Version | Purpose           | Why Standard          |
| --------------------- | ------- | ----------------- | --------------------- |
| remotion              | ^4.0    | Video composition | Core framework        |
| @remotion/three       | latest  | R3F integration   | 3D scenes in Remotion |
| three                 | ^0.170  | 3D rendering      | R3F peer dependency   |
| @react-three/fiber    | ^8.0    | React Three Fiber | Declarative 3D        |
| @remotion/transitions | latest  | Scene transitions | TransitionSeries      |

### Supporting

| Library           | Version | Purpose       | When to Use                        |
| ----------------- | ------- | ------------- | ---------------------------------- |
| @react-three/drei | ^9.0    | R3F helpers   | Text3D, OrbitControls, Environment |
| framer-motion     | ^11.0   | 2D animations | Carousel, text reveals             |

**Installation:**

```bash
npm install three @react-three/fiber @react-three/drei framer-motion
npx remotion add @remotion/three @remotion/transitions
```

## Architecture Patterns

### Recommended Project Structure

```
src/
├── scenes/               # Scene components
│   ├── Scene05.tsx       # Market opportunity wrapper
│   ├── Scene05Background.tsx  # 3D bar chart
│   ├── Scene06.tsx       # Product tiers wrapper
│   ├── Scene06Background.tsx  # Product cards
│   ├── Scene07.tsx       # Model catalog wrapper
│   ├── Scene07Background.tsx  # Glowing spheres
│   └── Scene08.tsx       # Architecture wrapper
│   └── Scene08Background.tsx  # Node graph
├── components/           # UI components (existing)
└── layout/              # Main composition
```

### Pattern 1: ThreeCanvas with DOM Overlay

```tsx
import { ThreeCanvas } from "@remotion/three";
import { useVideoConfig } from "remotion";

const { width, height } = useVideoConfig();

<ThreeCanvas width={width} height={height}>
  <ambientLight intensity={0.4} />
  <directionalLight position={[5, 5, 5]} intensity={0.8} />
  <Scene3DContent />
</ThreeCanvas>;
```

### Pattern 2: 3D Bar Chart

```tsx
const Bar = ({ height, color, delay }) => {
  const frame = useCurrentFrame();
  const animatedHeight = interpolate(frame, [delay, delay + 30], [0, height], {
    extrapolateLeft: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <mesh position={[x, animatedHeight / 2, 0]}>
      <boxGeometry args={[barWidth, animatedHeight, barDepth]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
};
```

### Pattern 3: Carousel with Framer Motion

```tsx
const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({
    x: direction < 0 ? 300 : -300,
    opacity: 0,
  }),
};

<motion.div variants={variants} initial="enter" animate="center" exit="exit" />;
```

### Pattern 4: Node Graph with Particles

```tsx
const Node = ({ position, label }) => {
  return (
    <group position={position}>
      <mesh>
        <boxGeometry args={[0.8, 0.8, 0.8]} />
        <meshStandardMaterial
          color="#4a9eff"
          emissive="#4a9eff"
          emissiveIntensity={0.5}
        />
      </mesh>
      <Html position={[0, 1, 0]}>
        <div className="text-white">{label}</div>
      </Html>
    </group>
  );
};
```

### Anti-Patterns to Avoid

- **Using useFrame()**: Causes flickering in Remotion render. Always use `useCurrentFrame()`.
- **Non-deterministic animations**: Any animation not driven by frame number will produce different output on each render.
- **2D overlays in ThreeCanvas**: Text should use DOM layer, not 3D text (except hero elements).
- **Heavy post-processing**: Can cause frame drops; use sparingly.

## Don't Hand-Roll

| Problem              | Don't Build   | Use Instead                  | Why                            |
| -------------------- | ------------- | ---------------------------- | ------------------------------ |
| Text rendering in 3D | R3F Text      | DOM overlay + Html from drei | Crisp text, better performance |
| Transitions          | Custom fade   | @remotion/transitions        | Tested, deterministic          |
| Carousel animations  | CSS keyframes | Framer Motion                | Declarative, easier to control |
| 3D helpers           | Raw Three.js  | @react-three/drei            | Pre-built components           |

**Key insight:** The project already has established patterns in Scenes 1-4. Reuse those approaches rather than introducing new solutions.

## Common Pitfalls

### Pitfall 1: Frame-dependent Animation Flickering

**What goes wrong:** Animations render differently each time, causing video output to vary.
**Why it happens:** Using `useFrame()` or other non-deterministic animation sources.
**How to avoid:** Always drive animations from `useCurrentFrame()`. Verify with multiple renders.
**Warning signs:** Different output on `remotion render` vs preview.

### Pitfall 2: Text Blurriness in 3D

**What goes wrong:** Text looks fuzzy or pixelated in rendered output.
**Why it happens:** Using 3D text geometries for body text.
**How to avoid:** Use DOM overlay (Html component from drei) for text, reserve Text3D for hero elements only.
**Warning signs:** Text looks fine in preview but blurry in export.

### Pitfall 3: Transition Timing Issues

**What goes wrong:** Scenes overlap incorrectly or have gaps.
**Why it happens:** Not accounting for transition duration in composition calculation.
**How to avoid:** Use `getDurationInFrames()` on timing objects. Total = sum(sequences) - sum(transitions).
**Warning signs:** Final video shorter/longer than expected.

## Code Examples

### 3D Bar Chart with Grid Floor

```tsx
// Source: Remotion best practices + R3F
import { ThreeCanvas } from "@remotion/three";
import { Grid } from "@react-three/drei";

const MarketChart3D = ({ data }) => {
  const frame = useCurrentFrame();

  return (
    <ThreeCanvas width={1920} height={1080}>
      <ambientLight intensity={0.3} />
      <directionalLight position={[10, 10, 5]} intensity={1} />

      <Grid
        position={[0, -2, 0]}
        args={[20, 20]}
        cellSize={1}
        cellThickness={0.5}
        cellColor="#333"
        sectionSize={5}
        sectionThickness={1}
        sectionColor="#555"
        fadeDistance={30}
      />

      {data.map((item, i) => (
        <BarChartBar
          key={i}
          index={i}
          value={item.value}
          color={item.color}
          delay={i * 15}
        />
      ))}
    </ThreeCanvas>
  );
};
```

### Glassmorphism Card

```tsx
// Source: CSS + Framer Motion best practices
const cardStyle = {
  background: "rgba(255, 255, 255, 0.1)",
  backdropFilter: "blur(10px)",
  border: "1px solid rgba(255, 255, 255, 0.2)",
  borderRadius: "16px",
  padding: "24px",
};
```

### Glowing Sphere Material

```tsx
// Source: Three.js + R3F
<mesh>
  <sphereGeometry args={[1, 64, 64]} />
  <meshStandardMaterial
    color="#4a9eff"
    emissive="#4a9eff"
    emissiveIntensity={0.8}
    roughness={0.2}
    metalness={0.8}
  />
</mesh>
<pointLight color="#4a9eff" intensity={2} distance={5} />
```

## State of the Art

| Old Approach     | Current Approach              | When Changed | Impact                               |
| ---------------- | ----------------------------- | ------------ | ------------------------------------ |
| Canvas 2D charts | R3F 3D charts                 | 2024+        | More immersive, matches 3D aesthetic |
| CSS transitions  | @remotion/transitions         | 2024+        | Deterministic, composable            |
| GSAP animations  | useCurrentFrame + interpolate | 2024+        | Deterministic rendering              |

**Deprecated/outdated:**

- `useFrame` from @react-three/fiber: Use `useCurrentFrame` instead
- Immer.js for state: Not needed for stateless video composition

## Open Questions

1. **Particle system for architecture scene**
   - What we know: Need 5-7 nodes with connections, particle flow between them
   - What's unclear: Exact particle count, whether to use GPUParticles or manual
   - Recommendation: Start with simple mesh-based connections, add particles if needed

2. **Carousel interaction model**
   - What we know: "User-controlled carousel pace" mentioned in context
   - What's unclear: Is this auto-advance with pause on hover, or actual user interaction?
   - Recommendation: Auto-advance with frame-based timing (simpler for video)

## Sources

### Primary (HIGH confidence)

- @remotion/three documentation - ThreeCanvas usage
- @react-three/fiber documentation - R3F patterns
- Remotion transitions documentation - TransitionSeries
- Remotion charts rule - Bar chart animation patterns

### Secondary (MEDIUM confidence)

- @react-three/drei documentation - Html, Grid, Text3D helpers
- Framer Motion docs - Carousel variants

### Tertiary (LOW confidence)

- Community examples for 3D charts - limited official documentation

## Metadata

**Confidence breakdown:**

- Standard stack: HIGH - Established stack from Phase 1-2
- Architecture: HIGH - Follows existing patterns
- Pitfalls: HIGH - Known issues from Phase 2

**Research date:** 2026-02-28
**Valid until:** 2026-03-28
