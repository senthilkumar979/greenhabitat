/**
 * Batch 19: site energy demand, solar PV and battery screening.
 *
 * Every site-dependent input is null by default. This is a daily energy
 * envelope, not an hourly dispatch model, electrical design or grid study.
 */
export type EnergyInputs = {
  campusDailyKwh: number | null
  residenceDailyKwh: number | null
  irrigationPumpsDailyKwh: number | null
  aquacultureAerationDailyKwh: number | null
  livestockDailyKwh: number | null
  poultryDailyKwh: number | null
  utilitiesDailyKwh: number | null
  coldStorageDailyKwh: number | null
  coincidentPeakDemandKw: number | null
  solarPvCapacityKwp: number | null
  pvSpecificYieldKwhPerKwpDay: number | null
  pvPerformanceRatio: number | null
  inverterAcRatingKw: number | null
  directPvSelfConsumptionPercent: number | null
  batteryUsableCapacityKwh: number | null
  plannedBatteryDischargeKwhPerDay: number | null
  batteryMaxDischargeKw: number | null
  batteryDischargeWindowHours: number | null
  batteryRoundTripEfficiencyPercent: number | null
  batteryReservePercent: number | null
  gridImportCapacityKw: number | null
  gridImportTariffPerKwh: number | null
  gridExportTariffPerKwh: number | null
}

export const ENERGY_INPUTS: EnergyInputs = {
  campusDailyKwh: null,
  residenceDailyKwh: null,
  irrigationPumpsDailyKwh: null,
  aquacultureAerationDailyKwh: null,
  livestockDailyKwh: null,
  poultryDailyKwh: null,
  utilitiesDailyKwh: null,
  coldStorageDailyKwh: null,
  coincidentPeakDemandKw: null,
  solarPvCapacityKwp: null,
  pvSpecificYieldKwhPerKwpDay: null,
  pvPerformanceRatio: null,
  inverterAcRatingKw: null,
  directPvSelfConsumptionPercent: null,
  batteryUsableCapacityKwh: null,
  plannedBatteryDischargeKwhPerDay: null,
  batteryMaxDischargeKw: null,
  batteryDischargeWindowHours: null,
  batteryRoundTripEfficiencyPercent: null,
  batteryReservePercent: null,
  gridImportCapacityKw: null,
  gridImportTariffPerKwh: null,
  gridExportTariffPerKwh: null,
}

const DAILY_LOAD_KEYS = [
  'campusDailyKwh',
  'residenceDailyKwh',
  'irrigationPumpsDailyKwh',
  'aquacultureAerationDailyKwh',
  'livestockDailyKwh',
  'poultryDailyKwh',
  'utilitiesDailyKwh',
  'coldStorageDailyKwh',
] as const

export const ENERGY_INPUT_REQUIREMENTS = [
  { key: 'campusDailyKwh', label: 'Campus / ODC daily energy', unit: 'kWh/day', reason: 'Use interval-meter data or a documented equipment and operating-hours schedule.' },
  { key: 'residenceDailyKwh', label: 'Residence daily energy', unit: 'kWh/day', reason: 'Separate essential and discretionary household loads where possible.' },
  { key: 'irrigationPumpsDailyKwh', label: 'Irrigation pumping daily energy', unit: 'kWh/day', reason: 'Use the selected pump duty point, measured flow/head and seasonal runtime.' },
  { key: 'aquacultureAerationDailyKwh', label: 'Aquaculture / aeration daily energy', unit: 'kWh/day', reason: 'Include aeration, circulation, filtration and critical backup loads.' },
  { key: 'livestockDailyKwh', label: 'Livestock systems daily energy', unit: 'kWh/day', reason: 'Include fans, lighting, milking or handling equipment where applicable.' },
  { key: 'poultryDailyKwh', label: 'Poultry systems daily energy', unit: 'kWh/day', reason: 'Include ventilation, lighting, brooding and alarm loads.' },
  { key: 'utilitiesDailyKwh', label: 'Utilities daily energy', unit: 'kWh/day', reason: 'Include water treatment, workshop, security and common services.' },
  { key: 'coldStorageDailyKwh', label: 'Cold storage daily energy', unit: 'kWh/day', reason: 'Use measured or vendor-calculated duty-cycle energy at design ambient conditions.' },
  { key: 'coincidentPeakDemandKw', label: 'Coincident site peak demand', unit: 'kW', reason: 'Obtain from interval data or a load schedule with realistic simultaneity.' },
  { key: 'solarPvCapacityKwp', label: 'Solar PV DC capacity', unit: 'kWp', reason: 'Enter the proposed module nameplate capacity after roof/ground area and structural review.' },
  { key: 'pvSpecificYieldKwhPerKwpDay', label: 'PV design-day specific yield', unit: 'kWh/kWp/day', reason: 'Use a location- and season-specific PV simulation, not an annual average for critical design.' },
  { key: 'pvPerformanceRatio', label: 'PV performance ratio', unit: '0–1', reason: 'Use a documented loss model for temperature, wiring, mismatch, soiling and inverter losses.' },
  { key: 'inverterAcRatingKw', label: 'Inverter AC rating', unit: 'kW', reason: 'Use the proposed inverter continuous AC rating and confirm phase / grid-code compatibility.' },
  { key: 'directPvSelfConsumptionPercent', label: 'PV energy used directly', unit: '%', reason: 'Estimate from interval load and generation profiles; this is a daily-energy allocation, not an hourly dispatch result.' },
  { key: 'batteryUsableCapacityKwh', label: 'Battery usable energy', unit: 'kWh', reason: 'Use vendor-declared usable capacity at the selected temperature, power and warranty conditions.' },
  { key: 'plannedBatteryDischargeKwhPerDay', label: 'Planned battery delivery', unit: 'kWh/day', reason: 'Set from a defined operating strategy and critical-load requirement.' },
  { key: 'batteryMaxDischargeKw', label: 'Battery maximum discharge power', unit: 'kW', reason: 'Use the continuous inverter/battery discharge limit, not a short-duration peak rating.' },
  { key: 'batteryDischargeWindowHours', label: 'Battery discharge window', unit: 'hours/day', reason: 'Enter the planned daily discharge window for this screening calculation.' },
  { key: 'batteryRoundTripEfficiencyPercent', label: 'Battery round-trip efficiency', unit: '%', reason: 'Use the warranted AC-to-AC efficiency at the intended operating conditions.' },
  { key: 'batteryReservePercent', label: 'Battery reserved state of charge', unit: '%', reason: 'Set the minimum reserve required for resilience and battery-life policy.' },
  { key: 'gridImportCapacityKw', label: 'Grid import capacity', unit: 'kW', reason: 'Confirm sanctioned load, service phase, transformer capacity and utility connection conditions.' },
  { key: 'gridImportTariffPerKwh', label: 'Grid import tariff', unit: 'currency/kWh', reason: 'Enter the applicable tariff including relevant energy charges; taxes and demand charges are excluded.' },
  { key: 'gridExportTariffPerKwh', label: 'Grid export credit', unit: 'currency/kWh', reason: 'Enter only a documented export credit / settlement rate; use zero if export is not compensated.' },
] as const

export function calculateEnergyBalance(inputs: EnergyInputs = ENERGY_INPUTS) {
  const missing = ENERGY_INPUT_REQUIREMENTS.filter(item => {
    const value = inputs[item.key]
    return value === null || !Number.isFinite(value)
  }).map(item => item.key)

  if (missing.length) {
    return {
      status: 'incomplete' as const,
      missing,
      dailyDemandKwh: null,
      pvGenerationKwh: null,
      directPvUseKwh: null,
      batteryDeliveryKwh: null,
      gridImportKwh: null,
      pvExportSurplusKwh: null,
      estimatedDailyNetEnergyCost: null,
      issues: [] as string[],
    }
  }

  const issues: string[] = []
  const nonNegativeKeys = ENERGY_INPUT_REQUIREMENTS
    .filter(item => !['pvPerformanceRatio', 'directPvSelfConsumptionPercent', 'batteryRoundTripEfficiencyPercent', 'batteryReservePercent'].includes(item.key))
    .map(item => item.key)

  for (const key of nonNegativeKeys) {
    if ((inputs[key] as number) < 0) issues.push(key + ' must not be negative.')
  }
  if (inputs.pvPerformanceRatio! <= 0 || inputs.pvPerformanceRatio! > 1) issues.push('PV performance ratio must be greater than 0 and no more than 1.')
  if (inputs.directPvSelfConsumptionPercent! < 0 || inputs.directPvSelfConsumptionPercent! > 100) issues.push('Direct PV self-consumption must be between 0 and 100%.')
  if (inputs.batteryRoundTripEfficiencyPercent! <= 0 || inputs.batteryRoundTripEfficiencyPercent! > 100) issues.push('Battery round-trip efficiency must be greater than 0 and no more than 100%.')
  if (inputs.batteryReservePercent! < 0 || inputs.batteryReservePercent! >= 100) issues.push('Battery reserve must be at least 0% and less than 100%.')
  if (inputs.batteryDischargeWindowHours! > 24) issues.push('Battery discharge window must not exceed 24 hours.')
  if (inputs.solarPvCapacityKwp! > 0 && inputs.inverterAcRatingKw! <= 0) issues.push('Inverter AC rating must be greater than zero when PV capacity is installed.')
  if (issues.length) {
    return { status: 'invalid' as const, missing: [] as string[], issues, dailyDemandKwh: null, pvGenerationKwh: null, directPvUseKwh: null, batteryDeliveryKwh: null, gridImportKwh: null, pvExportSurplusKwh: null, estimatedDailyNetEnergyCost: null }
  }

  const dailyDemandKwh = DAILY_LOAD_KEYS.reduce((sum, key) => sum + inputs[key]!, 0)
  const pvGenerationKwh = inputs.solarPvCapacityKwp! * inputs.pvSpecificYieldKwhPerKwpDay! * inputs.pvPerformanceRatio!
  const directPvUseKwh = pvGenerationKwh * inputs.directPvSelfConsumptionPercent! / 100
  const batteryDeliveryKwh = inputs.plannedBatteryDischargeKwhPerDay!
  const batteryChargeInputKwh = batteryDeliveryKwh / (inputs.batteryRoundTripEfficiencyPercent! / 100)
  const availableBatteryEnergyKwh = inputs.batteryUsableCapacityKwh! * (1 - inputs.batteryReservePercent! / 100)
  const maxPowerLimitedDeliveryKwh = inputs.batteryMaxDischargeKw! * inputs.batteryDischargeWindowHours!

  if (directPvUseKwh > dailyDemandKwh) issues.push('Entered direct PV use exceeds total daily site demand.')
  if (batteryDeliveryKwh > availableBatteryEnergyKwh) issues.push('Planned battery delivery exceeds usable energy above the configured reserve.')
  if (batteryDeliveryKwh > maxPowerLimitedDeliveryKwh) issues.push('Planned battery delivery exceeds the configured discharge power × operating window.')
  if (batteryChargeInputKwh > Math.max(0, pvGenerationKwh - directPvUseKwh)) issues.push('PV surplus is insufficient to replenish the planned battery delivery; grid charging is not assumed.')
  if (inputs.coincidentPeakDemandKw! > inputs.gridImportCapacityKw!) issues.push('Gross coincident peak demand exceeds the entered grid import capacity; PV and battery peak contribution are not modelled.')
  const gridImportKwh = Math.max(0, dailyDemandKwh - directPvUseKwh - batteryDeliveryKwh)
  const pvExportSurplusKwh = Math.max(0, pvGenerationKwh - directPvUseKwh - batteryChargeInputKwh)
  const estimatedDailyNetEnergyCost = gridImportKwh * inputs.gridImportTariffPerKwh! - pvExportSurplusKwh * inputs.gridExportTariffPerKwh!

  return {
    status: 'calculated' as const,
    missing: [] as string[],
    issues,
    screeningChecksPass: issues.length === 0,
    dailyDemandKwh,
    pvGenerationKwh,
    directPvUseKwh,
    batteryDeliveryKwh,
    batteryChargeInputKwh,
    availableBatteryEnergyKwh,
    maxPowerLimitedDeliveryKwh,
    gridImportKwh,
    pvExportSurplusKwh,
    estimatedDailyNetEnergyCost,
    loadBreakdownKwh: {
      campus: inputs.campusDailyKwh!,
      residence: inputs.residenceDailyKwh!,
      irrigationPumps: inputs.irrigationPumpsDailyKwh!,
      aquacultureAeration: inputs.aquacultureAerationDailyKwh!,
      livestock: inputs.livestockDailyKwh!,
      poultry: inputs.poultryDailyKwh!,
      utilities: inputs.utilitiesDailyKwh!,
      coldStorage: inputs.coldStorageDailyKwh!,
    },
    dcAcRatio: inputs.inverterAcRatingKw! > 0 ? inputs.solarPvCapacityKwp! / inputs.inverterAcRatingKw! : null,
  }
}
