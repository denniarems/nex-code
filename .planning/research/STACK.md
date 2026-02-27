# Stack Research

**Domain:** Programmatic 3D Video Generation (Remotion + React Three Fiber)
**Researched:** 2025-03-01
**Confidence:** HIGH

## Recommended Stack

### Core Technologies

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| Remotion | 4.0.429+ | Video rendering & timeline engine | The industry standard for deterministic, frame-by-frame programmatic video generation in React. It provides the essential `useCurrentFrame` hook for synchronized rendering. |
| React | 19.2.3+ | UI and component framework | Required by Remotion and R3F. React 19 brings performance improvements, though R3F still relies on `useMemo` for GPU resource management. |
| @react-three/fiber | 9.2.0+ | React reconciler for Three.js | Declaratively build 3D scenes using React components. It manages the complex Three.js lifecycle while allowing a component-based architecture. |
| Three.js | 0.178.0+ | Core WebGL 3D engine | The underlying rendering engine that powers R3F. Version 0.178+ ensures modern WebGL/WebGPU compatibility and performance enhancements. |
| @remotion/three | 4.0.429+ | Remotion to Three.js bridge | Absolutely essential. It provides `<ThreeCanvas>` to synchronize the Three.js render loop with Remotion's frame extraction, avoiding desynchronization. |

### Supporting Libraries

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| @react-three/drei | 9.120.0+ | R3F utility helpers | Use for complex geometries (`<Text3D>`), lighting (`<Environment>`), and scene helpers. *Caution: Ensure components used are deterministic (no internal random timers).* |
| @remotion/tailwind-v4 | 4.0.429+ | 2D UI Styling | Use for styling the HTML/CSS DOM layers (typography, overlay cards) that sit on top of the 3D canvas. |
| Zod | 4.3.6+ | Input validation | Use for strongly typing and validating the parameters passed into your Remotion compositions (e.g., seeding, configuration). |

### Development Tools

| Tool | Purpose | Notes |
|------|---------|-------|
| Remotion Studio | Local development and preview | Run via `remotion studio`. Use it to scrub the timeline and debug 3D and 2D layer alignment. |
| ESLint (Flat Config) | Code quality | Ensure rules are set to catch accidental uses of `useFrame` or `Math.random()` without seeding. |

## Installation

```bash
# Core
npm install remotion@4.0.429 @remotion/three@4.0.429 react@19.2.3 react-dom@19.2.3 @react-three/fiber@9.2.0 three@0.178.0

# Supporting
npm install @react-three/drei @remotion/tailwind-v4 zod

# Dev dependencies
npm install -D typescript @types/three @types/react eslint
```

## Alternatives Considered

| Recommended | Alternative | When to Use Alternative |
|-------------|-------------|-------------------------|
| Remotion + R3F | Blender with Python scripting | When you need offline, photorealistic raytracing, complex fluid simulations, or do not need a web-based automated rendering pipeline. |
| HTML/CSS for Text (DOM Layer) | R3F `<Text3D>` or Troika Text | Use 3D text only when typography needs to physically interact with 3D space, be affected by lighting, or have depth. Standard UI overlays should be 2D DOM for crisp resolution and rendering speed. |

## What NOT to Use

| Avoid | Why | Use Instead |
|-------|-----|-------------|
| `useFrame` hook (R3F core) | It binds to the browser's `requestAnimationFrame`. This breaks completely during Remotion's headless rendering process because it is not tied to the video's frame rate, leading to non-deterministic animations. | `useCurrentFrame()` combined with `interpolate()` from Remotion. |
| Standard R3F `<Canvas>` | Does not synchronize its WebGL buffer extraction with Remotion's frame capture process. The resulting video will be blank or out of sync. | `<ThreeCanvas>` from `@remotion/three`. |
| GSAP / Framer Motion / React Spring | These libraries rely on real-time clock interpolation (`requestAnimationFrame`). They are not deterministic and will cause dropped or stuttering frames when rendering headless video. | Remotion's built-in `spring()` and `interpolate()` functions, which are strictly frame-index driven. |
| Unseeded `Math.random()` | Causes particle systems or procedural generation to look different on every frame, resulting in jittering or noise. | Seeded random functions (e.g., `random(seed)` from Remotion) tied to a fixed initialization or frame. |

## Stack Patterns by Variant

**If building 2D Overlays on 3D Contexts:**
- Use a stacked layer approach: `<AbsoluteFill>` containing the `<ThreeCanvas>` at z-index 0, and another `<AbsoluteFill>` containing the HTML/Tailwind UI at z-index 10.
- Because DOM text is resolution-independent and renders faster/sharper than WebGL text for UI elements.

**If animating 3D object properties:**
- Use `const frame = useCurrentFrame();` and `const rotation = interpolate(frame, [0, 30], [0, Math.PI * 2]);`
- Because it mathematically guarantees the exact same position on frame X across local previews and cloud rendering.

## Version Compatibility

| Package A | Compatible With | Notes |
|-----------|-----------------|-------|
| @react-three/fiber@9.x | react@19.x | Ensure `useMemo` is strictly used for Three.js objects to prevent GPU memory leaks, as React 19's compiler behavior changes object instantiation. |
| @remotion/three@4.0.429 | three@0.178.0 | Remotion's current versions are tested against modern Three.js WebGL rendering. Using highly experimental WebGPU features in Three r178 might require custom Chromium flags in Remotion configuration. |

## Sources

- Official Remotion Docs (remotion.dev) — @remotion/three best practices, ThreeCanvas, and declarative animation patterns. [HIGH]
- Project package.json (`nex-code`) — Current validated working versions of React 19, R3F 9, and Remotion 4. [HIGH]
- Community Web Search (Reddit/Medium) — Verification of standard R3F 2025 stack recommendations including @react-three/drei and separation of 2D/3D layers. [MEDIUM]

---
*Stack research for: Programmatic 3D Video Generation*
*Researched: 2025-03-01*