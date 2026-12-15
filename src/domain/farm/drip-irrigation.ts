/**
 * Batch 16: drip-irrigation hydraulics and operating-window screening.
 * Site/crop/system inputs are null by default. Zones are assumed equal-area
 * and sequential. This is not a pipe-network hydraulic design.
 */
export type DripIrrigationInputs = {
  irrigatedAreaM2: number | null
  peakNetCropWaterNeedMmPerDay: number | null
  applicationEfficiencyPercent: number | null
  irrigationZoneCount: number | null
  emittersPerActiveZone: number | null
  emitterDischargeLitresPerHour: number | null
  availableOperatingHoursPerDay: number | null
  pumpFlowAtDutyPointLitresPerHour: number | null
  pumpDischargePressureAtDutyPointBar: number | null
  staticLiftMetres: number | null
  estimatedFrictionLossBar: number | null
  requiredEmitterPressureBar: number | null
  installedFilterRatingMicron: number | null
  maximumEmitterParticleSizeMicron: number | null
  zoneValvesConfirmed: boolean | null
  pressureRegulationConfirmed: boolean | null
  filterFlushProvisionConfirmed: boolean | null
  backflowPreventionConfirmed: boolean | null
}

export const DRIP_IRRIGATION_INPUTS: DripIrrigationInputs = {
  irrigatedAreaM2: null,
  peakNetCropWaterNeedMmPerDay: null,
  applicationEfficiencyPercent: null,
  irrigationZoneCount: null,
  emittersPerActiveZone: null,
  emitterDischargeLitresPerHour: null,
  availableOperatingHoursPerDay: null,
  pumpFlowAtDutyPointLitresPerHour: null,
  pumpDischargePressureAtDutyPointBar: null,
  staticLiftMetres: null,
  estimatedFrictionLossBar: null,
  requiredEmitterPressureBar: null,
  installedFilterRatingMicron: null,
  maximumEmitterParticleSizeMicron: null,
  zoneValvesConfirmed: null,
  pressureRegulationConfirmed: null,
  filterFlushProvisionConfirmed: null,
  backflowPreventionConfirmed: null,
}

const DRIP_REQUIREMENTS = Object.keys(DRIP_IRRIGATION_INPUTS) as Array<keyof DripIrrigationInputs>

export function calculateDripIrrigation(inputs: DripIrrigationInputs = DRIP_IRRIGATION_INPUTS) {
  const missing = DRIP_REQUIREMENTS.filter(key => inputs[key] === null ||
    (typeof inputs[key] === 'number' && !Number.isFinite(inputs[key] as number)))

  if (missing.length) {
    return {
      status: 'incomplete' as const, missing,
      dailyGrossApplicationLitres: null, flowPerActiveZoneLitresPerHour: null,
      runtimePerZoneHours: null, totalSequentialRuntimeHours: null,
      pressureAtFarthestEmitterBar: null, checks: [] as string[],
    }
  }

  const issues: string[] = []
  const area = inputs.irrigatedAreaM2!
  const netDepth = inputs.peakNetCropWaterNeedMmPerDay!
  const efficiency = inputs.applicationEfficiencyPercent!
  const zoneCount = inputs.irrigationZoneCount!
  const emitterCount = inputs.emittersPerActiveZone!
  const emitterFlow = inputs.emitterDischargeLitresPerHour!
  const operatingHours = inputs.availableOperatingHoursPerDay!
  const pumpFlow = inputs.pumpFlowAtDutyPointLitresPerHour!
  const lift = inputs.staticLiftMetres!
  const friction = inputs.estimatedFrictionLossBar!
  const pumpPressure = inputs.pumpDischargePressureAtDutyPointBar!
  const requiredPressure = inputs.requiredEmitterPressureBar!
  const filterRating = inputs.installedFilterRatingMicron!
  const particleLimit = inputs.maximumEmitterParticleSizeMicron!

  if (area <= 0) issues.push('Irrigated area must be greater than zero.')
  if (netDepth < 0) issues.push('Crop water need cannot be negative.')
  if (efficiency <= 0 || efficiency > 100) issues.push('Application efficiency must be greater than 0 and no more than 100%.')
  if (!Number.isInteger(zoneCount) || zoneCount <= 0) issues.push('Irrigation zone count must be a positive integer.')
  if (!Number.isInteger(emitterCount) || emitterCount <= 0) issues.push('Emitters per active zone must be a positive integer.')
  if (emitterFlow <= 0) issues.push('Emitter discharge must be greater than zero.')
  if (operatingHours <= 0 || operatingHours > 24) issues.push('Available operating hours must be greater than zero and no more than 24.')
  if (pumpFlow <= 0) issues.push('Pump flow at the selected duty point must be greater than zero.')
  if (lift < 0 || friction < 0) issues.push('Static lift and friction loss cannot be negative.')
  if (pumpPressure <= 0 || requiredPressure <= 0) issues.push('Pump duty-point and required emitter pressure must be greater than zero.')
  if (filterRating <= 0 || particleLimit <= 0) issues.push('Filter and emitter particle ratings must be greater than zero.')

  if (issues.length) return {
    status: 'invalid' as const, missing: [] as Array<keyof DripIrrigationInputs>,
    dailyGrossApplicationLitres: null, flowPerActiveZoneLitresPerHour: null,
    runtimePerZoneHours: null, totalSequentialRuntimeHours: null,
    pressureAtFarthestEmitterBar: null, checks: issues,
  }

  const dailyGrossApplicationLitres = area * netDepth / (efficiency / 100)
  const flowPerActiveZoneLitresPerHour = emitterCount * emitterFlow
  const areaPerZoneM2 = area / zoneCount
  const grossVolumePerZoneLitres = areaPerZoneM2 * netDepth / (efficiency / 100)
  const runtimePerZoneHours = grossVolumePerZoneLitres / flowPerActiveZoneLitresPerHour
  const totalSequentialRuntimeHours = runtimePerZoneHours * zoneCount
  const pressureAtFarthestEmitterBar = pumpPressure - (lift * 0.0980665) - friction

  if (pumpFlow < flowPerActiveZoneLitresPerHour) issues.push('Pump flow at the selected duty point is below the calculated active-zone emitter flow.')
  if (totalSequentialRuntimeHours > operatingHours) issues.push('Sequential zone runtime exceeds the available daily irrigation window.')
  if (pressureAtFarthestEmitterBar < requiredPressure) issues.push('Estimated pressure at the farthest emitter is below the required emitter pressure.')
  if (filterRating > particleLimit) issues.push('Installed filter rating is coarser than the emitter particle-size limit.')
  if (!inputs.zoneValvesConfirmed) issues.push('Zone isolation/control valves are not confirmed.')
  if (!inputs.pressureRegulationConfirmed) issues.push('Pressure regulation is not confirmed.')
  if (!inputs.filterFlushProvisionConfirmed) issues.push('Filter flushing / maintenance provision is not confirmed.')
  if (!inputs.backflowPreventionConfirmed) issues.push('Backflow prevention is not confirmed.')

  return {
    status: 'calculated' as const, missing: [] as Array<keyof DripIrrigationInputs>,
    dailyGrossApplicationLitres, flowPerActiveZoneLitresPerHour,
    runtimePerZoneHours, totalSequentialRuntimeHours, pressureAtFarthestEmitterBar,
    checks: issues, screeningChecksPass: issues.length === 0, areaPerZoneM2,
  }
}
