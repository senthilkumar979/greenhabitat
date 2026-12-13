# GreenHabitat — Interactive 3D Digital Twin

Batch 03 adds a dimension-based 3D reference model for the proposed three-acre integrated farm, learning and technology campus in Tamil Nadu.

## Batch 03

- 110.184 × 110.184 m square reference envelope; 1 scene unit represents 1 metre.
- Drone, top-down and ground-perspective camera presets.
- Selectable nine-zone model with area, dimensions and planning notes.
- Circular ODC / MentorBridge building and central courtyard.
- Separate north-east private villa and southern circular campus.
- 1,000 m² pond and 400-fish initial planning target.
- Elevated poultry shelter over part of the pond, support columns, protected ramp and four rotational paddock representations.
- Dairy/goat habitat, cultivation rows, utility/solar concept and landscape buffers.
- Initial targets: 3 cows, 15 goats, 50 hens and 400 fish.

## Conceptual land allocation

| Zone | Area |
|---|---:|
| Circular campus | 1,600 m² |
| Private villa | 650 m² |
| Fish pond | 1,000 m² |
| Poultry system | 1,100 m² |
| Dairy and goats | 1,500 m² |
| Fodder and cultivation | 2,800 m² |
| Roads and parking | 1,200 m² |
| Utilities and storage | 650 m² |
| Green buffer and expansion | 1,640.6 m² |
| **Total** | **12,140.6 m²** |

The 1,640.6 m² buffer allocation includes the earlier 840 m² plus the 800.6 m² area reconciliation reserve. Its final polygon geometry is not surveyed or validated. The 1,200 m² mobility allocation is a distributed allowance; exact road polygons and vehicle turning paths remain to be resolved against actual entrance positions.

## Coordinate convention

- Origin: south-west corner (0, 0).
- X increases east; Y increases north.
- North is shown at the top.
- The 3D scene uses metres as model units and maps north to positive Z.
- The square is a reference envelope only; a future plot may have a different boundary.

## Validation boundaries

No actual plot has been acquired or surveyed. Boundary, access, setbacks, soil, water availability, flood risk and planning permissions remain unverified. The scene is a dimension-based visual reference for principal zone envelopes; not every object, path or landscape element is a cadastral-scale polygon. Roads, turning radii, emergency access, drainage, structural design and agricultural carrying capacity require further validation. Poultry manure must not be discharged into fish water without controlled nutrient management. No live farm, financial or production simulation, database, PIN or IP allowlist is implemented.

## Development

React 19, TypeScript, Vite 7, Three.js, React Three Fiber and Drei.

Use pnpm install, pnpm dev, pnpm typecheck and pnpm build.

Production: https://greenhabitat-omega.vercel.app/
Repository: https://github.com/senthilkumar979/greenhabitat

Batch 03 changes are not live until reviewed, merged into main and successfully deployed by Vercel.
