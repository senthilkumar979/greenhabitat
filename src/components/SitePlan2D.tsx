import { zones } from '../data'

const SIDE = 110.184
const CLEAR = 3
const INNER = SIDE - CLEAR * 2
const ROAD = 3
const CORE_X1 = SIDE - CLEAR - ROAD
const CORE_Y0 = CLEAR
const CORE_Y1 = SIDE - CLEAR - ROAD
const CORE_H = CORE_Y1 - CORE_Y0
const MID_X0 = 53.592
const MID_X1 = 56.592
const RIGHT_X0 = MID_X1
const RIGHT_W = CORE_X1 - RIGHT_X0
const PARK_Y1 = 21.0896
const UTIL_Y1 = 22.94354442808051
const POULTRY_Y1 = 45.4726
const CULT_EXT_Y1 = 47.4206
const RIGHT_Y = [
  3,
  34.517902168431675,
  55.52983694738612,
  89.14893259371324,
  102.80669020003363,
] as const

type Point = [number, number]
type PolygonZone = {
  id: string
  label: string
  area: number
  points: Point[]
  dims: string
}
const polygonZones: PolygonZone[] = [
  { id: 'cultivation', label: 'Fodder & cultivation', area: 2800, dims: '2,800 m² · irregular', points: [[6,45.4726],[56.592,45.4726],[56.592,CULT_EXT_Y1],[53.592,CULT_EXT_Y1],[53.592,104.184],[6,104.184]] },
  { id: 'poultry', label: 'Poultry system', area: 1100, dims: '1,100 m² · L-shaped', points: [[6,21.0896],[21,21.0896],[21,UTIL_Y1],[53.592,UTIL_Y1],[53.592,POULTRY_Y1],[6,POULTRY_Y1]] },
  { id: 'utilities', label: 'Utilities & storage', area: 650, dims: '650 m²', points: [[21,3],[53.592,3],[53.592,UTIL_Y1],[21,UTIL_Y1]] },
  { id: 'livestock', label: 'Dairy & goats', area: 1500, dims: '1,500 m²', points: [[RIGHT_X0,RIGHT_Y[0]],[CORE_X1,RIGHT_Y[0]],[CORE_X1,RIGHT_Y[1]],[RIGHT_X0,RIGHT_Y[1]]] },
  { id: 'pond', label: 'Fish pond', area: 1000, dims: '1,000 m²', points: [[RIGHT_X0,RIGHT_Y[1]],[CORE_X1,RIGHT_Y[1]],[CORE_X1,RIGHT_Y[2]],[RIGHT_X0,RIGHT_Y[2]]] },
  { id: 'campus', label: 'Circular campus', area: 1600, dims: '1,600 m²', points: [[RIGHT_X0,RIGHT_Y[2]],[CORE_X1,RIGHT_Y[2]],[CORE_X1,RIGHT_Y[3]],[RIGHT_X0,RIGHT_Y[3]]] },
  { id: 'villa', label: 'Private villa', area: 650, dims: '650 m² · private access', points: [[RIGHT_X0,RIGHT_Y[3]],[CORE_X1,RIGHT_Y[3]],[CORE_X1,RIGHT_Y[4]],[RIGHT_X0,RIGHT_Y[4]]] },
]
const roadRects = [
  { x: 3, y: 3, w: 3, h: INNER },
  { x: SIDE - CLEAR - ROAD, y: 3, w: 3, h: INNER },
  { x: 6, y: SIDE - CLEAR - ROAD, w: INNER - ROAD * 2, h: 3 },
  { x: 3, y: 0, w: 3, h: 3 },
]
const parking = { x: 6, y: 3, w: 15, h: PARK_Y1 - 3 }
const areaOf = (points: Point[]) => Math.abs(points.reduce((sum, p, i) => {
  const next = points[(i + 1) % points.length]
  return sum + p[0] * next[1] - next[0] * p[1]
}, 0)) / 2
const zoneAreaResults = polygonZones.map(z => ({ id: z.id, expected: z.area, calculated: areaOf(z.points) }))
const zoneAreaErrors = zoneAreaResults.filter(z => Math.abs(z.expected - z.calculated) > 0.1)
const roadArea = roadRects.reduce((sum, r) => sum + r.w * r.h, 0)
const parkingArea = parking.w * parking.h
const mobilityArea = roadArea + parkingArea
const totalZoneArea = zoneAreaResults.reduce((sum, z) => sum + z.calculated, 0)
const zoneAreaSum = polygonZones.reduce((sum, z) => sum + z.area, 0)
const roadAreaInside = roadRects.slice(0, 3).reduce((sum, r) => sum + r.w * r.h, 0)
const bufferCore = INNER * INNER - totalZoneArea - roadAreaInside - parkingArea
const perimeterBand = SIDE * SIDE - INNER * INNER
const perimeterGreen = perimeterBand - roadRects[3].w * roadRects[3].h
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
    <svg className="plan2d-svg" viewBox="0 0 800 800" role="img" aria-label="GreenHabitat irregular zone layout with connected U-loop road network">
      <defs>
        <pattern id="residual-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="9" height="9" fill="#edf0e7" />
          <line x1="0" y1="0" x2="0" y2="9" stroke="#c5cec0" strokeWidth="2" />
        </pattern>
      </defs>
      <rect x={toX(0)} y={toY(SIDE)} width={720} height={720} fill="#e2e8d9" stroke="#344b39" strokeWidth="3" />
      <rect x={toX(CLEAR)} y={toY(SIDE-CLEAR)} width={720*INNER/SIDE} height={720*INNER/SIDE} fill="url(#residual-hatch)" stroke="#71836e" strokeWidth="1.5" strokeDasharray="6 4" />
      <rect x={toX(MID_X0)} y={toY(CORE_Y1)} width={(MID_X1-MID_X0)/SIDE*720} height={CORE_H/SIDE*720} fill="#b9cba9" stroke="#708c6a" strokeWidth="1.2"/>
      <rect x={toX(MID_X0)} y={toY(POULTRY_Y1)} width={(MID_X1-MID_X0)/SIDE*720} height={(CULT_EXT_Y1-POULTRY_Y1)/SIDE*720} fill="#a9bd82" stroke="#405844" strokeWidth="1.2"/>
      <rect x={toX(RIGHT_X0)} y={toY(CORE_Y1)} width={RIGHT_W/SIDE*720} height={(CORE_Y1-RIGHT_Y[4])/SIDE*720} fill="#b9cba9" stroke="#708c6a" strokeWidth="1.2"/>
      {polygonZones.map(z => <g key={z.id}>
        <polygon points={pointsAttr(z.points)} fill={palette[z.id]} stroke="#405844" strokeWidth="1.8"/>
        <text x={toX((Math.min(...z.points.map(p=>p[0]))+Math.max(...z.points.map(p=>p[0])))/2)} y={toY((Math.min(...z.points.map(p=>p[1]))+Math.max(...z.points.map(p=>p[1])))/2)-5} textAnchor="middle" className="plan2d-label">{z.label}</text>
        <text x={toX((Math.min(...z.points.map(p=>p[0]))+Math.max(...z.points.map(p=>p[0])))/2)} y={toY((Math.min(...z.points.map(p=>p[1]))+Math.max(...z.points.map(p=>p[1])))/2)+12} textAnchor="middle" className="plan2d-dims">{z.dims}</text>
      </g>)}
      <rect x={toX(parking.x)} y={toY(parking.y+parking.h)} width={parking.w/SIDE*720} height={parking.h/SIDE*720} fill="#c4bca7" stroke="#665f50" strokeWidth="1.8"/>
      <text x={toX(parking.x+parking.w/2)} y={toY(parking.y+parking.h/2)-5} textAnchor="middle" className="plan2d-label">ARRIVAL</text>
      <text x={toX(parking.x+parking.w/2)} y={toY(parking.y+parking.h/2)+12} textAnchor="middle" className="plan2d-dims">15 × 18.09 m</text>
      {roadRects.map((r, i) => <rect key={i} x={toX(r.x)} y={toY(r.y+r.h)} width={r.w/SIDE*720} height={r.h/SIDE*720}
        fill="#4d91a6" fillOpacity=".56" stroke="#245f75" strokeWidth="1.5"/>)}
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
      <div><strong>{totalZoneArea.toLocaleString('en-US', {maximumFractionDigits:1})} m²</strong><small>Seven functional zones</small></div>
      <div><strong>{mobilityArea.toLocaleString('en-US', {maximumFractionDigits:1})} m²</strong><small>Roads + arrival / parking</small></div>
      <div><strong>{greenTotal.toLocaleString('en-US', {maximumFractionDigits:1})} m²</strong><small>Perimeter + interior green reserve</small></div>
    </div>
    <div className="plan2d-audit">
      <div className="plan2d-audit-head"><strong>Batch 06.1 · Irregular-zone U-loop candidate</strong><span>AREA-CHECKED CONCEPT · SITE VALIDATION REQUIRED</span></div>
      <div className="plan2d-audit-grid">
        <div><b>{roadArea.toFixed(1)} m²</b><small>Connected 3 m U-loop + south gate</small></div>
        <div><b>{parkingArea.toFixed(1)} m²</b><small>Arrival / parking court</small></div>
        <div><b>{zoneAreaErrors.length}</b><small>Zone area deviations above 0.1 m²</small></div>
        <div><b>{allocationError.toFixed(2)} m²</b><small>Site schedule reconciliation difference</small></div>
      </div>
      <div className="plan2d-warning"><strong>Area-allocation check: {layoutPass ? 'PASS' : 'FAIL'}.</strong> The seven zone polygons are connected and non-overlapping by construction. Their shoelace-calculated areas are checked against the approved programme areas. Each operational zone has frontage to the perimeter loop or the connected arrival court. This is an area-and-access candidate, not yet a functional masterplan.</div>
      <div className="plan2d-warning"><strong>Functional-fit gate: NOT PASSED.</strong> The current campus envelope is 47.592 × 33.619 m, so it cannot contain the required 40 × 40 m campus zone/building allowance. The pond envelope is 47.592 × 21.012 m and does not preserve the original 25 × 40 m pond module. The villa envelope is 47.592 × 13.658 m and does not preserve the 26 × 25 m villa module. The area budget works, but these functional envelopes must be reshaped and repacked before the layout can be accepted.</div>\n      <div className="plan2d-warning"><strong>Mobility allocation:</strong> The west and east lanes, north connector and south gate approach total {roadArea.toFixed(3)} m². The {parkingArea.toFixed(3)} m² arrival court brings the mobility allocation to {mobilityArea.toFixed(3)} m², within the 1,200 m² budget. The remaining mobility contingency is {(1200-mobilityArea).toFixed(3)} m².</div>
      <div className="plan2d-warning plan2d-neutral"><strong>Green allocation:</strong> The provisional perimeter band is {perimeterBand.toFixed(3)} m², of which 9 m² is assigned to the south gate approach. The interior green reserve is {bufferCore.toFixed(3)} m². Total green allocation is {greenTotal.toFixed(3)} m² versus the 1,640.6 m² schedule; the difference is attributable to the rounded 110.184 m reference side and small coordinate rounding.</div>
      <div className="plan2d-audit-foot">This is a coordinate-based concept candidate, not a surveyed or construction plan. It does not validate statutory access width, vehicle swept paths, fire tender turning, building setbacks, drainage, animal welfare or local permissions. The 3 m central green separation is a landscape strip, not a road. The poultry and pond zones are adjacent only across the landscape strip; the earlier elevated poultry-over-pond concept still requires a separate structural and vertical-layout decision. The 2D layout must not be treated as functionally approved until the campus, pond, villa and livestock sub-footprints fit inside their zones.</div>
    </div>
    <div className="plan2d-zone-list">{zones.map(z => <div key={z.id}><span style={{background:palette[z.id] || '#d5d9d0'}}/><b>{z.name}</b><small>{z.area} · {z.dimensions}</small></div>)}</div>
  </div>
}
