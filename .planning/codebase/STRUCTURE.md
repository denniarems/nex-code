# Codebase Structure

**Analysis Date:** 2024-05-20

## Directory Layout

```
[project-root]/
├── .planning/       # Project metadata and technical analysis documents
├── public/          # Static video assets used as default or sample sources
├── src/             # Application source code and components
│   └── helpers/     # Pure mathematical, parsing, and layout functions
```

## Directory Purposes

**`src/`:**
- Purpose: Core logic for the Remotion 3D scene rendering.
- Contains: React components, TypeScript setup, R3F definitions.
- Key files: `Root.tsx`, `Scene.tsx`, `Phone.tsx`

**`src/helpers/`:**
- Purpose: Reusable, stateless logic for media properties, physics, and 3D geometry calculations.
- Contains: Pure TypeScript functions, constants.
- Key files: `layout.ts`, `get-media-metadata.ts`, `rounded-rectangle.ts`

**`public/`:**
- Purpose: Holds raw media assets that get statically bundled or accessed.
- Contains: MP4 files (`phone.mp4`, `tablet.mp4`).
- Key files: `phone.mp4`

## Key File Locations

**Entry Points:**
- `src/index.ts`: Binds `RemotionRoot` to the Remotion framework and registers compositions.
- `src/Root.tsx`: Defines the Remotion `Composition`, validates schemas via zod, and orchestrates initial data loading (`calculateMetadata`).

**Configuration:**
- `package.json`: Project dependencies and dev/build scripts (`dev`, `build`).
- `remotion.config.ts`: Configuration specific to Remotion's CLI and Studio.

**Core Logic:**
- `src/Scene.tsx`: Configures the 3D environment layout (lighting, R3F canvas setup) based on derived media metrics.
- `src/Phone.tsx`: The primary 3D model component that executes frame-by-frame animation, shapes materials, and renders video textures onto its screen surface.

**Testing:**
- Not currently present.

## Naming Conventions

**Files:**
- PascalCase for React components and component-exporting files: `Scene.tsx`, `RoundedBox.tsx`, `Phone.tsx`.
- kebab-case for utility and helper script files: `get-media-metadata.ts`, `rounded-rectangle.ts`.

**Directories:**
- camelCase or kebab-case standard (only lowercase directories like `src`, `helpers`, `public` present).

## Where to Add New Code

**New Feature (e.g., Adding a Laptop 3D model):**
- Implementation: Root React component in `src/Laptop.tsx` alongside `Phone.tsx`.
- Schema additions: `myCompSchema` inside `src/Scene.tsx`.
- Model geometry: Math and configuration functions in `src/helpers/laptop-layout.ts`.

**Utilities:**
- Shared constants or mathematical algorithms: `src/helpers/`

## Special Directories

**`.planning/`:**
- Purpose: Houses GSD technical documentation mapped by codebase analysis tools.
- Generated: Managed by AI agents.
- Committed: Yes.

**`public/`:**
- Purpose: Serves static files to Remotion components via `staticFile()`.
- Generated: No.
- Committed: Yes.

---

*Structure analysis: 2024-05-20*