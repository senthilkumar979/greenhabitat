import type { HerdScenario } from '../types'
import { DEFAULT_HERD_SCENARIO } from './scenario'
import { getZoneRect } from '../site/site.geometry'
import { getOperationalSubzones } from '../site/site.operations'

/**
 * Screening model only. These are feed-planning allowances, not a ration.
 * Validate the actual herd (breed, liveweight, lactation, pregnancy and age)
 * with a veterinarian / animal nutritionist before procurement or operation.
 *
 * TNAU references:
 * - Cattle feeding allowances: 4–8 kg dry fodder/adult/day in the cited
 *   adult-cattle table:
 *   https://agritech.tnau.ac.in/expert_system/cattlebuffalo/feeding_management.html
 * - Adult goat: 1.20–1.30 kg dry fodder/day:
 *   https://www.agritech.tnau.ac.in/expert_system/sheepgoat/fqs.html
 * - Fodder maize dry-matter yield: 10–15 t/ha:
 *   https://agritech.tnau.ac.in/expert_system/cattlebuffalo/Fodder%20Production.html
 *
 * Two harvests/year is a scenario assumption, not a guaranteed local yield.
 */
export const FARM_CAPACITY_ASSUMPTIONS = {
  cattleDryFodderKgPerHeadDay: { min: 4, max: 8 },
  goatDryFodderKgPerHeadDay: { min: 1.2, max: 1.3 },
  fodderDryMatterTonnesPerHaPerHarvest: { min: 10, max: 15 },
  baselineHarvestsPerYear: 2,
} as const

const DAYS_PER_YEAR = 365
const KG_PER_TONNE = 1000
const SQM_PER_HECTARE = 10000

type Range = { min: number; max: number }

function annualRange(dailyMinKg: number, dailyMaxKg: number): Range {
  return {
    min: dailyMinKg * DAYS_PER_YEAR / KG_PER_TONNE,
    max: dailyMaxKg * DAYS_PER_YEAR / KG_PER_TONNE,
  }
}

/**
 * Compares a simple dry-fodder allowance with gross fodder-maize dry matter.
 * It excludes harvest/storage losses, crop rotation, soil constraints,
 * irrigation limits, grazing, purchased feed and ration balancing.
 */
export function auditFarmCapacity(scenario: HerdScenario = DEFAULT_HERD_SCENARIO) {
  const cultivation = getZoneRect('cultivation')
  const pond = getZoneRect('pond')
  const cultivationAreaM2 = cultivation.width * cultivation.depth
  const cultivationAreaHa = cultivationAreaM2 / SQM_PER_HECTARE
  const fodderPlot = getOperationalSubzones('cultivation').find(item => item.id === 'fodder-plot')
  const fodderAreaM2 = fodderPlot ? fodderPlot.width * fodderPlot.depth : 0
  const fodderAreaHa = fodderAreaM2 / SQM_PER_HECTARE
  const pondAreaM2 = pond.width * pond.depth

  const cattleDailyMin = scenario.cows *
    FARM_CAPACITY_ASSUMPTIONS.cattleDryFodderKgPerHeadDay.min
  const cattleDailyMax = scenario.cows *
    FARM_CAPACITY_ASSUMPTIONS.cattleDryFodderKgPerHeadDay.max
  const goatsDailyMin = scenario.goats *
    FARM_CAPACITY_ASSUMPTIONS.goatDryFodderKgPerHeadDay.min
  const goatsDailyMax = scenario.goats *
    FARM_CAPACITY_ASSUMPTIONS.goatDryFodderKgPerHeadDay.max

  const annualDryFodderDemandTonnes = annualRange(
    cattleDailyMin + goatsDailyMin,
    cattleDailyMax + goatsDailyMax,
  )

  const yieldPerHa = FARM_CAPACITY_ASSUMPTIONS.fodderDryMatterTonnesPerHaPerHarvest
  const baselineHarvestsPerYear = FARM_CAPACITY_ASSUMPTIONS.baselineHarvestsPerYear
  const harvestScenarios = [1, 2, 3].map(harvestsPerYear => {
    const grossSupplyTonnes: Range = {
      min: fodderAreaHa * yieldPerHa.min * harvestsPerYear,
      max: fodderAreaHa * yieldPerHa.max * harvestsPerYear,
    }
    const coverage: Range = {
      min: grossSupplyTonnes.min / annualDryFodderDemandTonnes.max,
      max: grossSupplyTonnes.max / annualDryFodderDemandTonnes.min,
    }
    return {
      harvestsPerYear,
      grossSupplyTonnes,
      coverage,
      proxyGapTonnes: {
        min: Math.max(0, annualDryFodderDemandTonnes.min - grossSupplyTonnes.max),
        max: Math.max(0, annualDryFodderDemandTonnes.max - grossSupplyTonnes.min),
      },
    }
  })

  const baseline = harvestScenarios.find(
    scenario => scenario.harvestsPerYear === baselineHarvestsPerYear,
  )!
  const requiredCultivationAreaHa: Range = {
    min: annualDryFodderDemandTonnes.min /
      (yieldPerHa.max * baselineHarvestsPerYear),
    max: annualDryFodderDemandTonnes.max /
      (yieldPerHa.min * baselineHarvestsPerYear),
  }

  return {
    herd: {
      cows: scenario.cows,
      adultGoats: scenario.goats,
      hens: scenario.hens,
      fish: scenario.fish,
    },
    cultivationAreaM2,
    cultivationAreaHa,
    fodderAreaM2,
    fodderAreaHa,
    annualDryFodderDemandTonnes,
    baselineHarvestsPerYear,
    baselineGrossDryMatterSupplyTonnes: baseline.grossSupplyTonnes,
    baselineCoverage: baseline.coverage,
    baselineProxyGapTonnes: baseline.proxyGapTonnes,
    requiredCultivationAreaHa,
    harvestScenarios,
    pondAreaM2,
    fishStockingPerHa: scenario.fish / pondAreaM2 * SQM_PER_HECTARE,
    roughageProxyCoversAllowanceUnderBaseline: baseline.coverage.min >= 1,
  }
}
