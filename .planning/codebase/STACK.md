# Technology Stack

**Analysis Date:** 2025-01-29

## Languages

**Primary:**
- TypeScript 5.9.3 - Core logic and main component development (`src/**/*.ts`, `src/**/*.tsx`)

**Secondary:**
- React JSX/TSX - Used for Remotion layouts and 3D scenes

## Runtime

**Environment:**
- Node.js / Bun - Server/Build runtime, inferred from config files and `bun.lock`

**Package Manager:**
- Bun
- Lockfile: present (`bun.lock`)

## Frameworks

**Core:**
- React 19.2.3 - UI and Component framework
- Remotion 4.0.429 - Programmatic video rendering framework (`@remotion/core`, etc.)
- Three.js 0.178.0 & React Three Fiber 9.2.0 - 3D graphics rendering

**Testing:**
- Not detected

**Build/Dev:**
- Remotion CLI 4.0.429 - Development studio and production bundler
- ESLint 9.19.0 - Code linting (`eslint.config.mjs`)
- Prettier 3.8.1 - Code formatting (`.prettierrc`)
- Tailwind CSS v4 - Styling (via `@remotion/tailwind-v4`)

## Key Dependencies

**Critical:**
- `@remotion/three` 4.0.429 - Bridge for 3D elements in video composition
- `zod` 4.3.6 - Schema validation for composition props
- `mediabunny` 1.34.4 - Media parsing and metadata extraction (`src/helpers/get-media-metadata.ts`)

**Infrastructure:**
- `@remotion/media`, `@remotion/transitions`, `@remotion/motion-blur` - Specialized video composition tools

## Configuration

**Environment:**
- Not strictly configured via `.env` files locally
- No external secrets required for base rendering

**Build:**
- `tsconfig.json`
- `remotion.config.ts` - Contains Chromium OpenGL renderer settings (`angle`)
- `eslint.config.mjs`
- `package.json`

## Platform Requirements

**Development:**
- Bun runtime for dependency installation and scripts (`bun run dev` translates to `remotion studio`)
- Chromium/WebGL support for Remotion rendering (configured with `angle` OpenGL renderer in `remotion.config.ts`)

**Production:**
- Node.js or serverless environment capable of running Remotion bundle rendering pipelines

---

*Stack analysis: 2025-01-29*