import type { HerdScenario } from '../types'
import { DEFAULT_HERD_SCENARIO } from './scenario'

/**
 * Batch 14: water-demand calculator.
 *
 * Consumption rates are deliberately null until measured or approved for the
 * actual livestock, aquaculture system, irrigation method and climate. Do not
 * treat generic internet rates as site design inputs.
 */
export type DailyWaterInputs = {
  cattleLitresPerHeadDay: number | null
  goatLitresPerHeadDay: number | null
  henLitresPerHeadDay: number | null
  fishSystemMakeupLitresPerDay: number | null
  irrigationLitresPerDay: number | null
  cleaningLitresPerDay: number | null
  storageReserveDays: number | null
}

export const WATER_DEMAND_INPUTS: DailyWaterInputs = {
  cattleLitresPerHeadDay: null,
  goatLitresPerHeadDay: null,
  henLitresPerHeadDay: null,
  fishSystemMakeupLitresPerDay: null,
  irrigationLitresPerDay: null,
  cleaningLitresPerDay: null,
  storageReserveDays: null,
}

export const WATER_INPUT_REQUIREMENTS = [
  { key:'cattleLitresPerHeadDay', label:'Cattle drinking demand', unit:'L/head/day', reason:'Measure or obtain a veterinary/agronomic design value for the actual breed, liveweight, lactation and season.' },
  { key:'goatLitresPerHeadDay', label:'Goat drinking demand', unit:'L/head/day', reason:'Confirm for the actual herd, feed moisture, housing and seasonal conditions.' },
  { key:'henLitresPerHeadDay', label:'Poultry drinking demand', unit:'L/hen/day', reason:'Confirm for bird type, age, feed, housing and hot-weather conditions.' },
  { key:'fishSystemMakeupLitresPerDay', label:'Aquaculture make-up water', unit:'L/day', reason:'Calculate from pond volume, evaporation, seepage, exchange and filtration/backwash design.' },
  { key:'irrigationLitresPerDay', label:'Irrigation demand', unit:'L/day', reason:'Derive from crop calendar, area, soil, irrigation efficiency and seasonal evapotranspiration.' },
  { key:'cleaningLitresPerDay', label:'Cleaning and washdown', unit:'L/day', reason:'Estimate from cleaning protocol, housing surfaces and equipment.' },
  { key:'storageReserveDays', label:'Storage autonomy', unit:'days', reason:'Choose after supply reliability, tanker access, outage risk and fire-water requirements are assessed.' },
] as const

export function calculateDailyWaterDemand(
  inputs: DailyWaterInputs = WATER_DEMAND_INPUTS,
  scenario: HerdScenario = DEFAULT_HERD_SCENARIO,
) {
  const missing = WATER_INPUT_REQUIREMENTS
    .filter(item => {
      const value = inputs[item.key]
      return value === null || !Number.isFinite(value) || value < 0 ||
        (item.key === 'storageReserveDays' && value === 0)
    })
    .map(item => item.key)

  if (missing.length) {
    return {
      status: 'incomplete' as const,
      missing,
      dailyLitres: null,
      storageVolumeM3: null,
    }
  }

  const cattle = scenario.cows * inputs.cattleLitresPerHeadDay!
  const goats = scenario.goats * inputs.goatLitresPerHeadDay!
  const hens = scenario.hens * inputs.henLitresPerHeadDay!
  const aquaculture = inputs.fishSystemMakeupLitresPerDay!
  const irrigation = inputs.irrigationLitresPerDay!
  const cleaning = inputs.cleaningLitresPerDay!
  const dailyLitres = cattle + goats + hens + aquaculture + irrigation + cleaning

  return {
    status: 'calculated' as const,
    missing: [] as string[],
    dailyLitres,
    storageVolumeM3: dailyLitres * inputs.storageReserveDays! / 1000,
    breakdownLitres: { cattle, goats, hens, aquaculture, irrigation, cleaning },
  }
}
