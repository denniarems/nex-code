# External Integrations

**Analysis Date:** 2025-01-29

## APIs & External Services

**Media Processing:**
- Mediabunny - Local library used for calculating video metrics (duration, dimensions, framerate) from URL sources.
  - SDK/Client: `mediabunny`
  - Implementation: `src/helpers/get-media-metadata.ts` extracting stats from `UrlSource`.

## Data Storage

**Databases:**
- None detected locally

**File Storage:**
- Local filesystem only (`public/` directory for static files, bundled via `remotion` static file helpers).

**Caching:**
- None detected

## Authentication & Identity

**Auth Provider:**
- Custom / None - The application is a local video generation studio without user accounts or auth flows.

## Monitoring & Observability

**Error Tracking:**
- None detected

**Logs:**
- Standard console output via Remotion CLI/React.

## CI/CD & Deployment

**Hosting:**
- Unspecified/None locally detected - Remotion can be deployed via AWS Lambda, GCP, or run in CLI.

**CI Pipeline:**
- None detected locally (`.github/workflows` empty or missing).

## Environment Configuration

**Required env vars:**
- None required for core application startup

**Secrets location:**
- Not applicable

## Webhooks & Callbacks

**Incoming:**
- None

**Outgoing:**
- None

---

*Integration audit: 2025-01-29*