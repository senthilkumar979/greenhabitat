import { ZONE_PLAN_COLORS as palette } from '../constants/zoneTheme'
import { zones } from '../data'
import { SITE_GEOMETRY } from '../domain/site/site.geometry'
import { CIRCULATION_CANDIDATE } from '../domain/site/site.circulation'
import { getOperationalBuffers, getOperationalSubzones } from '../domain/site/site.operations'
import { useSiteReadiness } from '../hooks/useSiteReadiness'
import { PlanAuditPanels, PlanAuditTabBar } from './PlanAuditPanels'
import { ReadinessInputsForm } from './ReadinessInputsForm'

const SIDE = SITE_GEOMETRY.sideM
const CLEAR = SITE_GEOMETRY.clearanceM
const INNER = SITE_GEOMETRY.interiorSideM
const fmt = (value: number) => Number.isInteger(value) ? String(value) : value.toFixed(3)
const zones2d = SITE_GEOMETRY.zones.map(z => ({
  id: z.id, x: z.x, y: z.y, w: z.width, h: z.depth,
  label: z.label, dims: fmt(z.width) + ' × ' + fmt(z.depth) + ' m',
}))
const toX = (v: number) => 40 + (v / SIDE) * 720
const toY = (v: number) => 40 + ((SIDE - v) / SIDE) * 720

export default function SitePlan2D() {
  const {
    scenario, setScenario,
    waterDemandInputs, setWaterDemandInputs,
    waterAvailabilityInputs, setWaterAvailabilityInputs,
    energyInputs, setEnergyInputs,
    activeTab, setActiveTab,
    readiness,
  } = useSiteReadiness()

  const { geometryAudit, circulationAudit } = readiness
  const placedArea = geometryAudit.placedAreaM2
  const siteArea = SIDE * SIDE
  const boundaryClearanceArea = siteArea - INNER * INNER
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
    <div className="plan2d-meta">
      <span>COORDINATE MASTERPLAN · NORTH UP</span>
      <span>1 SVG UNIT = 1 METRE</span>
    </div>
    <svg className="plan2d-svg" viewBox="0 0 800 800" role="img" aria-label="GreenHabitat three-acre candidate site plan with connected access road, parking and turning area">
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
      {(['livestock','poultry','cultivation'] as const).flatMap(zoneId => {
        const parent = SITE_GEOMETRY.zones.find(zone => zone.id === zoneId)!
        return [
          ...getOperationalBuffers(zoneId).map(item => ({...item, isBuffer:true})),
          ...getOperationalSubzones(zoneId).map(item => ({...item, isBuffer:false})),
        ].map(item => {
          const x = CLEAR + parent.x + item.x
          const y = CLEAR + parent.y + item.y
          return <g key={item.id}>
            <rect x={toX(x)} y={toY(y+item.depth)} width={item.width/SIDE*720} height={item.depth/SIDE*720}
              fill={item.color} fillOpacity={item.isBuffer ? .62 : .9}
              stroke={item.isBuffer ? '#9a6b22' : '#405844'} strokeWidth={item.isBuffer ? 1 : 1.2}
              strokeDasharray={item.isBuffer ? '3 2' : undefined}/>
            {!item.isBuffer && item.width > 9 && <text x={toX(x+item.width/2)} y={toY(y+item.depth/2)}
              textAnchor="middle" className="plan2d-dims">{item.label}</text>}
          </g>
        })
      })}


      <rect x={toX(CLEAR+road.x)} y={toY(CLEAR+road.y+road.depth)}
        width={road.width/SIDE*720} height={road.depth/SIDE*720}
        fill="#17191c" fillOpacity=".96" stroke="#08090a" strokeWidth="2" />
      <text x={toX(CLEAR+road.x+road.width/2)} y={toY(CLEAR+road.y+road.depth/2)}
        textAnchor="middle" className="plan2d-dims"
        transform={'rotate(-90 ' + toX(CLEAR+road.x+road.width/2) + ' ' + toY(CLEAR+road.y+road.depth/2) + ')'}>
        5 m MAIN ACCESS ROAD
      </text>

      <rect x={toX(CLEAR+parking.x)} y={toY(CLEAR+parking.y+parking.depth)}
        width={parking.width/SIDE*720} height={parking.depth/SIDE*720}
        fill="#9ba5a2" fillOpacity=".92" stroke="#4d6260" strokeWidth="2" />
      {Array.from({length:7},(_,i)=><line key={'bay-'+i}
        x1={toX(CLEAR+parking.x+(i+1)*parking.width/8)}
        x2={toX(CLEAR+parking.x+(i+1)*parking.width/8)}
        y1={toY(CLEAR+parking.y+parking.depth)}
        y2={toY(CLEAR+parking.y)}
        stroke="#eef2ed" strokeWidth="1" strokeDasharray="3 2" />)}
      <line x1={toX(CLEAR+parking.x)} x2={toX(CLEAR+parking.x+parking.width)}
        y1={toY(CLEAR+parking.y+9)} y2={toY(CLEAR+parking.y+9)}
        stroke="#eef2ed" strokeWidth="1.2" strokeDasharray="4 2" />
      <text x={toX(CLEAR+parking.x+parking.width/2)} y={toY(CLEAR+parking.y+parking.depth/2)}
        textAnchor="middle" className="plan2d-dims">PARKING · 20 × 18 m</text>

      <rect x={toX(CLEAR+turning.x)} y={toY(CLEAR+turning.y+turning.depth)}
        width={turning.width/SIDE*720} height={turning.depth/SIDE*720}
        fill="#367d91" fillOpacity=".82" stroke="#245f75" strokeWidth="2" />
      <text x={toX(CLEAR+turning.x+turning.width/2)} y={toY(CLEAR+turning.y+turning.depth/2)}
        textAnchor="middle" className="plan2d-dims">TURN · 18 × 18 m</text>

      <line x1={toX(gateX)} x2={toX(gateX)} y1={toY(-CLEAR)} y2={toY(0)}
        stroke="#245f75" strokeWidth="5" />
      <text x={toX(gateX)+10} y={toY(-1)} textAnchor="start" className="plan2d-dims">SOUTH GATE · 5 m</text>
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
      <div><strong>{placedArea.toLocaleString('en-US', {maximumFractionDigits:1})} m²</strong><small>Seven zone envelopes</small></div>
      <div><strong>{mobilityArea.toLocaleString('en-US', {maximumFractionDigits:1})} m²</strong><small>Road, parking & turning</small></div>
      <div><strong>{remainingInterior.toLocaleString('en-US', {maximumFractionDigits:1})} m²</strong><small>Interior residual reserve</small></div>
    </div>


    <ReadinessInputsForm
      scenario={scenario}
      setScenario={setScenario}
      waterDemandInputs={waterDemandInputs}
      setWaterDemandInputs={setWaterDemandInputs}
      waterAvailabilityInputs={waterAvailabilityInputs}
      setWaterAvailabilityInputs={setWaterAvailabilityInputs}
      energyInputs={energyInputs}
      setEnergyInputs={setEnergyInputs}
    />
    <PlanAuditTabBar activeTab={activeTab} onChange={setActiveTab}/>
    <PlanAuditPanels
      activeTab={activeTab}
      readiness={readiness}
      boundaryClearanceArea={boundaryClearanceArea}
      remainingInterior={remainingInterior}
      placedArea={placedArea}
      geometryPass={geometryPass}
      circulationPass={circulationPass}
    />
    <div className="plan2d-zone-list">{zones.map(z => <div key={z.id}><span style={{background:palette[z.id] || '#d5d9d0'}}/><b>{z.name}</b><small>{z.area} · {z.dimensions}</small></div>)}</div>
  </div>
}
