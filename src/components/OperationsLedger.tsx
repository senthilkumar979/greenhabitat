import { useEffect, useMemo, useState, type FormEvent } from 'react'
import {
  OPERATION_TYPES, OPERATION_ZONES, OPERATIONS_LEDGER_STORAGE_KEY,
  readOperationsLedger, serialiseOperationsLedger, validateOperationDraft,
  type OperationDraft, type OperationRecord,
} from '../domain/farm/operations-ledger'

function localDate() {
  const d = new Date()
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-')
}
function emptyDraft(): OperationDraft {
  return { date: localDate(), type: 'feeding', zone: 'livestock', quantity: '', unit: '', notes: '' }
}
function loadInitialRecords() {
  try { return readOperationsLedger(window.localStorage.getItem(OPERATIONS_LEDGER_STORAGE_KEY)) }
  catch { return { status: 'invalid' as const, records: [] as OperationRecord[] } }
}
export default function OperationsLedger() {
  const [initial] = useState(loadInitialRecords)
  const [records, setRecords] = useState<OperationRecord[]>(initial.records)
  const [draft, setDraft] = useState<OperationDraft>(emptyDraft)
  const [issues, setIssues] = useState<string[]>([])
  const [storageError, setStorageError] = useState('')
  const [dirty, setDirty] = useState(false)
  const [loadWarning, setLoadWarning] = useState(initial.status === 'recovered'
    ? 'Some unreadable records were skipped. Export and inspect the remaining data.'
    : initial.status === 'invalid' ? 'Saved data could not be read. New entries can still be recorded in this session.' : '')
  useEffect(() => {
    if (!dirty) return
    try {
      window.localStorage.setItem(OPERATIONS_LEDGER_STORAGE_KEY, serialiseOperationsLedger(records))
      setStorageError('')
    } catch {
      setStorageError('Browser storage is unavailable or full. Export the log before leaving this page.')
    }
  }, [records, dirty])
  const todayCount = useMemo(() => records.filter(r => r.date === localDate()).length, [records])
  const latest = records.slice(0, 8)
  const updateDraft = (key: keyof OperationDraft, value: string) => {
    setDraft(current => ({ ...current, [key]: value }))
    setIssues([])
  }
  const addRecord = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const validation = validateOperationDraft(draft)
    if (validation.length) { setIssues(validation); return }
    const record: OperationRecord = {
      id: crypto.randomUUID(), date: draft.date,
      type: draft.type as OperationRecord['type'], zone: draft.zone as OperationRecord['zone'],
      quantity: draft.quantity.trim() === '' ? null : Number(draft.quantity),
      unit: draft.quantity.trim() === '' ? '' : draft.unit.trim(),
      notes: draft.notes.trim(), recordedAt: new Date().toISOString(),
    }
    setRecords(current => [record, ...current])
    setDirty(true)
    setDraft(emptyDraft()); setIssues([]); setLoadWarning('')
  }
  const removeRecord = (id: string) => {
    setRecords(current => current.filter(r => r.id !== id))
    setDirty(true)
  }
  const exportRecords = () => {
    const blob = new Blob([serialiseOperationsLedger(records)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url; anchor.download = 'greenhabitat-operations-ledger.json'
    anchor.click(); URL.revokeObjectURL(url)
  }
  return <section className="operations-ledger">
    <div className="operations-ledger-head">
      <div><div className="eyebrow">BATCH 21 / FARM OPERATIONS</div><h2>Daily operations log</h2>
        <p>Record activity against a date and operating zone. Entries stay in this browser unless exported.</p></div>
      <button className="outline-button" type="button" onClick={exportRecords}>Export JSON</button>
    </div>
    <div className="operations-ledger-stats">
      <div><strong>{records.length}</strong><span>Total entries</span></div>
      <div><strong>{todayCount}</strong><span>Entries today</span></div>
      <div><strong>{new Set(records.map(r => r.zone)).size}</strong><span>Zones recorded</span></div>
    </div>
    <form className="operations-form" onSubmit={addRecord}>
      <label>Activity date<input type="date" value={draft.date} onChange={e => updateDraft('date', e.target.value)} required /></label>
      <label>Activity<select value={draft.type} onChange={e => updateDraft('type', e.target.value)}>{OPERATION_TYPES.map(x => <option key={x.id} value={x.id}>{x.label}</option>)}</select></label>
      <label>Operating zone<select value={draft.zone} onChange={e => updateDraft('zone', e.target.value)}>{OPERATION_ZONES.map(x => <option key={x.id} value={x.id}>{x.label}</option>)}</select></label>
      <label>Quantity (optional)<input type="number" min="0" step="any" value={draft.quantity} onChange={e => updateDraft('quantity', e.target.value)} placeholder="e.g. 12" /></label>
      <label>Unit<input value={draft.unit} onChange={e => updateDraft('unit', e.target.value)} placeholder="kg, L, items..." maxLength={24} /></label>
      <label className="operations-notes">Notes<textarea value={draft.notes} onChange={e => updateDraft('notes', e.target.value)} rows={2} maxLength={500} placeholder="Batch, animal group, crop, test reference or observation..." /></label>
      <div className="operations-submit"><button className="outline-button" type="submit">Add activity</button>
        {issues.length > 0 && <span role="alert">{issues.join(' ')}</span>}</div>
    </form>
    {storageError && <p className="operations-alert" role="status">{storageError}</p>}
    {loadWarning && <p className="operations-alert" role="status">{loadWarning}</p>}
    <div className="operations-list-head"><strong>Recent entries</strong><span>Showing {latest.length} of {records.length}</span></div>
    {latest.length === 0 ? <p className="operations-empty">No activities recorded yet. Add the first farm operation above.</p>
      : <div className="operations-list">{latest.map(record => {
        const activity = OPERATION_TYPES.find(x => x.id === record.type)?.label ?? record.type
        const zone = OPERATION_ZONES.find(x => x.id === record.zone)?.label ?? record.zone
        return <article className="operations-record" key={record.id}>
          <div className="operations-record-main"><strong>{activity}</strong><span>{zone} · {record.date}</span>
            {record.notes && <p>{record.notes}</p>}</div>
          <div className="operations-record-value">{record.quantity === null ? '—' : String(record.quantity) + ' ' + record.unit}</div>
          <button type="button" className="operations-remove" onClick={() => removeRecord(record.id)} aria-label={'Delete ' + activity + ' entry'}>×</button>
        </article>
      })}</div>}
    <div className="operations-ledger-foot">Local-only prototype. Browser storage is not encrypted, shared, backed up or audit-grade. Do not enter personal, veterinary or other sensitive information. Export records regularly; a secured shared backend and role-based access are future work.</div>
  </section>
}
