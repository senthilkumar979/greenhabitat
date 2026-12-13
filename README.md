# GreenHabitat — Interactive 3D Digital Twin

Browser-based 3D concept model for a proposed three-acre integrated farm, learning and technology campus in Tamil Nadu, India.

> **Status:** Batch 01 visual prototype. Production deployment: https://greenhabitat-omega.vercel.app/ . This is a concept communication and early spatial exploration tool, not a surveyed site plan, statutory submission, engineering design, construction document or validated agricultural simulation.

## Batch 01 features

- Interactive Three.js scene with orbit, pan and zoom.
- Drone, top-down and ground-perspective camera presets.
- Selectable zones, details panel and zone legend.
- Circular ODC / MentorBridge building concept with central courtyard.
- Separate private villa, aquaculture pond, elevated poultry concept and rotational paddocks.
- Dairy / goat habitat, cultivation, utilities / solar, arrival / parking and green buffer / expansion.
- Initial scenario assumptions: 3 cows, 15 goats, 50 hens and 500 fish.

## Provisional land schedule

| Zone | Area |
|---|---:|
| Circular campus | 1,600 m² |
| Private villa | 650 m² |
| Fish pond | 1,800 m² |
| Poultry system | 1,100 m² |
| Dairy and goats | 1,500 m² |
| Fodder and cultivation | 2,800 m² |
| Roads and parking | 1,200 m² |
| Utilities and storage | 650 m² |
| Green buffer and expansion | 840 m² |
| **Total** | **12,140 m²** |

Three acres equals 12,140.6 m². The schedule is rounded to whole square metres. The 110.2 × 110.2 m scene envelope is an equivalent-area square reference only; the future plot may have a different boundary. **Scene object footprints are illustrative and are not scaled to the area schedule.** Do not infer that the zones are dimensionally packed without overlap. Survey-based geometry and a dimensioned masterplan remain future work.

## Technology and local development

React 19, TypeScript, Vite 7, Three.js, React Three Fiber, Drei and Lucide React.

Requirements: Node.js 20.19+ or 22.12+, npm 10+.

```bash
npm install
npm run dev
npm run typecheck
npm run build
npm run preview
```

## Validation

Batch 01 review: `npm run typecheck` and `npm run build` pass in the review environment. Vite reports a minified JavaScript chunk larger than 500 kB; this is a performance optimisation item, not a build failure.

## Known limitations and safety boundaries

- No plot has been acquired or surveyed. Boundary, orientation, setbacks, access, soil, water availability, flood risk and land-use permissions are unverified.
- Zone labels show provisional allocations; scene footprints are not area-scaled.
- The 840 m² buffer is a planning allowance, not a validated statutory setback or proven biosecurity buffer.
- Interiors, detailed terrain, realistic animals, full poultry mesh/fencing, farm circulation and dimensioned civil works are incomplete.
- Poultry-over-pond is conceptual. Structural design, foundations, corrosion protection, welfare and biosecurity need qualified review. Do not discharge raw poultry manure directly into fish water.
- No live feed, water, energy, production or financial simulation exists.
- No database, app-level PIN, IP allowlist or application authentication is implemented. The public deployment is openly accessible; do not enter private information.

## Deployment

- Hosting: Vercel
- Production URL: https://greenhabitat-omega.vercel.app/
- Repository: https://github.com/senthilkumar979/greenhabitat
- Production branch at review: `main`
- Deployment at review: `READY`; app document and bundled assets returned HTTP 200.

Changes on the Batch 01 review branch are not live until reviewed, merged into the production branch and successfully deployed by Vercel.
