import { useMemo, useState } from 'react'
import { auditFarmCapacity } from '../domain/farm/capacity'
import {
  ENERGY_INPUTS,
  calculateEnergyBalance,
  type EnergyInputs,
} from '../domain/farm/energy'
import { calculateHourlyEnergyDispatch } from '../domain/farm/hourly-energy'
import { DEFAULT_HERD_SCENARIO } from '../domain/farm/scenario'
import {
  WATER_AVAILABILITY_INPUTS,
  calculateWaterAvailability,
  type WaterAvailabilityInputs,
} from '../domain/farm/water-availability'
import {
  WATER_DEMAND_INPUTS,
  calculateDailyWaterDemand,
  type DailyWaterInputs,
} from '../domain/farm/water-demand'
import {
  auditBiogas,
  auditCompostBatch,
  auditDisposalRecord,
  auditNutrientReuse,
  auditWasteStreams,
} from '../domain/farm/waste-management'
import {
  auditFertigation,
  auditWastewater,
  auditWaterQuality,
} from '../domain/farm/water-systems'
import { calculateDripIrrigation } from '../domain/farm/drip-irrigation'
import { auditCirculation } from '../domain/site/site.circulation'
import { auditSiteGeometry, auditZoneAdjacencies } from '../domain/site/site.geometry'
import { auditOperationalLayout } from '../domain/site/site.operations'
import type { HerdScenario } from '../domain/types'

export type ReadinessTab = 'geometry' | 'capacity' | 'water' | 'energy' | 'waste'

export function useSiteReadiness() {
  const [scenario, setScenario] = useState<HerdScenario>(DEFAULT_HERD_SCENARIO)
  const [waterDemandInputs, setWaterDemandInputs] = useState<DailyWaterInputs>(WATER_DEMAND_INPUTS)
  const [waterAvailabilityInputs, setWaterAvailabilityInputs] =
    useState<WaterAvailabilityInputs>(WATER_AVAILABILITY_INPUTS)
  const [energyInputs, setEnergyInputs] = useState<EnergyInputs>(ENERGY_INPUTS)
  const [activeTab, setActiveTab] = useState<ReadinessTab>('geometry')

  const readiness = useMemo(() => {
    const geometryAudit = auditSiteGeometry()
    const circulationAudit = auditCirculation()
    const zoneAdjacencies = auditZoneAdjacencies()
    const operationalAudit = auditOperationalLayout()
    const farmCapacityAudit = auditFarmCapacity(scenario)
    const waterDemandAudit = calculateDailyWaterDemand(waterDemandInputs, scenario)
    const waterAvailabilityAudit = calculateWaterAvailability(waterAvailabilityInputs)
    const dripIrrigationAudit = calculateDripIrrigation()
    const waterQualityAudit = auditWaterQuality()
    const fertigationAudit = auditFertigation()
    const wastewaterAudit = auditWastewater()
    const energyAudit = calculateEnergyBalance(energyInputs)
    const hourlyEnergyAudit = calculateHourlyEnergyDispatch()
    const wasteStreamAudit = auditWasteStreams()
    const compostBatchAudit = auditCompostBatch()
    const biogasAudit = auditBiogas()
    const nutrientReuseAudit = auditNutrientReuse()
    const disposalRecordAudit = auditDisposalRecord()

    const waterBalance =
      waterDemandAudit.status === 'calculated' && waterAvailabilityAudit.status === 'calculated'
        ? {
            status: 'compared' as const,
            dailyDemandLitres: waterDemandAudit.dailyLitres!,
            indicativeDrySeasonSourceLitres:
              waterAvailabilityAudit.indicativeDrySeasonSourceLitresPerDay!,
            averageHarvestLitresPerDay: waterAvailabilityAudit.averageHarvestableLitresPerDay!,
            demandCoveredByDrySeasonSource:
              waterAvailabilityAudit.indicativeDrySeasonSourceLitresPerDay! >=
              waterDemandAudit.dailyLitres!,
          }
        : { status: 'incomplete' as const }

    return {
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
    }
  }, [scenario, waterDemandInputs, waterAvailabilityInputs, energyInputs])

  return {
    scenario,
    setScenario,
    waterDemandInputs,
    setWaterDemandInputs,
    waterAvailabilityInputs,
    setWaterAvailabilityInputs,
    energyInputs,
    setEnergyInputs,
    activeTab,
    setActiveTab,
    readiness,
  }
}
