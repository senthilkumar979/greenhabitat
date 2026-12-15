/**
 * Batch 18: waste management and circular-economy screening.
 * Site-specific quantities, laboratory results, process settings and approvals
 * deliberately default to null. Calculations are screening/accounting aids,
 * not engineering design, regulatory approval or agronomic recommendations.
 */

export type WasteStreamId =
  | 'ruminant-manure'
  | 'poultry-litter'
  | 'crop-residues'
  | 'aquaculture-sludge'
  | 'green-food-waste'

export type WasteRoute =
  | 'composting'
  | 'anaerobic-digestion'
  | 'solids-separation'
  | 'reuse-after-treatment'
  | 'authorised-disposal'

export const WASTE_STREAMS: Array<{
  id: WasteStreamId
  label: string
  handlingNote: string
}> = [
  { id: 'ruminant-manure', label: 'Cattle and goat manure', handlingNote: 'Collect separately from clean stormwater; manage bedding, wash-water and leachate as distinct materials.' },
  { id: 'poultry-litter', label: 'Poultry litter and manure', handlingNote: 'Keep dry and covered; control ammonia, pathogens, dust, flies and leachate.' },
  { id: 'crop-residues', label: 'Crop and fodder residues', handlingNote: 'Record crop type, moisture and any pesticide or other contamination history before processing.' },
  { id: 'aquaculture-sludge', label: 'Aquaculture sludge', handlingNote: 'Capture and dewater separately; assess salinity, treatment chemicals and nutrient/pathogen profile before reuse.' },
  { id: 'green-food-waste', label: 'Green and food waste', handlingNote: 'Exclude packaging, plastics, chemicals and other contaminants; keep animal by-products segregated.' },
]

export type WasteStreamInput = {
  wetMassKgPerDay: number | null
  totalSolidsPercent: number | null
  volatileSolidsPercentOfTotalSolids: number | null
  collectionEfficiencyPercent: number | null
  contaminationPercent: number | null
  sourceCharacterisationConfirmed: boolean | null
  sourceSegregationConfirmed: boolean | null
  route: WasteRoute | null
  routeApprovalConfirmed: boolean | null
}

const emptyWasteStream = (): WasteStreamInput => ({
  wetMassKgPerDay: null,
  totalSolidsPercent: null,
  volatileSolidsPercentOfTotalSolids: null,
  collectionEfficiencyPercent: null,
  contaminationPercent: null,
  sourceCharacterisationConfirmed: null,
  sourceSegregationConfirmed: null,
  route: null,
  routeApprovalConfirmed: null,
})

export const WASTE_STREAM_INPUTS: Record<WasteStreamId, WasteStreamInput> = {
  'ruminant-manure': emptyWasteStream(),
  'poultry-litter': emptyWasteStream(),
  'crop-residues': emptyWasteStream(),
  'aquaculture-sludge': emptyWasteStream(),
  'green-food-waste': emptyWasteStream(),
}

const WASTE_STREAM_KEYS = Object.keys(emptyWasteStream()) as Array<keyof WasteStreamInput>

export function auditWasteStreams(inputs: Record<WasteStreamId, WasteStreamInput> = WASTE_STREAM_INPUTS) {
  const missing = WASTE_STREAMS.flatMap(stream =>
    WASTE_STREAM_KEYS.filter(key => inputs[stream.id][key] === null)
      .map(key => stream.id + '.' + key))
  const invalid: string[] = []
  const issues: string[] = []

  for (const stream of WASTE_STREAMS) {
    const value = inputs[stream.id]
    const prefix = stream.label + ': '
    if (value.wetMassKgPerDay !== null && !Number.isFinite(value.wetMassKgPerDay)) invalid.push(prefix + 'wet mass must be finite.')
    if (value.wetMassKgPerDay !== null && value.wetMassKgPerDay < 0) invalid.push(prefix + 'wet mass cannot be negative.')
    for (const key of ['totalSolidsPercent', 'volatileSolidsPercentOfTotalSolids', 'collectionEfficiencyPercent', 'contaminationPercent'] as const) {
      const n = value[key]
      if (n !== null && !Number.isFinite(n)) invalid.push(prefix + key + ' must be finite.')
      if (n !== null && (n < 0 || n > 100)) invalid.push(prefix + key + ' must be between 0 and 100%.')
    }
    if (value.volatileSolidsPercentOfTotalSolids !== null && value.totalSolidsPercent !== null &&
      value.volatileSolidsPercentOfTotalSolids > 100) invalid.push(prefix + 'volatile solids cannot exceed total solids.')
    if (value.sourceCharacterisationConfirmed === false) issues.push(prefix + 'source characterisation is not confirmed.')
    if (value.sourceSegregationConfirmed === false) issues.push(prefix + 'source segregation is not confirmed.')
    if (value.routeApprovalConfirmed === false) issues.push(prefix + 'processing, reuse or disposal route approval is not confirmed.')
  }

  if (missing.length) return { status: 'incomplete' as const, missing, invalid, issues, totals: null }
  if (invalid.length) return { status: 'invalid' as const, missing, invalid, issues, totals: null }

  const rows = WASTE_STREAMS.map(stream => {
    const value = inputs[stream.id]
    const collectedWetKgPerDay = value.wetMassKgPerDay! * value.collectionEfficiencyPercent! / 100
    const acceptedWetKgPerDay = collectedWetKgPerDay * (1 - value.contaminationPercent! / 100)
    const totalSolidsKgPerDay = acceptedWetKgPerDay * value.totalSolidsPercent! / 100
    const volatileSolidsKgPerDay = totalSolidsKgPerDay * value.volatileSolidsPercentOfTotalSolids! / 100
    return { id: stream.id, collectedWetKgPerDay, acceptedWetKgPerDay, totalSolidsKgPerDay, volatileSolidsKgPerDay, route: value.route }
  })
  const totals = rows.reduce((sum, row) => ({
    collectedWetKgPerDay: sum.collectedWetKgPerDay + row.collectedWetKgPerDay,
    acceptedWetKgPerDay: sum.acceptedWetKgPerDay + row.acceptedWetKgPerDay,
    totalSolidsKgPerDay: sum.totalSolidsKgPerDay + row.totalSolidsKgPerDay,
    volatileSolidsKgPerDay: sum.volatileSolidsKgPerDay + row.volatileSolidsKgPerDay,
  }), { collectedWetKgPerDay: 0, acceptedWetKgPerDay: 0, totalSolidsKgPerDay: 0, volatileSolidsKgPerDay: 0 })

  return { status: issues.length ? 'attention' as const : 'screening-only' as const, missing, invalid, issues, rows, totals }
}

export type CompostBatchInputs = {
  feedstockMassKg: number | null
  measuredFinishedCompostMassKg: number | null
  initialMoisturePercent: number | null
  finishedMoisturePercent: number | null
  maturationDays: number | null
  temperatureLogComplete: boolean | null
  maturityTestPassed: boolean | null
  pathogenValidationPassed: boolean | null
  runoffContainmentConfirmed: boolean | null
  coveredStorageConfirmed: boolean | null
}

export const COMPOST_BATCH_INPUTS: CompostBatchInputs = {
  feedstockMassKg: null,
  measuredFinishedCompostMassKg: null,
  initialMoisturePercent: null,
  finishedMoisturePercent: null,
  maturationDays: null,
  temperatureLogComplete: null,
  maturityTestPassed: null,
  pathogenValidationPassed: null,
  runoffContainmentConfirmed: null,
  coveredStorageConfirmed: null,
}

export function auditCompostBatch(inputs: CompostBatchInputs = COMPOST_BATCH_INPUTS) {
  const missing = (Object.keys(inputs) as Array<keyof CompostBatchInputs>).filter(key => inputs[key] === null)
  const invalid: string[] = []
  const issues: string[] = []
  for (const key of ['feedstockMassKg', 'measuredFinishedCompostMassKg', 'initialMoisturePercent', 'finishedMoisturePercent', 'maturationDays'] as const) {
    if (inputs[key] !== null && !Number.isFinite(inputs[key])) invalid.push(key + ' must be finite.')
  }
  if (inputs.feedstockMassKg !== null && inputs.feedstockMassKg <= 0) invalid.push('Compost feedstock mass must be greater than zero.')
  if (inputs.measuredFinishedCompostMassKg !== null && inputs.measuredFinishedCompostMassKg < 0) invalid.push('Finished compost mass cannot be negative.')
  if (inputs.feedstockMassKg !== null && inputs.measuredFinishedCompostMassKg !== null &&
    inputs.measuredFinishedCompostMassKg > inputs.feedstockMassKg) invalid.push('Measured finished mass exceeds recorded feedstock mass; reconcile additions and measurement basis.')
  for (const key of ['initialMoisturePercent', 'finishedMoisturePercent'] as const) {
    const n = inputs[key]
    if (n !== null && (n < 0 || n > 100)) invalid.push(key + ' must be between 0 and 100%.')
  }
  if (inputs.maturationDays !== null && inputs.maturationDays < 0) invalid.push('Maturation days cannot be negative.')
  if (inputs.temperatureLogComplete === false) issues.push('A complete time/temperature process log is not recorded.')
  if (inputs.maturityTestPassed === false) issues.push('Compost maturity has not passed the selected test criteria.')
  if (inputs.pathogenValidationPassed === false) issues.push('Pathogen reduction has not been validated.')
  if (inputs.runoffContainmentConfirmed === false) issues.push('Compost runoff containment is not confirmed.')
  if (inputs.coveredStorageConfirmed === false) issues.push('Covered, controlled finished-product storage is not confirmed.')
  if (missing.length) return { status: 'incomplete' as const, missing, invalid, issues, measuredMassLossKg: null, measuredMassLossPercent: null }
  if (invalid.length) return { status: 'invalid' as const, missing, invalid, issues, measuredMassLossKg: null, measuredMassLossPercent: null }
  const measuredMassLossKg = inputs.feedstockMassKg! - inputs.measuredFinishedCompostMassKg!
  const measuredMassLossPercent = measuredMassLossKg / inputs.feedstockMassKg! * 100
  return { status: issues.length ? 'attention' as const : 'screening-only' as const, missing, invalid, issues, measuredMassLossKg, measuredMassLossPercent }
}

export type BiogasInputs = {
  dailyFeedstockMassKg: number | null
  totalSolidsPercent: number | null
  volatileSolidsPercentOfTotalSolids: number | null
  measuredMethanePotentialNm3PerKgVolatileSolids: number | null
  gasCaptureEfficiencyPercent: number | null
  gasSafetyReviewConfirmed: boolean | null
  digestateAnalysisConfirmed: boolean | null
  digestateDestinationApproved: boolean | null
}

export const BIOGAS_INPUTS: BiogasInputs = {
  dailyFeedstockMassKg: null,
  totalSolidsPercent: null,
  volatileSolidsPercentOfTotalSolids: null,
  measuredMethanePotentialNm3PerKgVolatileSolids: null,
  gasCaptureEfficiencyPercent: null,
  gasSafetyReviewConfirmed: null,
  digestateAnalysisConfirmed: null,
  digestateDestinationApproved: null,
}

export function auditBiogas(inputs: BiogasInputs = BIOGAS_INPUTS) {
  const missing = (Object.keys(inputs) as Array<keyof BiogasInputs>).filter(key => inputs[key] === null)
  const invalid: string[] = []
  const issues: string[] = []
  for (const key of ['dailyFeedstockMassKg', 'totalSolidsPercent', 'volatileSolidsPercentOfTotalSolids', 'measuredMethanePotentialNm3PerKgVolatileSolids', 'gasCaptureEfficiencyPercent'] as const) {
    if (inputs[key] !== null && !Number.isFinite(inputs[key])) invalid.push(key + ' must be finite.')
  }
  if (inputs.dailyFeedstockMassKg !== null && inputs.dailyFeedstockMassKg < 0) invalid.push('Daily feedstock mass cannot be negative.')
  for (const key of ['totalSolidsPercent', 'volatileSolidsPercentOfTotalSolids', 'gasCaptureEfficiencyPercent'] as const) {
    const n = inputs[key]
    if (n !== null && (n < 0 || n > 100)) invalid.push(key + ' must be between 0 and 100%.')
  }
  if (inputs.measuredMethanePotentialNm3PerKgVolatileSolids !== null && inputs.measuredMethanePotentialNm3PerKgVolatileSolids < 0) invalid.push('Measured methane potential cannot be negative.')
  if (inputs.gasSafetyReviewConfirmed === false) issues.push('Biogas safety review is not confirmed.')
  if (inputs.digestateAnalysisConfirmed === false) issues.push('Digestate characterisation is not confirmed.')
  if (inputs.digestateDestinationApproved === false) issues.push('Digestate destination approval is not confirmed.')
  if (missing.length) return { status: 'incomplete' as const, missing, invalid, issues, volatileSolidsKgPerDay: null, capturedMethaneNm3PerDay: null }
  if (invalid.length) return { status: 'invalid' as const, missing, invalid, issues, volatileSolidsKgPerDay: null, capturedMethaneNm3PerDay: null }
  const volatileSolidsKgPerDay = inputs.dailyFeedstockMassKg! *
    inputs.totalSolidsPercent! / 100 *
    inputs.volatileSolidsPercentOfTotalSolids! / 100
  const capturedMethaneNm3PerDay = volatileSolidsKgPerDay *
    inputs.measuredMethanePotentialNm3PerKgVolatileSolids! *
    inputs.gasCaptureEfficiencyPercent! / 100
  return { status: issues.length ? 'attention' as const : 'screening-only' as const, missing, invalid, issues, volatileSolidsKgPerDay, capturedMethaneNm3PerDay }
}

export type NutrientReuseInputs = {
  testedProductMassKg: number | null
  nitrogenPercent: number | null
  phosphorusPercent: number | null
  potassiumPercent: number | null
  laboratoryReportConfirmed: boolean | null
  nutrientBasisStandardisedConfirmed: boolean | null
  destinationAreaHa: number | null
  nutrientManagementPlanConfirmed: boolean | null
  landApplicationApprovalConfirmed: boolean | null
}

export const NUTRIENT_REUSE_INPUTS: NutrientReuseInputs = {
  testedProductMassKg: null,
  nitrogenPercent: null,
  phosphorusPercent: null,
  potassiumPercent: null,
  laboratoryReportConfirmed: null,
  nutrientBasisStandardisedConfirmed: null,
  destinationAreaHa: null,
  nutrientManagementPlanConfirmed: null,
  landApplicationApprovalConfirmed: null,
}

export function auditNutrientReuse(inputs: NutrientReuseInputs = NUTRIENT_REUSE_INPUTS) {
  const missing = (Object.keys(inputs) as Array<keyof NutrientReuseInputs>).filter(key => inputs[key] === null)
  const invalid: string[] = []
  const issues: string[] = []
  for (const key of ['testedProductMassKg', 'nitrogenPercent', 'phosphorusPercent', 'potassiumPercent', 'destinationAreaHa'] as const) {
    if (inputs[key] !== null && !Number.isFinite(inputs[key])) invalid.push(key + ' must be finite.')
  }
  if (inputs.testedProductMassKg !== null && inputs.testedProductMassKg < 0) invalid.push('Tested product mass cannot be negative.')
  for (const key of ['nitrogenPercent', 'phosphorusPercent', 'potassiumPercent'] as const) {
    const n = inputs[key]
    if (n !== null && (n < 0 || n > 100)) invalid.push(key + ' must be between 0 and 100%.')
  }
  if (inputs.destinationAreaHa !== null && inputs.destinationAreaHa <= 0) invalid.push('Destination area must be greater than zero.')
  if (inputs.laboratoryReportConfirmed === false) issues.push('Nutrient laboratory report is not confirmed.')
  if (inputs.nutrientBasisStandardisedConfirmed === false) issues.push('N/P/K results have not been standardised to elemental N/P/K and the same mass basis as the product mass.')
  if (inputs.nutrientManagementPlanConfirmed === false) issues.push('A crop/soil nutrient management plan is not confirmed.')
  if (inputs.landApplicationApprovalConfirmed === false) issues.push('Land-application approval is not confirmed.')
  if (missing.length) return { status: 'incomplete' as const, missing, invalid, issues, nutrientInventoryKg: null, nutrientLoadingKgPerHa: null }
  if (invalid.length) return { status: 'invalid' as const, missing, invalid, issues, nutrientInventoryKg: null, nutrientLoadingKgPerHa: null }
  const nutrientInventoryKg = {
    nitrogen: inputs.testedProductMassKg! * inputs.nitrogenPercent! / 100,
    phosphorus: inputs.testedProductMassKg! * inputs.phosphorusPercent! / 100,
    potassium: inputs.testedProductMassKg! * inputs.potassiumPercent! / 100,
  }
  const nutrientLoadingKgPerHa = inputs.destinationAreaHa! > 0 ? {
    nitrogen: nutrientInventoryKg.nitrogen / inputs.destinationAreaHa!,
    phosphorus: nutrientInventoryKg.phosphorus / inputs.destinationAreaHa!,
    potassium: nutrientInventoryKg.potassium / inputs.destinationAreaHa!,
  } : null
  return { status: issues.length ? 'attention' as const : 'screening-only' as const, missing, invalid, issues, nutrientInventoryKg, nutrientLoadingKgPerHa }
}

export type DisposalRecordInputs = {
  disposedMassKgPerMonth: number | null
  receivingFacility: string | null
  facilityAuthorisationConfirmed: boolean | null
  transferDocumentReference: string | null
  finalReceiptConfirmed: boolean | null
}

export const DISPOSAL_RECORD_INPUTS: DisposalRecordInputs = {
  disposedMassKgPerMonth: null,
  receivingFacility: null,
  facilityAuthorisationConfirmed: null,
  transferDocumentReference: null,
  finalReceiptConfirmed: null,
}

export function auditDisposalRecord(inputs: DisposalRecordInputs = DISPOSAL_RECORD_INPUTS) {
  const missing = (Object.keys(inputs) as Array<keyof DisposalRecordInputs>).filter(key => inputs[key] === null || inputs[key] === '')
  const invalid = inputs.disposedMassKgPerMonth !== null && !Number.isFinite(inputs.disposedMassKgPerMonth)
    ? ['Disposed mass must be finite.']
    : inputs.disposedMassKgPerMonth !== null && inputs.disposedMassKgPerMonth < 0
    ? ['Disposed mass cannot be negative.'] : []
  const issues: string[] = []
  if (inputs.facilityAuthorisationConfirmed === false) issues.push('Receiving-facility authorisation is not confirmed.')
  if (inputs.finalReceiptConfirmed === false) issues.push('Final receipt evidence is not confirmed.')
  if (missing.length) return { status: 'incomplete' as const, missing, invalid, issues }
  if (invalid.length) return { status: 'invalid' as const, missing, invalid, issues }
  return { status: issues.length ? 'attention' as const : 'recorded' as const, missing, invalid, issues }
}
