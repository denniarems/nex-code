# Architecture

**Analysis Date:** 2024-05-20

## Pattern Overview

**Overall:** React Three Fiber (R3F) with Remotion

**Key Characteristics:**
- Declarative 3D scene definition using React Three Fiber and `@remotion/three`.
- Video manipulation and programmatic animation generation via Remotion core capabilities.
- Calculation of dynamic metadata (video dimensions, framerate) prior to rendering to inform 3D scene layout and sizing.
- Time-based animation driven by a central timeline frame, mapping variables mathematically rather than using keyframes.

## Layers

**Entry Layer:**
- Purpose: Bootstraps Remotion, defines compositions, and handles asynchronous pre-calculation of media metadata.
- Location: `src/index.ts`, `src/Root.tsx`
- Contains: Core Remotion APIs (`Composition`, `registerRoot`) and data fetching logic.
- Depends on: Media source paths and the `getMediaMetadata` helper.
- Used by: Remotion CLI and Studio.

**Scene Assembly:**
- Purpose: Configures the 3D canvas, lighting, and overarching scene layout based on dynamic metadata.
- Location: `src/Scene.tsx`
- Contains: R3F `ThreeCanvas`, ambient/point lights, and composition-wide layout calculations.
- Depends on: Calculated metadata and 3D layout helper functions.
- Used by: `Root.tsx` composition.

**3D Components:**
- Purpose: Renders explicit 3D meshes, textures, and manages object-specific animations over time.
- Location: `src/Phone.tsx`, `src/RoundedBox.tsx`
- Contains: R3F `<group>`, `<mesh>`, `<meshPhongMaterial>`, and Remotion animation hooks (`useCurrentFrame`, `interpolate`, `spring`).
- Depends on: `PhoneLayout` configuration and video context.
- Used by: `Scene.tsx`.

**Helpers & Utilities:**
- Purpose: Provides stateless pure functions for mathematical 3D layout, geometry building, and external media parsing.
- Location: `src/helpers/`
- Contains: TypeScript algorithms without side effects or React state.
- Depends on: Base scale metrics or external libraries like `mediabunny` or `three`.
- Used by: React components throughout `src/`.

## Data Flow

**Video Metadata & Layout Flow:**

1. `Root.tsx` triggers `calculateMetadata` before the composition starts.
2. `getMediaMetadata.ts` parses the target video using `mediabunny`, returning dimensions and duration.
3. Metadata is passed as props to the `Scene` component.
4. `Scene.tsx` derives an aspect ratio and calls `getPhoneLayout` to map video dimensions to 3D spatial units.
5. The resulting layout config and video source are passed to `Phone.tsx` to construct and map the video texture onto the 3D object.

**State Management:**
- **Global Time:** Managed entirely by Remotion's timeline via hooks (`useCurrentFrame`, `useVideoConfig`).
- **3D Context:** Handled by React Three Fiber's `useThree` hook to mutate the camera or invalidate frames.
- **Derived State:** React `useMemo` is heavily leveraged to cache complex layout definitions, aspect ratios, and geometry calculations (e.g., `roundedRect`) to avoid recreating objects on every frame tick.

## Key Abstractions

**Layout Transformation:**
- Purpose: Translates dynamic 2D video aspect ratios into 3D measurements for device models and screens.
- Examples: `src/helpers/layout.ts`
- Pattern: Functional mapping returning strictly typed layout configurations (`PhoneLayout`).

**Media Parsing:**
- Purpose: Extracts physical attributes from raw video URLs/sources.
- Examples: `src/helpers/get-media-metadata.ts`
- Pattern: Asynchronous SDK wrapping returning a standardized `MediabunnyMetadata` object.

## Entry Points

**Remotion Application Root:**
- Location: `src/index.ts`
- Triggers: Execution of `remotion studio` or `remotion bundle`.
- Responsibilities: Binds the React tree to the Remotion framework via `registerRoot`.

**Main Composition:**
- Location: `src/Root.tsx`
- Triggers: Registered and rendered by Remotion.
- Responsibilities: Exposes configurable schema props, executes `calculateMetadata` on build/mount, and instantiates the primary `Scene`.

## Error Handling

**Strategy:** Fail-fast validation with explicit runtime exceptions.

**Patterns:**
- Throwing synchronous errors in React components if critical calculated context is null or missing (e.g., `if (!mediaMetadata) throw new Error("...")`).
- Enforcing schema validation on composition props using `@remotion/zod-types`.

## Cross-Cutting Concerns

**Animation:** Handled via declarative, math-based interpolation bound to the global video frame (`interpolate()`, `spring()`).
**3D Reactivity:** Driven by `@react-three/fiber` where components imperatively update the scene or camera via the `useThree` hook context.
**Asset Loading:** Leverages Remotion's `staticFile` method to safely reference static media across development and build environments.

---

*Architecture analysis: 2024-05-20*