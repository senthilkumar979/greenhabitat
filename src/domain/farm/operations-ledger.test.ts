import { describe, expect, it } from 'vitest'
import {
  isOperationRecord,
  readOperationsLedger,
  serialiseOperationsLedger,
  validateOperationDraft,
  type OperationRecord,
} from './operations-ledger'

const sample: OperationRecord = {
  id: 'op-1',
  date: '2026-03-01',
  type: 'feeding',
  zone: 'livestock',
  quantity: 12,
  unit: 'kg',
  notes: 'Morning ration',
  recordedAt: '2026-03-01T06:30:00.000Z',
}

describe('operations-ledger', () => {
  it('validates operation records', () => {
    expect(isOperationRecord(sample)).toBe(true)
    expect(isOperationRecord({ ...sample, type: 'unknown' })).toBe(false)
    expect(isOperationRecord({ ...sample, quantity: -1 })).toBe(false)
  })

  it('round-trips a versioned ledger snapshot', () => {
    const serialized = serialiseOperationsLedger([sample])
    const loaded = readOperationsLedger(serialized)
    expect(loaded.status).toBe('loaded')
    expect(loaded.records).toEqual([sample])
  })

  it('recovers when some records are corrupt', () => {
    const snapshot = JSON.stringify({
      version: 1,
      records: [sample, { id: 'bad' }],
    })
    const loaded = readOperationsLedger(snapshot)
    expect(loaded.status).toBe('recovered')
    expect(loaded.records).toEqual([sample])
  })

  it('validates drafts', () => {
    expect(validateOperationDraft({
      date: '2026-03-01',
      type: 'feeding',
      zone: 'livestock',
      quantity: '4',
      unit: 'kg',
      notes: '',
    })).toEqual([])

    expect(validateOperationDraft({
      date: 'bad',
      type: '',
      zone: '',
      quantity: '-2',
      unit: '',
      notes: 'x'.repeat(501),
    }).length).toBeGreaterThan(0)
  })
})
