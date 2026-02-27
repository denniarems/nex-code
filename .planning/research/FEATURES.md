# Feature Research

**Domain:** Programmatic 3D Video Generation (Remotion + React Three Fiber)
**Researched:** 2024-05-24 (Current Context)
**Confidence:** HIGH

## Feature Landscape

### Table Stakes (Users Expect These)

Features users assume exist in a programmatic video generation product. Missing these = product feels incomplete or broken.

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| **Deterministic Frame Rendering** | Core requirement for Remotion; animations must look identical on every render. | MEDIUM | Replaces `useFrame` with `useCurrentFrame()`. Removes `Math.random` in favor of seeded randoms or mathematical curves. |
| **Two-Layer Composition (DOM + R3F)** | Text in WebGL often looks blurry or handles layout poorly. Users expect crisp typography. | LOW | Uses HTML/CSS for typography/UI overlays and an R3F `<ThreeCanvas>` strictly for the 3D background. |
| **Asset Preloading** | Videos with popping models or missing textures are unacceptable. | LOW | Heavy use of `@react-three/drei`'s `useGLTF.preload()` and `useTexture.preload()` outside the render tree. |
| **Dynamic Data Injection** | The primary reason to use programmatic video instead of After Effects. | LOW | Passing JSON props (titles, statistics, colors) directly into the Root composition to drive both 2D text and 3D scenes. |

### Differentiators (Competitive Advantage)

Features that set the product apart. Not required, but highly valuable for scalability and user experience.

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| **Zod-Powered Visual Editing** | Allows non-technical users to tweak 3D variables (colors, camera angles) via Remotion Studio UI. | MEDIUM | Exposes composition props via Zod schemas, creating a seamless editor experience without touching code. |
| **Data-Driven 3D Geometry** | Converts abstract data (e.g., market size, node graphs) into procedural 3D elements. | HIGH | Requires custom Three.js math to map data payloads to buffer geometries or instanced meshes dynamically. |
| **Deployable Studio Editor** | Empowers clients/investors to preview and adjust the pitch video via a web browser. | MEDIUM | Leveraging Remotion's ability to bundle the Studio into a static site deployment. |
| **Programmatic Pre-computation** | Fetches live data or calculates complex 3D paths before the video starts rendering. | MEDIUM | Utilizes Remotion's `calculateMetadata()` API to prevent over-fetching or multi-threading render bottlenecks. |

### Anti-Features (Commonly Requested, Often Problematic)

Features that seem good but create significant architectural or performance problems in headless rendering.

| Feature | Why Requested | Why Problematic | Alternative |
|---------|---------------|-----------------|-------------|
| **Real-Time Physics (Cannon.js / Rapier)** | To make 3D elements look natural and dynamic (e.g., falling objects). | Physics engines rely on deltas and are non-deterministic, causing glitches and inconsistencies across rendered frames. | Bake physics into keyframes externally, or use mathematical functions (springs, sine waves) driven by `useCurrentFrame()`. |
| **Heavy R3F Post-Processing** | To add bloom, SSR, or SSAO via `EffectComposer` for a cinematic look. | Exponentially increases Remotion render times, especially at 1080p/4K and 30/60fps. | Bake lighting and shadows directly into textures, or apply CSS filters (e.g., `drop-shadow`, `blur`) on the 2D DOM layer. |
| **HTML5 `<video>` Textures** | To map a video onto a 3D plane or screen. | Standard video tags skip frames or flicker when rendered in headless Chromium by Remotion. | Use `@remotion/three`'s `useOffthreadVideoTexture()` for frame-perfect synchronization. |
| **State Updates in Render Loop** | Using `setState` to update 3D positions over time. | Triggers React's scheduler, severely degrading rendering performance. | Derive all positional and rotational values mathematically from `useCurrentFrame()`. |

## Feature Dependencies

```text
[Deterministic Frame Rendering]
    └──requires──> [Math / Spring Animation Utilities]

[Two-Layer Composition]
    └──requires──> [Deterministic Frame Rendering]
                       └──requires──> [Shared Frame Context]

[Zod-Powered Visual Editing] ──enhances──> [Dynamic Data Injection]

[Real-Time Physics] ──conflicts──> [Deterministic Frame Rendering]
```

### Dependency Notes

- **[Two-Layer Composition] requires [Deterministic Frame Rendering]:** Both the DOM animations and 3D animations must perfectly synchronize using the exact same frame index.
- **[Zod-Powered Visual Editing] enhances [Dynamic Data Injection]:** Zod provides a type-safe schema and a UI for the data injected into the video.
- **[Real-Time Physics] conflicts with [Deterministic Frame Rendering]:** Remotion requires frame-level predictability, which physics engines inherently break.

## MVP Definition

### Launch With (v1)

Minimum viable product — what's needed to validate the concept and produce a high-quality, fixed pitch video.

- [x] **Deterministic Frame Rendering** — Essential for successful video export.
- [x] **Two-Layer Composition** — Essential for crisp text and performant 3D backgrounds.
- [x] **Dynamic Data Injection** — Core value of programmatic generation.
- [x] **Asset Preloading** — Ensures render stability.

### Add After Validation (v1.x)

Features to add once core rendering and scene transitions are working flawlessly.

- [ ] **Zod-Powered Visual Editing** — Triggered when non-developers need to modify the pitch deck.
- [ ] **Data-Driven 3D Geometry** — Triggered when hardcoded scenes need to become dynamic templates.

### Future Consideration (v2+)

Features to defer until product-market fit is established and scale is required.

- [ ] **Deployable Studio Editor** — Defer until there is a need for external client self-service.
- [ ] **Programmatic Pre-computation** — Defer until external API integration (like live market data) is strictly required.

## Feature Prioritization Matrix

| Feature | User Value | Implementation Cost | Priority |
|---------|------------|---------------------|----------|
| Deterministic Frame Rendering | HIGH | HIGH | P1 |
| Two-Layer Composition | HIGH | LOW | P1 |
| Dynamic Data Injection | HIGH | LOW | P1 |
| Asset Preloading | HIGH | LOW | P1 |
| Zod-Powered Visual Editing | MEDIUM | MEDIUM | P2 |
| Data-Driven 3D Geometry | HIGH | HIGH | P2 |
| Deployable Studio Editor | MEDIUM | LOW | P3 |
| Programmatic Pre-computation | LOW | MEDIUM | P3 |

**Priority key:**
- P1: Must have for launch
- P2: Should have, add when possible
- P3: Nice to have, future consideration

## Competitor Feature Analysis

| Feature | After Effects (Traditional) | WebGL Web Pages | Our Approach (Remotion + R3F) |
|---------|-----------------------------|-----------------|-------------------------------|
| **Rendering** | Manual, slow, hard to automate. | Real-time, varying quality by device. | Automated, CI/CD friendly, high fidelity headless render. |
| **Typography** | Excellent, but difficult to update programmatically. | Blurry if in WebGL, okay if DOM overlay. | Perfect DOM overlay, programmatically updatable. |
| **Animation Control** | Keyframes in UI. | `useFrame` or requestAnimationFrame. | Pure function of `useCurrentFrame()`. |

## Sources

- Remotion Official Documentation & `@remotion/three` Best Practices (2024 updates).
- React Three Fiber (`@react-three/fiber`) performance guidelines for headless environments.
- Community patterns for deterministic rendering in Remotion.

---
*Feature research for: Programmatic 3D Video Generation*
*Researched: 2024-05-24*