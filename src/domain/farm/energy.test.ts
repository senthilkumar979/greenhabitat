import { describe, expect, it } from 'vitest'
import { ENERGY_INPUTS, calculateEnergyBalance, type EnergyInputs } from './energy'
import { HOURLY_ENERGY_INPUTS, calculateHourlyEnergyDispatch, type HourlyEnergyInputs } from './hourly-energy'

function completeEnergyInputs(overrides: Partial<EnergyInputs> = {}): EnergyInputs {
  return {
    campusDailyKwh: 40,
    residenceDailyKwh: 12,
    irrigationPumpsDailyKwh: 8,
    aquacultureAerationDailyKwh: 6,
    livestockDailyKwh: 4,
    poultryDailyKwh: 3,
    utilitiesDailyKwh: 5,
    coldStorageDailyKwh: 2,
    coincidentPeakDemandKw: 18,
    solarPvCapacityKwp: 20,
    pvSpecificYieldKwhPerKwpDay: 4.2,
    pvPerformanceRatio: 0.8,
    inverterAcRatingKw: 18,
    directPvSelfConsumptionPercent: 55,
    batteryUsableCapacityKwh: 30,
    plannedBatteryDischargeKwhPerDay: 10,
    batteryMaxDischargeKw: 5,
    batteryDischargeWindowHours: 4,
    batteryRoundTripEfficiencyPercent: 90,
    batteryReservePercent: 20,
    gridImportCapacityKw: 25,
    gridImportTariffPerKwh: 8,
    gridExportTariffPerKwh: 3,
    ...overrides,
  }
}

describe('calculateEnergyBalance', () => {
  it('returns incomplete when defaults are unset', () => {
    const result = calculateEnergyBalance(ENERGY_INPUTS)
    expect(result.status).toBe('incomplete')
    expect(result.missing.length).toBeGreaterThan(0)
  })

  it('calculates daily demand and PV generation for a complete input set', () => {
    const result = calculateEnergyBalance(completeEnergyInputs())
    expect(result.status).toBe('calculated')
    if (result.status !== 'calculated') return
    expect(result.dailyDemandKwh).toBe(80)
    expect(result.pvGenerationKwh).toBeCloseTo(67.2, 5)
    expect(result.directPvUseKwh).toBeCloseTo(36.96, 5)
    expect(result.gridImportKwh).toBeCloseTo(33.04, 5)
  })

  it('flags invalid performance ratios', () => {
    const result = calculateEnergyBalance(completeEnergyInputs({ pvPerformanceRatio: 1.5 }))
    expect(result.status).toBe('invalid')
  })
})

describe('calculateHourlyEnergyDispatch', () => {
  it('returns incomplete for empty hourly series', () => {
    const result = calculateHourlyEnergyDispatch(HOURLY_ENERGY_INPUTS)
    expect(result.status).toBe('incomplete')
  })

  it('dispatches PV to load then battery then grid', () => {
    const inputs: HourlyEnergyInputs = {
      loadKwByHour: Array.from({ length: 24 }, (_, hour) => hour === 12 ? 10 : 2),
      pvKwByHour: Array.from({ length: 24 }, (_, hour) => hour === 12 ? 12 : 0),
      importTariffByHour: Array.from({ length: 24 }, () => 8),
      exportTariffByHour: Array.from({ length: 24 }, () => 3),
      batteryUsableCapacityKwh: 20,
      batteryInitialSocKwh: 5,
      batteryReservePercent: 10,
      batteryMaxChargeKw: 5,
      batteryMaxDischargeKw: 5,
      batteryChargeEfficiencyPercent: 95,
      batteryDischargeEfficiencyPercent: 95,
      gridImportLimitKw: 15,
      gridExportLimitKw: 10,
    }
    const result = calculateHourlyEnergyDispatch(inputs)
    expect(result.status).toBe('calculated')
    if (result.status !== 'calculated') return
    expect(result.totals.unservedLoadKwh).toBe(0)
    expect(result.totals.loadKwh).toBe(2 * 23 + 10)
    expect(result.totals.directPvToLoadKwh).toBeGreaterThan(0)
  })
})
