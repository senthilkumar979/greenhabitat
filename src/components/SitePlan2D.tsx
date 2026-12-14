import { zones } from '../data'

const SIDE = 110.184
const CLEAR = 3
const INNER = SIDE - CLEAR * 2
const ROAD_WIDTH = 3
const zones2d = [
  { id: 'cultivation', x: 0, y: 0, w: 70, h: 40, label: 'Fodder & cultivation', dims: '70 × 40 m' },
  { id: 'campus', x: 0, y: 40, w: 40, h: 40, label: 'Circular campus', dims: '40 × 40 m' },
  { id: 'livestock', x: 70, y: 0, w: 30, h: 50, label: 'Dairy & goats', dims: '30 × 50 m' },
  { id: 'poultry', x: 0, y: 80, w: 50, h: 22, label: 'Poultry system', dims: '50 × 22 m' },
  { id: 'pond', x: 40, y: 40, w: 25, h: 40, label: 'Fish pond', dims: '25 × 40 m' },
  { id: 'villa', x: 65, y: 50, w: 26, h: 25, label: 'Private villa', dims: '26 × 25 m' },
  { id: 'utilities', x: 65, y: 75, w: 25, h: 26, label: 'Utilities', dims: '25 × 26 m' },
] as const

type Rect = { x: number; y: number; w: number; h: number }
const absoluteZones = zones2d.map(z => ({ ...z, x: z.x + CLEAR, y: z.y + CLEAR }))
const roadRects: Rect[] = [
  { x: CLEAR, y: CLEAR, w: ROAD_WIDTH, h: INNER },
  { x: SIDE - CLEAR - ROAD_WIDTH, y: CLEAR, w: ROAD_WIDTH, h: INNER },
  { x: CLEAR + ROAD_WIDTH, y: SIDE - CLEAR - ROAD_WIDTH, w: INNER - ROAD_WIDTH * 2, h: ROAD_WIDTH },
  { x: CLEAR, y: 0, w: ROAD_WIDTH, h: CLEAR },
]
const overlap = (a: Rect, b: Rect) =>
  Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) *
  Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y))
const roadArea = roadRects.reduce((sum, r) => sum + r.w * r.h, 0)
const roadConflicts = roadRects.flatMap((road, ri) =>
  absoluteZones.map(zone => ({ road: ri, zone: zone.label, area: overlap(road, zone) }))
).filter(x => x.area > 0.00001)
const zoneOverlapPairs = absoluteZones.flatMap((a, i) =>
  absoluteZones.slice(i + 1).filter(b => overlap(a, b) > 0.00001).map(b => ({ a: a.label, b: b.label }))
)
const roadBudgetRemaining = 1200 - roadArea
const palette: Record<string, string> = {
  cultivation: '#a9bd82', campus: '#d8cdb5', livestock: '#b6c69d',
  poultry: '#d8c18f', pond: '#78b9c3', villa: '#c9b18f', utilities: '#9eafb0',
}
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
    <svg className="plan2d-svg" viewBox="0 0 800 800" role="img" aria-label="GreenHabitat 3-acre site plan with provisional U-loop access test">
      <defs>
        <pattern id="residual-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="9" height="9" fill="#edf0e7" />
          <line x1="0" y1="0" x2="0" y2="9" stroke="#c5cec0" strokeWidth="2" />
        </pattern>
      </defs>
      <rect x={toX(0)} y={toY(SIDE)} width={720} height={720} fill="#e2e8d9" stroke="#344b39" strokeWidth="3" />
      <rect x={toX(CLEAR)} y={toY(SIDE-CLEAR)} width={720*INNER/SIDE} height={720*INNER/SIDE} fill="url(#residual-hatch)" stroke="#71836e" strokeWidth="1.5" strokeDasharray="6 4" />
      {absoluteZones.map(z => <g key={z.id}>
        <rect x={toX(z.x)} y={toY(z.y+z.h)} width={z.w/SIDE*720} height={z.h/SIDE*720} fill={palette[z.id]} stroke="#405844" strokeWidth="1.8" />
        <text x={toX(z.x+z.w/2)} y={toY(z.y+z.h/2)-5} textAnchor="middle" className="plan2d-label">{z.label}</text>
        <text x={toX(z.x+z.w/2)} y={toY(z.y+z.h/2)+12} textAnchor="middle" className="plan2d-dims">{z.dims}</text>
      </g>)}
      {roadRects.map((r, i) => <rect key={i} x={toX(r.x)} y={toY(r.y+r.h)} width={r.w/SIDE*720} height={r.h/SIDE*720}
        fill={i === 3 ? '#245f75' : '#4d91a6'} fillOpacity={i === 3 ? 0.78 : 0.48} stroke="#245f75" strokeWidth="1.5" />)}
      {roadConflicts.map((c, i) => {
        const z = absoluteZones.find(x => x.label === c.zone)!
        const r = roadRects[c.road]
        const x1 = Math.max(z.x, r.x), y1 = Math.max(z.y, r.y)
        const x2 = Math.min(z.x+z.w, r.x+r.w), y2 = Math.min(z.y+z.h, r.y+r.h)
        return <rect key={i} x={toX(x1)} y={toY(y2)} width={(x2-x1)/SIDE*720} height={(y2-y1)/SIDE*720}
          fill="#c43d3d" fillOpacity=".75" stroke="#8f2020" strokeWidth="1" />
      })}
      <text x={toX(4.5)} y={toY(55)} textAnchor="middle" className="plan2d-dims" transform={`rotate(-90 ${toX(4.5)} ${toY(55)})`}>3 m WEST LANE</text>
      <text x={toX(SIDE-4.5)} y={toY(55)} textAnchor="middle" className="plan2d-dims" transform={`rotate(-90 ${toX(SIDE-4.5)} ${toY(55)})`}>3 m EAST LANE</text>
      <text x={toX(SIDE/2)} y={toY(SIDE-4.5)} textAnchor="middle" className="plan2d-dims">3 m NORTH CONNECTOR</text>
      <text x={toX(4.5)} y={toY(1.5)} textAnchor="middle" className="plan2d-dims">SOUTH GATE</text>
      <text x="400" y="24" textAnchor="middle" className="plan2d-north">N ↑</text>
      <text x="400" y="786" textAnchor="middle" className="plan2d-axis">SOUTH · X AXIS INCREASES EAST →</text>
      <text x="10" y="400" textAnchor="middle" transform="rotate(-90 10 400)" className="plan2d-axis">WEST · Y AXIS INCREASES NORTH ↑</text>
      <text x="400" y="18" textAnchor="middle" className="plan2d-dims">110.184 m</text>
      <text x="765" y="400" transform="rotate(90 765 400)" textAnchor="middle" className="plan2d-dims">110.184 m</text>
      <text x="400" y="58" textAnchor="middle" className="plan2d-clearance">3 m planning clearance</text>
    </svg>
    <div className="plan2d-summary">
      <div><strong>{siteArea.toLocaleString('en-US', {maximumFractionDigits:1})} m²</strong><small>Reference site area</small></div>
      <div><strong>{placedArea.toLocaleString('en-US')} m²</strong><small>Seven zone envelopes</small></div>
      <div><strong>{remainingInterior.toLocaleString('en-US', {maximumFractionDigits:1})} m²</strong><small>Unallocated interior remainder</small></div>
      <div><strong>{boundaryClearanceArea.toLocaleString('en-US', {maximumFractionDigits:1})} m²</strong><small>3 m perimeter clearance band</small></div>
    </div>
    <div className="plan2d-audit">
      <div className="plan2d-audit-head"><strong>Batch 06.1 · U-loop circulation experiment</strong><span>GEOMETRY DIAGNOSTIC · NOT APPROVED</span></div>
      <div className="plan2d-audit-grid">
        <div><b>{roadArea.toFixed(1)} m²</b><small>U-loop + south gate road union (non-overlapping strips)</small></div>
        <div><b>{roadBudgetRemaining.toFixed(1)} m²</b><small>Mobility budget remaining for parking / turning</small></div>
        <div><b>{roadConflicts.length}</b><small>Road / zone collision regions</small></div>
        <div><b>{zoneOverlapPairs.length}</b><small>Zone / zone overlap pairs</small></div>
      </div>
      <div className="plan2d-warning"><strong>U-loop geometry:</strong> The west and east 3 m lanes, north connector and south gate approach form a connected road loop. Their calculated union is {roadArea.toFixed(3)} m². This is within the 1,200 m² mobility allocation, leaving {roadBudgetRemaining.toFixed(3)} m² for parking and turning.</div>
      <div className="plan2d-warning"><strong>Layout status: FAIL.</strong> The red regions show {roadConflicts.length} road/zone collision regions in the old zone arrangement. This proves the U-loop cannot simply be overlaid on the previous rectangles. Zone polygons must be reshaped and repositioned before this road geometry can be accepted.</div>
      <div className="plan2d-warning plan2d-neutral"><strong>Area reconciliation:</strong> The perimeter clearance band is approximately {boundaryClearanceArea.toFixed(1)} m². The interior remainder after the seven zones is approximately {remainingInterior.toFixed(1)} m². The 1,200 m² mobility allocation and approximately 354.3 m² interior landscape reserve remain planning targets; the road loop alone does not complete the mobility design.</div>
      <div className="plan2d-audit-foot">Red overlays identify road conflicts. The current rectangles are retained only as a baseline for comparison. No zone-shape redesign, parking layout, turning geometry, zone-access spur, emergency-access compliance or construction approval is claimed in this experiment.</div>
    </div>
    <div className="plan2d-zone-list">{zones.map(z => <div key={z.id}><span style={{background:palette[z.id] || '#d5d9d0'}}/><b>{z.name}</b><small>{z.area} · {z.dimensions}</small></div>)}</div>
  </div>
}
