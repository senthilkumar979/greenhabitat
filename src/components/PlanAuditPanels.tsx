import { SITE_GEOMETRY } from '../domain/site/site.geometry'
import {
  WATER_SERVICE_CLASSES,
  WATER_TREATMENT_PATHS,
  WASTEWATER_STREAMS,
} from '../domain/farm/water-systems'
import { WASTE_STREAMS } from '../domain/farm/waste-management'
import type { ReadinessTab } from '../hooks/useSiteReadiness'
import type { useSiteReadiness } from '../hooks/useSiteReadiness'

type Readiness = ReturnType<typeof useSiteReadiness>['readiness']

interface PlanAuditPanelsProps {
  activeTab: ReadinessTab
  readiness: Readiness
  boundaryClearanceArea: number
  remainingInterior: number
  placedArea: number
  geometryPass: boolean
  circulationPass: boolean
}

const TABS: Array<{ id: ReadinessTab; label: string }> = [
  { id: 'geometry', label: 'Geometry' },
  { id: 'capacity', label: 'Capacity' },
  { id: 'water', label: 'Water' },
  { id: 'energy', label: 'Energy' },
  { id: 'waste', label: 'Waste' },
]

export function PlanAuditTabBar({
  activeTab,
  onChange,
}: {
  activeTab: ReadinessTab
  onChange: (tab: ReadinessTab) => void
}) {
  return (
    <div className="plan2d-tabs" role="tablist" aria-label="Readiness audits">
      {TABS.map(tab => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={activeTab === tab.id}
          className={`plan2d-tab ${activeTab === tab.id ? 'active' : ''}`}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}

export function PlanAuditPanels({
  activeTab,
  readiness,
  boundaryClearanceArea,
  remainingInterior,
  placedArea,
  geometryPass,
  circulationPass,
}: PlanAuditPanelsProps) {
  const {
    geometryAudit,
    circulationAudit,
    zoneAdjacencies,
    operationalAudit,
    farmCapacityAudit,
    waterDemandAudit,
    waterAvailabilityAudit,
    dripIrrigationAudit,
    waterQualityAudit,
    fertigationAudit,
    wastewaterAudit,
    energyAudit,
    hourlyEnergyAudit,
    wasteStreamAudit,
    compostBatchAudit,
    biogasAudit,
    nutrientReuseAudit,
    disposalRecordAudit,
    waterBalance,
  } = readiness

  return (
    <div className="plan2d-audit" role="tabpanel">
      <div className="plan2d-audit-head">
        <strong>Site readiness audits</strong>
        <span>CANDIDATE GEOMETRY · NOT CONSTRUCTION DESIGN</span>
      </div>

      {activeTab === 'geometry' && <>
        <div className="plan2d-warning">
          <strong>Zone geometry: {geometryPass ? 'PASS' : 'FAIL'}.</strong>
          Seven canonical zone rectangles have {geometryAudit.overlaps.length} pairwise overlaps and
          {geometryAudit.outOfBounds.length} out-of-bounds placements. Total zone allocation:
          {placedArea.toLocaleString('en-US', { maximumFractionDigits: 1 })} m².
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
          frontage is {circulationAudit.minimumZoneFrontageM.toFixed(3)} m.
        </div>
        <div className="plan2d-warning plan2d-neutral">
          <strong>Area reconciliation:</strong> The 3 m perimeter band is approximately
          {boundaryClearanceArea.toLocaleString('en-US', { maximumFractionDigits: 1 })} m². Interior residual:
          {remainingInterior.toLocaleString('en-US', { maximumFractionDigits: 1 })} m².
        </div>
        <div className="plan2d-warning plan2d-neutral">
          <strong>Zone separation review: {zoneAdjacencies.length} shared envelope boundaries.</strong>
          {zoneAdjacencies.map(pair => (
            <span key={pair.zoneA + '-' + pair.zoneB}> {pair.zoneA}–{pair.zoneB} ({pair.sharedBoundaryM.toFixed(1)} m); </span>
          ))}
        </div>
        <div className="plan2d-warning plan2d-neutral">
          <strong>Operational subzones.</strong>
          Buffer area {operationalAudit.bufferAreaM2.toFixed(1)} m².
          Geometry: {operationalAudit.boundsPass ? 'inside envelopes' : 'OUT OF BOUNDS'},
          {operationalAudit.subzonesDoNotOverlap ? ' no overlaps' : ' OVERLAPS DETECTED'}.
        </div>
      </>}

      {activeTab === 'capacity' && <>
        <div className="plan2d-warning">
          <strong>Roughage DM proxy: {farmCapacityAudit.roughageProxyCoversAllowanceUnderBaseline ? 'SCREENING TARGET MET' : 'NOT MET'}.</strong>
          Herd ({farmCapacityAudit.herd.cows} cows, {farmCapacityAudit.herd.adultGoats} goats) needs
          {farmCapacityAudit.annualDryFodderDemandTonnes.min.toFixed(1)}–{farmCapacityAudit.annualDryFodderDemandTonnes.max.toFixed(1)} t/year.
          Fodder plot {farmCapacityAudit.fodderAreaM2.toFixed(0)} m² yields
          {farmCapacityAudit.baselineGrossDryMatterSupplyTonnes.min.toFixed(2)}–{farmCapacityAudit.baselineGrossDryMatterSupplyTonnes.max.toFixed(2)} t
          at {farmCapacityAudit.baselineHarvestsPerYear} harvests. Coverage
          {(farmCapacityAudit.baselineCoverage.min * 100).toFixed(0)}–{(farmCapacityAudit.baselineCoverage.max * 100).toFixed(0)}%.
        </div>
        <div className="plan2d-warning plan2d-neutral">
          <strong>Harvest sensitivity:</strong>
          {farmCapacityAudit.harvestScenarios.map(scenario => (
            <span key={scenario.harvestsPerYear}> {scenario.harvestsPerYear} cycle(s): {scenario.grossSupplyTonnes.min.toFixed(2)}–{scenario.grossSupplyTonnes.max.toFixed(2)} t; </span>
          ))}
          Pond scenario: {farmCapacityAudit.herd.fish} fish in {farmCapacityAudit.pondAreaM2.toFixed(0)} m²
          ({farmCapacityAudit.fishStockingPerHa.toFixed(0)} fish/ha).
        </div>
      </>}

      {activeTab === 'water' && <>
        <div className="plan2d-warning plan2d-neutral">
          <strong>Water demand.</strong>
          <b>{waterDemandAudit.status === 'calculated' ? 'CALCULATED' : 'NOT CALCULABLE — INPUTS REQUIRED'}.</b>
          {waterDemandAudit.status === 'incomplete'
            ? ` ${waterDemandAudit.missing.length} of 7 operating inputs are unset.`
            : ` Daily demand: ${waterDemandAudit.dailyLitres!.toFixed(0)} L/day. Storage: ${waterDemandAudit.storageVolumeM3!.toFixed(2)} m³.`}
        </div>
        <div className="plan2d-warning plan2d-neutral">
          <strong>Water availability.</strong>
          <b>{waterAvailabilityAudit.status === 'calculated' ? 'CALCULATED' : 'NOT CALCULABLE — SITE INPUTS REQUIRED'}.</b>
          {waterAvailabilityAudit.status === 'incomplete'
            ? ` ${waterAvailabilityAudit.missing.length} of 9 availability inputs are unset.`
            : ` Harvest ${(waterAvailabilityAudit.annualHarvestableLitres! / 1000).toFixed(1)} kL/year; dry-season source ${waterAvailabilityAudit.indicativeDrySeasonSourceLitresPerDay!.toFixed(0)} L/day.`}
        </div>
        <div className="plan2d-warning">
          <strong>Demand vs availability.</strong>
          {waterBalance.status === 'incomplete'
            ? ' Complete both demand and availability inputs to compare dry-season source capacity with daily demand.'
            : waterBalance.demandCoveredByDrySeasonSource
              ? ` Dry-season source (${waterBalance.indicativeDrySeasonSourceLitres.toFixed(0)} L/day) covers demand (${waterBalance.dailyDemandLitres.toFixed(0)} L/day). Average harvest equivalent ${waterBalance.averageHarvestLitresPerDay.toFixed(0)} L/day is not a dependable daily yield.`
              : ` Dry-season source (${waterBalance.indicativeDrySeasonSourceLitres.toFixed(0)} L/day) is below demand (${waterBalance.dailyDemandLitres.toFixed(0)} L/day).`}
        </div>
        <div className="plan2d-warning plan2d-neutral">
          <strong>Drip irrigation.</strong>
          <b>{dripIrrigationAudit.status === 'calculated' ? (dripIrrigationAudit.screeningChecksPass ? 'CHECKS PASS' : 'NEEDS ATTENTION') : dripIrrigationAudit.status === 'invalid' ? 'INVALID' : 'INPUTS REQUIRED'}.</b>
          {dripIrrigationAudit.status === 'incomplete'
            ? ` ${dripIrrigationAudit.missing.length} of 18 inputs unset.`
            : dripIrrigationAudit.status === 'calculated'
              ? ` Gross ${dripIrrigationAudit.dailyGrossApplicationLitres!.toFixed(0)} L/day; sequential runtime ${dripIrrigationAudit.totalSequentialRuntimeHours!.toFixed(2)} h.`
              : ` ${dripIrrigationAudit.checks.join(' ')}`}
        </div>
        <div className="plan2d-warning plan2d-neutral">
          <strong>Quality / fertigation / wastewater.</strong>
          Water quality: {waterQualityAudit.missingParameterCount} unset fields.
          Fertigation: {fertigationAudit.missing.length}/8 unset.
          Wastewater: {wastewaterAudit.missing.length}/{WASTEWATER_STREAMS.length * 3} unset.
          {WATER_SERVICE_CLASSES.map(service => <span key={service}> {service}: {WATER_TREATMENT_PATHS[service].join(' → ')}. </span>)}
        </div>
      </>}

      {activeTab === 'energy' && <>
        <div className="plan2d-warning plan2d-neutral">
          <strong>Daily energy envelope.</strong>
          <b>{energyAudit.status === 'incomplete' ? 'INPUTS REQUIRED' : energyAudit.status === 'invalid' ? 'INVALID' : energyAudit.screeningChecksPass ? 'CHECKS PASS' : 'NEEDS ATTENTION'}.</b>
          {energyAudit.status === 'incomplete'
            ? ` ${energyAudit.missing.length} of 23 inputs unset.`
            : energyAudit.status === 'invalid'
              ? ` ${energyAudit.issues.join(' ')}`
              : ` Load ${energyAudit.dailyDemandKwh!.toFixed(1)} kWh; PV ${energyAudit.pvGenerationKwh!.toFixed(1)} kWh; grid import ${energyAudit.gridImportKwh!.toFixed(1)} kWh/day.`}
        </div>
        <div className="plan2d-warning plan2d-neutral">
          <strong>Hourly dispatch.</strong>
          <b>{hourlyEnergyAudit.status === 'incomplete' ? 'HOURLY PROFILES REQUIRED' : hourlyEnergyAudit.status === 'invalid' ? 'INVALID' : 'SCREENING COMPLETE'}.</b>
          {hourlyEnergyAudit.status === 'incomplete'
            ? ` ${hourlyEnergyAudit.missing.length} input groups incomplete.`
            : hourlyEnergyAudit.status === 'calculated'
              ? ` Load ${hourlyEnergyAudit.totals.loadKwh.toFixed(1)} kWh; unserved ${hourlyEnergyAudit.totals.unservedLoadKwh.toFixed(1)} kWh.`
              : ` ${hourlyEnergyAudit.issues.join(' ')}`}
        </div>
      </>}

      {activeTab === 'waste' && <>
        <div className="plan2d-warning plan2d-neutral">
          <strong>Waste streams.</strong>
          <b>{wasteStreamAudit.status === 'incomplete' ? 'SOURCE DATA REQUIRED' : wasteStreamAudit.status}</b>
          {wasteStreamAudit.status === 'incomplete'
            ? ` ${wasteStreamAudit.missing.length} fields unset.`
            : wasteStreamAudit.totals
              ? ` Collected ${wasteStreamAudit.totals.collectedWetKgPerDay.toFixed(1)} kg/day.`
              : null}
          {WASTE_STREAMS.map(stream => <span key={stream.id}> {stream.label}. </span>)}
        </div>
        <div className="plan2d-warning plan2d-neutral">
          <strong>Compost / biogas / nutrients / disposal.</strong>
          Compost: {compostBatchAudit.status}. Biogas: {biogasAudit.status}.
          Nutrients: {nutrientReuseAudit.status}. Disposal: {disposalRecordAudit.status}.
        </div>
      </>}

      <div className="plan2d-audit-foot">
        Screening only. Zone allocation is approximately 6,861.4 m². Animal capacity, crop yield,
        parking, accessible bays and swept paths are not validated.
      </div>
    </div>
  )
}
