import { describe, expect, it } from 'vitest'
import { auditFarmCapacity } from './capacity'
import type { HerdScenario } from '../types'

describe('auditFarmCapacity', () => {
  it('screens the default herd against fodder plot yield', () => {
    const audit = auditFarmCapacity()
    expect(audit.herd.cows).toBe(10)
    expect(audit.herd.adultGoats).toBe(15)
    expect(audit.annualDryFodderDemandTonnes.min).toBeGreaterThan(0)
    expect(audit.baselineGrossDryMatterSupplyTonnes.max).toBeLessThan(audit.annualDryFodderDemandTonnes.min)
    expect(audit.roughageProxyCoversAllowanceUnderBaseline).toBe(false)
  })

  it('accepts an injected scenario', () => {
    const scenario: HerdScenario = { cows: 0, goats: 0, hens: 10, fish: 100, pondAreaM2: 800 }
    const audit = auditFarmCapacity(scenario)
    expect(audit.herd.cows).toBe(0)
    expect(audit.herd.adultGoats).toBe(0)
    expect(audit.annualDryFodderDemandTonnes.min).toBe(0)
    expect(audit.annualDryFodderDemandTonnes.max).toBe(0)
    expect(audit.fishStockingPerHa).toBeCloseTo(1250, 5)
  })
})
