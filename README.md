# GreenHabitat — Interactive 3D Digital Twin

GreenHabitat is a concept digital twin for a mixed-use farm and community campus in Tamil Nadu. MentorBridge is planned as an informal, not-for-profit community centre for free mentoring, occasional workshops and community meetups; it is not currently intended as a formal school, college or registered vocational-training institute. The ODC is a separate operational use and requires independent occupancy review.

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

Use `pnpm install`, `pnpm dev`, `pnpm typecheck`, `pnpm validate:site-plan` and `pnpm build`. The production build runs the geometry validator before TypeScript and Vite.

Production: https://greenhabitat-omega.vercel.app/
Repository: https://github.com/senthilkumar979/greenhabitat


## Batch 05 — circulation and landscape feasibility audit

Batch 05 adds a quantitative audit to the 2D plan. It deliberately does not draw unverified roads as if they were approved routes.

### Residual-area calculation

Using the rounded 110.184 m square reference side and 3 m perimeter clearance:
- Total square area: 12,140.514 m² (the project schedule uses 12,140.6 m², a 0.086 m² rounding difference).
- Interior after the 3 m perimeter band: 10,854.306 m².
- Seven zone envelopes: 9,300 m².
- Residual interior: 1,554.306 m².
- Mobility allocation target: 1,200 m².
- Remaining interior landscape reserve: approximately 354.306 m².
- Perimeter band: approximately 1,286.208 m².
- Combined interior reserve and perimeter band: approximately 1,640.514 m², consistent with the 1,640.6 m² schedule within rounding.

### Connectivity findings

A rectangular-cell decomposition of the current seven zone envelopes yields:
- One connected residual component of approximately 1,504.306 m².
- One isolated 50 m² residual pocket between the pond and livestock blocks.
- The connected residual component includes narrow strips: a 1 m pinch and a 2.184 m top strip.
- Under a provisional 4 m corridor-width test, the current layout does not provide a continuous route to every zone. This 4 m test is a design-screening assumption, not a statutory road-width determination.

### Batch 05 status

The app now shows the mobility and landscape area reconciliation and explicitly flags the access-layout failure. It does not claim that a 1,200 m² connected road network, vehicle turning areas, gate approach, emergency access or final landscape polygons have been designed. A subsequent spatial revision must move or reshape zone envelopes to introduce continuous routes while preserving required programme areas, then verify route connectivity and area totals computationally.

The 3 m perimeter clearance remains a provisional planning assumption, not a confirmed legal setback. No surveyed plot or entrance location is available.


## Batch 06 — south-entry circulation validation (work in progress)

Batch 06 records the agreed south-boundary main entrance assumption and adds a deterministic geometry check for a centred gate and a provisional 4 m northbound access-spine segment.

The test uses the current seven zone rectangles in south-west-origin coordinates. It computes corridor/zone intersection area, checks zone-to-zone overlap and checks that every zone rectangle remains inside the provisional 3 m boundary-clearance envelope. The dashed red line in the plan is a rejected diagnostic alignment, not a road.

This is an intermediate validation implementation, **not a completed circulation masterplan**. A single southbound spine test cannot establish connectivity to all seven zones, nor does it polygonise the 1,200 m² mobility allocation, parking, turning heads, fire access or the 1,640.6 m² green buffer. The zone arrangement still needs redesign and a full route-network polygon/graph validation before Batch 06 can be considered complete.


## Batch 06.1 — irregular-zone U-loop candidate

This candidate replaces the original seven-rectangle arrangement with area-controlled polygons and a connected perimeter access loop. It remains a concept layout, not a surveyed or construction plan.

### Coordinate framework

- Reference plot: 110.184 × 110.184 m.
- Provisional 3 m boundary-clearance line; not a statutory setback.
- Coordinates use the south-west property corner as (0,0), X east and Y north.
- The 3 m west and east lanes and 3 m north connector form a connected U-loop. A 3 × 3 m south gate approach connects to the west lane.

### Zone geometry and area schedule

| Zone | Area | Geometry |
|---|---:|---|
| Fodder & cultivation | 2,800 m² | Irregular polygon with a small eastward extension |
| Circular campus | 1,600 m² | Rectangular zone envelope; circular building remains a separate 36 m diameter concept |
| Dairy & goats | 1,500 m² | Rectangular zone envelope |
| Poultry system | 1,100 m² | Connected L-shaped polygon |
| Fish pond | 1,000 m² | Rectangular zone envelope |
| Private villa | 650 m² | North-east zone with east-lane frontage |
| Utilities & storage | 650 m² | Rectangular zone envelope |
| **Total** | **9,300 m²** | |

The polygons are checked using the shoelace area formula. Current coordinate rounding produces less than 0.1 m² deviation per polygon. Zone boundaries are constructed to be connected and non-overlapping.

### Mobility and green reconciliation

- 3 m U-loop lanes and north connector: 919.656 m².
- 3 × 3 m south gate approach: 9 m².
- Arrival / parking court: 271.344 m².
- Total mobility allocation: 1,200 m².
- Perimeter band: approximately 1,286.208 m²; 9 m² is assigned to the gate approach.
- Interior green reserve: approximately 363.257 m².
- Total green reserve: approximately 1,640.465 m², within 0.14 m² of the 1,640.6 m² schedule because the reference side and polygon coordinates are rounded.

### Access logic

- Cultivation and poultry front the west lane.
- Utilities adjoin the arrival court, which connects directly to the west lane.
- Livestock, pond, campus and villa front the east lane.
- The villa is at the north-east end, separated from the west-side farm activity by the central landscape strip.
- The central 3 m strip is landscape, not a road.

### Outstanding validation

The layout is an area-checked candidate, not an approved masterplan. It still requires:
- Independent computational polygon-intersection and route-graph validation.
- Parking stall layout and vehicle swept-path / turning analysis.
- Emergency vehicle access review; 3 m is not asserted as statutory compliance.
- Building footprint and construction clearance checks inside each zone.
- Poultry / pond vertical-structure and biosecurity design; the earlier elevated poultry-over-pond concept is not represented as solved by this 2D plan.
- Drainage, water, soil, flood risk, animal welfare and local planning review.
- 3D scene coordinate alignment and browser-based visual validation.

Do not use this concept as construction drawings.


## Batch 06.1 revised candidate — dimension-preserving packing and access spine

This section supersedes the earlier Batch 06.1 U-loop candidate above. The previous U-loop geometry and its zone frontage statements are historical and must not be used as the current layout.

### Coordinate schedule

All coordinates are measured from the south-west property corner. X increases east; Y increases north. The usable inner envelope is 104.184 × 104.184 m, from (3,3) to (107.184,107.184).

| Zone | X (m) | Y (m) | Width (m) | Depth (m) | Area |
|---|---:|---:|---:|---:|---:|
| Circular campus | 3 | 3 | 40 | 40 | 1,600 m² |
| Fodder & cultivation | 3 | 43 | 70 | 40 | 2,800 m² |
| Poultry system | 18 | 85.184 | 50 | 22 | 1,100 m² |
| Fish pond | 48 | 3 | 25 | 40 | 1,000 m² |
| Utilities & storage | 76 | 3 | 26 | 25 | 650 m² |
| Private villa | 76 | 28 | 26 | 25 | 650 m² |
| Dairy & goats | 76 | 53 | 30 | 50 | 1,500 m² |

The utilities rectangle is rotated from its programme module of 25 × 26 m to 26 × 25 m. All seven approved areas and module dimensions are preserved exactly. The arrival / parking court is 15 × 15.6896 m = 235.344 m² at (3, 91.4944), touching the west lane and north connector. It contains six 2.5 × 5 m concept stalls, a 6 m manoeuvring aisle and a 4.6896 m landscape margin.

### Access network

The current 3 m access network is not the previous U-loop. It comprises:
- West lane: x=0..3, y=3..110.184.
- Internal service spine: x=73..76, y=3..110.184.
- North connector: x=0..110.184, y=107.184..110.184.
- South entrance approach: x=0..3, y=0..3.

The two 3 × 3 m junction overlaps are counted once. The resulting connected road union is 964.656 m². The parking court is 235.344 m². Total mobility is exactly 1,200 m².

Direct road frontage is provided to every zone: campus 40 m, cultivation 80 m, poultry 50 m, pond 40 m, utilities 25 m, villa 25 m and livestock 50 m. The parking court touches the north connector and west lane.

### Revised area reconciliation

- Site square: 110.184² = 12,140.513856 m².
- Interior square: 104.184² = 10,854.305856 m².
- Seven functional zones: 9,300 m².
- Internal spine road: 312.552 m².
- Interior green residual: 1,006.409856 m².
- Perimeter band: 1,286.208 m².
- Perimeter road union: 652.104 m².
- Perimeter green residual: 634.104 m².
- Total road union: 964.656 m².
- Parking: 235.344 m².
- Total mobility: 1,200 m².
- Total green reserve: 1,640.513856 m².
- Total site reconciliation residual: 0 m² against the rounded square.

An independent Shapely audit confirmed valid polygons, no positive-area overlaps between zones/roads/parking, all zones and parking inside the inner envelope, a single connected road polygon, and the frontage lengths above.

### Remaining gates

The coordinate and area packing now passes. This does not yet validate:
- Vehicle swept paths, turning radii, emergency-vehicle access or actual parking stall layout.
- Whether roads may occupy the provisional boundary-clearance band under local rules.
- Structural engineering, access, manure management and fish-water biosecurity for the raised hen house above the pond; the 3D depiction is conceptual only.
- Drainage, water, soil, flood risk, animal welfare or local planning approval.
- Construction-level internal building footprints and operational separation.

The 2D plan shows the elevated hen-house footprint as a dashed overlay on the pond (excluded from land-area totals). The 3D zone pads, raised house, road network, parking court and both residual perimeter green strips use the same coordinates. Preview build status is tracked on the pull request. Visual QA remains pending because Vercel SSO protects the preview. This is not a surveyed or construction plan.
