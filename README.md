# GreenHabitat — Interactive 3D Digital Twin

A browser-based, interactive concept model for a proposed three-acre integrated farm, learning and technology campus in Dindigul, Tamil Nadu.

> **Prototype status:** This is a visual planning prototype. All site geometry, allocations, quantities and operational values are provisional. It is not a surveyed site plan, engineering drawing, construction document or validated agricultural simulation.

## Features in this first batch

- Interactive 3D site scene with orbit, zoom and pan controls.
- Drone, top-down and ground-perspective camera presets.
- Selectable campus zones with descriptions and provisional area labels.
- Circular ODC and MentorBridge building with central courtyard.
- Separate private villa, aquaculture pond, elevated poultry concept and multiple paddocks.
- Dairy/goat habitat, cultivation beds, utilities/solar and arrival/parking zones.
- Initial scenario indicators for 3 cows, 15 goats, 50 hens and 500 fish.
- Responsive dashboard layout.

## Technology

- React 19 + TypeScript
- Vite 7
- Three.js
- React Three Fiber + Drei
- Lucide React

## Requirements

- Node.js 20.19+ or 22.12+
- npm 10+

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Validate

```bash
npm run typecheck
npm run build
npm run preview
```

## Project structure

```text
src/
  components/SiteScene.tsx  # 3D site scene and selectable geometry
  data.ts                   # Zone definitions and provisional metrics
  App.tsx                   # Dashboard shell and interactions
  styles.css                # Application styling
  main.tsx                  # React entry point
```

## Current limitations / next batches

- The site geometry is illustrative and not yet dimensionally reconciled to a survey or a final spatial masterplan.
- Building interiors, realistic architectural assets, animal models and detailed terrain are not yet included.
- The water, feed, energy and financial figures are not yet a live simulation.
- No database, authentication, shared PIN, IP allowlist or deployment configuration is enabled in this first visual batch.
- The current model is designed to be refined batch-by-batch before production use.

## Deployment

Deployment is intentionally not configured or triggered yet. The intended sequence is to review the local build, push the source to GitHub, and only then explicitly approve a Vercel deployment.
