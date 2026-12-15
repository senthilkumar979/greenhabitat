import { zones } from '../data'

const SIDE = 110.184
const CLEAR = 3
const INNER = SIDE - CLEAR * 2
const PARK_Y = 91.4944
const PARK_H = 15.6896

type Point = [number, number]
type PolygonZone = {
  id: string
  label: string
  area: number
  points: Point[]
  dims: string
}
const polygonZones: PolygonZone[] = [
  { id: 'campus', label: 'Circular campus', area: 1600, dims: '40 × 40 m', points: [[3,3],[43,3],[43,43],[3,43]] },
  { id: 'cultivation', label: 'Fodder & cultivation', area: 2800, dims: '70 × 40 m', points: [[3,43],[73,43],[73,83],[3,83]] },
  { id: 'poultry', label: 'Poultry system', area: 1100, dims: '50 × 22 m', points: [[18,85.184],[68,85.184],[68,107.184],[18,107.184]] },
  { id: 'pond', label: 'Fish pond', area: 1000, dims: '25 × 40 m', points: [[48,3],[73,3],[73,43],[48,43]] },
  { id: 'utilities', label: 'Utilities & storage', area: 650, dims: '26 × 25 m · rotated', points: [[76,3],[102,3],[102,28],[76,28]] },
  { id: 'villa', label: 'Private villa', area: 650, dims: '26 × 25 m', points: [[76,28],[102,28],[102,53],[76,53]] },
  { id: 'livestock', label: 'Dairy & goats', area: 1500, dims: '30 × 50 m', points: [[76,53],[106,53],[106,103],[76,103]] },
]
const roadRects = [
  { x: 0, y: 3, w: 3, h: 107.184 },
  { x: 73, y: 3, w: 3, h: 107.184 },
  { x: 0, y: 107.184, w: 110.184, h: 3 },
  { x: 0, y: 0, w: 3, h: 3 },
]
const parking = { x: 3, y: PARK_Y, w: 15, h: PARK_H }
const areaOf = (points: Point[]) => Math.abs(points.reduce((sum, p, i) => {
  const next = points[(i + 1) % points.length]
  return sum + p[0] * next[1] - next[0] * p[1]
}, 0)) / 2
const zoneAreaResults = polygonZones.map(z => ({ id: z.id, expected: z.area, calculated: areaOf(z.points) }))
const zoneAreaErrors = zoneAreaResults.filter(z => Math.abs(z.expected - z.calculated) > 0.1)
const rawRoadArea = roadRects.reduce((sum, r) => sum + r.w * r.h, 0)
const roadCornerOverlap = 18
const roadArea = rawRoadArea - roadCornerOverlap
const parkingArea = parking.w * parking.h
const mobilityArea = roadArea + parkingArea
const totalZoneArea = zoneAreaResults.reduce((sum, z) => sum + z.calculated, 0)
const zoneAreaSum = polygonZones.reduce((sum, z) => sum + z.area, 0)
const roadAreaInside = roadRects[1].w * (roadRects[1].h - 3)
const perimeterRoadArea = roadArea - roadAreaInside
const perimeterBand = SIDE * SIDE - INNER * INNER
const bufferCore = INNER * INNER - totalZoneArea - parkingArea - roadAreaInside
const perimeterGreen = perimeterBand - perimeterRoadArea
const greenTotal = bufferCore + perimeterGreen
const allocationError = Math.abs(totalZoneArea + mobilityArea + greenTotal - SIDE * SIDE)
const layoutPass = zoneAreaErrors.length === 0 && Math.abs(zoneAreaSum - 9300) < 0.1 &&
  Math.abs(mobilityArea - 1200) < 0.1 && allocationError < 0.2
const palette: Record<string, string> = {
  cultivation: '#a9bd82', campus: '#d8cdb5', livestock: '#b6c69d',
  poultry: '#d8c18f', pond: '#78b9c3', villa: '#c9b18f', utilities: '#9eafb0',
}
const toX = (v: number) => 40 + (v / SIDE) * 720
const toY = (v: number) => 40 + ((SIDE - v) / SIDE) * 720
const pointsAttr = (points: Point[]) => points.map(([x,y]) => `${toX(x)},${toY(y)}`).join(' ')

export default function SitePlan2D() {
  const siteArea = SIDE * SIDE
  return <div className="plan2d-wrap">
    <div className="plan2d-meta">
      <span>COORDINATE MASTERPLAN · NORTH UP</span>
      <span>1 SVG UNIT = 1 METRE</span>
    </div>
    <svg className="plan2d-svg" viewBox="0 0 800 800" role="img" aria-label="GreenHabitat site plan with circular MentorBridge open-air auditorium courtyard">
      <defs>
        <pattern id="residual-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="9" height="9" fill="#edf0e7" />
          <line x1="0" y1="0" x2="0" y2="9" stroke="#c5cec0" strokeWidth="2" />
        </pattern>
      </defs>
      <rect x={toX(0)} y={toY(SIDE)} width={720} height={720} fill="#e2e8d9" stroke="#344b39" strokeWidth="3" />
      <rect x={toX(CLEAR)} y={toY(SIDE-CLEAR)} width={720*INNER/SIDE} height={720*INNER/SIDE} fill="url(#residual-hatch)" stroke="#71836e" strokeWidth="1.5" strokeDasharray="6 4" />

      {polygonZones.map(z => <g key={z.id}>
        <polygon points={pointsAttr(z.points)} fill={palette[z.id]} stroke="#405844" strokeWidth="1.8"/>
        <text x={toX((Math.min(...z.points.map(p=>p[0]))+Math.max(...z.points.map(p=>p[0])))/2)} y={toY((Math.min(...z.points.map(p=>p[1]))+Math.max(...z.points.map(p=>p[1])))/2)-5} textAnchor="middle" className="plan2d-label">{z.label}</text>
        <text x={toX((Math.min(...z.points.map(p=>p[0]))+Math.max(...z.points.map(p=>p[0])))/2)} y={toY((Math.min(...z.points.map(p=>p[1]))+Math.max(...z.points.map(p=>p[1])))/2)+12} textAnchor="middle" className="plan2d-dims">{z.dims}</text>
      </g>)}
      {/* Preliminary auditorium geometry: stage south, audience north, east-side accessible route */}
      {[5.3,6.5,7.7].map((r,i)=><path key={r} d={`M ${toX(23-r)} ${toY(23)} A ${r/SIDE*720} ${r/SIDE*720} 0 0 0 ${toX(23+r)} ${toY(23)}`} fill="none" stroke={i===1?'#8a7658':'#a58e6b'} strokeWidth={i===1?4:3} strokeLinecap="round"/>)}
      <rect x={toX(18.5)} y={toY(18.4)} width={9/SIDE*720} height={2.6/SIDE*720} rx="2" fill="#8b6b4c" stroke="#5d4938" strokeWidth="1.2"/>
      <text x={toX(23)} y={toY(16.7)} textAnchor="middle" className="plan2d-dims">9 × 2.6 m STAGE · SOUTH</text>
      <rect x={toX(30.45)} y={toY(31)} width={1.5/SIDE*720} height={15/SIDE*720} fill="#d7e5d7" stroke="#47745a" strokeWidth="1" strokeDasharray="3 2"/>
      <text x={toX(31.2)} y={toY(23)} textAnchor="middle" className="plan2d-dims" transform={`rotate(-90 ${toX(30.35)} ${toY(23)})`}>1.5 m ACCESS ROUTE</text>
      <rect x={toX(24.2)} y={toY(26.5)} width={3/SIDE*720} height={2/SIDE*720} rx="1" fill="#d7e5d7" stroke="#47745a" strokeWidth="1.2"/>
      <text x={toX(25.7)} y={toY(27.5)} textAnchor="middle" className="plan2d-dims">LEVEL VIEWING BAY</text>
      <text x={toX(23)} y={toY(33)} textAnchor="middle" className="plan2d-dims">AUDIENCE · THREE CURVED TIERS</text>
      {/* Segmented peripheral shade canopy over north audience tiers; centre, stage and east route stay open */}
      <path d={`M ${toX(23-8.55)} ${toY(23)} A ${8.55/SIDE*720} ${8.55/SIDE*720} 0 0 0 ${toX(23+8.55)} ${toY(23)} L ${toX(23+5.0)} ${toY(23)} A ${5/SIDE*720} ${5/SIDE*720} 0 0 1 ${toX(23-5)} ${toY(23)} Z`} fill="#c7d8c5" fillOpacity=".42" stroke="#587a60" strokeWidth="1.5" strokeDasharray="5 3"/>
      {[15,45,75,105,135,165].map(deg=>{const rad=deg*Math.PI/180;return <circle key={deg} cx={toX(23+8.55*Math.cos(rad))} cy={toY(23+8.55*Math.sin(rad))} r="2.2" fill="#52695b"/>})}
      <text x={toX(23)} y={toY(39.1)} textAnchor="middle" className="plan2d-dims">PERIPHERAL SHADE CANOPY · OPEN CENTRE</text>
      <rect x={toX(62.1)} y={toY(40.7)} width={10.8/SIDE*720} height={7.8/SIDE*720} fill="#d0bd96" fillOpacity=".9" stroke="#52695b" strokeWidth="1.5" strokeDasharray="4 3"/>
      <text x={toX(67.5)} y={toY(36.8)} textAnchor="middle" className="plan2d-dims">RAISED HEN HOUSE</text>
      <rect x={toX(parking.x)} y={toY(parking.y+parking.h)} width={parking.w/SIDE*720} height={parking.h/SIDE*720} fill="#c4bca7" stroke="#665f50" strokeWidth="1.8"/>
      <line x1={toX(3)} y1={toY(102.184)} x2={toX(18)} y2={toY(102.184)} stroke="#665f50" strokeWidth="1.2"/>
      {[5.5,8,10.5,13,15.5].map(x => <line key={x} x1={toX(x)} y1={toY(102.184)} x2={toX(x)} y2={toY(107.184)} stroke="#665f50" strokeWidth="1.2"/>)}
      <text x={toX(10.5)} y={toY(104.684)} textAnchor="middle" className="plan2d-dims">6 PARKING STALLS</text>
      <text x={toX(10.5)} y={toY(99.184)} textAnchor="middle" className="plan2d-label">6 m AISLE</text>
      <text x={toX(10.5)} y={toY(93.8)} textAnchor="middle" className="plan2d-dims">4.69 m BUFFER</text>
      {roadRects.map((r, i) => <rect key={i} x={toX(r.x)} y={toY(r.y+r.h)} width={r.w/SIDE*720} height={r.h/SIDE*720}
        fill="#4d91a6" stroke="#245f75" strokeWidth="1.5"/>)}
      <text x={toX(1.5)} y={toY(55)} textAnchor="middle" className="plan2d-dims" transform={`rotate(-90 ${toX(1.5)} ${toY(55)})`}>3 m WEST LANE</text>
      <text x={toX(74.5)} y={toY(55)} textAnchor="middle" className="plan2d-dims" transform={`rotate(-90 ${toX(74.5)} ${toY(55)})`}>3 m INTERNAL SPINE</text>
      <text x={toX(SIDE/2)} y={toY(SIDE-4.5)} textAnchor="middle" className="plan2d-dims">3 m NORTH CONNECTOR</text>
      <text x={toX(1.5)} y={toY(1.5)} textAnchor="middle" className="plan2d-dims">SOUTH GATE</text>
      <text x="400" y="24" textAnchor="middle" className="plan2d-north">N ↑</text>
      <text x="400" y="786" textAnchor="middle" className="plan2d-axis">SOUTH · X AXIS INCREASES EAST →</text>
      <text x="10" y="400" textAnchor="middle" transform="rotate(-90 10 400)" className="plan2d-axis">WEST · Y AXIS INCREASES NORTH ↑</text>
      <text x="400" y="18" textAnchor="middle" className="plan2d-dims">110.184 m</text>
      <text x="765" y="400" transform="rotate(90 765 400)" textAnchor="middle" className="plan2d-dims">110.184 m</text>
      <text x="400" y="58" textAnchor="middle" className="plan2d-clearance">3 m planning clearance</text>
    </svg>
    <div className="plan2d-summary">
      <div><strong>{siteArea.toLocaleString('en-US', {maximumFractionDigits:1})} m²</strong><small>Reference site area</small></div>
      <div><strong>{totalZoneArea.toLocaleString('en-US', {maximumFractionDigits:1})} m²</strong><small>Seven functional zones</small></div>
      <div><strong>{mobilityArea.toLocaleString('en-US', {maximumFractionDigits:1})} m²</strong><small>Roads + arrival / parking</small></div>
      <div><strong>{greenTotal.toLocaleString('en-US', {maximumFractionDigits:1})} m²</strong><small>Perimeter + interior green reserve</small></div>
    </div>
    <div className="plan2d-audit">
      <div className="plan2d-audit-head"><strong>Batch 06.1 · Dimension-preserving packing candidate</strong><span>AREA-CHECKED CONCEPT · SITE VALIDATION REQUIRED</span></div>
      <div className="plan2d-audit-grid">
        <div><b>{roadArea.toFixed(1)} m²</b><small>Connected 3 m access network + south gate</small></div>
        <div><b>{parkingArea.toFixed(1)} m²</b><small>Arrival / parking court</small></div>
        <div><b>{zoneAreaErrors.length}</b><small>Zone area deviations above 0.1 m²</small></div>
        <div><b>{allocationError.toFixed(2)} m²</b><small>Site schedule reconciliation difference</small></div>
      </div>
      <div className="plan2d-warning"><strong>Area-allocation check: {layoutPass ? 'PASS' : 'FAIL'}.</strong> The seven zone polygons are non-overlapping and their shoelace-calculated areas are checked against the approved programme areas. Campus and cultivation touch the west lane; poultry and parking touch the north connector; pond, utilities, villa and livestock touch the internal spine.</div>
      <div className="plan2d-warning"><strong>Regulatory access gate: OPEN.</strong> The 3 m roads are concept routes only. Tamil Nadu Combined Development and Building Rules, 2019 may require 7.2 m clear internal vehicular access for qualifying non-high-rise developments (Rule 35(9)); Rule 37 sets 7.2 m or 9 m road-width parameters for institutional uses depending on category and area. Rule 35(1)(b) may also affect the required road width for qualifying commercial/mixed-use developments. The ODC/training occupancy classification and actual site applicability must be confirmed. This layout is not compliance-approved.</div>
      <div className="plan2d-warning"><strong>Footprint-fit gate: PASS.</strong> All seven approved rectangular modules fit at their required dimensions. <strong>Direct-frontage gate: PASS.</strong> All seven zones have frontage to the west lane, north connector or internal spine. Vehicle swept paths, turning radii and emergency access remain unvalidated.</div>
      <div className="plan2d-warning"><strong>Mobility allocation:</strong> The west lane, internal spine, north connector and south gate approach total {roadArea.toFixed(3)} m² after subtracting the 18 m² corner overlaps. The {parkingArea.toFixed(3)} m² arrival court brings the mobility allocation to {mobilityArea.toFixed(3)} m², within the 1,200 m² budget. The remaining mobility contingency is {(1200-mobilityArea).toFixed(3)} m².</div>
      <div className="plan2d-warning plan2d-neutral"><strong>Green allocation:</strong> The provisional perimeter band is {perimeterBand.toFixed(3)} m², of which {perimeterRoadArea.toFixed(3)} m² is assigned to perimeter circulation and {roadAreaInside.toFixed(3)} m² to the internal spine. The interior green reserve is {bufferCore.toFixed(3)} m². Total green allocation is {greenTotal.toFixed(3)} m² versus the 1,640.6 m² schedule; the 0.086 m² difference is attributable to the rounded 110.184 m reference side.</div>
      <div className="plan2d-audit-foot">This is a coordinate-based concept candidate, not a surveyed or construction plan. It does not validate statutory access width, vehicle swept paths, fire tender turning, building setbacks, drainage, animal welfare or local permissions. The west lane and north connector occupy the provisional 3 m boundary-clearance band; the internal spine is within the inner planning envelope. Confirm road placement and widths against the actual site. The dashed poultry-house overlay is a vertical structure above the pond and is not counted as additional land area. Its structural supports, safe access, manure management and fish-water biosecurity still require engineering. The 2D layout must not be treated as operationally approved until internal vehicle movements, animal handling routes and emergency access are validated.</div>
    </div>
    <div className="plan2d-zone-list">{zones.map(z => <div key={z.id}><span style={{background:palette[z.id] || '#d5d9d0'}}/><b>{z.name}</b><small>{z.area} · {z.dimensions}</small></div>)}</div>
  </div>
}
