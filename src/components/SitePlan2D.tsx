import { ZONE_PLAN_COLORS as palette } from '../constants/zoneTheme'
import { zones } from '../data'
import { SITE_GEOMETRY } from '../domain/site/site.geometry'
import { CIRCULATION_CANDIDATE } from '../domain/site/site.circulation'
import { getOperationalBuffers, getOperationalSubzones } from '../domain/site/site.operations'
import { useSiteReadiness } from '../hooks/useSiteReadiness'
import { PlanAuditPanels, PlanAuditTabBar } from './PlanAuditPanels'

const SIDE = SITE_GEOMETRY.sideM
const CLEAR = SITE_GEOMETRY.clearanceM
const INNER = SITE_GEOMETRY.interiorSideM
const fmt = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(1))
const zones2d = SITE_GEOMETRY.zones.map(z => ({
  id: z.id, x: z.x, y: z.y, w: z.width, h: z.depth,
  label: z.label, dims: `${fmt(z.width)} × ${fmt(z.depth)} m`,
}))
const toX = (v: number) => 48 + (v / SIDE) * 704
const toY = (v: number) => 48 + ((SIDE - v) / SIDE) * 704
const area = (n: number) => n.toLocaleString('en-IN', { maximumFractionDigits: 0 })

export default function SitePlan2D() {
  const { activeTab, setActiveTab, readiness } = useSiteReadiness()
  const { geometryAudit, circulationAudit } = readiness
  const placedArea = geometryAudit.placedAreaM2
  const siteArea = SIDE * SIDE
  const mobilityArea = circulationAudit.mobilityAreaM2
  const remainingInterior = INNER * INNER - placedArea - mobilityArea
  const road = CIRCULATION_CANDIDATE.roads[0]
  const parking = CIRCULATION_CANDIDATE.parking[0]
  const turning = CIRCULATION_CANDIDATE.turningAreas[0]
  const gateX = CLEAR + CIRCULATION_CANDIDATE.gate.centreXM
  const geometryPass = geometryAudit.zonesDoNotOverlap && geometryAudit.allZonesInsideEnvelope
  const circulationPass = circulationAudit.completeZoneAccess &&
    circulationAudit.mobilityConnectedToGate &&
    circulationAudit.allMobilityInsideEnvelope &&
    circulationAudit.withinMobilityBudget &&
    circulationAudit.widthMeetsScreeningTarget

  return <div className="plan2d-wrap">
    <div className="plan2d-board">
      <header className="plan2d-toolbar">
        <div><strong>Site plan</strong><span>3-acre · Dindigul · north up</span></div>
        <div className="plan2d-north-badge" aria-hidden>N</div>
      </header>

      <svg className="plan2d-svg" viewBox="0 0 800 800" role="img" aria-label="GreenHabitat three-acre site plan">
        <defs>
          <pattern id="residual-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <rect width="10" height="10" fill="#e8ece6"/>
            <line x1="0" y1="0" x2="0" y2="10" stroke="#c5cec4" strokeWidth="1.5"/>
          </pattern>
          <filter id="plan-soft" x="-2%" y="-2%" width="104%" height="104%">
            <feDropShadow dx="0" dy="1" stdDeviation="1.2" floodColor="#1a2a20" floodOpacity=".12"/>
          </filter>
        </defs>
        <rect x={toX(0)} y={toY(SIDE)} width={704} height={704} rx="6" fill="#dfe6df" stroke="#2a3a32" strokeWidth="2.5"/>
        <rect x={toX(CLEAR)} y={toY(SIDE - CLEAR)} width={704 * INNER / SIDE} height={704 * INNER / SIDE}
          fill="url(#residual-hatch)" stroke="#6a7a6e" strokeWidth="1.25" strokeDasharray="5 4"/>

        {zones2d.map(z => <g key={z.id} filter="url(#plan-soft)">
          <rect x={toX(CLEAR + z.x)} y={toY(CLEAR + z.y + z.h)} width={z.w / SIDE * 704} height={z.h / SIDE * 704}
            rx="3" fill={palette[z.id]} stroke="#3a4a42" strokeWidth="1.4"/>
          <text x={toX(CLEAR + z.x + z.w / 2)} y={toY(CLEAR + z.y + z.h / 2) - 4} textAnchor="middle" className="plan2d-label">{z.label}</text>
          <text x={toX(CLEAR + z.x + z.w / 2)} y={toY(CLEAR + z.y + z.h / 2) + 14} textAnchor="middle" className="plan2d-dims">{z.dims}</text>
        </g>)}

        {(['livestock', 'poultry', 'cultivation'] as const).flatMap(zoneId => {
          const parent = SITE_GEOMETRY.zones.find(z => z.id === zoneId)!
          return [
            ...getOperationalBuffers(zoneId).map(item => ({ ...item, isBuffer: true })),
            ...getOperationalSubzones(zoneId).map(item => ({ ...item, isBuffer: false })),
          ].map(item => {
            const x = CLEAR + parent.x + item.x
            const y = CLEAR + parent.y + item.y
            return <g key={item.id}>
              <rect x={toX(x)} y={toY(y + item.depth)} width={item.width / SIDE * 704} height={item.depth / SIDE * 704}
                fill={item.color} fillOpacity={item.isBuffer ? 0.55 : 0.88}
                stroke={item.isBuffer ? '#9a6b22' : '#3a4a42'} strokeWidth={item.isBuffer ? 1 : 1.1}
                strokeDasharray={item.isBuffer ? '3 2' : undefined}/>
              {!item.isBuffer && item.width > 9 && (
                <text x={toX(x + item.width / 2)} y={toY(y + item.depth / 2)} textAnchor="middle" className="plan2d-dims">{item.label}</text>
              )}
            </g>
          })
        })}

        <rect x={toX(CLEAR + road.x)} y={toY(CLEAR + road.y + road.depth)}
          width={road.width / SIDE * 704} height={road.depth / SIDE * 704} fill="#1a1d20" stroke="#0c0e10" strokeWidth="1.5"/>
        <text x={toX(CLEAR + road.x + road.width / 2)} y={toY(CLEAR + road.y + road.depth / 2)} textAnchor="middle" className="plan2d-dims"
          transform={`rotate(-90 ${toX(CLEAR + road.x + road.width / 2)} ${toY(CLEAR + road.y + road.depth / 2)})`}>5 m ROAD</text>

        <rect x={toX(CLEAR + parking.x)} y={toY(CLEAR + parking.y + parking.depth)}
          width={parking.width / SIDE * 704} height={parking.depth / SIDE * 704} rx="2" fill="#8f9a96" stroke="#4a5a58" strokeWidth="1.5"/>
        <text x={toX(CLEAR + parking.x + parking.width / 2)} y={toY(CLEAR + parking.y + parking.depth / 2)}
          textAnchor="middle" className="plan2d-dims">PARKING</text>

        <rect x={toX(CLEAR + turning.x)} y={toY(CLEAR + turning.y + turning.depth)}
          width={turning.width / SIDE * 704} height={turning.depth / SIDE * 704} rx="2" fill="#3d7a8a" stroke="#2a5a68" strokeWidth="1.5"/>
        <text x={toX(CLEAR + turning.x + turning.width / 2)} y={toY(CLEAR + turning.y + turning.depth / 2)}
          textAnchor="middle" className="plan2d-dims">TURN</text>

        <line x1={toX(gateX)} x2={toX(gateX)} y1={toY(-CLEAR)} y2={toY(0)} stroke="#2f6f73" strokeWidth="6" strokeLinecap="round"/>
        <text x={toX(gateX) + 12} y={toY(-1)} textAnchor="start" className="plan2d-dims">GATE</text>
        <text x="400" y="28" textAnchor="middle" className="plan2d-clearance">{fmt(SIDE)} m square envelope · 3 m clearance</text>
      </svg>

      <aside className="plan2d-side">
        <div className="plan2d-summary">
          <div><strong>{area(siteArea)} m²</strong><small>Site envelope</small></div>
          <div><strong>{area(placedArea)} m²</strong><small>Zone pads</small></div>
          <div><strong>{area(mobilityArea)} m²</strong><small>Mobility</small></div>
          <div><strong>{area(remainingInterior)} m²</strong><small>Residual</small></div>
        </div>
        <div className="plan2d-zone-list">
          {zones.map(z => (
            <div key={z.id}>
              <span style={{ background: palette[z.id] || '#c5cec4' }}/>
              <b>{z.name}</b>
              <small>{z.area}</small>
            </div>
          ))}
        </div>
      </aside>
    </div>

    <PlanAuditTabBar activeTab={activeTab} onChange={setActiveTab}/>
    <PlanAuditPanels
      activeTab={activeTab}
      readiness={readiness}
      boundaryClearanceArea={siteArea - INNER * INNER}
      remainingInterior={remainingInterior}
      placedArea={placedArea}
      geometryPass={geometryPass}
      circulationPass={circulationPass}
    />
  </div>
}
