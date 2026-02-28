# Phase 1: Foundation & Shared Architecture - Research

**Researched:** 2026-02-28
**Domain:** Remotion + React Three Fiber (R3F) Deterministic Rendering
**Confidence:** HIGH

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- The video utilizes a strict two-layer approach: `<ThreeCanvas>` handles the 3D WebGL background, and an overlaying absolute DOM layer renders the typography and HTML cards.
- Design tokens from the specification (`C` object and fonts) will be statically exported in `src/tokens.ts` and `src/fonts.ts`.
- All animations must rely entirely on `useCurrentFrame()` and `useVideoConfig()`. `useFrame()` from standard R3F is strictly forbidden.
- We will construct reusable utility hooks (e.g., `useSpring`, `useProgress`, `osc`) to compute values safely relative to the video frame index.
- Heavy textures, models, and fonts must be wrapped with `delayRender()` and `continueRender()` semantics so the video does not export blank/popping frames.
- The Remotion Root component must correctly instantiate a top-level `<Composition>` matching the pitch's required width (1920), height (1080), framerate (30), and total duration.

### Claude's Discretion
- Code file layout and folder scaffolding within the limits of standard Remotion boilerplate.
- The exact configuration parameters passed to Tailwind CSS (so long as the design specs are met).

### Deferred Ideas (OUT OF SCOPE)
- Individual complex scene rendering (e.g. shards, spheres, timelines) are explicitly deferred to Phases 2-4.
- Zod schema for dynamic text overrides.
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|-----------------|
| ARCH-01 | Implement two-layer architecture | Established patterns for `<ThreeCanvas>` absolute positioning under DOM layers |
| ARCH-02 | Establish global design tokens | Standard export patterns for tokens and font loading with `delayRender` |
| ARCH-03 | Create base `TransitionOverlay` | Using Remotion `interpolate` with `useCurrentFrame` for cross-scene fades |
| UTIL-01 | Implement deterministic R3F hooks | R3F+Remotion standard practices mapping `useCurrentFrame` to math helpers |
| UTIL-02 | Implement 2D UI components | Tailwind V4 utilities combined with Remotion frame state |
| UTIL-03 | Set up strict `delayRender` mechanics | Remotion's `delayRender`/`continueRender` lifecycle standard |
</phase_requirements>

## Summary

This phase establishes the foundational deterministic rendering environment for the investor pitch video. The core challenge is successfully orchestrating React Three Fiber (R3F) within Remotion's frame-by-frame capture engine. By strictly separating the 3D rendering (`<ThreeCanvas>`) from the 2D typography (DOM layer), we guarantee crisp text without WebGL canvas scaling artifacts, while maintaining synchronicity between layers. 

**Primary recommendation:** Centralize all frame-dependent logic into a standard suite of deterministic hooks (`useProgress`, `useOscillator`, `useSpringScale`) that wrap Remotion's core timing APIs, fully outlawing R3F's native `useFrame`.

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Remotion | 4.0.429 | Video rendering engine | Deterministic frame capture and composition |
| @react-three/fiber | 9.2.0 | 3D Renderer | Industry standard React wrapper for Three.js |
| @remotion/three | 4.0.429 | Bridge | Synchronizes R3F with Remotion's video timeline |
| @remotion/tailwind-v4 | 4.0.429 | 2D UI Styling | Standard Remotion plugin for utility classes |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| three | 0.178.0 | Core 3D library | Required for raw geometries, materials, and math |
| lucide-react | latest | Icons | Lightweight SVG icons for the UI components (Chip, StatCard) |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Two-Layer (HTML + Canvas) | 3D Text (drei `<Text>`) | 3D Text is prone to aliasing/blurriness on scaling and lacks native CSS features (wrapping, flexbox) essential for complex UI cards. |

**Installation:**
```bash
npm install lucide-react
```

## Architecture Patterns

### Recommended Project Structure
```
src/
├── components/      # Reusable 2D UI components (StatCard, Chip)
├── hooks/           # Deterministic animation helpers (useProgress, useOscillator)
├── layout/          # The base Two-Layer container and composition layout
├── tokens/          # Design tokens and static values (colors, fonts)
├── scenes/          # Individual scene containers (to be populated in future phases)
└── Root.tsx         # Remotion Composition registration (1920x1080)
```

### Pattern 1: Deterministic Two-Layer Architecture
**What:** Stacking an absolute DOM layer over an absolute `<ThreeCanvas>`. Both consume `useCurrentFrame`.
**When to use:** Always for this project to ensure sharp typography.
**Example:**
```tsx
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { ThreeCanvas } from '@remotion/three';

export const MainComposition = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  return (
    <div style={{ width, height, position: 'relative', overflow: 'hidden' }}>
      {/* Layer 1: 3D Background */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <ThreeCanvas width={width} height={height}>
          <Scene3D frame={frame} />
        </ThreeCanvas>
      </div>
      
      {/* Layer 2: 2D DOM Overlay */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
        <TypographyOverlay frame={frame} />
      </div>
    </div>
  );
};
```

### Pattern 2: Deterministic Hooks
**What:** Wrapping `useCurrentFrame` in semantic hooks for R3F components.
**When to use:** For any continuous 3D motion (rotation, floating).
**Example:**
```tsx
import { useCurrentFrame } from 'remotion';

export const useOscillator = (speed = 10, amplitude = 1) => {
  const frame = useCurrentFrame();
  return Math.sin(frame / speed) * amplitude;
};
```

### Anti-Patterns to Avoid
- **CSS Animations:** Never use CSS `@keyframes` or `transition`. Remotion will not capture them accurately. Drive all CSS styles inline using `interpolate(frame, ...)`.
- **R3F `useFrame`:** Avoid `useFrame` from `@react-three/fiber` as it runs on the browser's requestAnimationFrame cycle, which decouples from Remotion's frame export process, causing massive glitches.
- **Asynchronous loading without locks:** Fetching fonts or loading 3D models without `delayRender()` will result in transparent or half-rendered initial frames in the final output.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Value Interpolation | Custom math lerp functions | `interpolate` from `remotion` | Handles easing, clamping, and extrapolation natively |
| Spring Physics | R3F Spring / Framer Motion | `spring` from `remotion` | Guaranteed determinism aligned with video framerate |
| Font Loading | Custom `<link>` insertion | `@remotion/google-fonts` or manual `delayRender` | Ensures Remotion waits for text to be measurable before capturing |

**Key insight:** Remotion's ecosystem provides robust primitives for timing and asset loading. Hand-rolling these risks the core value proposition of the tool: frame-perfect export.

## Common Pitfalls

### Pitfall 1: Unsynchronized Asset Loading (Blank Frames)
**What goes wrong:** The video exports with missing text or invisible 3D models in the first few frames.
**Why it happens:** WebGL textures and web fonts take time to parse and upload to the GPU, but Remotion captures the frame immediately.
**How to avoid:**
```tsx
import { delayRender, continueRender } from "remotion";
import { useState, useEffect } from "react";

const [handle] = useState(() => delayRender("Loading assets"));
useEffect(() => {
  loadMyAssets().then(() => continueRender(handle));
}, [handle]);
```
**Warning signs:** Works perfectly in the Studio preview, but is broken in the `.mp4` bundle.

### Pitfall 2: `<ThreeCanvas>` Context Loss
**What goes wrong:** 3D objects stop rendering during scene transitions.
**Why it happens:** Mounting/unmounting `<ThreeCanvas>` per scene forces WebGL context destruction.
**How to avoid:** Keep one global `<ThreeCanvas>` at the root, and switch out standard React components within it using Remotion's `<Sequence>` for different scenes.

## Code Examples

### Standardized `useSpringScale`
```tsx
import { useCurrentFrame, useVideoConfig, spring } from 'remotion';

export const useSpringScale = (delay = 0) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  return spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, mass: 0.5 },
  });
};
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Custom webpack loaders | Native Remotion static files | Remotion 3.x+ | Simpler asset handling via `staticFile()` |
| Hand-rolled R3F sync | `@remotion/three` | Remotion 3.x+ | Out-of-the-box synchronicity for `<ThreeCanvas>` |

**Deprecated/outdated:**
- Relying on `suspend-react` for Remotion async work. Remotion now heavily favors explicit `delayRender()` handling to avoid React 18 strict mode suspension quirks in the capture pipeline.

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Vitest or Jest (None configured currently) |
| Config file | none — see Wave 0 |
| Quick run command | `npm run test` (to be set up) |
| Full suite command | `npm run test` |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| ARCH-01 | MainComposition renders without error | smoke | (Requires setup) | ❌ Wave 0 |
| ARCH-02 | Tokens file exports correctly | unit | (Requires setup) | ❌ Wave 0 |
| UTIL-01 | `useOscillator` computes deterministic math | unit | (Requires setup) | ❌ Wave 0 |
| UTIL-02 | UI Components render without crashing | smoke | (Requires setup) | ❌ Wave 0 |
| UTIL-03 | `delayRender` hooks correctly invoke APIs | unit | (Requires setup) | ❌ Wave 0 |

### Sampling Rate
- **Per task commit:** `npm run test`
- **Per wave merge:** `npm run test`
- **Phase gate:** Full suite green before `/gsd:verify-work`

### Wave 0 Gaps
- [ ] Install testing framework (e.g. `npm install vitest --save-dev` since it's fast)
- [ ] Add `test` script to `package.json`
- [ ] Create `vitest.config.ts`

## Sources

### Primary (HIGH confidence)
- Verified with `package.json` - Remotion 4.0.429 and @react-three/fiber 9.2.0 installed
- Official Remotion Docs (https://remotion.dev/docs)
- Official @remotion/three Docs (https://remotion.dev/docs/three)

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - Remotion versions explicitly verified in `package.json`.
- Architecture: HIGH - Best practices match `@remotion/three` official recommendations.
- Pitfalls: HIGH - Synchronicity issues are universally known in Remotion ecosystem.

**Research date:** 2026-02-28
**Valid until:** 2026-03-28
