/**
 * Illustrative finance + energy dashboard data for the 3-acre Dindigul concept.
 * Not measured readings — sized to the scenario herd, cultivation and ~24 kWp PV.
 */

export const DASHBOARD_META = {
  periodLabel: 'December 2025',
  asOf: '17 Dec 2025 · 18:40 IST',
  currency: 'INR',
  note: 'Demo figures only. Not linked to meters, ledgers or bank statements.',
} as const

/** Monthly revenue streams (INR) — farm produce + campus seat contribution. */
export const REVENUE_STREAMS = [
  { id: 'dairy', label: 'Dairy milk', detail: '10 cows · ~9 L/day · ₹52/L', amount: 140400, share: 0.294 },
  { id: 'campus', label: 'Campus seats', detail: '25 ODC seats · monthly retainer', amount: 212500, share: 0.445 },
  { id: 'fish', label: 'Fish harvest', detail: 'Partial pond lift · Dec cycle', amount: 45000, share: 0.094 },
  { id: 'produce', label: 'Veg & greenhouse', detail: 'Market + campus canteen', amount: 38500, share: 0.081 },
  { id: 'goats', label: 'Goats & kids', detail: 'Sale / breeding amortised', amount: 28000, share: 0.059 },
  { id: 'eggs', label: 'Eggs', detail: '50 hens · ~72% lay rate', amount: 7560, share: 0.016 },
  { id: 'manure', label: 'Manure & compost', detail: 'On-farm + neighbour sale', amount: 6200, share: 0.013 },
] as const

export const REVENUE_TOTAL = REVENUE_STREAMS.reduce((s, r) => s + r.amount, 0)

/** Monthly operating costs (INR). */
export const OPS_COST_LINES = [
  { id: 'labor', label: 'Farm & campus labor', detail: '4 farm + 2 facilities staff', amount: 120000 },
  { id: 'feed', label: 'Feed & concentrates', detail: 'Cattle, goats, poultry', amount: 123000 },
  { id: 'campus', label: 'Campus facilities', detail: 'Net, cleaning, AMC share', amount: 65000 },
  { id: 'utilities', label: 'Grid & diesel backup', detail: 'Import + genset runtime', amount: 18400 },
  { id: 'vet', label: 'Vet & medicines', detail: 'Herd health + vaccines', amount: 12500 },
  { id: 'maintain', label: 'Repairs & tools', detail: 'Sheds, pumps, fencing', amount: 22000 },
  { id: 'logistics', label: 'Pack & transport', detail: 'Market runs · fuel', amount: 15000 },
] as const

export const OPS_COST_TOTAL = OPS_COST_LINES.reduce((s, r) => s + r.amount, 0)

export const PNL_SUMMARY = {
  revenue: REVENUE_TOTAL,
  opsCost: OPS_COST_TOTAL,
  grossMargin: REVENUE_TOTAL - OPS_COST_TOTAL,
  marginPct: ((REVENUE_TOTAL - OPS_COST_TOTAL) / REVENUE_TOTAL) * 100,
  priorMonthRevenue: 451200,
  priorMonthOps: 389500,
} as const

/** Trailing 6 months P&L (INR thousands shown in UI). */
export const MONTHLY_TREND = [
  { month: 'Jul', revenue: 412000, ops: 368000 },
  { month: 'Aug', revenue: 428500, ops: 372400 },
  { month: 'Sep', revenue: 441200, ops: 381000 },
  { month: 'Oct', revenue: 455800, ops: 386200 },
  { month: 'Nov', revenue: 451200, ops: 389500 },
  { month: 'Dec', revenue: REVENUE_TOTAL, ops: OPS_COST_TOTAL },
] as const

/** Solar / battery concept — ground array + campus roof share ≈ 24 kWp. */
export const SOLAR_SNAPSHOT = {
  capacityKwp: 24,
  inverterKw: 20,
  batteryKwh: 40,
  performanceRatio: 0.78,
  specificYieldToday: 4.55,
  generationTodayKwh: 85.2,
  siteLoadTodayKwh: 118.4,
  selfConsumedKwh: 71.6,
  batteryDischargeKwh: 26.8,
  gridImportKwh: 20.0,
  gridExportKwh: 6.4,
  batterySocPct: 68,
  batteryChargeKw: 3.2,
  irradianceWm2: 712,
  inverterEfficiencyPct: 97.1,
  co2AvoidedMonthKg: 1184,
  tariffImport: 8.4,
  tariffExport: 3.2,
  mtdGenerationKwh: 2148,
  mtdSelfUsePct: 74,
  mtdGridBillSavedInr: 18640,
} as const

/** Last 7 days PV generation vs site load (kWh). */
export const SOLAR_WEEK = [
  { day: 'Thu', gen: 88.1, load: 121.0 },
  { day: 'Fri', gen: 91.4, load: 119.2 },
  { day: 'Sat', gen: 72.6, load: 98.5 },
  { day: 'Sun', gen: 69.8, load: 86.2 },
  { day: 'Mon', gen: 94.2, load: 124.8 },
  { day: 'Tue', gen: 90.5, load: 122.1 },
  { day: 'Wed', gen: 85.2, load: 118.4 },
] as const

/** Hourly PV output for a clear Dec day (kW AC). */
export const SOLAR_HOURLY_KW = [
  0, 0, 0, 0, 0, 0.2, 1.8, 5.4, 9.8, 13.2, 15.6, 16.4,
  15.9, 14.1, 11.2, 7.4, 3.1, 0.6, 0, 0, 0, 0, 0, 0,
] as const
