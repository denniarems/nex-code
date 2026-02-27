# Coding Conventions

**Analysis Date:** 2024-05-24

## Naming Patterns

**Files:**
- React Components: PascalCase (`src/Scene.tsx`, `src/Root.tsx`, `src/Phone.tsx`)
- Helper modules: kebab-case (`src/helpers/get-media-metadata.ts`, `src/helpers/layout.ts`, `src/helpers/rounded-rectangle.ts`)

**Functions:**
- React Components: PascalCase (`export const Scene: React.FC = () => {}`)
- Utility functions: camelCase (`export const getMediaMetadata = async () => {}`)

**Variables:**
- Variables: camelCase (`container`, `aspectRatio`)

**Types:**
- Type declarations: PascalCase (`MyCompSchemaType`, `MediabunnyMetadata`)
- Schemas: camelCase (`myCompSchema`)

## Code Style

**Formatting:**
- Prettier
- Settings: `useTabs: false`, `bracketSpacing: true`, `tabWidth: 2` (`.prettierrc`)

**Linting:**
- ESLint (`@remotion/eslint-config-flat`)
- Key settings: TypeScript strict mode (`tsconfig.json`: `strict: true`, `noUnusedLocals: true`)

## Import Organization

**Order:**
1. External dependencies (e.g. `@remotion/three`, `react`, `remotion`, `zod`)
2. Local module imports (e.g. `./Scene`, `./helpers/get-media-metadata`)

**Path Aliases:**
- None detected (relative paths used like `./helpers/layout`)

## Error Handling

**Patterns:**
- Explicit null/undefined checks, throwing standard Error instances.
- Components: `if (!videoSrc) { throw new Error("Video source is not available"); }` in `src/Scene.tsx`
- Helpers: `if (!videoTrack) { throw new Error(`Video track not found in source: \${src}`); }` in `src/helpers/get-media-metadata.ts`

## Logging

**Framework:** None detected (uses standard `console` if any).

**Patterns:**
- No extensive logging pattern detected. `throw new Error(...)` is the primary failure mode mechanism.

## Comments

**When to Comment:**
- Minimal inline comments. Block comments are used to explain getting started steps or external doc links (e.g., in `src/Root.tsx`).

**JSDoc/TSDoc:**
- Not typically used in this codebase.

## Function Design

**Size:** Small, single-responsibility helper functions. Component functions handle multiple hooks.

**Parameters:**
- React components use destructuring with explicit typing (e.g., `{ baseScale, phoneColor, mediaMetadata, videoSrc }` in `src/Scene.tsx`).

**Return Values:**
- Types are explicitly defined (e.g. `React.FC` for components) or derived (`Awaited<ReturnType<typeof getMediaMetadata>>` in `src/helpers/get-media-metadata.ts`).

## Module Design

**Exports:**
- Named exports are strictly used across the codebase (`export const Scene`, `export const getMediaMetadata`, `export const RemotionRoot`). Default exports are only used for configuration (e.g., `eslint.config.mjs`).

**Barrel Files:**
- Not used.

---

*Convention analysis: 2024-05-24*
