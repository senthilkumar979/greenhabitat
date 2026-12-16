import { zones } from '../data'
import { SITE_GEOMETRY, auditSiteGeometry, auditZoneAdjacencies } from '../domain/site/site.geometry'
import { CIRCULATION_CANDIDATE, auditCirculation } from '../domain/site/site.circulation'
import { auditFarmCapacity } from '../domain/farm/capacity'
import { calculateDailyWaterDemand } from '../domain/farm/water-demand'
import { calculateWaterAvailability } from '../domain/farm/water-availability'
import { calculateDripIrrigation } from '../domain/farm/drip-irrigation'
import { auditFertigation, auditWaterQuality, auditWastewater, WATER_TREATMENT_PATHS, WATER_SERVICE_CLASSES, WASTEWATER_STREAMS } from '../domain/farm/water-systems'
import { auditOperationalLayout, getOperationalBuffers, getOperationalSubzones } from '../domain/site/site.operations'
import { calculateEnergyBalance } from '../domain/farm/energy'
import { calculateHourlyEnergyDispatch } from '../domain/farm/hourly-energy'
import { auditWasteStreams, auditCompostBatch, auditBiogas, auditNutrientReuse, auditDisposalRecord, WASTE_STREAMS } from '../domain/farm/waste-management'

const SIDE = SITE_GEOMETRY.sideM
const CLEAR = SITE_GEOMETRY.clearanceM
const INNER = SITE_GEOMETRY.interiorSideM
const geometryAudit = auditSiteGeometry()
const circulationAudit = auditCirculation()
const zoneAdjacencies = auditZoneAdjacencies()
const operationalAudit = auditOperationalLayout()
const farmCapacityAudit = auditFarmCapacity()
const waterDemandAudit = calculateDailyWaterDemand()
const waterAvailabilityAudit = calculateWaterAvailability()
const dripIrrigationAudit = calculateDripIrrigation()
const waterQualityAudit = auditWaterQuality()
const fertigationAudit = auditFertigation()
const wastewaterAudit = auditWastewater()
const energyAudit = calculateEnergyBalance()
const hourlyEnergyAudit = calculateHourlyEnergyDispatch()
const wasteStreamAudit = auditWasteStreams()
const compostBatchAudit = auditCompostBatch()
const biogasAudit = auditBiogas()
const nutrientReuseAudit = auditNutrientReuse()
const disposalRecordAudit = auditDisposalRecord()
const fmt = (value: number) => Number.isInteger(value) ? String(value) : value.toFixed(3)
const zones2d = SITE_GEOMETRY.zones.map(z => ({
  id: z.id, x: z.x, y: z.y, w: z.width, h: z.depth,
  label: z.label, dims: fmt(z.width) + ' × ' + fmt(z.depth) + ' m',
}))
const palette: Record<string, string> = {
  cultivation: '#a9bd82', campus: '#d8cdb5', livestock: '#b6c69d',
  poultry: '#d8c18f', pond: '#78b9c3', villa: '#c9b18f', utilities: '#9eafb0',
}
const toX = (v: number) => 40 + (v / SIDE) * 720
const toY = (v: number) => 40 + ((SIDE - v) / SIDE) * 720

export default function SitePlan2D() {
  const placedArea = geometryAudit.placedAreaM2
  const siteArea = SIDE * SIDE
  const boundaryClearanceArea = siteArea - INNER * INNER
  const mobilityArea = circulationAudit.mobilityAreaM2
  const remainingInterior = INNER * INNER - placedArea - mobilityArea
  const road = CIRCULATION_CANDIDATE.roads[0]
  const parking = CIRCULATION_CANDIDATE.parking[0]
  const turning = CIRCULATION_CANDIDATE.turningAreas[0]
  const gateX = CLEAR + CIRCULATION_CANDIDATE.gate.centreXM
  const geometryPass = geometryAudit.zonesDoNotOverlap && geometryAudit.allZonesInsideEnvelope
  const circulationPass = circulationAudit.completeZoneAccess &&
    circulationAudit.mobilityConnectedToGate &&
    circulationAudit.allMobilityInsideEnvelope &&
    circulationAudit.withinMobilityBudget &&
    circulationAudit.widthMeetsScreeningTarget

  return <div className="plan2d-wrap">
    <div className="plan2d-meta">
      <span>COORDINATE MASTERPLAN · NORTH UP</span>
      <span>1 SVG UNIT = 1 METRE</span>
    </div>
    <svg className="plan2d-svg" viewBox="0 0 800 800" role="img" aria-label="GreenHabitat three-acre candidate site plan with connected access road, parking and turning area">
      <defs>
        <pattern id="residual-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="9" height="9" fill="#edf0e7" />
          <line x1="0" y1="0" x2="0" y2="9" stroke="#c5cec0" strokeWidth="2" />
        </pattern>
      </defs>
      <rect x={toX(0)} y={toY(SIDE)} width={720} height={720} fill="#e2e8d9" stroke="#344b39" strokeWidth="3" />
      <rect x={toX(CLEAR)} y={toY(SIDE-CLEAR)} width={720*INNER/SIDE} height={720*INNER/SIDE} fill="url(#residual-hatch)" stroke="#71836e" strokeWidth="1.5" strokeDasharray="6 4" />

      {zones2d.map(z => <g key={z.id}>
        <rect x={toX(CLEAR+z.x)} y={toY(CLEAR+z.y+z.h)} width={z.w/SIDE*720} height={z.h/SIDE*720} fill={palette[z.id]} stroke="#405844" strokeWidth="1.8" />
        <text x={toX(CLEAR+z.x+z.w/2)} y={toY(CLEAR+z.y+z.h/2)-5} textAnchor="middle" className="plan2d-label">{z.label}</text>
        <text x={toX(CLEAR+z.x+z.w/2)} y={toY(CLEAR+z.y+z.h/2)+12} textAnchor="middle" className="plan2d-dims">{z.dims}</text>
      </g>)}
      {(['livestock','poultry','cultivation'] as const).flatMap(zoneId => {
        const parent = SITE_GEOMETRY.zones.find(zone => zone.id === zoneId)!
        return [
          ...getOperationalBuffers(zoneId).map(item => ({...item, isBuffer:true})),
          ...getOperationalSubzones(zoneId).map(item => ({...item, isBuffer:false})),
        ].map(item => {
          const x = CLEAR + parent.x + item.x
          const y = CLEAR + parent.y + item.y
          return <g key={item.id}>
            <rect x={toX(x)} y={toY(y+item.depth)} width={item.width/SIDE*720} height={item.depth/SIDE*720}
              fill={item.color} fillOpacity={item.isBuffer ? .62 : .9}
              stroke={item.isBuffer ? '#9a6b22' : '#405844'} strokeWidth={item.isBuffer ? 1 : 1.2}
              strokeDasharray={item.isBuffer ? '3 2' : undefined}/>
            {!item.isBuffer && item.width > 9 && <text x={toX(x+item.width/2)} y={toY(y+item.depth/2)}
              textAnchor="middle" className="plan2d-dims">{item.label}</text>}
          </g>
        })
      })}


      <rect x={toX(CLEAR+road.x)} y={toY(CLEAR+road.y+road.depth)}
        width={road.width/SIDE*720} height={road.depth/SIDE*720}
        fill="#17191c" fillOpacity=".96" stroke="#08090a" strokeWidth="2" />
      <text x={toX(CLEAR+road.x+road.width/2)} y={toY(CLEAR+road.y+road.depth/2)}
        textAnchor="middle" className="plan2d-dims"
        transform={'rotate(-90 ' + toX(CLEAR+road.x+road.width/2) + ' ' + toY(CLEAR+road.y+road.depth/2) + ')'}>
        5 m MAIN ACCESS ROAD
      </text>

      <rect x={toX(CLEAR+parking.x)} y={toY(CLEAR+parking.y+parking.depth)}
        width={parking.width/SIDE*720} height={parking.depth/SIDE*720}
        fill="#9ba5a2" fillOpacity=".92" stroke="#4d6260" strokeWidth="2" />
      {Array.from({length:7},(_,i)=><line key={'bay-'+i}
        x1={toX(CLEAR+parking.x+(i+1)*parking.width/8)}
        x2={toX(CLEAR+parking.x+(i+1)*parking.width/8)}
        y1={toY(CLEAR+parking.y+parking.depth)}
        y2={toY(CLEAR+parking.y)}
        stroke="#eef2ed" strokeWidth="1" strokeDasharray="3 2" />)}
      <line x1={toX(CLEAR+parking.x)} x2={toX(CLEAR+parking.x+parking.width)}
        y1={toY(CLEAR+parking.y+9)} y2={toY(CLEAR+parking.y+9)}
        stroke="#eef2ed" strokeWidth="1.2" strokeDasharray="4 2" />
      <text x={toX(CLEAR+parking.x+parking.width/2)} y={toY(CLEAR+parking.y+parking.depth/2)}
        textAnchor="middle" className="plan2d-dims">PARKING · 20 × 18 m</text>

      <rect x={toX(CLEAR+turning.x)} y={toY(CLEAR+turning.y+turning.depth)}
        width={turning.width/SIDE*720} height={turning.depth/SIDE*720}
        fill="#367d91" fillOpacity=".82" stroke="#245f75" strokeWidth="2" />
      <text x={toX(CLEAR+turning.x+turning.width/2)} y={toY(CLEAR+turning.y+turning.depth/2)}
        textAnchor="middle" className="plan2d-dims">TURN · 18 × 18 m</text>

      <line x1={toX(gateX)} x2={toX(gateX)} y1={toY(-CLEAR)} y2={toY(0)}
        stroke="#245f75" strokeWidth="5" />
      <text x={toX(gateX)+10} y={toY(-1)} textAnchor="start" className="plan2d-dims">SOUTH GATE · 5 m</text>
      <text x="400" y="24" textAnchor="middle" className="plan2d-north">N ↑</text>
      <text x="400" y="786" textAnchor="middle" className="plan2d-axis">SOUTH · X AXIS INCREASES EAST →</text>
      <text x="10" y="400" textAnchor="middle" transform="rotate(-90 10 400)" className="plan2d-axis">WEST · Y AXIS INCREASES NORTH ↑</text>
      <line x1={toX(0)} y1="30" x2={toX(SIDE)} y2="30" stroke="#344b39" strokeWidth="1"/>
      <line x1={toX(0)} y1="25" x2={toX(0)} y2="35" stroke="#344b39"/>
      <line x1={toX(SIDE)} y1="25" x2={toX(SIDE)} y2="35" stroke="#344b39"/>
      <text x="400" y="18" textAnchor="middle" className="plan2d-dims">110.184 m</text>
      <text x="765" y="400" transform="rotate(90 765 400)" textAnchor="middle" className="plan2d-dims">110.184 m</text>
      <text x="400" y="58" textAnchor="middle" className="plan2d-clearance">3 m planning clearance</text>
    </svg>

    <div className="plan2d-summary">
      <div><strong>{siteArea.toLocaleString('en-US', {maximumFractionDigits:1})} m²</strong><small>Reference site area</small></div>
      <div><strong>{placedArea.toLocaleString('en-US', {maximumFractionDigits:1})} m²</strong><small>Seven zone envelopes</small></div>
      <div><strong>{mobilityArea.toLocaleString('en-US', {maximumFractionDigits:1})} m²</strong><small>Road, parking & turning</small></div>
      <div><strong>{remainingInterior.toLocaleString('en-US', {maximumFractionDigits:1})} m²</strong><small>Interior residual reserve</small></div>
    </div>

    <div className="plan2d-audit">
      <div className="plan2d-audit-head"><strong>Batch 17 · water + wastewater readiness</strong><span>CANDIDATE GEOMETRY · NOT CONSTRUCTION DESIGN</span></div>
      <div className="plan2d-warning">
        <strong>Zone geometry: {geometryPass ? 'PASS' : 'FAIL'}.</strong>
        Seven canonical zone rectangles have {geometryAudit.overlaps.length} pairwise overlaps and
        {geometryAudit.outOfBounds.length} out-of-bounds placements. Total zone allocation:
        {placedArea.toLocaleString('en-US',{maximumFractionDigits:1})} m².
      </div>
      <div className="plan2d-audit-grid">
        <div><b>{circulationAudit.roadAreaM2.toFixed(1)} m²</b><small>5 m main road</small></div>
        <div><b>{circulationAudit.parkingAreaM2.toFixed(1)} m²</b><small>Parking reserve</small></div>
        <div><b>{circulationAudit.turningAreaM2.toFixed(1)} m²</b><small>Turning-head reserve</small></div>
        <div><b>{circulationAudit.mobilityBudgetRemainingM2.toFixed(1)} m²</b><small>Mobility budget remaining</small></div>
      </div>
      <div className="plan2d-warning">
        <strong>Gate-connected access: {circulationPass ? 'PASS' : 'FAIL'}.</strong>
        {circulationAudit.connectedZoneCount}/{circulationAudit.totalZoneCount} zones have at least
        {SITE_GEOMETRY.roadWidthScreeningM} m of frontage to the gate-connected road. Minimum actual
        frontage is {circulationAudit.minimumZoneFrontageM.toFixed(3)} m. Parking and turning areas
        are connected to the road; road/zone and mobility/zone conflicts:
        {circulationAudit.roadZoneConflicts.length + circulationAudit.mobilityZoneConflicts.length}.
      </div>
      <div className="plan2d-warning plan2d-neutral">
        <strong>Area reconciliation:</strong> The 3 m perimeter band is approximately
        {boundaryClearanceArea.toLocaleString('en-US',{maximumFractionDigits:1})} m². The interior
        residual after zones and mobility is approximately
        {remainingInterior.toLocaleString('en-US',{maximumFractionDigits:1})} m². This is aggregate
        unallocated area, not a single surveyed or polygonised landscape parcel.
      </div>
      <div className="plan2d-warning">
        <strong>Roughage DM proxy: {farmCapacityAudit.roughageProxyCoversAllowanceUnderBaseline ? 'SCREENING TARGET MET' : 'NOT MET'}.</strong>
        The illustrative herd ({farmCapacityAudit.herd.cows} cows and {farmCapacityAudit.herd.adultGoats} adult goats)
        requires approximately {farmCapacityAudit.annualDryFodderDemandTonnes.min.toFixed(1)}–{farmCapacityAudit.annualDryFodderDemandTonnes.max.toFixed(1)}
        tonnes of dry fodder annually under the cited screening allowances. The {farmCapacityAudit.cultivationAreaM2.toFixed(0)} m²
        cultivation envelope produces approximately {farmCapacityAudit.baselineGrossDryMatterSupplyTonnes.min.toFixed(2)}–{farmCapacityAudit.baselineGrossDryMatterSupplyTonnes.max.toFixed(2)}
        tonnes of gross fodder-maize dry matter in the {farmCapacityAudit.baselineHarvestsPerYear}-harvest scenario.
        Estimated coverage: {(farmCapacityAudit.baselineCoverage.min*100).toFixed(0)}–{(farmCapacityAudit.baselineCoverage.max*100).toFixed(0)}%.
        Gross DM proxy gap: {farmCapacityAudit.baselineProxyGapTonnes.min.toFixed(2)}–{farmCapacityAudit.baselineProxyGapTonnes.max.toFixed(2)} tonnes of dry matter.
        This ratio is a screening proxy, not a one-to-one ration comparison or guaranteed crop forecast.
        The model estimates {farmCapacityAudit.requiredCultivationAreaHa.min.toFixed(2)}–{farmCapacityAudit.requiredCultivationAreaHa.max.toFixed(2)}
        hectares to cover that dry-fodder allowance at the same yield and harvest assumptions.
      </div>
      <div className="plan2d-warning plan2d-neutral">
        <strong>DM proxy sensitivity:</strong>
        {farmCapacityAudit.harvestScenarios.map(scenario => (
          <span key={scenario.harvestsPerYear}> {scenario.harvestsPerYear} crop cycle(s): {scenario.grossSupplyTonnes.min.toFixed(2)}–{scenario.grossSupplyTonnes.max.toFixed(2)} t gross dry matter ({(scenario.coverage.min*100).toFixed(0)}–{(scenario.coverage.max*100).toFixed(0)}% demand coverage); </span>
        ))}
        This proxy is not a balanced ration. No harvest losses, storage losses, crop failures or irrigation constraints are included.
        The pond scenario is {farmCapacityAudit.herd.fish} fish in {farmCapacityAudit.pondAreaM2.toFixed(0)} m²
        ({farmCapacityAudit.fishStockingPerHa.toFixed(0)} fish/ha); species, depth, aeration and water quality remain unresolved.
      </div>
      <div className="plan2d-warning plan2d-neutral">
        <strong>Zone separation review: {zoneAdjacencies.length} shared envelope boundaries.</strong>
        {zoneAdjacencies.map(pair => (
          <span key={pair.zoneA + '-' + pair.zoneB}> {pair.zoneA}–{pair.zoneB} ({pair.sharedBoundaryM.toFixed(1)} m); </span>
        ))}
        These are touching planning envelopes, not approved operational interfaces.
        Provide internal setbacks, drainage separation, biosecurity and privacy measures
        within the affected allocations after the actual activities and local requirements are confirmed.
      </div>
      <div className="plan2d-warning plan2d-neutral">
        <strong>Batch 13 · operational subzones and provisional buffers.</strong>
        Livestock: cattle shelter, goat shelter, handling yard, quarantine pen and manure pad.
        Poultry: hen house, two rotation paddocks and a separate house buffer.
        Cultivation: fodder, vegetable and tree-crop plots. The 2 m buffer assumption creates
        {operationalAudit.bufferAreaM2.toFixed(1)} m² of internal exclusion area across livestock
        and poultry envelopes, leaving {operationalAudit.netAreaAfterBuffersM2.toFixed(1)} m²
        of combined gross area before other access, drainage and welfare clearances.
        Geometry checks: {operationalAudit.boundsPass ? 'all subzones/buffers inside parent envelopes' : 'OUT OF BOUNDS'},
        {operationalAudit.subzonesDoNotOverlap ? ' no subzone overlaps' : ' SUBZONE OVERLAPS DETECTED'}.
        The 2 m width is a configurable modelling assumption, not a statutory or veterinary standard.
      </div>
      <div className="plan2d-warning plan2d-neutral">
        <strong>Batch 15 · rainwater and source availability.</strong>
        <b>{waterAvailabilityAudit.status === 'calculated' ? 'CALCULATED' : 'NOT CALCULABLE — SITE INPUTS REQUIRED'}.</b>
        {waterAvailabilityAudit.status === 'incomplete'
          ? ` ${waterAvailabilityAudit.missing.length} of 9 availability inputs are unset. No harvest or source-capacity figure is published.`
          : ` Annual harvestable rainwater: ${(waterAvailabilityAudit.annualHarvestableLitres! / 1000).toFixed(1)} kL/year; annual-average equivalent: ${waterAvailabilityAudit.averageHarvestableLitresPerDay!.toFixed(0)} L/day (not a dependable daily yield). Rated borewell + external capacity: ${waterAvailabilityAudit.ratedSourceCapacityLitresPerDay!.toFixed(0)} L/day; indicative dry-season source availability: ${waterAvailabilityAudit.indicativeDrySeasonSourceLitresPerDay!.toFixed(0)} L/day. Entered rainwater storage: ${waterAvailabilityAudit.storageCapacityM3!.toFixed(1)} m³.`}
        Formula: roof area × annual rainfall × runoff coefficient × collection efficiency × (1 − first-flush loss).
        Borewell and external delivery capacity are kept separate from rainwater harvesting. Storage adequacy is not inferred from annual rainfall; it needs event-level rainfall, demand, overflow and operating-rule time series.
      </div>
      <div className="plan2d-warning plan2d-neutral">
        <strong>Batch 16 · drip irrigation distribution.</strong>
        <b>{dripIrrigationAudit.status === 'calculated' ? (dripIrrigationAudit.screeningChecksPass ? 'SCREENING CHECKS PASS' : 'DESIGN CHECKS NEED ATTENTION') : dripIrrigationAudit.status === 'invalid' ? 'INVALID INPUTS' : 'NOT CALCULABLE — SYSTEM INPUTS REQUIRED'}.</b>
        {dripIrrigationAudit.status === 'incomplete'
          ? ` ${dripIrrigationAudit.missing.length} of 18 drip-system inputs are unset. No flow, runtime or pressure result is published.`
          : dripIrrigationAudit.status === 'invalid'
            ? ` ${dripIrrigationAudit.checks.join(' ')}`
            : ` Gross daily application estimate: ${dripIrrigationAudit.dailyGrossApplicationLitres!.toFixed(0)} L/day. Active-zone flow: ${dripIrrigationAudit.flowPerActiveZoneLitresPerHour!.toFixed(0)} L/h. Runtime per zone: ${dripIrrigationAudit.runtimePerZoneHours!.toFixed(2)} h; sequential total: ${dripIrrigationAudit.totalSequentialRuntimeHours!.toFixed(2)} h/day. Estimated farthest-emitter pressure: ${dripIrrigationAudit.pressureAtFarthestEmitterBar!.toFixed(2)} bar.`}
        {dripIrrigationAudit.status === 'calculated' && dripIrrigationAudit.checks.length > 0
          ? ` Checks requiring attention: ${dripIrrigationAudit.checks.join(' ')}`
          : null}
        Architecture: source isolation → pump → filtration selected for source quality and emitter specification → pressure regulation → mainline → sub-mains → zone valves → drip laterals → emitters. Provide filter flushing, end-of-line flushing, backflow prevention and accessible maintenance points.
        Calculation assumes equal-area zones operated sequentially. Pipe diameters, distributed friction losses, elevation profile and farthest-emitter pressure require hydraulic design; the simplified pressure check is not a pipe-network simulation.
      </div>
      <div className="plan2d-warning plan2d-neutral">
        <strong>Batch 17 · water quality and treatment segregation.</strong>
        <b>{waterQualityAudit.status === 'incomplete' ? 'LABORATORY INPUTS REQUIRED' : 'SAMPLES ENTERED — INTERPRETATION REQUIRED'}.</b>
        {waterQualityAudit.missingParameterCount} of {WATER_SERVICE_CLASSES.length * 8} quality fields are unset across potable, livestock, irrigation, aquaculture and cleaning services. Parameters: pH, EC, turbidity, TDS, hardness, iron, manganese and E. coli indicator. No generic pass/fail thresholds are embedded; use accredited laboratory results and applicable end-use requirements.
        {WATER_SERVICE_CLASSES.map(service => <span key={service}> {service}: {WATER_TREATMENT_PATHS[service].join(' → ')}. </span>)}
        Keep service circuits physically separate with approved cross-connection protection. Treatment stages are candidate process trains only and must be selected from source analysis and end-use design.
      </div>
      <div className="plan2d-warning plan2d-neutral">
        <strong>Batch 17 · drip fertigation safeguards.</strong>
        <b>{fertigationAudit.status === 'incomplete' ? 'NOT ASSESSED — INPUTS REQUIRED' : fertigationAudit.screeningChecksPass ? 'SCREENING ITEMS RECORDED — DESIGN REVIEW STILL REQUIRED' : 'SAFEGUARDS NEED ATTENTION'}.</b>
        {fertigationAudit.missing.length} of 8 configuration / safeguard inputs are unset.
        Required architecture: dedicated compatible stock tanks → calibrated injector (Venturi or dosing pump) → non-return valve and approved backflow protection → flow / pressure interlock → controlled injection point → clean-water flush.
        Confirm chemical compatibility, dosing calibration, isolation, spill containment, separate storage, operator procedures and no reverse flow to source or potable / livestock / aquaculture circuits. This check does not calculate nutrient dose or approve chemical handling.
        {fertigationAudit.issues.length ? ' ' + fertigationAudit.issues.join(' ') : ''}
      </div>
      <div className="plan2d-warning plan2d-neutral">
        <strong>Batch 17 · wastewater segregation and reuse control.</strong>
        <b>{wastewaterAudit.status === 'incomplete' ? 'NOT ASSESSED — STREAM DATA REQUIRED' : wastewaterAudit.status === 'invalid' ? 'INVALID FLOW INPUTS' : 'STREAMS RECORDED — APPROVALS STILL REQUIRED'}.</b>
        {wastewaterAudit.missing.length} of {WASTEWATER_STREAMS.length * 3} stream-volume / treatment / approval fields are unset.
        {WASTEWATER_STREAMS.map(stream => <span key={stream.id}> {stream.label}: {stream.route} </span>)}
        Keep sewage, manure washdown, poultry leachate, aquaculture sludge, filter backwash and contaminated runoff separate from clean stormwater. Reuse on edible crops or discharge requires treatment validation, solids/sludge management, monitoring, site risk assessment and applicable written approvals. No wastewater reuse or pond return is assumed.
      </div>
      <div className="plan2d-warning plan2d-neutral">
        <strong>Batch 18 · waste generation and collection.</strong>
        <b>{wasteStreamAudit.status === 'incomplete' ? 'SOURCE DATA REQUIRED' : wasteStreamAudit.status === 'invalid' ? 'INVALID SOURCE DATA' : wasteStreamAudit.status === 'attention' ? 'ROUTE / SEGREGATION REVIEW REQUIRED' : 'SCREENING TOTALS AVAILABLE'}.</b>
        {wasteStreamAudit.status === 'incomplete'
          ? ` ${wasteStreamAudit.missing.length} of ${WASTE_STREAMS.length * 9} source characterisation, quantity, collection and routing fields are unset. No waste-generation or recoverable-mass estimate is published.`
          : wasteStreamAudit.status === 'invalid'
            ? ` ${wasteStreamAudit.invalid.join(' ')}`
            : ` Collected wet material: ${wasteStreamAudit.totals!.collectedWetKgPerDay.toFixed(1)} kg/day; accepted after recorded contamination: ${wasteStreamAudit.totals!.acceptedWetKgPerDay.toFixed(1)} kg/day; total solids: ${wasteStreamAudit.totals!.totalSolidsKgPerDay.toFixed(1)} kg/day; volatile solids: ${wasteStreamAudit.totals!.volatileSolidsKgPerDay.toFixed(1)} kg/day.`}
        {WASTE_STREAMS.map(stream => <span key={stream.id}> {stream.label}: {stream.handlingNote} </span>)}
        All five stream inputs default to null. Weigh representative daily flows and obtain solids / contamination characterisation before sizing storage or processing equipment. Keep clean stormwater, sewage, manure washdown, poultry leachate and aquaculture sludge segregated.
        {wasteStreamAudit.issues.length ? ' ' + wasteStreamAudit.issues.join(' ') : ''}
      </div>
      <div className="plan2d-warning plan2d-neutral">
        <strong>Batch 18 · composting and maturation.</strong>
        <b>{compostBatchAudit.status === 'incomplete' ? 'BATCH DATA REQUIRED' : compostBatchAudit.status === 'invalid' ? 'INVALID BATCH RECORD' : compostBatchAudit.status === 'attention' ? 'PROCESS CONTROLS NEED ATTENTION' : 'MEASURED BATCH BALANCE AVAILABLE'}.</b>
        {compostBatchAudit.status === 'incomplete'
          ? ` ${compostBatchAudit.missing.length} of 10 batch mass, moisture, maturation, test and containment fields are unset.`
          : compostBatchAudit.status === 'invalid'
            ? ` ${compostBatchAudit.invalid.join(' ')}`
            : ` Measured mass loss: ${compostBatchAudit.measuredMassLossKg!.toFixed(1)} kg (${compostBatchAudit.measuredMassLossPercent!.toFixed(1)}% of recorded feedstock mass).`}
        Record each batch's incoming materials, moisture basis, process time/temperature log, finished mass, maturity and pathogen validation, runoff containment and covered storage. Mass loss is an observed wet-mass difference, not a measure of organic-matter destruction or compost quality.
        {compostBatchAudit.issues.length ? ' ' + compostBatchAudit.issues.join(' ') : ''}
      </div>
      <div className="plan2d-warning plan2d-neutral">
        <strong>Batch 18 · anaerobic digestion / biogas feasibility.</strong>
        <b>{biogasAudit.status === 'incomplete' ? 'FEEDSTOCK + BMP DATA REQUIRED' : biogasAudit.status === 'invalid' ? 'INVALID INPUTS' : biogasAudit.status === 'attention' ? 'SAFETY / DIGESTATE REVIEW REQUIRED' : 'METHANE POTENTIAL SCREENING AVAILABLE'}.</b>
        {biogasAudit.status === 'incomplete'
          ? ` ${biogasAudit.missing.length} of 8 feedstock, laboratory methane-potential, capture and safety / digestate fields are unset. No biogas yield is assumed.`
          : biogasAudit.status === 'invalid'
            ? ` ${biogasAudit.invalid.join(' ')}`
            : ` Volatile solids: ${biogasAudit.volatileSolidsKgPerDay!.toFixed(2)} kg/day; indicative captured methane from entered BMP and capture efficiency: ${biogasAudit.capturedMethaneNm3PerDay!.toFixed(2)} Nm³/day.`}
        Methane potential must come from representative laboratory biochemical methane potential testing; capture efficiency must be justified by process data. This is not a reactor, gas-holder, CHP or safety design. Require gas-tight equipment, H₂S / condensate management, pressure relief, ventilation, hazardous-area review, trained operators and a validated digestate route.
        {biogasAudit.issues.length ? ' ' + biogasAudit.issues.join(' ') : ''}
      </div>
      <div className="plan2d-warning plan2d-neutral">
        <strong>Batch 18 · organic fertiliser inventory and nutrient reuse.</strong>
        <b>{nutrientReuseAudit.status === 'incomplete' ? 'PRODUCT LAB DATA REQUIRED' : nutrientReuseAudit.status === 'invalid' ? 'INVALID INPUTS' : nutrientReuseAudit.status === 'attention' ? 'LAND-APPLICATION CONTROLS NEED ATTENTION' : 'NUTRIENT INVENTORY AVAILABLE'}.</b>
        {nutrientReuseAudit.status === 'incomplete'
          ? ` ${nutrientReuseAudit.missing.length} of 9 product laboratory, mass-basis, destination-area and approval fields are unset.`
          : nutrientReuseAudit.status === 'invalid'
            ? ` ${nutrientReuseAudit.invalid.join(' ')}`
            : ` Tested nutrient inventory: N ${nutrientReuseAudit.nutrientInventoryKg!.nitrogen.toFixed(2)} kg, P ${nutrientReuseAudit.nutrientInventoryKg!.phosphorus.toFixed(2)} kg, K ${nutrientReuseAudit.nutrientInventoryKg!.potassium.toFixed(2)} kg. Inventory per entered destination area: N ${nutrientReuseAudit.nutrientLoadingKgPerHa!.nitrogen.toFixed(2)}, P ${nutrientReuseAudit.nutrientLoadingKgPerHa!.phosphorus.toFixed(2)}, K ${nutrientReuseAudit.nutrientLoadingKgPerHa!.potassium.toFixed(2)} kg/ha.`}
        Link every product lot to laboratory results, batch identity, storage location, quantity issued, destination plot and application record. Nutrient inventory is not an application recommendation; crop demand, soil tests, nutrient availability, contaminant limits and written permissions govern reuse.
        {nutrientReuseAudit.issues.length ? ' ' + nutrientReuseAudit.issues.join(' ') : ''}
      </div>
      <div className="plan2d-warning plan2d-neutral">
        <strong>Batch 18 · authorised disposal and transfer records.</strong>
        <b>{disposalRecordAudit.status === 'incomplete' ? 'DISPOSAL EVIDENCE REQUIRED' : disposalRecordAudit.status === 'invalid' ? 'INVALID DISPOSAL RECORD' : disposalRecordAudit.status === 'attention' ? 'AUTHORISATION / RECEIPT NEEDS REVIEW' : 'DISPOSAL RECORD COMPLETE'}.</b>
        {disposalRecordAudit.missing.length} of 5 disposal mass, receiving-facility, authorisation, transfer-document and final-receipt fields are unset.
        Retain dated weighbridge tickets, waste classification, carrier / receiver details, authorisation evidence and final receipt for every off-site transfer. This single-record template is not a statutory waste manifest and does not determine legal waste classification.
        {disposalRecordAudit.issues.length ? ' ' + disposalRecordAudit.issues.join(' ') : ''}
      </div>
      <div className="plan2d-warning plan2d-neutral">
        <strong>Batch 14 · water demand and storage sizing.</strong>
        <b>{waterDemandAudit.status === 'calculated' ? 'CALCULATED' : 'NOT CALCULABLE — INPUTS REQUIRED'}.</b>
        {waterDemandAudit.status === 'incomplete'
          ? ` ${waterDemandAudit.missing.length} of 7 operating inputs are unset. No daily demand or storage volume is published until measured/design inputs are supplied.`
          : ` Daily demand: ${waterDemandAudit.dailyLitres!.toFixed(0)} L/day. Indicative storage for the configured autonomy: ${waterDemandAudit.storageVolumeM3!.toFixed(2)} m³.`}
        Required inputs: cattle, goat and hen drinking rates; aquaculture make-up water; irrigation demand; cleaning demand; and storage reserve days.
        Separate potable, animal, irrigation and process-water quality requirements, peak-day demand, fire reserve, source yield and drought reliability still require design review.
      </div>
      <div className="plan2d-warning plan2d-neutral">
        <strong>Batch 19 · site energy, solar PV and battery screening.</strong>
        <b>{energyAudit.status === 'incomplete' ? 'NOT CALCULABLE — METER / DESIGN INPUTS REQUIRED' : energyAudit.status === 'invalid' ? 'INVALID INPUTS' : energyAudit.screeningChecksPass ? 'DAILY ENERGY SCREENING CHECKS PASS' : 'ENERGY CONSTRAINTS NEED ATTENTION'}.</b>
        {energyAudit.status === 'incomplete'
          ? ` ${energyAudit.missing.length} of 23 energy inputs are unset. No demand, PV yield, battery dispatch, grid import or cost estimate is published.`
          : energyAudit.status === 'invalid'
            ? ` ${energyAudit.issues.join(' ')}`
            : ` Daily load: ${energyAudit.dailyDemandKwh!.toFixed(1)} kWh. PV design-day energy: ${energyAudit.pvGenerationKwh!.toFixed(1)} kWh. Direct PV use: ${energyAudit.directPvUseKwh!.toFixed(1)} kWh. Planned battery delivery: ${energyAudit.batteryDeliveryKwh!.toFixed(1)} kWh. Indicative grid import: ${energyAudit.gridImportKwh!.toFixed(1)} kWh/day. PV export surplus: ${energyAudit.pvExportSurplusKwh!.toFixed(1)} kWh/day. Estimated net energy charge: ${energyAudit.estimatedDailyNetEnergyCost!.toFixed(2)} currency/day.`}
        {energyAudit.status === 'calculated' && energyAudit.issues.length > 0
          ? ` Constraints: ${energyAudit.issues.join(' ')}`
          : null}
        Load groups: campus / ODC, residence, irrigation pumps, aquaculture aeration, livestock, poultry, utilities and cold storage. PV sizing inputs include DC capacity, design-day specific yield, performance ratio, inverter AC rating and direct-use share. Battery inputs include usable energy, reserve, discharge power/window and round-trip efficiency. Grid import capacity and energy tariffs are separately recorded.
        This is a daily energy-envelope calculation, not hourly dispatch. It does not model interval load profiles, seasonal shading, roof structural capacity, land take, inverter clipping, phase balance, grid export permission, demand charges, outages, battery degradation, generator/biogas integration or protection studies. The gross peak check does not credit PV or battery peak contribution. Confirm sanctioned load, utility interconnection, applicable export settlement, electrical protection, fire safety and vendor warranties before design or procurement.
      </div>
      <div className="plan2d-warning plan2d-neutral">
        <strong>Batch 20 · 24-hour energy dispatch simulation.</strong>
        <b>{hourlyEnergyAudit.status === 'incomplete' ? 'NOT CALCULABLE — HOURLY PROFILES REQUIRED' : hourlyEnergyAudit.status === 'invalid' ? 'INVALID INPUTS' : hourlyEnergyAudit.issues.length ? 'DISPATCH CONSTRAINTS NEED ATTENTION' : 'HOURLY DISPATCH SCREENING COMPLETE'}.</b>
        {hourlyEnergyAudit.status === 'incomplete'
          ? ` ${hourlyEnergyAudit.missing.length} of 13 hourly profile, battery and grid input groups are incomplete. No hourly dispatch, peak or cost result is published.`
          : hourlyEnergyAudit.status === 'invalid'
            ? ` ${hourlyEnergyAudit.issues.join(' ')}`
            : ` Daily load: ${hourlyEnergyAudit.totals.loadKwh.toFixed(1)} kWh. PV generation: ${hourlyEnergyAudit.totals.pvGenerationKwh.toFixed(1)} kWh. Direct PV use: ${hourlyEnergyAudit.totals.directPvToLoadKwh.toFixed(1)} kWh. Battery charge input: ${hourlyEnergyAudit.totals.batteryChargeInputKwh.toFixed(1)} kWh. Battery delivery: ${hourlyEnergyAudit.totals.batteryDeliveryKwh.toFixed(1)} kWh. Grid import / export: ${hourlyEnergyAudit.totals.gridImportKwh.toFixed(1)} / ${hourlyEnergyAudit.totals.gridExportKwh.toFixed(1)} kWh. Curtailed PV: ${hourlyEnergyAudit.totals.curtailedPvKwh.toFixed(1)} kWh. Unserved load: ${hourlyEnergyAudit.totals.unservedLoadKwh.toFixed(1)} kWh. Peak grid import: ${hourlyEnergyAudit.totals.peakGridImportKw.toFixed(1)} kW. Net energy cost: ${hourlyEnergyAudit.totals.netEnergyCost.toFixed(2)} currency/day.`}
        {hourlyEnergyAudit.status === 'calculated' && hourlyEnergyAudit.issues.length > 0
          ? ` Constraints: ${hourlyEnergyAudit.issues.join(' ')}`
          : null}
        Dispatch priority is direct PV to load, PV surplus to battery, battery to residual load, then grid import; remaining PV is exported within the entered limit and otherwise curtailed. The 24 intervals are fixed one-hour periods. This is a deterministic screening model, not an inverter controller, forecast, outage-resilience certification or electrical design. It does not model sub-hour peaks, network losses, AC/DC coupling, reactive power, battery degradation, thermal derating, generator / biogas dispatch, demand charges or utility settlement rules.
      </div>
      <div className="plan2d-audit-foot">
        The candidate reduces the original 9,300 m² zone allocation to approximately 6,861.4 m².
        All seven functions remain represented, but animal carrying capacity, crop/fodder yield,
        visitor/farm traffic separation, parking stall count, accessible parking and vehicle swept
        paths are not validated. The 5 m road width is a screening assumption, not a confirmed
        statutory requirement. The 18 × 18 m turning head is not approved for tractors or fire
        appliances. The 3 m perimeter clearance remains provisional.
      </div>
    </div>
    <div className="plan2d-zone-list">{zones.map(z => <div key={z.id}><span style={{background:palette[z.id] || '#d5d9d0'}}/><b>{z.name}</b><small>{z.area} · {z.dimensions}</small></div>)}</div>
  </div>
}
