/**
 * Batch 15: water availability and rainwater-harvesting screening.
 *
 * Availability is modelled independently from demand. All site-dependent
 * inputs default to null; do not infer rainfall, roof area, runoff, source
 * yield, storage capacity or dry-season reliability from regional averages.
 */
export type WaterAvailabilityInputs = {
  roofCatchmentAreaM2: number | null
  annualRainfallMm: number | null
  runoffCoefficient: number | null
  collectionEfficiency: number | null
  firstFlushLossPercent: number | null
  rainwaterStorageCapacityM3: number | null
  borewellYieldLitresPerDay: number | null
  externalSupplyLitresPerDay: number | null
  drySeasonAvailabilityPercent: number | null
}

export const WATER_AVAILABILITY_INPUTS: WaterAvailabilityInputs = {
  roofCatchmentAreaM2: null,
  annualRainfallMm: null,
  runoffCoefficient: null,
  collectionEfficiency: null,
  firstFlushLossPercent: null,
  rainwaterStorageCapacityM3: null,
  borewellYieldLitresPerDay: null,
  externalSupplyLitresPerDay: null,
  drySeasonAvailabilityPercent: null,
}

export const WATER_AVAILABILITY_REQUIREMENTS = [
  { key:'roofCatchmentAreaM2', label:'Effective roof catchment area', unit:'m²', reason:'Measure horizontal projected roof area connected to the harvesting system; exclude disconnected or unsuitable surfaces.' },
  { key:'annualRainfallMm', label:'Design annual rainfall', unit:'mm/year', reason:'Use an authoritative local rainfall series and select a design basis appropriate to the site; annual average alone does not establish dry-season reliability.' },
  { key:'runoffCoefficient', label:'Roof runoff coefficient', unit:'0–1', reason:'Confirm by roof material, slope, condition and drainage design.' },
  { key:'collectionEfficiency', label:'Collection efficiency', unit:'0–1', reason:'Account for conveyance, filter and system losses using the proposed installation design.' },
  { key:'firstFlushLossPercent', label:'First-flush / discard loss', unit:'%', reason:'Set from the first-flush diverter and water-quality strategy; do not assume all runoff is usable.' },
  { key:'rainwaterStorageCapacityM3', label:'Rainwater storage capacity', unit:'m³', reason:'Enter the proposed usable storage volume; storage adequacy requires event-level rainfall and demand time-series analysis.' },
  { key:'borewellYieldLitresPerDay', label:'Borewell sustainable yield', unit:'L/day', reason:'Use a pump test and hydrogeological assessment, not pump nameplate capacity.' },
  { key:'externalSupplyLitresPerDay', label:'External source delivery capacity', unit:'L/day', reason:'Use a confirmed supplier / utility delivery commitment and realistic delivery schedule.' },
  { key:'drySeasonAvailabilityPercent', label:'Dry-season source availability', unit:'0–100%', reason:'Estimate from measured dry-season source performance or a documented supply commitment.' },
] as const

export function calculateWaterAvailability(inputs: WaterAvailabilityInputs = WATER_AVAILABILITY_INPUTS) {
  const missing = WATER_AVAILABILITY_REQUIREMENTS.filter(item => {
    const value = inputs[item.key]
    return value === null || !Number.isFinite(value) || value < 0 ||
      (item.key === 'runoffCoefficient' && value > 1) ||
      (item.key === 'collectionEfficiency' && value > 1) ||
      (item.key === 'firstFlushLossPercent' && value > 100) ||
      (item.key === 'drySeasonAvailabilityPercent' && value > 100)
  }).map(item => item.key)

  if (missing.length) {
    return {
      status: 'incomplete' as const,
      missing,
      annualGrossRunoffLitres: null,
      annualHarvestableLitres: null,
      averageHarvestableLitresPerDay: null,
      ratedSourceCapacityLitresPerDay: null,
      indicativeDrySeasonSourceLitresPerDay: null,
      storageCapacityM3: null,
    }
  }

  const grossRunoff = inputs.roofCatchmentAreaM2! * inputs.annualRainfallMm!
  const collectedBeforeDiscard = grossRunoff * inputs.runoffCoefficient! * inputs.collectionEfficiency!
  const annualHarvestableLitres = collectedBeforeDiscard * (1 - inputs.firstFlushLossPercent! / 100)
  const ratedSourceCapacityLitresPerDay =
    inputs.borewellYieldLitresPerDay! + inputs.externalSupplyLitresPerDay!

  return {
    status: 'calculated' as const,
    missing: [] as string[],
    annualGrossRunoffLitres: grossRunoff,
    annualHarvestableLitres,
    averageHarvestableLitresPerDay: annualHarvestableLitres / 365,
    ratedSourceCapacityLitresPerDay,
    indicativeDrySeasonSourceLitresPerDay:
      ratedSourceCapacityLitresPerDay * inputs.drySeasonAvailabilityPercent! / 100,
    storageCapacityM3: inputs.rainwaterStorageCapacityM3!,
  }
}
