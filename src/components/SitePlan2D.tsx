import { zones } from '../data'

const SIDE = 110.184
const CLEAR = 3
const INNER = SIDE - CLEAR * 2
const zones2d = [
  { id: 'cultivation', x: 0, y: 0, w: 70, h: 40, label: 'Fodder & cultivation', dims: '70 × 40 m' },
  { id: 'campus', x: 0, y: 40, w: 40, h: 40, label: 'Circular campus', dims: '40 × 40 m' },
  { id: 'livestock', x: 70, y: 0, w: 30, h: 50, label: 'Dairy & goats', dims: '30 × 50 m' },
  { id: 'poultry', x: 0, y: 80, w: 50, h: 22, label: 'Poultry system', dims: '50 × 22 m' },
  { id: 'pond', x: 40, y: 40, w: 25, h: 40, label: 'Fish pond', dims: '25 × 40 m' },
  { id: 'villa', x: 65, y: 50, w: 26, h: 25, label: 'Private villa', dims: '26 × 25 m' },
  { id: 'utilities', x: 65, y: 75, w: 25, h: 26, label: 'Utilities', dims: '25 × 26 m' },
] as const
// Batch 06: a proposed 4 m-wide, south-centred ingress is checked against
// the actual zone rectangles. A failing ingress is never drawn as an approved road.
const GATE_X = SIDE / 2
const ROAD_WIDTH = 4
const ingress = { x: GATE_X - ROAD_WIDTH / 2, y: 0, w: ROAD_WIDTH, h: 43 }
const absoluteZones = zones2d.map(z => ({...z, x: z.x + CLEAR, y: z.y + CLEAR}))
const intersectionArea = (a: {x:number;y:number;w:number;h:number}, b: {x:number;y:number;w:number;h:number}) =>
  Math.max(0, Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x)) *
  Math.max(0, Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y))
const ingressConflicts = absoluteZones
  .map(z => ({name:z.label, overlapM2:intersectionArea(ingress,z)}))
  .filter(c => c.overlapM2 > 0.00001)
const zoneOverlaps = absoluteZones.flatMap((a,i) =>
  absoluteZones.slice(i+1).map(b => ({a:a.label,b:b.label,area:intersectionArea(a,b)}))
    .filter(c => c.area > 0.00001))
const boundaryViolations = absoluteZones.filter(z =>
  z.x < CLEAR || z.y < CLEAR || z.x+z.w > SIDE-CLEAR || z.y+z.h > SIDE-CLEAR)
const ingressPass = ingressConflicts.length === 0 && ingress.x >= CLEAR && ingress.x+ingress.w <= SIDE-CLEAR
const palette: Record<string, string> = {
  cultivation: '#a9bd82', campus: '#d8cdb5', livestock: '#b6c69d',
  poultry: '#d8c18f', pond: '#78b9c3', villa: '#c9b18f', utilities: '#9eafb0',
}
// Batch 06 diagnostic: test a centred south gate and a 4 m northbound access spine.
// This is a screening alignment only. Any overlap rejects it; it is never drawn as a usable road.
type Rect = { x: number; y: number; w: number; h: number }
const GATE_X = SIDE / 2
const ROAD_WIDTH = 4
const TEST_SPINE: Rect = { x: GATE_X - ROAD_WIDTH / 2, y: CLEAR, w: ROAD_WIDTH, h: 53 }
const overlapArea = (a: Rect, b: Rect) =>
  Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) *
  Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y))
const absoluteZones = zones2d.map(z => ({ name: z.label, x: z.x + CLEAR, y: z.y + CLEAR, w: z.w, h: z.h }))
const spineConflicts = absoluteZones
  .map(z => ({ name: z.name, area: overlapArea(TEST_SPINE, z) }))
  .filter(z => z.area > 1e-8)
const zonePairConflicts = absoluteZones.flatMap((a, i) =>
  absoluteZones.slice(i + 1).filter(b => overlapArea(a, b) > 1e-8).map(b => a.name + ' / ' + b.name))
const boundaryPass = absoluteZones.every(z => z.x >= CLEAR - 1e-8 && z.y >= CLEAR - 1e-8 &&
  z.x + z.w <= SIDE - CLEAR + 1e-8 && z.y + z.h <= SIDE - CLEAR + 1e-8)
const toX = (v: number) => 40 + (v / SIDE) * 720
const toY = (v: number) => 40 + ((SIDE - v) / SIDE) * 720

export default function SitePlan2D() {
  const placedArea = zones2d.reduce((sum, z) => sum + z.w * z.h, 0)
  const boundaryClearanceArea = SIDE * SIDE - INNER * INNER
  const siteArea = SIDE * SIDE
  const remainingInterior = INNER * INNER - placedArea
  return <div className="plan2d-wrap">
    <div className="plan2d-meta">
      <span>COORDINATE MASTERPLAN · NORTH UP</span>
      <span>1 SVG UNIT = 1 METRE</span>
    </div>
    <svg className="plan2d-svg" viewBox="0 0 800 800" role="img" aria-label="Dimensioned three-acre GreenHabitat reference site plan">
      <defs>
        <pattern id="residual-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="9" height="9" fill="#edf0e7" />
          <line x1="0" y1="0" x2="0" y2="9" stroke="#c5cec0" strokeWidth="2" />
        </pattern>
      </defs>
      <rect x={toX(0)} y={toY(SIDE)} width={720} height={720} fill="#e2e8d9" stroke="#344b39" strokeWidth="3" />
      <rect x={toX(CLEAR)} y={toY(SIDE-CLEAR)} width={720*INNER/SIDE} height={720*INNER/SIDE} fill="url(#residual-hatch)" stroke="#71836e" strokeWidth="1.5" strokeDasharray="6 4" />
      {/* Dashed red line is a rejected diagnostic corridor, not an allocated road. */}
      <rect x={toX(TEST_SPINE.x)} y={toY(TEST_SPINE.y + TEST_SPINE.h)}
        width={TEST_SPINE.w / SIDE * 720} height={TEST_SPINE.h / SIDE * 720}
        fill="#c74b42" fillOpacity=".2" stroke="#b7332b" strokeDasharray="5 3" strokeWidth="2" />
      <line x1={toX(GATE_X)} x2={toX(GATE_X)} y1={toY(0)} y2={toY(CLEAR)}
        stroke="#b7332b" strokeWidth="5" />
      <text x={toX(GATE_X)} y={toY(0)-7} textAnchor="middle" className="plan2d-dims">SOUTH GATE · TEST</text>
      {zones2d.map(z => <g key={z.id}>
        <rect x={toX(CLEAR+z.x)} y={toY(CLEAR+z.y+z.h)} width={z.w/SIDE*720} height={z.h/SIDE*720} fill={palette[z.id]} stroke="#405844" strokeWidth="1.8" />
        <text x={toX(CLEAR+z.x+z.w/2)} y={toY(CLEAR+z.y+z.h/2)-5} textAnchor="middle" className="plan2d-label">{z.label}</text>
        <text x={toX(CLEAR+z.x+z.w/2)} y={toY(CLEAR+z.y+z.h/2)+12} textAnchor="middle" className="plan2d-dims">{z.dims}</text>
      </g>)}
      {/* Dashed red line is a blocked proposal, NOT a road polygon. */}
      <rect x={toX(ingress.x)} y={toY(ingress.y+ingress.h)}
        width={ingress.w/SIDE*720} height={ingress.h/SIDE*720}
        fill="#b33b34" fillOpacity=".12" stroke="#a42b28" strokeWidth="2"
        strokeDasharray="8 5" />
      <line x1={toX(GATE_X)} x2={toX(GATE_X)} y1={toY(0)} y2={toY(3)}
        stroke="#a42b28" strokeWidth="5" />
      <text x={toX(GATE_X)} y={toY(0)-7} textAnchor="middle" className="plan2d-dims">SOUTH GATE · PROPOSED</text>
      <text x="400" y="24" textAnchor="middle" className="plan2d-north">N ↑</text>
      <text x="400" y="786" textAnchor="middle" className="plan2d-axis">SOUTH · X AXIS INCREASES EAST →</text>
      <text x="10" y="400" textAnchor="middle" transform="rotate(-90 10 400)" className="plan2d-axis">WEST · Y AXIS INCREASES NORTH ↑</text>
      <line x1={toX(0)} y1="30" x2={toX(SIDE)} y2="30" stroke="#344b39" strokeWidth="1"/>
      <line x1={toX(0)} y1="25" x2={toX(0)} y2="35" stroke="#344b39"/>
      <line x1={toX(SIDE)} y1="25" x2={toX(SIDE)} y2="35" stroke="#344b39"/>
      <text x="400" y="18" textAnchor="middle" className="plan2d-dims">110.184 m</text>
      <text x="765" y="400" transform="rotate(90 765 400)" textAnchor="middle" className="plan2d-dims">110.184 m</text>
      <text x="400" y="58" textAnchor="middle" className="plan2d-clearance">3 m planning clearance</text>
    </svg>
    <div className="plan2d-summary">
      <div><strong>{siteArea.toLocaleString('en-US', {maximumFractionDigits:1})} m²</strong><small>Reference site area</small></div>
      <div><strong>{placedArea.toLocaleString('en-US')} m²</strong><small>Seven placed zone envelopes</small></div>
      <div><strong>{remainingInterior.toLocaleString('en-US', {maximumFractionDigits:1})} m²</strong><small>Unallocated interior remainder</small></div>
      <div><strong>{boundaryClearanceArea.toLocaleString('en-US', {maximumFractionDigits:1})} m²</strong><small>3 m perimeter clearance band</small></div>
    </div>
    <div className="plan2d-audit">
      <div className="plan2d-audit-head"><strong>Batch 06 · South-entry geometric feasibility</strong><span>GEOMETRY CHECK · NOT CONSTRUCTION DESIGN</span></div>
      <div className="plan2d-warning"><strong>South-entry spine test: {spineConflicts.length === 0 && boundaryPass && zonePairConflicts.length === 0 ? 'PRELIMINARY PASS' : 'FAIL'}.</strong> Centred gate at x = {GATE_X.toFixed(3)} m; tested northbound corridor width = {ROAD_WIDTH} m. The 53 m test segment intersects {spineConflicts.length} zone(s){spineConflicts.length ? ': ' + spineConflicts.map(c => c.name + ' (' + c.area.toFixed(1) + ' m²)').join(', ') : ''}. Boundary check: {boundaryPass ? 'pass' : 'fail'}; zone overlap check: {zonePairConflicts.length ? 'fail — ' + zonePairConflicts.join(', ') : 'pass'}. The red dashed alignment is rejected and must not be interpreted as a road.</div>
      <div className="plan2d-audit-grid">
        <div><b>1,200 m²</b><small>Roads & parking target</small></div>
        <div><b>354.3 m²</b><small>Interior landscape reserve target</small></div>
        <div><b>1,504.3 m²</b><small>Largest connected residual component</small></div>
        <div><b>50 m²</b><small>Isolated residual pocket</small></div>
      </div>
      <div className="plan2d-warning"><strong>South-entry test: {ingressPass ? 'PASS' : 'BLOCKED'}.</strong> A provisional 4 m wide, centred south ingress extending to Y=43 m intersects {ingressConflicts.length} zone(s): {ingressConflicts.map(c => `${c.name} (${c.overlapM2.toFixed(1)} m²)`).join(', ') || 'none'}. The red dashed strip is a rejected alignment, not an approved road. Zone overlap check: {zoneOverlaps.length === 0 ? 'PASS' : `FAIL (${zoneOverlaps.length})`}; boundary-clearance check: {boundaryViolations.length === 0 ? 'PASS' : `FAIL (${boundaryViolations.length})`}. A connected network, parking and turning remain unverified.</div>
      <div className="plan2d-warning"><strong>Previous layout access audit:</strong> The current zone arrangement leaves a 1 m north-side pinch point and a 2.184 m top strip between the interior zone envelopes and the clearance line. The 50 m² gap between pond and livestock is a separate pocket. These residual spaces do not yet form a verified, continuous, adequately wide route to every zone. A 4 m corridor-width test would fail for the west-side zones without repositioning or reshaping allocations.</div>
      <div className="plan2d-warning plan2d-neutral"><strong>Area reconciliation:</strong> The 3 m perimeter band is approximately 1,286.2 m². The interior remainder after the seven zones is approximately 1,554.3 m². After reserving 1,200 m² for mobility, approximately 354.3 m² remains for interior landscape. Together these are approximately 1,640.5 m², within 0.1 m² of the 1,640.6 m² schedule because the reference side is rounded to 3 decimals.</div>
      <div className="plan2d-audit-foot">The hatched remainder is unallocated space, not a road drawing. The south gate and failed ingress test are explicit. Do not treat this as an implemented road network. A revised layout must pass collision, route-connectivity and mobility-area checks before approval.</div>
    </div>
    <div className="plan2d-zone-list">{zones.map(z => <div key={z.id}><span style={{background:palette[z.id] || '#d5d9d0'}}/><b>{z.name}</b><small>{z.area} · {z.dimensions}</small></div>)}</div>
  </div>
}
