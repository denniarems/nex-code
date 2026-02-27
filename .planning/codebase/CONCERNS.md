# Codebase Concerns

**Analysis Date:** 2024-05-24

## Tech Debt

**Unused Component Props:**
- Issue: `deviceType` is included in `MyCompSchemaType` and passed to `Scene` via Remotion, but is entirely ignored by the `Scene` component's render function.
- Files: `src/Scene.tsx`
- Impact: Confusing developer experience, as changing `deviceType` might be expected to change the 3D model properties, but it only changes the injected `videoSrc` within `Root.tsx`.
- Fix approach: Either destructure and utilize `deviceType` to switch 3D models (e.g., swapping a Phone model for a Tablet model), or document clearly that it's only a metadata injection hook.

**Missing TypeScript/Zod Validations for Props:**
- Issue: `mediaMetadata` and `videoSrc` are typed as potentially `null` in `Scene.tsx`, forcing a manual `throw new Error(...)`.
- Files: `src/Scene.tsx`
- Impact: Requires runtime type assertions. If Remotion's `calculateMetadata` ever fails, this immediately crashes the React app without a proper error boundary.
- Fix approach: Implement an Error Boundary around `ThreeCanvas` or guarantee non-nulls at the schema level if Remotion supports it.

## Known Bugs

**None discovered natively, but structural logic risks exist.**
- Symptoms: N/A
- Files: N/A
- Trigger: N/A
- Workaround: N/A

## Security Considerations

**Dependencies / Package Execution:**
- Risk: Loading external videos or malicious sources through `videoSrc`.
- Files: `src/Root.tsx`, `src/Scene.tsx`
- Current mitigation: Videos are loaded using Remotion's `staticFile` pointing to local files.
- Recommendations: If this is ever hooked up to dynamic URLs, implement strict sanitization and CSP headers for the video sources.

## Performance Bottlenecks

**Frame-by-Frame Canvas Redrawing:**
- Problem: The `Phone.tsx` component extracts every single video frame, draws it to an `OffscreenCanvas` (`context.drawImage`), and forces a `Three.js` texture update (`texture.needsUpdate = true; invalidate();`).
- Files: `src/Phone.tsx`
- Cause: React Three Fiber does not have a native "Video to mesh material" mapping that works out-of-the-box with Remotion's exact frame syncing, forcing manual canvas ping-ponging.
- Improvement path: Monitor performance on large 4K video files. If it lags, look into utilizing WebGL shaders or Remotion's experimental `<VideoTexture>` hooks to bypass the 2D CPU canvas layer completely.

## Fragile Areas

**Geometric Magic Numbers:**
- Files: `src/helpers/layout.ts`
- Why fragile: The 3D layout calculations heavily rely on magic multipliers (`0.15`, `0.04`, `0.07`) to determine phone thickness, bevels, and screen radii.
- Safe modification: Any change to `baseScale` or extreme aspect ratios will blindly scale these multipliers. Test thoroughly on narrow vs ultra-wide aspect ratios before tweaking.
- Test coverage: Completely missing. These math functions are highly vulnerable to regression.

**OffscreenCanvas Dependency:**
- Files: `src/Phone.tsx`
- Why fragile: Directly instantiates `new OffscreenCanvas(...)` which may fail in certain constrained CI/CD environments or older headless browsers.
- Safe modification: Add feature detection or fallback to standard `document.createElement('canvas')`.

## Scaling Limits

**Device Profiles:**
- Current capacity: The code fundamentally renders a generic "rounded rectangle" 3D mesh scaled to the video's aspect ratio.
- Limit: It cannot easily scale to real-world specific device frames (like an iPhone 15 Pro with a Dynamic Island, or a specific iPad bezel).
- Scaling path: Replace the procedural `RoundedBox` geometry with actual `.gltf` / `.obj` 3D model imports for specific devices.

## Dependencies at Risk

**React Three Fiber & Remotion 3D:**
- Risk: The integration relies tightly on Remotion's ecosystem syncing with R3F (`useThree()`, `useVideoConfig()`, `invalidate()`).
- Impact: Upgrading either Three.js or Remotion might break the frame synchronization logic.
- Migration plan: Keep `@remotion/three` and Three.js versions strictly pinned.

## Missing Critical Features

**None for the current scope.**
- Problem: N/A
- Blocks: N/A

## Test Coverage Gaps

**Total Lack of Tests:**
- What's not tested: The entire application. There are 0 test files (`.test.ts` or `.spec.ts`) in the repository.
- Files: `src/**/*.ts`, `src/**/*.tsx`
- Risk: Refactoring the math in `layout.ts` or `rounded-rectangle.ts` can visually break the 3D meshes and it will only be caught by human visual review.
- Priority: High. Unit tests should be immediately added for `src/helpers/layout.ts` and `src/helpers/rounded-rectangle.ts`.
