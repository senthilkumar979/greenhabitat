# GreenHabitat — Interactive 3D Digital Twin

Batch 04 introduces a coordinate-based 2D reference plan and aligns the 3D zone envelopes to its seven rectangular zone placements.

## Batch 04 reference geometry

- Reference plot: 110.184 × 110.184 m (12,140.6 m² nominal; exact square side produces a negligible rounding difference).
- North is +Y in the 2D plan and +Z in the 3D scene.
- Coordinate origin: south-west property corner.
- Provisional 3 m boundary-clearance line on all four sides; this is a planning assumption, not a confirmed statutory setback.
- Interior envelope inside the clearance line: 104.184 × 104.184 m.
- Fish scenario retained at 400 fish in the 1,000 m² pond.

## Coordinate schedule

Coordinates below are measured from the south-west corner of the property. X increases east; Y increases north. All listed rectangles are inside the provisional 3 m clearance line.

| Zone | X (m) | Y (m) | Width (m) | Depth (m) | Area |
|---|---:|---:|---:|---:|---:|
| Fodder & cultivation | 3.000 | 3.000 | 70 | 40 | 2,800 m² |
| Circular campus | 3.000 | 43.000 | 40 | 40 | 1,600 m² |
| Dairy & goats | 73.000 | 3.000 | 30 | 50 | 1,500 m² |
| Poultry system | 3.000 | 83.000 | 50 | 22 | 1,100 m² |
| Fish pond | 43.000 | 43.000 | 25 | 40 | 1,000 m² |
| Private villa | 68.000 | 53.000 | 26 | 25 | 650 m² |
| Utilities & storage | 68.000 | 78.000 | 25 | 26 | 650 m² |

The seven rectangular envelopes total 9,300 m². They do not overlap and fit inside the 104.184 m square interior. Several intentionally share boundaries; actual construction clearances between buildings, livestock areas and water infrastructure must be designed separately.

## Area reconciliation and unresolved geometry

The site allocation schedule remains:
- Seven fixed zone envelopes: 9,300 m².
- Arrival, roads and parking: 1,200 m² allocation.
- Green buffer and expansion: 1,640.6 m² allocation.
- Total: 12,140.6 m².

The 3 m perimeter band is approximately 1,286.2 m². The interior area is approximately 10,854.3 m², leaving approximately 1,554.3 m² after the seven zone envelopes. The arithmetic can accommodate a 1,200 m² mobility allocation and approximately 354.3 m² of additional interior landscape/reserve, while the perimeter band forms the balance of the 1,640.6 m² buffer allocation.

**Important:** Batch 04 currently visualises the seven non-overlapping zone envelopes and the 3 m clearance line. It does not yet polygonise and validate the 1,200 m² road/parking network, its continuous access to every zone, or the remaining landscape polygons. The hatched area in the 2D view is an unallocated remainder, not an approved road or landscape design. No claim is made that vehicle turning, emergency access, drainage, statutory setbacks or operational separation are solved.

## Existing 3D concept

The 3D scene's principal zone envelope centres and dimensions have been moved to match the Batch 04 coordinate placements. Building details, internal layouts, road geometry, paddock welfare dimensions and the elevated poultry-to-pond structure remain conceptual.

## Planning and safety limitations

No actual plot has been acquired or surveyed. Boundary shape, entrance location, setbacks, soil, water availability, flood risk, local planning permissions, fire access, structural design and agricultural carrying capacity require professional/site-specific validation. The 3 m clearance is not legal advice. Poultry manure must not be discharged into fish water without controlled nutrient management. No live farm, financial or production simulation, database, PIN or IP allowlist is implemented.

## Development

React 19, TypeScript, Vite 7, Three.js, React Three Fiber and Drei.

Use `pnpm install`, `pnpm dev`, `pnpm typecheck` and `pnpm build`.

Production: https://greenhabitat-omega.vercel.app/
Repository: https://github.com/senthilkumar979/greenhabitat
