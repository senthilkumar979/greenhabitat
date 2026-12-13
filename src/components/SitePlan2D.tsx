import { zones } from '../data'

const SIDE = 110.184
const CLEAR = 3
const INNER = SIDE - CLEAR * 2
const ORIGIN = -SIDE / 2
const zones2d = [
  { id: 'cultivation', x: 0, y: 0, w: 70, h: 40, label: 'Fodder & cultivation', dims: '70 × 40 m' },
  { id: 'campus', x: 0, y: 40, w: 40, h: 40, label: 'Circular campus', dims: '40 × 40 m' },
  { id: 'livestock', x: 70, y: 0, w: 30, h: 50, label: 'Dairy & goats', dims: '30 × 50 m' },
  { id: 'poultry', x: 0, y: 80, w: 50, h: 22, label: 'Poultry system', dims: '50 × 22 m' },
  { id: 'pond', x: 40, y: 40, w: 25, h: 40, label: 'Fish pond', dims: '25 × 40 m' },
  { id: 'villa', x: 65, y: 50, w: 26, h: 25, label: 'Private villa', dims: '26 × 25 m' },
  { id: 'utilities', x: 65, y: 75, w: 25, h: 26, label: 'Utilities', dims: '25 × 26 m' },
] as const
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
    <svg className="plan2d-svg" viewBox="0 0 800 800" role="img" aria-label="Dimensioned three-acre GreenHabitat reference site plan">
      <defs>
        <pattern id="residual-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="9" height="9" fill="#edf0e7" />
          <line x1="0" y1="0" x2="0" y2="9" stroke="#c5cec0" strokeWidth="2" />
        </pattern>
      </defs>
      <rect x={toX(0)} y={toY(SIDE)} width={720} height={720} fill="#e2e8d9" stroke="#344b39" strokeWidth="3" />
      <rect x={toX(CLEAR)} y={toY(SIDE-CLEAR)} width={720*INNER/SIDE} height={720*INNER/SIDE} fill="url(#residual-hatch)" stroke="#71836e" strokeWidth="1.5" strokeDasharray="6 4" />
      {zones2d.map(z => <g key={z.id}>
        <rect x={toX(CLEAR+z.x)} y={toY(CLEAR+z.y+z.h)} width={z.w/SIDE*720} height={z.h/SIDE*720} fill={palette[z.id]} stroke="#405844" strokeWidth="1.8" />
        <text x={toX(CLEAR+z.x+z.w/2)} y={toY(CLEAR+z.y+z.h/2)-5} textAnchor="middle" className="plan2d-label">{z.label}</text>
        <text x={toX(CLEAR+z.x+z.w/2)} y={toY(CLEAR+z.y+z.h/2)+12} textAnchor="middle" className="plan2d-dims">{z.dims}</text>
      </g>)}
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
    <div className="plan2d-warning"><strong>Geometry validation status: partial.</strong> The seven rectangular envelopes are inside the 3 m clearance line and do not overlap. The remaining interior is not yet a validated 1,200 m² connected road network plus a separately polygonised landscape reserve. Do not interpret the hatched remainder as approved road or buffer geometry. The original 1,640.6 m² buffer allocation includes the perimeter clearance allowance; it must not be double-counted.</div>
    <div className="plan2d-zone-list">{zones.map(z => <div key={z.id}><span style={{background:palette[z.id] || '#d5d9d0'}}/><b>{z.name}</b><small>{z.area} · {z.dimensions}</small></div>)}</div>
  </div>
}
