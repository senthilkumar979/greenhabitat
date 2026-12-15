/**
 * Batch 20: 24-hour PV, load, battery and grid dispatch screening.
 *
 * One array element represents one hourly interval. Values in kW therefore
 * equal interval kWh for this fixed one-hour model. This is not a forecast,
 * protection study, or controller implementation.
 */
export type HourlyEnergyInputs = {
  loadKwByHour: Array<number | null>
  pvKwByHour: Array<number | null>
  importTariffByHour: Array<number | null>
  exportTariffByHour: Array<number | null>
  batteryUsableCapacityKwh: number | null
  batteryInitialSocKwh: number | null
  batteryReservePercent: number | null
  batteryMaxChargeKw: number | null
  batteryMaxDischargeKw: number | null
  batteryChargeEfficiencyPercent: number | null
  batteryDischargeEfficiencyPercent: number | null
  gridImportLimitKw: number | null
  gridExportLimitKw: number | null
}

const HOURS = 24

const emptyHourlySeries = (): Array<number | null> =>
  Array.from({ length: HOURS }, () => null)

export const HOURLY_ENERGY_INPUTS: HourlyEnergyInputs = {
  loadKwByHour: emptyHourlySeries(),
  pvKwByHour: emptyHourlySeries(),
  importTariffByHour: emptyHourlySeries(),
  exportTariffByHour: emptyHourlySeries(),
  batteryUsableCapacityKwh: null,
  batteryInitialSocKwh: null,
  batteryReservePercent: null,
  batteryMaxChargeKw: null,
  batteryMaxDischargeKw: null,
  batteryChargeEfficiencyPercent: null,
  batteryDischargeEfficiencyPercent: null,
  gridImportLimitKw: null,
  gridExportLimitKw: null,
}

const SERIES_KEYS = [
  'loadKwByHour',
  'pvKwByHour',
  'importTariffByHour',
  'exportTariffByHour',
] as const

const SCALAR_KEYS = [
  'batteryUsableCapacityKwh',
  'batteryInitialSocKwh',
  'batteryReservePercent',
  'batteryMaxChargeKw',
  'batteryMaxDischargeKw',
  'batteryChargeEfficiencyPercent',
  'batteryDischargeEfficiencyPercent',
  'gridImportLimitKw',
  'gridExportLimitKw',
] as const

export const HOURLY_ENERGY_INPUT_REQUIREMENTS = [
  { key: 'loadKwByHour', label: '24 hourly site-load values', reason: 'Use interval-meter data or a documented load schedule for a representative day.' },
  { key: 'pvKwByHour', label: '24 hourly PV generation values', reason: 'Use an hourly PV simulation for the selected site, orientation, shading and weather scenario.' },
  { key: 'importTariffByHour', label: '24 hourly import tariff values', reason: 'Use the applicable time-of-use tariff, including only the energy component represented here.' },
  { key: 'exportTariffByHour', label: '24 hourly export credit values', reason: 'Use documented interval settlement rates; enter zero where export is not compensated.' },
  { key: 'batteryUsableCapacityKwh', label: 'Battery usable capacity', reason: 'Use warranted usable capacity at design temperature and operating conditions.' },
  { key: 'batteryInitialSocKwh', label: 'Initial battery state of charge', reason: 'Enter the measured / scenario starting stored energy in kWh.' },
  { key: 'batteryReservePercent', label: 'Minimum battery reserve', reason: 'Set the operating reserve required for resilience and battery-life policy.' },
  { key: 'batteryMaxChargeKw', label: 'Maximum battery charge power', reason: 'Use the continuous AC-side charge limit of the selected system.' },
  { key: 'batteryMaxDischargeKw', label: 'Maximum battery discharge power', reason: 'Use the continuous AC-side discharge limit of the selected system.' },
  { key: 'batteryChargeEfficiencyPercent', label: 'Battery charge efficiency', reason: 'Use the warranted one-way charge efficiency at the intended operating point.' },
  { key: 'batteryDischargeEfficiencyPercent', label: 'Battery discharge efficiency', reason: 'Use the warranted one-way discharge efficiency at the intended operating point.' },
  { key: 'gridImportLimitKw', label: 'Grid import limit', reason: 'Confirm the utility-sanctioned import limit and connection conditions.' },
  { key: 'gridExportLimitKw', label: 'Grid export limit', reason: 'Confirm the utility-approved export limit; use zero if export is not permitted.' },
] as const

export function calculateHourlyEnergyDispatch(
  inputs: HourlyEnergyInputs = HOURLY_ENERGY_INPUTS,
) {
  const missing: string[] = []

  for (const key of SERIES_KEYS) {
    const values = inputs[key]
    if (!Array.isArray(values) || values.length !== HOURS || values.some(value => value === null || !Number.isFinite(value))) {
      missing.push(key)
    }
  }

  for (const key of SCALAR_KEYS) {
    const value = inputs[key]
    if (value === null || !Number.isFinite(value)) missing.push(key)
  }

  if (missing.length) {
    return {
      status: 'incomplete' as const,
      missing,
      issues: [] as string[],
      hourly: [],
      totals: null,
    }
  }

  const issues: string[] = []
  for (const key of ['loadKwByHour', 'pvKwByHour'] as const) {
    const values = inputs[key] as number[]
    if (values.some(value => value < 0)) issues.push(key + ' must contain no negative values.')
  }

  const nonNegativeScalarKeys = [
    'batteryUsableCapacityKwh',
    'batteryInitialSocKwh',
    'batteryMaxChargeKw',
    'batteryMaxDischargeKw',
    'gridImportLimitKw',
    'gridExportLimitKw',
  ] as const
  for (const key of nonNegativeScalarKeys) {
    if ((inputs[key] as number) < 0) issues.push(key + ' must not be negative.')
  }

  if (inputs.batteryReservePercent! < 0 || inputs.batteryReservePercent! >= 100) {
    issues.push('Battery reserve must be at least 0% and less than 100%.')
  }
  if (inputs.batteryChargeEfficiencyPercent! <= 0 || inputs.batteryChargeEfficiencyPercent! > 100) {
    issues.push('Battery charge efficiency must be greater than 0% and no more than 100%.')
  }
  if (inputs.batteryDischargeEfficiencyPercent! <= 0 || inputs.batteryDischargeEfficiencyPercent! > 100) {
    issues.push('Battery discharge efficiency must be greater than 0% and no more than 100%.')
  }
  if (inputs.batteryInitialSocKwh! > inputs.batteryUsableCapacityKwh!) {
    issues.push('Initial battery state of charge exceeds usable battery capacity.')
  }
  const reserveKwh = inputs.batteryUsableCapacityKwh! * inputs.batteryReservePercent! / 100
  if (inputs.batteryInitialSocKwh! < reserveKwh) {
    issues.push('Initial battery state of charge is below the configured reserve.')
  }

  if (issues.length) {
    return { status: 'invalid' as const, missing: [] as string[], issues, hourly: [], totals: null }
  }

  const chargeEfficiency = inputs.batteryChargeEfficiencyPercent! / 100
  const dischargeEfficiency = inputs.batteryDischargeEfficiencyPercent! / 100
  const capacity = inputs.batteryUsableCapacityKwh!
  const reserve = reserveKwh
  let soc = inputs.batteryInitialSocKwh!

  const hourly = Array.from({ length: HOURS }, (_, hour) => {
    const load = inputs.loadKwByHour[hour]!
    const pv = inputs.pvKwByHour[hour]!
    const importTariff = inputs.importTariffByHour[hour]!
    const exportTariff = inputs.exportTariffByHour[hour]!

    const directPvToLoad = Math.min(load, pv)
    const residualLoad = load - directPvToLoad
    const pvSurplus = pv - directPvToLoad

    const batteryChargeInput = Math.min(
      pvSurplus,
      inputs.batteryMaxChargeKw!,
      Math.max(0, capacity - soc) / chargeEfficiency,
    )
    soc += batteryChargeInput * chargeEfficiency
    const pvAfterCharging = pvSurplus - batteryChargeInput

    const batteryAvailableOutput = Math.max(0, soc - reserve) * dischargeEfficiency
    const batteryDelivery = Math.min(
      residualLoad,
      inputs.batteryMaxDischargeKw!,
      batteryAvailableOutput,
    )
    soc -= batteryDelivery / dischargeEfficiency
    const residualAfterBattery = residualLoad - batteryDelivery

    const gridImport = Math.min(residualAfterBattery, inputs.gridImportLimitKw!)
    const unservedLoad = residualAfterBattery - gridImport
    const gridExport = Math.min(pvAfterCharging, inputs.gridExportLimitKw!)
    const curtailedPv = pvAfterCharging - gridExport

    return {
      hour,
      loadKwh: load,
      pvGenerationKwh: pv,
      directPvToLoadKwh: directPvToLoad,
      batteryChargeInputKwh: batteryChargeInput,
      batteryDeliveryKwh: batteryDelivery,
      gridImportKwh: gridImport,
      gridExportKwh: gridExport,
      curtailedPvKwh: curtailedPv,
      unservedLoadKwh: unservedLoad,
      endingSocKwh: soc,
      importCost: gridImport * importTariff,
      exportCredit: gridExport * exportTariff,
    }
  })

  const sum = (key: keyof typeof hourly[number]) =>
    hourly.reduce((total, item) => total + (typeof item[key] === 'number' ? item[key] as number : 0), 0)

  const totals = {
    loadKwh: sum('loadKwh'),
    pvGenerationKwh: sum('pvGenerationKwh'),
    directPvToLoadKwh: sum('directPvToLoadKwh'),
    batteryChargeInputKwh: sum('batteryChargeInputKwh'),
    batteryDeliveryKwh: sum('batteryDeliveryKwh'),
    gridImportKwh: sum('gridImportKwh'),
    gridExportKwh: sum('gridExportKwh'),
    curtailedPvKwh: sum('curtailedPvKwh'),
    unservedLoadKwh: sum('unservedLoadKwh'),
    importCost: sum('importCost'),
    exportCredit: sum('exportCredit'),
    netEnergyCost: sum('importCost') - sum('exportCredit'),
    peakGridImportKw: Math.max(...hourly.map(item => item.gridImportKwh)),
    peakGridExportKw: Math.max(...hourly.map(item => item.gridExportKwh)),
    endingSocKwh: soc,
  }

  return {
    status: 'calculated' as const,
    missing: [] as string[],
    issues: totals.unservedLoadKwh > 0
      ? ['The configured grid import limit and battery dispatch leave some load unserved.']
      : [],
    hourly,
    totals,
  }
}
