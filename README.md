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


## Batch 07 — canonical geometry core (in progress)

Batch 07 introduces `src/domain/site/site.geometry.ts` as the single source of truth for the seven rectangular zone envelopes. The model defines the provisional site dimensions, 3 m clearance assumption, interior coordinate system, rectangle dimensions and conversion from south-west-origin coordinates to centred Three.js X/Z coordinates.

### Changes in this batch

- The 2D plan now reads its seven zone rectangles from the canonical geometry module instead of maintaining a second hard-coded rectangle list.
- The 3D zone groups now derive their envelope centres from the same model. The poultry envelope and its paddock arrangement have been repositioned within that envelope.
- A deterministic geometry audit reports pairwise zone intersections, out-of-bounds envelopes, placed area and residual interior area.
- The UI header identifies the current work as Batch 07.

### Current validation status

The canonical model retains the existing seven zone dimensions and placements for this first integrity pass. It verifies that the seven rectangles are inside the provisional interior envelope and do not overlap. It does **not** solve the circulation masterplan: the 3 m east-side spine remains a diagnostic only, and the zones still do not all have verified connected vehicle access. The provisional 5 m road-width screening target is a design input only, not a confirmed statutory standard.

### Remaining Batch 07 work

- Design and compare revised zone arrangements that create continuous access to every operational zone.
- Allocate and polygonise the 1,200 m² mobility network, including gate approach, parking, service access and turning areas.
- Reconcile the green buffer/landscape allocation after the road network is drawn.
- Add automated tests for geometry bounds, overlap, area reconciliation and route connectivity.
- Verify that the 2D and 3D renderings remain aligned after zone movement and dimension changes.

This batch is a software geometry correction, not a surveyed or construction-ready site plan. Actual plot dimensions, gate location, road widths, vehicle turning, emergency access, drainage, statutory setbacks, structural requirements and animal-welfare requirements remain subject to local professional and regulatory review.


### Batch 07 circulation diagnostics — follow-up

The candidate east-side spine is now represented in `src/domain/site/site.circulation.ts`, rather than being defined only inside the SVG component. The 2D plan and 3D scene render the same road rectangle through the shared site-coordinate transform.

- Candidate road: 3 m × 104.184 m, approximately 312.6 m².
- Remaining mobility allocation before parking, turning areas and branches: approximately 887.4 m².
- The model calculates the minimum rectangle-to-road gap for each zone.
- The candidate remains 3 m wide, below the provisional 5 m screening target.
- No zone is currently counted as having verified vehicle access from this spine. A road being near a zone is not the same as a connected entrance.

The south gate centre is aligned with the candidate spine. The 3 m clearance band and all road/gate assumptions remain provisional. The next layout iteration must add connected branches and demonstrate access to each zone while remaining within the 1,200 m² mobility allocation.


### Gate-connected road graph validation

The circulation model now treats the south gate as the root of a road graph. A road is considered connected to the gate only when its rectangle has usable boundary contact with the gate approach or with another gate-connected road rectangle. A zone is counted as accessible only when it has usable boundary contact with at least one road in that gate-connected component. Corner-only contact does not qualify.

Road area is calculated as the union of the road rectangles, so overlapping junctions are not double-counted. The current east-side spine begins at the assumed gate but still fails the operational access checks:
- One road rectangle is connected to the gate.
- Zero of seven zones have a verified gate-connected road entrance.
- The 3 m candidate width remains below the provisional 5 m screening target.
- The road uses approximately 312.6 m² of the 1,200 m² mobility allocation, leaving approximately 887.4 m² before branches, parking and turning areas.

A continuous 5 m spine across the 104.184 m interior would consume approximately 520.9 m², leaving approximately 679.1 m² for branches and all other mobility functions. This is a budget calculation, not proof that a workable layout can be packed around the spine. The next layout must pass both the geometric packing audit and this gate-rooted connectivity audit. The 5 m value remains a design-screening assumption, not a confirmed statutory road-width requirement.
