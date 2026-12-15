/**
 * Batch 21: local farm operations log.
 * Browser-local prototype storage; not a regulated audit trail or shared database.
 */
export const OPERATIONS_LEDGER_STORAGE_KEY = 'greenhabitat.operations-ledger.v1'
export const OPERATION_TYPES = [
  { id: 'feeding', label: 'Feed issued' }, { id: 'milk', label: 'Milk collection' },
  { id: 'eggs', label: 'Egg collection' }, { id: 'fish-feed', label: 'Fish feeding' },
  { id: 'fish-harvest', label: 'Fish harvest' }, { id: 'crop-sowing', label: 'Crop sowing / transplanting' },
  { id: 'crop-harvest', label: 'Crop harvest' }, { id: 'animal-health', label: 'Animal health / treatment' },
  { id: 'mortality', label: 'Mortality / loss' }, { id: 'water-test', label: 'Water sampling / test' },
  { id: 'maintenance', label: 'Equipment maintenance' }, { id: 'waste-transfer', label: 'Waste / compost transfer' },
] as const
export type OperationType = typeof OPERATION_TYPES[number]['id']
export const OPERATION_ZONES = [
  { id: 'livestock', label: 'Livestock' }, { id: 'poultry', label: 'Poultry' },
  { id: 'pond', label: 'Aquaculture pond' }, { id: 'cultivation', label: 'Cultivation' },
  { id: 'utilities', label: 'Utilities' }, { id: 'campus', label: 'Campus' },
  { id: 'site', label: 'Whole site / other' },
] as const
export type OperationZone = typeof OPERATION_ZONES[number]['id']
export type OperationRecord = {
  id: string; date: string; type: OperationType; zone: OperationZone
  quantity: number | null; unit: string; notes: string; recordedAt: string
}
export type OperationDraft = {
  date: string; type: string; zone: string; quantity: string; unit: string; notes: string
}
export function isOperationRecord(value: unknown): value is OperationRecord {
  if (!value || typeof value !== 'object') return false
  const r = value as Record<string, unknown>
  return typeof r.id === 'string' && r.id.length > 0 &&
    typeof r.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(r.date) &&
    OPERATION_TYPES.some(x => x.id === r.type) && OPERATION_ZONES.some(x => x.id === r.zone) &&
    (r.quantity === null || (typeof r.quantity === 'number' && Number.isFinite(r.quantity) && r.quantity >= 0)) &&
    typeof r.unit === 'string' && typeof r.notes === 'string' && typeof r.recordedAt === 'string'
}
export function readOperationsLedger(serialized: string | null) {
  if (!serialized) return { status: 'empty' as const, records: [] as OperationRecord[] }
  try {
    const parsed: unknown = JSON.parse(serialized)
    if (!parsed || typeof parsed !== 'object') return { status: 'invalid' as const, records: [] as OperationRecord[] }
    const snapshot = parsed as { version?: unknown; records?: unknown }
    if (snapshot.version !== 1 || !Array.isArray(snapshot.records)) return { status: 'invalid' as const, records: [] as OperationRecord[] }
    const records = snapshot.records.filter(isOperationRecord)
    return { status: records.length === snapshot.records.length ? 'loaded' as const : 'recovered' as const, records }
  } catch {
    return { status: 'invalid' as const, records: [] as OperationRecord[] }
  }
}
export function serialiseOperationsLedger(records: OperationRecord[]) {
  return JSON.stringify({ version: 1, records }, null, 2)
}
export function validateOperationDraft(draft: OperationDraft) {
  const issues: string[] = []
  if (!/^\d{4}-\d{2}-\d{2}$/.test(draft.date)) issues.push('Enter a valid activity date.')
  if (!OPERATION_TYPES.some(x => x.id === draft.type)) issues.push('Select an activity type.')
  if (!OPERATION_ZONES.some(x => x.id === draft.zone)) issues.push('Select the operating zone.')
  if (draft.quantity.trim() !== '') {
    const quantity = Number(draft.quantity)
    if (!Number.isFinite(quantity) || quantity < 0) issues.push('Quantity must be a non-negative number.')
    if (!draft.unit.trim()) issues.push('Enter the quantity unit.')
  }
  if (draft.unit.length > 24) issues.push('Unit must be 24 characters or fewer.')
  if (draft.notes.length > 500) issues.push('Notes must be 500 characters or fewer.')
  return issues
}
