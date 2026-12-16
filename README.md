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


## Batch 08 — reduced-area spatial layout candidate

Batch 08 replaces the rejected east-side 3 m spine and the failed central-cross/T-road concepts with a single south-entry 5 m access road. The seven functional zones remain represented, but their envelopes are reduced from 9,300 m² to approximately 6,861.4 m². This is a material programme reduction of approximately 26.2%, accepted for feasibility exploration; it is not evidence that the revised animal, crop or business programme is viable.

### Coordinate convention

Coordinates below are measured in metres from the south-west corner of the **interior envelope**, after the provisional 3 m perimeter clearance. X increases east; Y increases north. The interior is 104.184 × 104.184 m. The 2D and 3D views read the same canonical geometry.

| Zone | X | Y | Width | Depth | Area |
|---|---:|---:|---:|---:|---:|
| Circular campus | 54.592 | 0.000 | 40.000 | 40.000 | 1,600.0 m² |
| Fish pond | 54.592 | 40.000 | 40.000 | 20.000 | 800.0 m² |
| Utilities & storage | 54.592 | 60.000 | 30.000 | 18.000 | 540.0 m² |
| Dairy & goats | 0.000 | 18.000 | 49.592 | 25.000 | 1,239.8 m² |
| Poultry | 0.000 | 43.000 | 49.592 | 18.000 | 892.7 m² |
| Private villa | 19.592 | 61.000 | 30.000 | 18.000 | 540.0 m² |
| Fodder & cultivation | 0.000 | 79.000 | 49.592 | 25.184 | 1,248.9 m² |

### Mobility geometry

| Component | X | Y | Width | Depth | Area |
|---|---:|---:|---:|---:|---:|
| Main access road | 49.592 | 0.000 | 5.000 | 86.184 | 430.92 m² |
| Entrance parking reserve | 29.592 | 0.000 | 20.000 | 18.000 | 360.00 m² |
| Turning-head reserve | 49.592 | 86.184 | 18.000 | 18.000 | 324.00 m² |
| **Mobility union** | | | | | **1,114.92 m²** |

The assumed south gate is centred at X=52.092 m and is 5 m wide. The parking polygon shares 18 m of boundary with the access road; the turning head shares 5 m. All seven zones touch the gate-connected road with at least 7.184 m of straight frontage. The minimum frontage is the north-west cultivation zone's contact with the road.

### Deterministic geometry audit

The candidate's axis-aligned rectangle audit reports:
- Seven zone envelopes: approximately 6,861.381 m².
- Zone-to-zone overlap area: 0 m².
- Out-of-bounds zone envelopes: 0.
- Road/zone and mobility/zone overlap area: 0 m².
- Road width: 5 m.
- Gate-connected zone frontage: 7 of 7 zones.
- Parking and turning polygons connected to the road.
- Mobility union: 1,114.92 m², within the 1,200 m² allocation by 85.08 m².
- Remaining interior area after zones and mobility: approximately 2,878.005 m².

These are software geometry checks on rectangles, not civil-engineering validation. The residual is an aggregate area and has not been polygonised into approved landscape parcels.

### Material programme changes and unresolved checks

- Campus remains 40 × 40 m to retain the 36 m circular building envelope.
- Pond reduces to 800 m²; the 400-fish initial stocking assumption must be reassessed for species, depth, aeration, filtration and water quality.
- Livestock reduces to approximately 1,240 m² while retaining the illustrative 3-cow/15-goat scenario. Carrying capacity, shelter, handling, exercise and welfare clearances are not validated.
- Poultry reduces to approximately 893 m² while retaining the illustrative 50-hen scenario. Paddock rotation, biosecurity and welfare require a detailed plan.
- Cultivation reduces to approximately 1,249 m². Fodder supply and crop-yield assumptions must be recalculated; the previous feed plan must not be reused unchanged.
- Villa and utilities each reduce to 30 × 18 m. Building footprints, fire separation and service clearances remain conceptual.
- Visitor and farm-service traffic share one road. The candidate does not provide segregated routes or a separate residential entrance.
- The 20 × 18 m parking footprint is a reserve only; stall count, accessible bays and aisle geometry have not been independently checked.
- The 18 × 18 m turning head is not verified for tractors, delivery trucks or fire appliances. A vehicle design schedule and swept-path analysis are required.
- The 5 m road width is a screening assumption, not a confirmed statutory requirement. The 3 m perimeter clearance and south gate location remain provisional.
- No actual plot has been surveyed. Boundary, access, drainage, flood risk, soil, statutory setbacks, fire access, animal-welfare requirements and local permissions require site-specific professional review.

**Batch 08 status:** candidate geometry passes the rectangle bounds, overlap, frontage and mobility-area checks. It is not a construction-ready masterplan, and it does not validate the reduced farm programme's operational or financial feasibility.


## Batch 09 — farm capacity screening model

Batch 09 adds a deterministic farm-capacity screening module at `src/domain/farm/capacity.ts` and displays its outputs in the 2D plan.

### Herd dry-fodder screening

The model uses the illustrative herd from `initialScenario` and the following published TNAU allowances:
- Adult cattle dry fodder: 4–8 kg/head/day, from the cited adult-cattle feeding table.
- Adult goats: 1.20–1.30 kg/head/day.
- Annual demand is calculated over 365 days. The result is approximately 10.95–15.88 tonnes/year for 3 cows and 15 adult goats.

These are planning allowances only. They are not a complete ration and do not account for breed, liveweight, milk yield, pregnancy, age, forage quality, grazing or concentrates.

### Cultivation supply scenario

TNAU's fodder-production reference lists 10–15 tonnes/ha dry-matter yield for fodder maize. The model applies this yield to the current 1,248.9 m² cultivation envelope and exposes one-, two- and three-harvest scenarios. Two harvests/year is the displayed baseline assumption, not a guaranteed yield or crop calendar for the actual site.

At two harvests, the calculated gross dry-matter output is approximately 2.50–3.75 tonnes/year. The model compares this output with the cited dry-fodder allowance to produce an indicative roughage DM proxy gap and estimate land area under the same yield and harvest assumptions. This is not a one-to-one feed substitution calculation.

The supply calculation is deliberately optimistic: it excludes harvest, handling and storage losses, crop failure, irrigation constraints, rotation, soil suitability and competing cultivation uses. More importantly, dry-fodder allowance and fodder-maize dry matter are not nutritionally interchangeable one-for-one. Treat the calculated coverage and gap as a roughage screening proxy only, not a true feed deficit or self-sufficiency result. A balanced ration must be reviewed by a local livestock nutritionist / veterinarian and agronomist.

### Aquaculture indicator

The model also calculates the scenario stocking rate from 400 fish and the 800 m² pond envelope (5,000 fish/ha). This is only a unit conversion; it does not certify stocking suitability. Species, fingerling size, pond depth, dissolved oxygen, aeration, filtration, water exchange and water quality are still required inputs.

### Source references

- TNAU, [Cattle feeding management](https://agritech.tnau.ac.in/expert_system/cattlebuffalo/feeding_management.html).
- TNAU, [Sheep and goat FAQs](https://www.agritech.tnau.ac.in/expert_system/sheepgoat/fqs.html).
- TNAU, [Fodder production](https://agritech.tnau.ac.in/expert_system/cattlebuffalo/Fodder%20Production.html).

**Batch 09 status:** the capacity model is a deterministic screening calculation. It does not prove farm self-sufficiency, animal welfare compliance, crop yield, pond carrying capacity or profitability. No site-specific soil, water, climate or animal production data has been supplied.


## Batch 10 — zone adjacency and separation audit

Batch 10 adds `auditZoneAdjacencies()` to the canonical site geometry module. It reports pairs of zone envelopes that share a non-zero straight boundary and the length of that shared boundary. The 2D audit panel now surfaces these contacts instead of allowing a non-overlapping rectangle check to imply that the zones are operationally separated.

The current candidate has five shared zone-envelope boundaries:
- Campus / pond: 40.0 m.
- Pond / utilities: 30.0 m.
- Livestock / poultry: 49.592 m.
- Poultry / villa: 30.0 m.
- Villa / cultivation: 30.0 m.

This is a contact audit, not a finding that each interface is unsafe or unlawful. Buffers may be designed inside the zone envelopes, but doing so reduces the net usable area. The required separation widths and treatments depend on the actual livestock species and housing, poultry management, drainage direction, manure handling, noise/odour controls, residential privacy, water source and applicable local rules. No generic buffer width is hard-coded as a legal standard.

**Batch 10 status:** the shared-boundary audit is implemented in the canonical geometry module and shown in the 2D plan. No buffer polygons or revised zone dimensions have been approved or created yet.


## Batch 11 — make the roughage proxy gap explicit

The 2D farm-capacity panel now reports the baseline gross dry-matter proxy gap and the estimated proxy-coverage range for each one-, two- and three-harvest scenario. This avoids presenting crop output without showing the corresponding comparison.

For the current 1,248.9 m² cultivation envelope, 3 cows and 15 adult goats:
- Annual dry-fodder allowance: approximately 10.95–15.88 t.
- Two-harvest gross dry-matter supply: approximately 2.50–3.75 t.
- Two-harvest gross dry-matter proxy gap: approximately 7.20–13.38 t.
- Three-harvest scenario still does not reach full coverage under the same yield assumptions.

These are deliberately gross screening figures. The comparison does not account for dry-matter digestibility, species-specific ration balance, harvest/storage losses, crop cycles actually achievable at the site, or alternative feed sources.


### Batch 12 — terminology correction

The capacity model and 2D labels now explicitly call the comparison a **roughage dry-matter proxy**. The cited dry-fodder allowance and fodder-maize dry-matter yield are not nutritionally interchangeable one-for-one. The calculated percentage and gap are therefore screening indicators, not a true ration deficit, feed self-sufficiency result or procurement quantity. The model field names and UI copy have been updated to avoid implying otherwise.


## Batch 13 — operational subzone concept

Batch 13 adds a canonical operational layout in `src/domain/site/site.operations.ts`. Livestock is divided into cattle shelter, goat shelter, handling yard, quarantine pen and manure pad. Poultry is divided into a hen house and two rotation paddocks. Cultivation is split into fodder, vegetable and tree-crop areas.

### Provisional internal buffers

A 2 m buffer width is represented as four non-overlapping rectangular strips around the cattle shelter and poultry house. The strips are drawn in both 2D and 3D from the same operational geometry. The model calculates 196 m² of internal buffer area across the two parent zones. This reduces the combined livestock/poultry gross envelope area from approximately 2,132.5 m² to approximately 1,936.5 m² before any other access, drainage, welfare or service allowances.

The 2 m value is a configurable software assumption, not a statutory setback, veterinary recommendation or validated biosecurity distance. Actual buffers must be set after the species, housing system, manure/waste route, prevailing wind, drainage, water source, visitor access and applicable local rules are confirmed. The current rectangles are planning overlays, not surveyed or construction-ready polygons.

### Validation limits

The model checks that all operational rectangles remain within their parent zone envelopes and that the operational subzones do not overlap one another. It does not certify livestock capacity, poultry stocking density, paddock recovery periods, quarantine protocols, crop yields, irrigation, manure treatment, environmental approvals or building clearances. The cultivation allocation remains subject to a proper crop and ration plan.

**Batch 13 status:** the operational subzone geometry is shared by the 2D and 3D views. Provisional buffer area is quantified and labelled. Site-specific operational and regulatory validation remains outstanding.


## Batch 14 — water-demand model and operating-data readiness

Batch 14 adds `src/domain/farm/water-demand.ts`, a parameterised daily water-demand calculator for the illustrative herd and farm systems. It separates cattle, goat and hen drinking demand, aquaculture make-up water, irrigation and cleaning. It can calculate daily demand and a storage-autonomy volume only when all seven required inputs are supplied and valid.

All seven inputs are intentionally `null` by default. The project does not yet have measured animal water use, aquaculture make-up losses, crop water requirements, cleaning protocols or a water-supply reliability assessment. Consequently, the current user interface correctly reports that demand and storage sizing are not calculable; it does not invent a litres-per-head value or a tank size.

### Inputs required before calculation

- Cattle drinking rate (L/head/day), confirmed for the actual breed, liveweight, lactation and season.
- Goat drinking rate (L/head/day), confirmed for the actual herd and feed conditions.
- Hen drinking rate (L/hen/day), confirmed for bird type, age, housing and hot-weather conditions.
- Aquaculture make-up water (L/day), derived from pond volume, evaporation, seepage, exchange and filtration/backwash.
- Irrigation demand (L/day), derived from crop calendar, area, soil, irrigation method and seasonal evapotranspiration.
- Cleaning and washdown demand (L/day), derived from the actual cleaning protocol.
- Storage autonomy (days), selected after assessing supply reliability, outages, tanker access and separate fire-water requirements.

The model is an operating-demand calculator, not a water-source feasibility study. It does not yet model borewell yield, rainwater harvesting, storage recovery, peak-hour flow, water treatment, wastewater, stormwater, fire reserve or drought scenarios. Potable, livestock, irrigation and aquaculture water-quality specifications must be handled separately.

**Batch 14 status:** the calculation path and input validation are implemented. No water-demand figure or tank capacity is claimed until project-specific inputs are provided.


## Batch 15 — water infrastructure and availability screening

Batch 15 adds `src/domain/farm/water-availability.ts`. It keeps water availability separate from the Batch 14 water-demand calculator.

### Rainwater harvesting calculation

The screening equation is:

`harvestable litres/year = roof catchment m² × annual rainfall mm × runoff coefficient × collection efficiency × (1 − first-flush loss fraction)`

The conversion works because 1 mm of rainfall over 1 m² represents 1 litre before losses. The model also reports the annual total divided by 365 as an **annual-average equivalent only**; it is not a dependable daily yield and must not be used as a dry-season supply guarantee.

### Inputs deliberately left unset

All nine inputs default to `null`:
- Effective connected roof catchment area.
- Design annual rainfall.
- Roof runoff coefficient.
- Collection efficiency.
- First-flush / discard loss.
- Usable rainwater storage capacity.
- Sustainable borewell yield.
- Confirmed external-source delivery capacity.
- Dry-season source-availability percentage.

The model returns an incomplete status until every input is supplied and validated. Coefficients are constrained to 0–1 and percentage inputs to 0–100. No local rainfall average, roof size, borewell yield or supplier capacity is invented.

### Storage, dry-season and water-quality limits

Annual harvest potential is not the same as storage adequacy. The entered storage volume is displayed separately; the model does not cap annual harvest by tank capacity or claim that a tank will capture all annual runoff. Tank sizing needs event-level rainfall, demand time series, first-flush diversion, overflow, drawdown rules and dry-season carry-over.

Borewell and external-source capacities are reported separately from harvested rainwater. The dry-season source indicator applies the user-entered availability percentage to the combined rated borewell/external capacity; it is a screening assumption, not a hydrogeological guarantee or utility commitment. A measured pumping test and documented supply schedule are required.

Potable, livestock drinking, irrigation, aquaculture make-up, cleaning and fire-water requirements must remain separate quality / service classes in detailed design. Treatment, disinfection, cross-connection prevention, wastewater, stormwater drainage and aquaculture water-quality controls are not designed by this calculator. Do not combine source capacity with Batch 14 demand until both sides are populated with comparable seasonal and service-level assumptions.

**Batch 15 status:** deterministic calculator and UI readiness reporting added. All availability inputs remain unset, so the current UI correctly publishes no numeric water-supply estimate. This is a planning model, not a water-resource assessment or engineering design.


## Batch 16 — water distribution, treatment interfaces and drip irrigation

Batch 16 adds `src/domain/farm/drip-irrigation.ts` and integrates a drip-irrigation readiness panel into the 2D plan.

### Distribution architecture

The conceptual irrigation path is:

`source isolation → pump → filtration → pressure regulation → mainline → sub-mains → zone valves → drip laterals → emitters`

Provide pressure gauges at filter inlet/outlet and representative downstream points, flow measurement, accessible isolation valves, filter flushing, lateral/end-line flushing and backflow prevention. Select media, disc or screen filtration from source-water analysis and the emitter manufacturer's filtration requirement. Fertigation, if adopted, requires compatible injection equipment, non-return/backflow protection and a controlled flushing procedure.

Potable, livestock drinking, irrigation, aquaculture and cleaning/process water remain separate service classes. Do not interconnect them without a designed cross-connection protection strategy. Aquaculture return water and livestock wastewater are not assumed suitable for drip irrigation; reuse requires treatment, crop and soil risk assessment, clogging controls and applicable approvals.

### Drip irrigation calculator

The model accepts 18 configurable inputs covering irrigated area, peak net crop water need, application efficiency, equal-area zone count, emitters per active zone, emitter discharge, daily operating window, pump flow and discharge pressure at the selected duty point, static lift, estimated friction loss, required emitter pressure, filter rating, emitter particle-size limit, and confirmation of zone valves, pressure regulation, filter flushing and backflow prevention.

The screening equations use 1 mm over 1 m² = 1 litre:
- Net crop volume = irrigated area × peak net crop water depth.
- Gross application = net crop volume ÷ application efficiency.
- Active-zone flow = emitters per active zone × emitter discharge.
- Zone runtime = gross volume allocated to one equal-area zone ÷ active-zone flow.
- Sequential daily runtime = runtime per zone × zone count.
- Estimated farthest-emitter pressure = pump duty-point discharge pressure − static lift head (0.0980665 bar/m) − entered friction loss.

The calculator flags insufficient pump flow, excessive runtime, inadequate estimated emitter pressure, filtration coarser than the emitter particle limit, and unconfirmed control/maintenance safeguards.

### Explicit modelling assumptions and limits

All 18 inputs default to `null`; no crop water requirement, emitter specification, pump size, pressure, filter rating or irrigation schedule is invented. The calculation assumes equal-area zones operated sequentially, uniform crop demand and a single emitter-flow specification. It does not calculate pipe diameters, distributed friction losses, pressure variation along laterals, emitter spacing, application uniformity, soil infiltration, root depth, leaching fraction, fertigation dose or crop-specific scheduling. The entered friction-loss value must come from hydraulic calculation or field measurement.

Pump flow and pressure must be read from the same pump-curve duty point; nominal maximum flow and shut-off pressure are not valid simultaneous inputs. A calculated result is a screening check only, not a pump procurement specification or construction design. Final design requires crop/soil data, water analysis, topographic levels, pipe lengths and diameters, emitter manufacturer's pressure/filtration specifications, pump curves and field commissioning.

**Batch 16 status:** the drip calculator and readiness panel are implemented. Because all system inputs remain unset, the current interface correctly withholds numeric demand, flow, runtime and pressure estimates.


## Batch 17 — water quality, treatment, fertigation and wastewater controls

Batch 17 adds `src/domain/farm/water-systems.ts` and a water-systems readiness panel to the 2D plan.

### Separate water service classes

Five service classes remain distinct: potable, livestock drinking, irrigation, aquaculture and cleaning/process water. Each has independent nullable sample fields for pH, electrical conductivity, turbidity, total dissolved solids, hardness, iron, manganese and an E. coli indicator. All 40 sample fields default to `null`. The UI reports missing laboratory inputs and does not invent generic quality limits or claim compliance.

Candidate treatment trains are described independently for each end use. They are process-planning sequences only; actual treatment selection, disinfection, storage and monitoring must follow source-water analysis, applicable end-use standards, species/crop requirements and competent design review. Provide physical separation, labelled pipework, isolation and approved backflow / cross-connection protection between incompatible services.

### Drip fertigation safeguards

Eight configuration and safeguard inputs default to `null`: stock-tank count, injector type, injection rate, backflow protection, non-return valve, flow interlock, flushing procedure and chemical-storage segregation. The readiness audit checks completeness and flags explicitly unconfirmed safeguards. It does not calculate fertiliser dose, select chemicals or certify compatibility.

The intended architecture is dedicated stock tanks, a compatible and calibrated Venturi or dosing-pump injector, non-return and backflow protection, flow / pressure interlocks, a controlled injection point and a clean-water flushing procedure. Confirm chemical compatibility, containment, operator procedures and protection of source, potable, livestock and aquaculture circuits before commissioning.

### Wastewater streams and reuse controls

Six streams are explicitly separated: livestock manure / yard washdown, domestic sewage, poultry litter / leachate, aquaculture discharge / sludge, filter backwash and irrigation runoff. Each stream has nullable daily volume, treatment-route confirmation and discharge/reuse approval fields. All 18 fields default to `null`.

The model documents candidate handling routes but does not infer that any stream is safe to discharge or reuse. In particular, it does not permit assumed return of aquaculture discharge to the pond or untreated reuse on edible crops. Design must address screening and solids separation, sludge storage / dewatering, containment, treatment performance, monitoring, safe disposal, stormwater separation and applicable written permissions.

**Batch 17 status:** water-quality, fertigation and wastewater readiness structures are implemented with unset site inputs. No water-quality compliance, treatment sizing, wastewater capacity, discharge approval or reuse permission is claimed. Laboratory analysis, flow measurement, site-specific process design and regulatory review remain prerequisites.


## Batch 18 — waste management and circular economy

Batch 18 adds `src/domain/farm/waste-management.ts` and five readiness / accounting panels to the 2D plan. It separates source characterisation, compost batch accounting, anaerobic-digestion screening, nutrient inventory and off-site disposal evidence.

### Waste streams and collection

Five independently tracked source streams are included: cattle/goat manure, poultry litter, crop/fodder residues, aquaculture sludge and green/food waste. Each stream has nine nullable fields for wet mass, total solids, volatile solids as a share of total solids, collection efficiency, contamination share, source characterisation, source segregation, processing route and route approval. All 45 source fields default to `null`.

Where complete inputs are supplied, the screening model estimates collected wet mass, accepted wet mass after the entered contamination share, total solids and volatile solids. It does not estimate animal excretion, litter production, crop residue yield, sludge production or collection efficiency from herd size or generic coefficients. Weigh actual streams and use representative laboratory characterisation before sizing equipment.

### Composting and maturation records

A compost batch tracks feedstock mass, measured finished mass, initial and finished moisture, maturation duration, time/temperature log completeness, maturity test, pathogen validation, runoff containment and covered storage. All 10 fields default to `null`. The model reports only the measured wet-mass difference and percentage loss when a complete, internally consistent batch record is entered. Wet-mass loss is not equivalent to organic-matter destruction, sanitisation or product maturity.

Process control limits and acceptance criteria must be selected by the responsible process designer and competent laboratory. Provide impermeable/contained handling surfaces where required, leachate collection, stormwater separation, odour/vector controls, batch traceability and controlled finished-product storage.

### Anaerobic digestion feasibility

Eight nullable inputs cover daily feedstock mass, total solids, volatile solids fraction, laboratory-measured biochemical methane potential (BMP), justified gas-capture efficiency, gas-safety review, digestate analysis and approved digestate destination. No default methane yield or assumed biogas output is used. When complete, the model multiplies measured volatile-solids loading by entered BMP and capture efficiency to produce an indicative captured-methane screening value.

This is not a digester sizing, gas-holder, CHP, energy-yield, emissions, financial or hazardous-area design. Actual feasibility requires feedstock consistency, BMP testing, inhibition / contamination assessment, process temperature and retention-time design, gas cleaning, pressure relief, ventilation, H₂S management, fire/explosion protection, operator competence and a permitted digestate route.

### Nutrient inventory and reuse

The nutrient ledger records tested product mass, laboratory N/P/K percentages, confirmation of a consistent elemental nutrient and product-mass basis, destination area, nutrient-management-plan confirmation and land-application approval. All nine inputs default to `null`, including explicit confirmation that the laboratory concentrations are standardised to elemental N/P/K on the same mass basis as the recorded product mass. It computes nutrient inventory and a simple inventory-per-entered-area ratio only; it does not prescribe application rates. Soil tests, crop demand, nutrient availability, product contaminants, groundwater protection, seasonal restrictions and applicable permissions must be assessed before land application.

### Disposal and transfer evidence

The disposal record captures monthly mass, receiving facility, facility authorisation, transfer-document reference and final receipt. All five fields default to `null`. This is an internal traceability aid, not a statutory manifest or a legal waste-classification tool. Retain the required records under applicable Tamil Nadu and Indian waste rules after professional classification and compliance review.

**Batch 18 status:** pure screening and record-readiness functions are implemented. No feedstock quantities, compost outputs, methane yields, nutrient concentrations, waste approvals or disposal destinations are invented. No automatic transfer of manure, poultry litter, aquaculture sludge, digestate or compost to edible-crop land is authorised by this model. Site-specific weighing, accredited laboratory analysis, process engineering, animal-health review and regulatory approval remain prerequisites.


## Batch 19 — site energy demand, solar PV and battery screening

Batch 19 adds `src/domain/farm/energy.ts` and an energy-readiness panel to the 2D plan. It creates a separate daily energy ledger for campus / ODC, residence, irrigation pumps, aquaculture aeration, livestock, poultry, utilities and cold storage.

### Energy model

The calculator accepts nullable inputs for each load group, coincident site peak demand, solar PV DC capacity, design-day specific yield, PV performance ratio, inverter AC rating, direct PV self-consumption share, battery usable capacity, planned daily battery delivery, discharge power and window, round-trip efficiency, minimum reserve state of charge, grid import capacity and import/export energy tariffs.

All 23 inputs default to `null`. The calculator withholds results until all values are supplied and validated. It then calculates:
- Total daily energy demand by load group.
- Indicative PV design-day energy from DC capacity × specific yield × performance ratio.
- Direct PV energy allocated to on-site use.
- Battery delivery and the corresponding charging-energy requirement at the entered round-trip efficiency.
- Indicative residual grid import and PV export surplus.
- An indicative daily net energy charge using the entered import and export rates.

The screening checks flag a direct-PV allocation larger than daily demand, battery delivery beyond usable capacity above reserve, discharge-power/window limits, insufficient PV surplus for the assumed battery recharge, and gross coincident peak demand above the entered grid import capacity.

### Explicit assumptions and limitations

No load, tariff, PV yield, PV size, battery size, grid capacity or operating schedule is invented. All site-dependent inputs remain unset until supported by metering, vendor data, utility documentation or a documented engineering design.

This is a daily energy-envelope calculation, not an hourly or 15-minute dispatch simulation. It does not model load coincidence through the day, seasonal generation profiles, shading, roof structural suitability, ground-mount land take, inverter clipping, battery degradation, outage autonomy, generator or biogas generation, demand charges, power factor, phase balance, harmonics, protection coordination, grid export approval or utility connection works. The gross peak-capacity check deliberately does not credit PV or battery peak contribution. The inverter AC rating is recorded for design review; DC/AC ratio is exposed as a reference only and no generic pass/fail threshold is imposed.

PV export surplus is an energy estimate, not proof that export is permitted or that the utility will pay the entered credit. Battery charging is assumed to come from the remaining PV energy; grid charging is not assumed. The calculation does not prove that the daily PV surplus and battery discharge occur at compatible times. Final design requires interval load data, a location- and season-specific PV simulation, roof / structural assessment, vendor datasheets, battery fire-safety review, electrical single-line diagrams, protection studies and written utility interconnection conditions.

**Batch 19 status:** deterministic energy screening and a readiness panel are implemented. Because all 23 inputs default to null, the interface publishes no energy yield, grid import or cost estimate until project-specific inputs are supplied. This is not an electrical design, financial forecast or procurement recommendation.


## Batch 20 — 24-hour energy dispatch simulation

Batch 20 adds `src/domain/farm/hourly-energy.ts`, a deterministic 24-interval energy allocation model. Each interval is one hour, so a kW average over the interval is numerically equal to kWh for that interval.

### Inputs

The model requires four 24-value hourly series:
- Site load (kW).
- PV generation (kW).
- Grid import tariff (currency/kWh).
- Grid export credit (currency/kWh).

It also requires battery usable capacity and initial state of charge, minimum reserve, maximum charge / discharge power, separate one-way charge and discharge efficiencies, and grid import / export limits. Every input defaults to `null`; no site load profile, PV profile, tariff, battery specification or grid limit is invented.

### Dispatch order and outputs

For each hour the model:
1. Allocates PV directly to coincident site load.
2. Charges the battery from remaining PV, subject to charge power and available capacity.
3. Discharges the battery to residual load, subject to discharge power and the configured reserve.
4. Imports remaining load from the grid up to the import limit.
5. Exports remaining PV up to the export limit and curtails any balance.

The hourly ledger and daily totals include load, PV generation, direct PV use, battery charge input, battery delivery, grid imports / exports, curtailed PV, unserved load, ending state of charge, import cost, export credit, net energy cost and peak grid import / export.

### Assumptions and limitations

This is a fixed one-hour, single-bus screening model. It assumes all load and PV values are interval-average AC-side kW and that the battery power limits and energy values are expressed on a consistent AC-side basis. Charge and discharge efficiencies are separate one-way values. The model uses a simple chronological priority rule; it does not optimise against tariffs or forecast future demand. It does not model sub-hour peaks, AC/DC coupling, inverter conversion losses beyond the entered battery efficiencies, network voltage / losses, phase balance, reactive power, battery degradation, temperature derating, reserve services, generator or biogas dispatch, demand charges, outages, export settlement or utility controls.

The import and export limits are treated as hourly average power limits. A nonzero unserved-load result indicates the entered grid import limit plus available battery dispatch could not serve the hourly load. A zero result does not certify backup operation or islanding capability. Negative tariff values are retained as entered; tax, fixed charges and settlement rules are outside this model.

**Batch 20 status:** the calculator and readiness panel are implemented. All input series and equipment parameters default to null, so the interface publishes no hourly energy or cost results until measured / documented project-specific data is supplied. This is not a dispatch controller, financial forecast, electrical design or procurement recommendation.



## Batch 21 — daily farm operations log

Batch 21 adds src/domain/farm/operations-ledger.ts and src/components/OperationsLedger.tsx as the first operational data-capture surface.

### Supported activity records

The log captures a date, activity type, operating zone, optional quantity/unit, notes and a recorded-at timestamp. Activity types include feed issue, milk collection, egg collection, fish feeding/harvest, crop sowing/harvest, animal health/treatment, mortality/loss, water sampling, equipment maintenance and waste/compost transfer. This is an operational starting point, not a complete farm SOP or statutory record schedule.

### Persistence and portability

Entries are stored in the current browser's localStorage under a versioned key. The interface shows total entries, entries recorded today and zones represented. The latest eight records are visible; individual entries can be removed. The complete ledger can be exported as versioned JSON for backup or later migration.

The loader validates the snapshot version and individual records. Unreadable records are skipped with a warning; an invalid snapshot does not crash the page. Quantity is optional, but when supplied it must be a finite non-negative value with a unit.

### Important limitations

This is browser-local prototype storage only. It does not synchronise across devices or users, provide authentication, encryption, server-side backups, immutable audit history, conflict resolution, access control or regulatory traceability. Browser storage can be cleared or unavailable. Do not enter personal, veterinary or other sensitive data. Export records regularly.

**Batch 21 status:** local activity capture, basic validation, browser persistence and JSON export are implemented. The next production step is a secured shared data service with explicit user permissions, audit events, backup/retention policy and a migration path for existing local JSON exports.


## Batch 23 — detailed 3D farm model

Batch 23 starts the visual farm-model work in the existing Three.js / React Three Fiber scene. The shared site geometry and selectable zone model remain the spatial source of truth.

### 3D improvements

- Replaced the generic pyramid-roof barn primitive with a gable-roof agricultural building: wall massing, pitched roof planes, gable ends, doors and glazed side openings.
- Added simple 3D cow and goat representations in the livestock zone, using the current illustrative scenario counts (3 cows and 15 goats).
- Added 50 small hen representations across the poultry paddock area.
- Added two vertical water-storage tank forms in the utilities zone.
- Retained selectable zones, 2D plan and shared operational subzone overlays.

### Scope and limitations

These are visual placeholders at conceptual scale, not fabrication-ready BIM assets. Animal dimensions, shelter dimensions, paddock capacity, fence design, tank capacity, building structure, materials and clearances are not engineering or animal-welfare approvals. The current model does not yet include detailed interior layouts, doors that open, walkable paths, individual asset selection, live animal movement or operational simulation. The site boundary, access, drainage, statutory setbacks and all construction conditions still require surveyed/site-specific validation.

**Batch 23 status:** initial detailed visual pass implemented in the 3D scene. The next 3D iteration should add more accurate campus, greenhouse, poultry-house, cattle-shed, goat-shed and pond-edge assets, followed by interaction at the individual building/asset level.


## Batch 24 — productive landscape and farm-edge assets

Batch 24 extends the conceptual 3D scene with productive-landscape elements while retaining the shared site geometry and selectable zone model.

### 3D additions
- A framed, translucent greenhouse massing with pitched glazing, internal growing beds and a visible access door in the cultivation zone.
- Defined crop beds with illustrative plant rows, plus a small orchard line.
- Visible poultry paddock fence lines and corner posts to communicate rotational areas more clearly.
- A pond-edge bank, water surface and a conceptual surface aerator assembly.

### Scope and limitations
All new objects are visual placeholders positioned inside their current zone envelopes. The greenhouse is not a climate-control or structural design; crop types, spacing, irrigation, yields and orchard species are not specified. Poultry fencing is illustrative and does not establish predator exclusion, biosecurity, stocking density or animal-welfare compliance. Pond-bank geometry, aeration equipment, water depth, liner, slopes, freeboard, drainage and fish-carrying capacity require site-specific civil and aquaculture design.

**Batch 24 status:** productive-landscape and farm-edge visual details added to the 3D concept. No construction dimensions, crop production, water capacity or compliance claims are made.


## Batch 25 — campus and livestock architecture

Batch 25 develops the campus and livestock areas into more legible architectural massing while retaining the existing selectable zone layout.

### Campus
- Replaces the repeated generic blocks with 16 radial room modules around a central courtyard.
- Adds seven ODC modules with four desk placeholders each (28 illustrative workstations), two classroom modules, and conference / reception / support room types.
- Adds module roofs, glazed openings, entrance canopy and a circular courtyard path.

### Livestock
- Replaces the two closed barn masses with open-sided cattle and goat shelter concepts.
- Adds roof structure, support posts, back walls, feed troughs and water-trough placeholders.
- Adds separate illustrative exercise / handling pen rails.

### Scope and limitations
The 28 desk objects are visual placeholders, not a validated seating, circulation, accessibility, fire-egress, ventilation, acoustic or building-services layout. Campus module sizes, occupancy, classroom capacities and all building systems require an architect and competent engineering review. Livestock shelter and pen geometry does not establish stocking capacity, species-specific floor area, ventilation, shade, drainage, manure handling, animal welfare, biosecurity or veterinary approval. The current stock scenario remains illustrative.

**Batch 25 status:** campus room massing and livestock shelter / pen visuals are implemented in the conceptual 3D scene. No construction-ready BIM, statutory compliance or animal-capacity certification is claimed.


## Batch 26 — Interactive 3D asset selection

- Added selectable conceptual 3D assets for the campus, cattle shelter, goat shelter, greenhouse, pond aerator placeholder and water-storage tanks.
- Selecting an asset opens contextual details and scope limitations in the site explorer panel; clearing the selection returns to the zone details.
- Asset selection is client-side and uses hardcoded metadata. It does not write to the operations ledger or represent live equipment status.
- The model remains conceptual. Asset dimensions, structural design, capacity, safety, animal welfare and statutory compliance require site-specific professional validation.


## Batch 27 — Architectural detail pass

- Added repeated roof seam / rib details and eave fascia accents to the shared gable-roof building primitive.
- Added intermediate support posts to the open-sided livestock shelter concepts.
- Added entrance-door, glazing-mullion and canopy details to the radial campus modules.
- Added greenhouse glazing mullions, horizontal framing rails and pitched-roof rafters.
- All details are visual enhancements only; no material specification, structural sizing, construction detail, weather performance or code compliance is implied.


## Batch 28 — Poultry interior, pathways and site lighting

- Added illustrative poultry-house interior fixtures: roost bars, nest-box placeholders, feeders and drinkers.
- Added a conceptual service walkway between the poultry-house / paddock areas, with repeated paving slabs.
- Added low-detail light-pole fixtures around the campus perimeter and poultry service area to make circulation legible in the 3D view.
- These objects are visual placeholders only. They do not specify poultry stocking density, perch/nest ratios, equipment selection, lighting levels, electrical circuits, path gradients, accessibility, fire access or animal-welfare compliance.
- Lighting output, lux levels, glare, energy use, pole foundations, cable routing and electrical protection are not modelled. Site-specific design and validation are required.

## Batch 29 — aquaculture pond environment

- Reworked the pond into a stepped conceptual earth-bank, inspection-margin and recessed-water composition to make the water edge legible in 3D.
- Added a small fish-feeding platform and a separate service-access landing on the south side of the pond.
- Added distinct water-inlet and outlet / overflow placeholders at opposite pond edges.
- Added a compact filtration / circulation equipment-skid placeholder on the north bank.
- Retained a selectable surface-aerator placeholder and the existing 800 m² / 400-fish scenario label.

**Scope and limitations:** all objects are visual placeholders positioned within the existing pond zone. The model does not define excavation profiles, liner, soil stability, bank slope, freeboard, water depth, hydraulic grade, pipe diameter, flow rate, filtration media, pump duty, aeration capacity, fish species, stocking density, water-quality targets, feeding rates, access safety or electrical protection. The apparent inlet / outlet positions do not establish a hydraulic design or water-flow direction. The 400-fish scenario is not a validated carrying capacity. A site survey, water-source analysis, aquaculture specialist and competent civil / mechanical / electrical designers must validate the pond before construction or stocking.


## Batch 30 — perimeter landscape and environment pass

- Added four low-profile planting / ground-cover strips in the provisional 3 m perimeter band, with repeated shrub and stone clusters for visual scale and a softer site edge.
- Left a central opening in the south-side planting row to avoid visually obstructing the candidate entrance approach.
- Adjusted the scene's ambient, hemisphere and directional-light balance to give the existing materials more readable depth and shadow contrast.
- The perimeter landscape is a visual placeholder only. It is not a planting plan, ecological buffer, statutory setback interpretation, firebreak, security boundary or drainage solution. The provisional perimeter band and entrance location require survey, access, utility, safety and local planning review before any planting or construction.
- No new terrain elevations, grading, soil conditions, plant species, irrigation demand or maintenance assumptions are asserted.

## Batch 31 — farm-animal model detail pass

- Reworked the illustrative cow, goat and hen primitives with clearer silhouettes and species cues: facial features, ears, horns, markings, wings, tail feathers, comb, wattle, legs and hoof / foot details.
- Retained the existing animal placements, scenario counts, zone bounds and selection behaviour; no animal instances were moved or added.
- Kept geometry procedural and lightweight so the scene does not require external model assets.

**Scope and limitations:** these are stylised visual representations, not anatomically accurate, veterinary, breed-specific or welfare-assessed models. Geometry does not establish animal dimensions, age, sex, health, behaviour, stocking density or suitability of shelter / paddock capacity. No operational simulation or animal-health data is represented.

## Batch 32 — building and growing-space interior detail

- Added role-specific interior placeholders to campus modules: classroom teaching wall and instructor desk, conference table and seating, reception counter, library shelving and books, support-room storage and ceiling light fixtures.
- Developed the greenhouse growing beds with illustrative crop rows and simple drip-line / emitter cues.
- Added bedding-surface texture cues and hay-storage placeholders to the cattle and goat shelter interiors while retaining the existing troughs, partitions and roof geometry.
- Kept all additions within the existing building / greenhouse / shelter envelopes; no site zones or animal placements were changed.

**Scope and limitations:** interior objects are visual placeholders, not architectural, structural, MEP, fire-safety, accessibility, occupational-health or animal-welfare designs. Furniture counts do not establish occupancy or usable capacity. Greenhouse crop and irrigation geometry does not specify crop species, production, water demand, emitter rates or fertigation. Shelter bedding and hay objects do not define material, hygiene, fire risk, feed quantity, storage capacity or operating procedures. Professional design and site-specific validation remain necessary.

## Batch 33 — site environment and circulation visual polish

- Refined orchard / landscape tree silhouettes with layered canopy clusters, trunk base detail and rougher natural material response; existing tree positions and counts are unchanged.
- Added restrained edge and dashed centre markings to the candidate main access road, plus simple parking-bay line placeholders to improve circulation readability.
- Improved pond water material response and added static concentric surface highlights and small bank-edge reed placeholders.
- Kept the existing site envelope, zone rectangles, circulation geometry, pond footprint and asset locations unchanged.

**Scope and limitations:** these are presentation details only. Road markings do not establish road design, traffic control, turning clearance, accessible parking, fire access or statutory compliance. Parking lines are illustrative, not a capacity or layout approval. Pond highlights are static geometry, not a fluid simulation; reeds are generic placeholders, not selected species or a planting / ecological plan. Tree models do not identify species, maturity, root spread, shade performance or maintenance needs. Terrain remains flat; no surveyed levels, grading, drainage, soil or flood behaviour is modelled.

## Batch 34 — raised cultivation beds and ground transitions

- Added compacted-earth service strips between the existing cultivation rows to make the distinction between growing surfaces and access surfaces clearer.
- Added simple raised-bed edge boards, a darker topsoil layer and subtle bed-surface edge details.
- Preserved the existing crop-row positions, plant counts, cultivation-zone envelope and greenhouse location.
- Kept the overall site terrain flat rather than inventing elevations or slopes without survey data.

**Scope and limitations:** all bed heights, soil layers and path finishes are visual placeholders, not measured construction levels, soil horizons, retaining design, accessibility assessment or agronomic specifications. No surface-water arrows, swales, drains or runoff routes have been added: a directional drainage visual would imply unsupported fall directions and discharge points without a topographic survey, soil infiltration assessment and drainage design. The site has no surveyed levels or validated grading model.


## Batch 35 — pond and water-infrastructure visual pass

- Added more legible shallow gravel-shelf and stone transitions around the conceptual pond bank.
- Added visible low-level outlets from the two existing storage-tank placeholders, a shared header, an isolation valve and a compact pump / filter skid placeholder in the utilities zone.
- Added schematic distribution corridors from the utilities area toward the pond inlet and the cultivation greenhouse, with visible branch / isolation-valve placeholders.
- Kept the existing pond footprint, site zones, building envelopes, tank count, greenhouse position and animal / crop placements unchanged.

**Scope and limitations:** all new pipework, valves, pump / filter equipment and bank details are visual placeholders only. The depicted routes are not surveyed or coordinated with underground services, foundations, roads, drainage, access or planting. Pipe diameters, materials, burial depth, gradients, flow, pressure, pump duty, filtration performance, water quality, tank capacity, backflow prevention, disinfection, irrigation zoning and electrical protection are not specified. The model does not establish potable-water separation, cross-connection control, pond turnover, fish-system performance or irrigation adequacy. Hydraulic design requires verified source yield, demand profiles, water-quality testing, site levels, utility coordination and competent mechanical / civil / electrical design.


## Batch 36 — solar-array mounting and electrical equipment visuals

- Developed the existing four illustrative ground-mounted PV panels with visible support legs and mounting rails.
- Added separate inverter / isolator and electrical-control cabinet placeholders within the utilities zone.
- Added a contrasting schematic conduit corridor to communicate a possible connection between the PV array and the electrical cabinets.
- Preserved the existing panel count, utilities-zone envelope, water tanks, pump skid and all other farm / campus placements.

**Scope and limitations:** the PV panels, mounting members, cabinets, isolator and conduit are visual placeholders only. No panel make, module rating, array capacity, mounting angle, foundation, wind load, shading study, inverter specification, battery storage, cable sizing, voltage drop, earthing, lightning protection, fire access, electrical protection or grid-interconnection design is established. The model does not assert that a battery is installed or that the array can meet site demand. A qualified designer must validate the ground conditions, solar resource, structural loads, electrical single-line design, protection and utility requirements.


## Batch 37 — poultry-house architecture and paddock detail

- Added conceptual high-level louvre bands, gable vent panels and a raised ridge-vent feature to make the poultry-house envelope more legible.
- Added a covered entry apron, canopy and simple threshold detail at the existing house entrance.
- Refined all four existing paddock fence visuals with intermediate posts and rails, gate-leaf cues and sparse ground-cover tufts.
- Preserved the existing poultry-house footprint and position, paddock centres and dimensions, poultry zone envelope, hen placements and 50-hen illustrative scenario.

**Scope and limitations:** these are visual placeholders only. The vent features do not establish ventilation rates, temperature or humidity control, air quality, disease control or animal-welfare compliance. The entry canopy and apron are not structural or accessibility designs. Fence and gate geometry does not establish predator exclusion, containment, biosecurity, safe clearances or a rotational-grazing operating plan. No stocking-density, feed / water provision, drainage, lighting-level or statutory compliance claim is made. Site-specific architectural, veterinary, animal-welfare and engineering review remains necessary.


## Batch 38 — cattle and goat service-area visual pass

- Added separate conceptual hardstanding strips in front of the existing cattle and goat shelters, with restrained surface-joint cues.
- Added simple gate-leaf / latch details and small approach pads at the two existing exercise / handling pens.
- Added feed / tool-store and utility-store placeholders plus a water-point / hose-reel visual cue in the livestock zone.
- Preserved the cattle and goat shelter envelopes, existing pen footprints, animal counts and placements (3 cows and 15 goats), and the overall livestock-zone boundary.
- Kept the new access pads and service strips within the livestock-zone envelope and away from the current illustrative goat placements.

**Scope and limitations:** all new elements are conceptual visual placeholders. Hardstanding does not establish floor gradients, drainage, manure collection, slip resistance, clean / dirty separation, vehicle access or wash-down management. The stores do not define feed storage capacity, pest control, fire separation or building compliance. Water-point geometry does not specify plumbing, potable-water separation, flow, pressure, backflow protection or wastewater disposal. Pen gates do not establish safe handling design, containment or animal-welfare compliance. No animal capacity or operational SOP is validated.


## Batch 39 — internal access paths and zone connections

- Added six conceptual pedestrian / light-service path links: poultry-house entry, livestock shelter service frontage, private-villa approach, utilities-building frontage, pond south-bank inspection landing and greenhouse entry.
- Used a consistent compacted-path surface with restrained edge definition so the links read as a connected site circulation layer in the 3D scene.
- Kept the routes within their respective zone envelopes or the existing candidate mobility corridor, and positioned them against existing entrance / service points without changing buildings, animal placements, zone bounds or the main-road geometry.
- No new vehicle roads, crossings, ramps, steps, kerbs, gradients or drainage routes were introduced.

**Scope and limitations:** these are conceptual visual alignments only, not a pedestrian-accessibility, occupational-safety, fire-access or vehicle-access design. Widths and finishes are illustrative; gradients, crossfalls, levels, turning areas, surface build-ups, slip resistance, lighting, drainage, clean / dirty separation, utility conflicts and safe separation from animals require site survey and competent design. The path network does not establish statutory access compliance or construction readiness.


## Batch 40 — campus pedestrian circulation

- Added a continuous conceptual pedestrian loop outside the radial campus room fronts.
- Added 16 short radial path links aligned with the existing module entrance faces.
- Kept the central courtyard, room-module positions, 28 desk placeholders, entry canopy, campus zone envelope and all building geometry unchanged.
- Connected the repeated module approaches to one legible circulation loop; the existing main campus entry remains the visual arrival point.

**Scope and limitations:** this is a conceptual landscape / circulation visual only. It does not establish accessible route widths, turning spaces, gradients, crossfalls, handrails, step-free thresholds, door clearances, emergency egress, fire strategy, lighting levels, slip resistance, drainage or statutory compliance. The ring and link dimensions are illustrative and require architectural, accessibility, fire-safety and site-level review before implementation.


## Batch 41 — campus courtyard landscaping and outdoor seating

- Added four low planted courtyard islands with simple raised edges and compact shrub forms in the open space between the central feature and the campus circulation loop.
- Added four simple outdoor bench placeholders around the courtyard, oriented toward the shared central space.
- Kept the central courtyard feature, campus pedestrian loop, 16 radial links, room-module positions, entry canopy, perimeter light poles and campus zone envelope unchanged.
- Kept the new landscape elements within the existing courtyard footprint and clear of the module entrance approaches.

**Scope and limitations:** these are conceptual 3D landscape props only. Planter dimensions, planting selection, soil volumes, species, irrigation, drainage, shade, seating ergonomics, accessible clearances, maintenance access, fire egress and landscape durability are not designed or validated. Confirm all clearances and planting choices with the site survey, campus architect, accessibility and fire-safety reviews before implementation.


## Batch 42 — single campus entrance and inward-facing room doors

- Reoriented all 16 room modules so their doors face the shared internal courtyard rather than the campus exterior.
- Closed the outward-facing room walls; retained exterior glazing as windows only.
- Shifted the 16-module radial arrangement to create one wider north-side entry corridor while retaining all 16 modules and the 28 ODC desk placeholders.
- Moved the radial room-approach links to the internal courtyard loop and connected that loop to the single north-side campus entrance.
- Added a conceptual perimeter boundary with one north gate opening; moved campus light poles inside the boundary and clear of the entry corridor.
- Preserved the central courtyard, courtyard planting and seating, campus module count, main campus zone envelope and existing internal room layouts.

**Scope and limitations:** this is a conceptual 3D access arrangement, not a surveyed architectural or security design. The boundary, gate opening, route widths, door clearances, accessibility, egress capacity, fire strategy, emergency access, structural details, lighting levels and statutory compliance require review by the campus architect, accessibility / fire-safety specialists and local authorities. The revised module spacing and internal circulation need visual and dimensional validation against actual furniture, wall thicknesses and occupancy requirements.


## Batch 43 — single-gateway architectural and wayfinding detail

- Added a pair of conceptual gate leaves shown swung inward at the existing north-side opening; they form one gate at the one campus entrance, not additional access points.
- Added a simple campus identity sign to the existing entrance canopy.
- Preserved the perimeter wall segments, single gate opening, inward-facing room doors, internal courtyard circulation, 16 room modules, 28 ODC desk placeholders, central courtyard and campus footprint.

**Scope and limitations:** gate leaves and signage are visual placeholders only. No access-control system, gate automation, security rating, clear opening compliance, emergency-release mechanism, accessible approach, structural support, wind loading, fire strategy or statutory approval is represented. The single entrance arrangement and emergency egress strategy require professional review; a single everyday entrance must not be interpreted as permission to omit legally required emergency exits.


## Batch 44 — campus room-entry identification and thresholds

- Added a compact numbered identification plaque above each of the 16 courtyard-facing room doors.
- Added a simple threshold strip at each inward-facing doorway to make the transition from the internal courtyard approach into the room legible.
- Kept the plaques and thresholds on the internal courtyard side; no exterior room doors or additional campus entrances were introduced.
- Preserved the single north-side everyday campus gateway, closed outward-facing room walls, all 16 room modules, existing internal circulation, courtyard layout and 28 ODC desk placeholders.

**Scope and limitations:** plaques and threshold strips are conceptual visual details only. Room numbering is a scene-level identifier, not an approved room schedule or wayfinding strategy. Threshold geometry does not establish step-free access, door clear width, accessible hardware, fire-door rating, escape capacity, egress travel distance, or statutory compliance. Validate door swings, clearances, accessibility and fire strategy with the campus architect and competent local specialists.


## Batch 45 — campus exterior window framing

- Added perimeter frames, vertical mullions, a horizontal glazing divider and a shallow sill to the exterior-facing window of each campus room module.
- Kept the glazing on the outward-facing wall; that wall remains closed and contains no room entrance.
- Preserved all inward-facing room doors, room plaques, threshold details, the single north-side everyday campus gateway, 16 room modules, internal courtyard circulation and 28 ODC desk placeholders.

**Scope and limitations:** window frames and glazing divisions are conceptual visual details only. They do not specify glass build-up, safety glazing, thermal performance, solar control, ventilation, weatherproofing, fire performance, fall protection, structural support or code compliance. The existing glazing panel is a visual overlay and does not model a verified wall opening or construction assembly. Confirm daylight, ventilation, energy, fire and façade requirements through architectural design.


## Batch 46 — campus exterior facade framing

- Added two shallow vertical facade piers at the outer corners of each room module's exterior-facing wall.
- Added a low base band and a head band to visually frame the exterior window composition.
- Kept the outward-facing wall closed and retained the window as glazing only; all room doors remain courtyard-facing.
- Preserved the single north-side everyday campus gateway, all 16 room modules, internal courtyard circulation, room plaques, threshold details and 28 ODC desk placeholders.

**Scope and limitations:** facade piers and bands are conceptual visual elements, not structural columns, lintels or verified wall assemblies. No load path, reinforcement, foundation, thermal bridge, weatherproofing, fire performance, façade fixing or code compliance is designed. Confirm the final facade build-up and structural details through architectural and engineering design.


## Batch 47 — campus exterior window shading

- Added a shallow horizontal sunshade above the exterior-facing window of each of the 16 campus room modules.
- Added paired vertical shading fins and simple support cues around each exterior window composition.
- Kept shading elements on the outward-facing facade; no exterior room doors or additional campus entrances were introduced.
- Preserved the single north-side everyday campus gateway, all inward-facing room doors, 16 room modules, internal courtyard circulation and 28 ODC desk placeholders.

**Scope and limitations:** these are conceptual 3D shading elements only. Their dimensions and positions are not based on a site-specific solar-path, daylight, glare, wind-load, rainwater or facade-engineering study. No structural connections, waterproofing, thermal-bridge treatment, fire performance, maintenance access or statutory compliance is designed. Validate orientation-specific shading performance and facade details with the architect and relevant engineers.


## Batch 48 — campus roof-edge rainwater details

- Added a conceptual gutter run and end details along the outward-facing roof edge of each of the 16 campus room modules.
- Added one visible downpipe with simple fixing clips and a lower outlet bend cue per module.
- Kept the rainwater details on the exterior facade and roof edge; no room doors or campus access points were changed.
- Preserved the single north-side everyday campus gateway, all inward-facing room doors, 16 room modules, internal courtyard circulation, window shading and 28 ODC desk placeholders.

**Scope and limitations:** gutters, downpipes and outlet bends are visual placeholders only. No roof falls, catchment calculations, rainfall intensity, gutter sizing, pipe diameter validation, overflow provision, discharge destination, storage connection, waterproofing, maintenance access or stormwater compliance is designed. Do not treat these details as an operational rainwater-harvesting system; confirm the roof drainage strategy through site-specific civil and architectural design.


## Batch 49 — campus interior acoustic ceiling detail

- Added six conceptual acoustic ceiling rafts to each of the 16 campus room modules.
- Added slim ceiling-edge trim to make the interior ceiling plane more legible in close views.
- Kept the existing central ceiling-light fitting clear and preserved room furniture, exterior facade details, window shading and roof-edge rainwater placeholders.
- Preserved the single north-side everyday campus gateway, all courtyard-facing room doors, 16 room modules, internal courtyard circulation and 28 ODC desk placeholders.

**Scope and limitations:** ceiling rafts and trim are visual placeholders only. They do not specify acoustic absorption, reverberation performance, fire classification, smoke behaviour, suspension systems, seismic restraint, maintenance access, lighting levels, ventilation, sprinkler coordination or statutory compliance. Confirm ceiling systems and services coordination through architectural, acoustic, fire and building-services design.


## Batch 50 — campus inward-facing door hardware and open-leaf detail

- Replaced the flat doorway panel on each of the 16 campus room modules with a framed door assembly, a partly open leaf, inset panel, handle and visible hinge cues.
- Kept every room door on the courtyard-facing wall and modelled the leaf swinging inward into its room; the outward-facing wall remains closed apart from its existing window.
- Preserved the single north-side everyday campus gateway, internal courtyard circulation, 16 room modules, room plaques, thresholds and 28 ODC desk placeholders.

**Scope and limitations:** door leaves, frames and hardware are visual placeholders only. They do not establish clear opening width, accessible hardware, opening force, fire rating, smoke control, security, acoustic performance, door swing clearances, emergency egress or statutory compliance. Confirm door schedules, hardware, accessibility and fire strategy with the campus architect and competent local specialists. This change adds no external room doors or additional everyday campus entrances.


## Batches 51–55 — integrated campus completion

- **Batch 51 — room interiors:** refined ODC workstations with monitor, keyboard and chair details; improved classroom seating; added conference table support details, reception display / visitor seating, a library reading area and support-room storage accents.
- **Batch 52 — interior lighting:** upgraded the central room light fittings with brighter emissive surfaces and warm point-light sources; refined the campus perimeter light fixtures for clearer night-scene presentation.
- **Batch 53 — architectural materials:** introduced differentiated room-floor finishes, interior skirting and consistent roughness cues across key furniture and finish surfaces.
- **Batch 54 — outdoor learning:** added two compact shaded seating alcoves beside the north-side arrival route, keeping the central entrance approach clear.
- **Batch 55 — visual consistency pass:** aligned material response and detail language across room interiors, entry structures and campus lighting while retaining the existing building and circulation geometry.
- Preserved all 16 room modules, 28 ODC desk placeholders, inward-facing room doors, closed outward-facing room walls, the single north-side everyday campus gateway and internal courtyard circulation.

**Scope and limitations:** all furniture, lighting, finishes and outdoor seating are conceptual visual elements. Point lights are presentation lighting, not a photometric or electrical design. No room occupancy, furniture ergonomics, accessible clearances, acoustic performance, fire rating, emergency egress, structural design, daylight, energy performance, material specification, drainage or statutory compliance is validated. The entry alcoves are kept beside, not across, the single everyday arrival route. Confirm final room schedules, furniture, accessibility and fire strategy with the campus architect and competent local specialists.


## Phase 2 — Batches 56–60: farm architecture

This phase adds a coordinated architectural pass to the existing farm zones without changing the site geometry or programme counts.

### Batch 56 — livestock stores
- Upgraded the two existing livestock-zone store placeholders into enclosed gable-roof outbuildings.
- Added visible doors, glazed openings, roof ridges, roof edges and base transitions.
- Retained their existing placeholder positions and the cattle/goat shelter and pen envelopes.

### Batch 57 — poultry service annex
- Added a compact egg-collection / entry-hygiene annex beside the existing hen-house service area.
- Kept the hen house, four paddock footprints, walkway and 50-hen illustrative scenario unchanged.
- The annex is a spatial placeholder, not a validated clean/dirty workflow or biosecurity design.

### Batch 58 — pond equipment shelter
- Added a small enclosed equipment shelter on the pond's outer bank margin, separate from the water footprint in the conceptual scene.
- Retained the existing pond outline, water footprint, inlet/outlet placeholders, filter skid, aerator and fish scenario.
- No filtration capacity, electrical protection, water-quality process or safe service clearance is established.

### Batch 59 — crop handling / potting shed
- Added a compact crop-handling and potting outbuilding east of the greenhouse.
- Preserved the greenhouse footprint, growing beds, cultivation rows and orchard placeholders.
- No food-grade handling, cold storage, wash-water, pest-control or post-harvest process is specified.

### Batch 60 — utilities workshop facade
- Added a covered workshop entrance, louvre cues and a small approach apron to the existing utilities building.
- Preserved the utilities building footprint, PV placeholders, tanks, cabinets and schematic distribution routes.
- No structural, fire, electrical, ventilation or equipment-clearance design is implied.

### Phase 2 validation limits
All new structures are conceptual Three.js massing and facade details. Their positions are constrained to the current zone envelopes, but no surveyed setting-out, building-code review, structural design, foundations, fire separation, accessible clearances, ventilation design, drainage, utility coordination, animal-welfare assessment or operational workflow validation has been completed. Do not use these visuals as construction drawings or evidence of regulatory compliance.

No Supabase, authentication, persistence or backend changes were made. The project remains on hardcoded/static configuration as requested.
