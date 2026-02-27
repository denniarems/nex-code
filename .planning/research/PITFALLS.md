# Pitfalls Research

**Domain:** Programmatic 3D Video Generation (Remotion + React Three Fiber)
**Researched:** 2026-02-28
**Confidence:** HIGH

## Critical Pitfalls

### Pitfall 1: The "Determinism" Trap (Non-deterministic animations)

**What goes wrong:**
The final rendered video flickers, jumps, or animates at inconsistent speeds. It might look perfectly smooth in the Remotion Studio preview, but the exported MP4 is broken or erratic.

**Why it happens:**
Developers copy-paste standard React Three Fiber (R3F) code that relies on `useFrame((state, delta) => ...)` or `clock.getElapsedTime()`. Remotion renders frames individually, out-of-order, and across multiple threads. Time-based or delta-based animations completely break because the "time" between frames during a render isn't constant. Similarly, using standard `Math.random()` causes different results on every frame capture.

**How to avoid:**
1. **Never** use time or delta in `useFrame`.
2. Always drive animations purely using Remotion's `useCurrentFrame()`.
3. If randomness is needed (e.g., for particles), use Remotion's `random(seed)` with fixed seeds based on the element index.

**Warning signs:**
Animations look fine in the browser but glitch or race when doing a test export via the CLI.

**Phase to address:**
Phase addressing Core Architecture & Shared 3D Utilities setup.

---

### Pitfall 2: Invalid Component Nesting (`<Sequence>` inside Canvas)

**What goes wrong:**
The application completely crashes with a React error similar to: *"Div is not part of the THREE namespace"*.

**Why it happens:**
By default, Remotion's `<Sequence>` and `<Series>` components render a `<div>` wrapper element to manage time-shifting. When placed inside a `<ThreeCanvas>`, R3F tries to add a `<div>` to the Three.js scene graph, which is invalid.

**How to avoid:**
Always pass the `layout="none"` prop to `<Sequence>` or `<Series>` when using them inside the 3D canvas layer.
```tsx
<Sequence from={0} durationInFrames={30} layout="none">
```

**Warning signs:**
Immediate React invariant errors upon rendering a scene component in the Studio.

**Phase to address:**
Phase addressing Scene Implementation (e.g., Scene 01).

---

### Pitfall 3: Premature Frame Capture ("The Black Screen" or "Popping")

**What goes wrong:**
The first few frames of a video or a specific scene are completely black, or 3D models and complex textures suddenly "pop" into existence a few frames into the sequence.

**Why it happens:**
Remotion captures the frame *before* R3F has finished asynchronously loading GLTF models, textures, or compiling heavy shaders to the GPU. While standard R3F uses React Suspense, Remotion's multi-threaded headless browser needs explicit signals to wait for the GPU context.

**How to avoid:**
Implement Remotion's `delayRender()` and `continueRender()` to pause the rendering process until all Three.js assets are fully loaded and the initial frame is completely parsed by the GPU. 

**Warning signs:**
Renders randomly drop frames, or the beginning of exported scenes have missing assets.

**Phase to address:**
Phase addressing Root Composition and Asset Loading.

## Technical Debt Patterns

Shortcuts that seem reasonable but create long-term problems.

| Shortcut | Immediate Benefit | Long-term Cost | When Acceptable |
|----------|-------------------|----------------|-----------------|
| Using `Html` from `drei` for text | Quick 2D text placed in 3D space | Desyncs by 1 frame during high-concurrency exports, causing "ghosting". | Prototyping only. Never in final render. |
| Standard `<video>` tags in textures | Easy video implementation | Video texture completely desyncs from the Remotion timeline during rendering. | Never. Always use `@remotion/three`'s `useVideoTexture()`. |
| Unseeded `Math.random()` | Quick scattered object placement | Particles jump around wildly on every frame because the seed changes. | Never. |

## Integration Gotchas

Common mistakes when connecting Remotion and Three.js layers.

| Integration | Common Mistake | Correct Approach |
|-------------|----------------|------------------|
| **HTML/UI Overlays** | Trying to embed complex HTML UI inside the WebGL canvas using Drei's `<Html>`. | Use the project's planned two-layer architecture: A bottom `<ThreeCanvas>` and a top standard DOM `<AbsoluteFill>` layer for text/UI. |
| **Video Textures** | Using `THREE.VideoTexture` directly. | Use the `useVideoTexture` hook provided by `@remotion/three` to ensure frame-accurate seeking. |
| **Context Providers** | Placing standard React Contexts outside `<ThreeCanvas>` and expecting them to work inside. | `<ThreeCanvas>` automatically bridges Remotion contexts, but custom contexts need explicit bridging or should be passed as props. |

## Performance Traps

Patterns that work at small scale but fail as usage grows.

| Trap | Symptoms | Prevention | When It Breaks |
|------|----------|------------|----------------|
| **Heavy Post-Processing** | Renders take hours; Out-Of-Memory (OOM) crashes on serverless instances. | Avoid `react-postprocessing` (Bloom, DOF, SSAO) if rendering on Lambda. Rely on baked textures or custom lightweight shaders. | When exporting the full 4.5-minute video. |
| **Dynamic Shader Compilation** | Frame dropping and severe stuttering on first render. | Pre-compile shaders or use standard materials where possible. Use `delayRender` until shaders are ready. | During scene transitions with new heavy materials. |
| **Over-tessellation** | Extremely sluggish Remotion Studio preview. | Optimize geometries. Remember Remotion renders in software on many CI/CD pipelines, which cannot handle high poly counts. | Complex scenes (e.g., Node-Graph Network). |

## Security Mistakes

Domain-specific security issues beyond general web security.

| Mistake | Risk | Prevention |
|---------|------|------------|
| **Unsanitized Text Inputs** | XSS or rendering crashes if dynamic text (e.g., from an API) contains malicious characters. | If populating text dynamically into Remotion sequences, sanitize all inputs before passing them to the DOM layer or Drei's `<Text>`. |
| **External Asset CORS** | Render fails entirely because external images/models lack CORS headers. | Host all assets locally within the Remotion `public/` directory or ensure strict CORS configuration on S3/CDNs. |

## UX Pitfalls

Common developer experience (DX) mistakes in this domain.

| Pitfall | User (Developer) Impact | Better Approach |
|---------|-------------------------|-----------------|
| **Hardcoded frame lengths** | Shifting a scene earlier/later breaks all subsequent scene timings. | Use Remotion's `<Sequence>` and relative frame math, or layout components dynamically so timings are relative. |
| **Ignoring the two-layer architecture** | Text is blurry because it's rendered inside WebGL. | Keep typography in the crisp HTML/CSS DOM layer, synchronized via `useCurrentFrame()`. |

## "Looks Done But Isn't" Checklist

Things that appear complete in the Studio but will fail during export.

- [ ] **Animations:** Are driven by `useCurrentFrame()` and NOT `useFrame(..., delta)`.
- [ ] **Randomness:** Uses Remotion's `random()` with a fixed seed, NO `Math.random()`.
- [ ] **Asset Loading:** Uses `delayRender()` for all GLTFs, textures, and custom fonts.
- [ ] **Sequences in 3D:** All `<Sequence>` tags inside `<ThreeCanvas>` have `layout="none"`.
- [ ] **Z-Indexing:** 2D DOM layer is strictly positioned above the WebGL canvas layer.

## Recovery Strategies

When pitfalls occur despite prevention, how to recover.

| Pitfall | Recovery Cost | Recovery Steps |
|---------|---------------|----------------|
| Non-deterministic animation found | HIGH | Identify the rogue `useFrame` or `Math.random`, rewrite logic to calculate state purely based on `useCurrentFrame()`. |
| Render pipeline OOM crash | HIGH | Strip out post-processing, lower polygon counts, or switch from Lambda to dedicated GPU rendering instances. |
| Textures "popping" | LOW | Wrap the asset loading logic with `delayRender()` and `continueRender()`. |

## Pitfall-to-Phase Mapping

How roadmap phases should address these pitfalls.

| Pitfall | Prevention Phase | Verification |
|---------|------------------|--------------|
| Determinism Trap | Core Architecture & Shared Utilities | Verify all shared 3D components use `useCurrentFrame` in PR reviews. Export a 10s test clip and check for jumps. |
| Invalid Component Nesting | Core Architecture & Scene Setup | Ensure ESLint or team conventions enforce `layout="none"` on `<Sequence>` inside `<ThreeCanvas>`. |
| Premature Frame Capture | Asset Pipeline / Root Composition | Test rendering with network throttling to ensure `delayRender` properly holds the frame. |
| Z-Fighting & HTML Desync | Core Architecture (Two-Layer Structure) | Verify 3D components do not use Drei's `<Html>`. Ensure absolute positioning of DOM overlay. |

## Sources

- Remotion Official Documentation: `@remotion/three` integration and Troubleshooting
- Official "gotchas" regarding Three.js frameloops and determinism
- R3F GitHub Issues on Remotion integration
- Team context: Validated constraints on determinism and two-layer scene structure

---
*Pitfalls research for: Programmatic 3D Video Generation*
*Researched: 2026-02-28*
