import { zones } from '../data'
import { SITE_GEOMETRY, auditSiteGeometry } from '../domain/site/site.geometry'
import { CIRCULATION_CANDIDATE, auditCirculation } from '../domain/site/site.circulation'

const SIDE = SITE_GEOMETRY.sideM
const CLEAR = SITE_GEOMETRY.clearanceM
const INNER = SITE_GEOMETRY.interiorSideM
const geometryAudit = auditSiteGeometry()
const circulationAudit = auditCirculation()
const zones2d = SITE_GEOMETRY.zones.map(z => ({
  id: z.id, x: z.x, y: z.y, w: z.width, h: z.depth,
  label: z.label, dims: `${z.width} × ${z.depth} m`,
}))
// Batch 06: test a 3 m eastern access spine inside the provisional clearance envelope.
// This is a corridor candidate only; it does not claim that every zone is connected.
const candidateRoad = CIRCULATION_CANDIDATE.roads[0]
const ROAD_WIDTH = candidateRoad.width
const SPINE_X = CLEAR + candidateRoad.x
const GATE_X = CLEAR + CIRCULATION_CANDIDATE.gate.centreXM
const spine = { x: SPINE_X, y: CLEAR + candidateRoad.y, w: candidateRoad.width, h: candidateRoad.depth }
const absoluteZones = zones2d.map(z => ({...z, x: z.x + CLEAR, y: z.y + CLEAR}))
const intersectionArea = (a: {x:number;y:number;w:number;h:number}, b: {x:number;y:number;w:number;h:number}) =>
  Math.max(0, Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x)) *
  Math.max(0, Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y))
const spineConflicts = absoluteZones
  .map(z => ({name:z.label, overlapM2:intersectionArea(spine,z)}))
  .filter(c => c.overlapM2 > 0.00001)
const spinePass = spineConflicts.length === 0 && spine.x >= CLEAR && spine.x+spine.w <= SIDE-CLEAR
const livestockEastEdge = absoluteZones.find(z => z.id === 'livestock')?.x ?? 0
const spineToLivestockGap = spine.x - (livestockEastEdge + (absoluteZones.find(z => z.id === 'livestock')?.w ?? 0))
const spineArea = spine.w * spine.h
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
      {/* Blue strip is the tested 3 m east-side spine; branches are not yet designed. */}
      <rect x={toX(spine.x)} y={toY(spine.y+spine.h)}
        width={spine.w/SIDE*720} height={spine.h/SIDE*720}
        fill="#4d91a6" fillOpacity=".42" stroke="#245f75" strokeWidth="2" />
      <line x1={toX(GATE_X)} x2={toX(GATE_X)} y1={toY(0)} y2={toY(CLEAR)}
        stroke="#245f75" strokeWidth="5" />
      <text x={toX(GATE_X)-8} y={toY(0)-7} textAnchor="end" className="plan2d-dims">SOUTH GATE · TEST POSITION</text>
      <text x={toX(spine.x+1.5)} y={toY(56)} textAnchor="middle" className="plan2d-dims" transform={`rotate(-90 ${toX(spine.x+1.5)} ${toY(56)})`}>3 m ACCESS SPINE</text>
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
      <div className="plan2d-audit-head"><strong>Batch 07 · shared geometry + access-spine diagnostic</strong><span>PARTIAL GEOMETRY CHECK · NOT CONSTRUCTION DESIGN</span></div>
      <div className="plan2d-warning"><strong>Canonical geometry audit: {geometryAudit.zonesDoNotOverlap && geometryAudit.allZonesInsideEnvelope ? 'PASS' : 'FAIL'}.</strong> {SITE_GEOMETRY.zones.length} zone envelopes are sourced from the shared geometry model used by the 2D and 3D views. Pairwise overlap findings: {geometryAudit.overlaps.length}; out-of-bounds zones: {geometryAudit.outOfBounds.length}. This verifies rectangle geometry only, not operational access.</div>
      <div className="plan2d-audit-grid">
        <div><b>{spineArea.toFixed(1)} m²</b><small>3 m east-side spine area</small></div>
        <div><b>{(1200-spineArea).toFixed(1)} m²</b><small>Mobility budget remaining</small></div>
        <div><b>{spine.h.toFixed(3)} m</b><small>Tested spine length</small></div>
        <div><b>{spineConflicts.length}</b><small>Spine / zone intersections</small>
        <b>{circulationAudit.connectedZoneCount}/{circulationAudit.totalZoneCount}</b><small>Zones with gate-connected access</small></div>
      </div>
      <div className="plan2d-warning"><strong>East-side spine collision test: {spinePass ? 'PASS' : 'FAIL'}.</strong> The 3 m strip runs from Y={CLEAR} m to Y={(SIDE-CLEAR).toFixed(3)} m at X={SPINE_X.toFixed(3)}–{(SPINE_X+ROAD_WIDTH).toFixed(3)} m. It intersects {spineConflicts.length} zone footprints. Only {circulationAudit.connectedZoneCount} of {circulationAudit.totalZoneCount} zones have a road connection that is traceable back to the gate. Livestock is {spineToLivestockGap.toFixed(3)} m away from the spine and requires a branch. This is not a complete access network. South gate centre is provisionally X={GATE_X.toFixed(3)} m.</div>
      <div className="plan2d-warning"><strong>Previous layout access audit:</strong> The current zone arrangement leaves a 1 m north-side pinch point and a 2.184 m top strip between the interior zone envelopes and the clearance line. The 50 m² gap between pond and livestock is a separate pocket. These residual spaces do not yet form a verified, continuous, adequately wide route to every zone. A 4 m corridor-width test would fail for the west-side zones without repositioning or reshaping allocations.</div>
      <div className="plan2d-warning plan2d-neutral"><strong>Area reconciliation:</strong> The 3 m perimeter band is approximately 1,286.2 m². The interior remainder after the seven zones is approximately 1,554.3 m². After reserving 1,200 m² for mobility, approximately 354.3 m² remains for interior landscape. Together these are approximately 1,640.5 m², within 0.1 m² of the 1,640.6 m² schedule because the reference side is rounded to 3 decimals.</div>
      <div className="plan2d-audit-foot">The blue strip is a measured 3 m access-spine candidate, not a complete road network. It has no zone branches, parking bays or turning head. No zone currently has a verified gate-connected road entrance. The road graph audit starts at the south gate, checks road-to-road continuity, then checks usable boundary contact with each zone. This candidate fails that test. Do not treat this as a completed circulation plan.</div>
    </div>
    <div className="plan2d-zone-list">{zones.map(z => <div key={z.id}><span style={{background:palette[z.id] || '#d5d9d0'}}/><b>{z.name}</b><small>{z.area} · {z.dimensions}</small></div>)}</div>
  </div>
}
