import { useMemo } from 'react'

type Room = { name: string; area: number; color: string; note?: string }
const rooms: Room[] = [
  { name: 'Reception', area: 45, color: '#d9d5bd', note: 'Public arrival / south' },
  { name: 'Large conference', area: 45, color: '#c4d2d7', note: 'Visitor-facing' },
  { name: 'Small conference', area: 25, color: '#c4d2d7' },
  { name: 'MentorBridge A', area: 60, color: '#d8c6a9', note: '20–25 learners' },
  { name: 'MentorBridge B', area: 60, color: '#d8c6a9', note: '20–25 learners' },
  { name: 'ODC workspace', area: 180, color: '#b9c9b0', note: '25–30 desks · controlled access' },
  { name: 'IT / server', area: 15, color: '#aebfc2', note: 'Secure / ventilated' },
  { name: 'Storage + support', area: 50, color: '#c9d1c5' },
  { name: 'Kitchen + dining', area: 65, color: '#d9c6a9', note: 'Separate service route' },
  { name: 'Manager office', area: 18, color: '#d6c9b8' },
]
const total = rooms.reduce((s, r) => s + r.area, 0)

const radialInner = 11.94
const radialOuter = 18
const sectorFactor = 0.5 * (radialOuter ** 2 - radialInner ** 2)
const roomDepth = radialOuter - radialInner
const roomBandGrossArea = Math.PI * (radialOuter ** 2 - radialInner ** 2)
const midlineCircumference = 2 * Math.PI * ((radialOuter + radialInner) / 2)
const equivalentRun = total / roomDepth
const dimensions = rooms.map(room => {
  const angle = room.area / sectorFactor
  return {
    ...room,
    angleDeg: angle * 180 / Math.PI,
    equivalentRectWidth: room.area / roomDepth,
    innerChord: 2 * radialInner * Math.sin(angle / 2),
    outerChord: 2 * radialOuter * Math.sin(angle / 2),
  }
})
const polar = (r: number, a: number) => [380 + r * Math.cos(a), 380 + r * Math.sin(a)] as const
const sector = (r1: number, r2: number, a0: number, a1: number) => {
  const p1=polar(r2,a0), p2=polar(r2,a1), p3=polar(r1,a1), p4=polar(r1,a0)
  return `M ${p1[0]} ${p1[1]} A ${r2} ${r2} 0 ${a1-a0>Math.PI?1:0} 1 ${p2[0]} ${p2[1]} L ${p3[0]} ${p3[1]} A ${r1} ${r1} 0 ${a1-a0>Math.PI?1:0} 0 ${p4[0]} ${p4[1]} Z`
}
export default function CampusPlan2D() {
  const slices = useMemo(() => {
    let angle = Math.PI/2
    return rooms.map(room => {
      const next = angle + (room.area/total)*Math.PI*2
      const mid = (angle+next)/2
      const item = { ...room, path: sector(199,300,angle,next), label: polar(249,mid), areaLabel: polar(225,mid), door: [polar(199,mid-0.035), polar(199,mid+0.035)] as const }
      angle = next
      return item
    })
  }, [])
  return <div className="campus-plan">
    <div className="campus-plan-meta"><span>CONCEPT FLOOR PLAN · SINGLE STOREY</span><span>NORTH ↑ · NOT TO CONSTRUCTION SCALE</span></div>
    <svg viewBox="0 0 760 760" role="img" aria-label="Conceptual circular campus floor plan with ten functional room areas around a central open courtyard">
      <circle cx="380" cy="380" r="300" fill="#e9e5d8" stroke="#435a47" strokeWidth="3"/>
      {slices.map(s=><g key={s.name}><path d={s.path} fill={s.color} stroke="#526653" strokeWidth="2"/><line x1={s.door[0][0]} y1={s.door[0][1]} x2={s.door[1][0]} y2={s.door[1][1]} stroke="#fffdf5" strokeWidth="5"/><text x={s.label[0]} y={s.label[1]-4} textAnchor="middle" className="campus-room-label">{s.name}</text><text x={s.areaLabel[0]} y={s.areaLabel[1]+11} textAnchor="middle" className="campus-room-area">{s.area} m²</text></g>)}
      <circle cx="380" cy="380" r="199" fill="#e5eee0" stroke="#5d765d" strokeWidth="2"/>
      <circle cx="380" cy="380" r="150" fill="#c6d6c0" stroke="#5d765d" strokeWidth="2"/>
      <text x="380" y="350" textAnchor="middle" className="campus-centre-title">OPEN COURTYARD</text>
      <text x="380" y="372" textAnchor="middle" className="campus-centre-sub">18 m diameter</text>
      <text x="380" y="394" textAnchor="middle" className="campus-centre-sub">Open-air auditorium</text>
      <text x="380" y="414" textAnchor="middle" className="campus-centre-sub">Stage · curved seating · canopy</text>
      <circle cx="380" cy="380" r="174" fill="none" stroke="#6b856b" strokeWidth="1.5" strokeDasharray="5 4"/>
      <rect x="510" y="350" width="38" height="60" rx="4" fill="#d7ded0" stroke="#637b63" strokeWidth="1.5"/>
      <text x="529" y="376" textAnchor="middle" className="campus-wc">WC</text><text x="529" y="390" textAnchor="middle" className="campus-wc">BLOCK</text>
      <text x="380" y="193" textAnchor="middle" className="campus-circulation">2.9 m INNER CIRCULATION BAND · ACCESS TO EACH ROOM</text>
      <path d="M 347 80 L 413 80 L 413 112 L 347 112 Z" fill="#52775a" stroke="#fff" strokeWidth="2"/>
      <text x="380" y="101" textAnchor="middle" className="campus-entry">NORTH EXIT / ENTRY</text>
      <path d="M 347 648 L 413 648 L 413 680 L 347 680 Z" fill="#52775a" stroke="#fff" strokeWidth="2"/>
      <text x="380" y="669" textAnchor="middle" className="campus-entry">SOUTH MAIN ENTRY</text>
      <path d="M 380 112 L 380 184 M 380 576 L 380 648" stroke="#52775a" strokeWidth="5" strokeDasharray="6 4"/>
      <text x="380" y="35" textAnchor="middle" className="campus-north">N ↑</text>
      <text x="380" y="724" textAnchor="middle" className="campus-dim">36 m OUTER DIAMETER · 9 m RADIAL BUILDING DEPTH</text>
    </svg>
    <div className="campus-program">
      <div><strong>753 m²</strong><small>Room programme allowance</small></div>
      <div><strong>~763 m²</strong><small>36 m / 18 m annulus gross area</small></div>
      <div><strong>~190 m²</strong><small>Circulation / toilets programme allowance</small></div>
      <div><strong>~254.5 m²</strong><small>Open courtyard gross area</small></div>
    </div>
    <div className="campus-plan-note"><strong>Important:</strong> This is a programme adjacency diagram, not a dimensioned architectural floor plan. Room bays are sector-shaped planning modules with nominal area allocations; white gaps on the inner ring indicate conceptual door positions. They are not surveyed net internal areas. The annular circulation band is diagrammed at approximately 2.9 m radial depth, about 190 m² gross. A provisional WC block is shown on the east side. Confirm accessible WC count, fixtures, privacy lobbies, plumbing risers and actual usable dimensions in the architectural plan. Doors, wall thicknesses, accessible turning spaces, fire exits, travel distances, ventilation, daylight and structural grid require architectural coordination. The 753 m² programme remains approximate; the 36 m / 18 m annulus has approximately 763 m² gross area, and the 10.4 m² difference is only gross geometric headroom, not a verified wall allowance.</div>
    <div className="campus-room-list">{rooms.map(r=><div key={r.name}><i style={{background:r.color}}/><b>{r.name}</b><span>{r.area} m²</span>{r.note&&<small>{r.note}</small>}</div>)}</div>


    <section className="campus-dimension-study">
      <div className="campus-furniture-heading"><strong>Room-bay geometry check</strong><span>DERIVED FROM CURRENT SECTOR MODEL</span></div>
      <p>The functional room band is 6.06 m deep. A first alternative test treats each room as a rectangular-equivalent module: area ÷ depth gives its nominal width. This is a packing metric only; a true circular ring needs curved/faceted boundaries and residual geometry.</p>
      <div className="campus-dimension-table">
        <div className="campus-dimension-row campus-dimension-head"><b>Room</b><b>Area</b><b>Eq. width</b><b>Depth</b></div>
        {dimensions.map(room=><div className="campus-dimension-row" key={room.name}><b>{room.name}</b><span>{room.area} m²</span><span>{room.equivalentRectWidth.toFixed(2)} m</span><span>{roomDepth.toFixed(2)} m</span></div>)}
      </div>
      <div className="campus-dimension-warning"><strong>Critical area finding:</strong> The room band between the 2.9 m circulation zone and the outer wall has about {roomBandGrossArea.toFixed(1)} m² gross area. The ten functional rooms consume 563 m², leaving only {(roomBandGrossArea-total).toFixed(1)} m² for all partitions, columns, shafts and other deductions. That is not a credible net-to-gross allowance. The rectangular-equivalent modules require {equivalentRun.toFixed(1)} m of combined width against {midlineCircumference.toFixed(1)} m of midline circumference, leaving only {(midlineCircumference-equivalentRun).toFixed(1)} m before partitions and shape losses. This is a feasibility warning, not proof of fit. The 753 m² programme cannot be treated as accommodated inside the current 36 m / 18 m ring without redesigning room depths, circulation, programme areas or the building footprint.</div>
    </section>
    <section className="campus-furniture">
      <div className="campus-furniture-heading"><strong>Furniture test-fit study</strong><span>SYMBOLIC BLOCKS · NOT TO SCALE</span></div>
      <div className="campus-furniture-grid">
        <article><b>MentorBridge classrooms A + B</b><small>Illustrative 20 learner desks per room, teacher position and clear central aisle.</small><div className="furniture-room classroom">{Array.from({length:20},(_,i)=><i key={i}/>)}<em>TEACH</em></div></article>
        <article><b>ODC workspace</b><small>25 workstation blocks in a 5 × 5 study; 5 additional flexible seats remain unplaced.</small><div className="furniture-room odc">{Array.from({length:25},(_,i)=><i key={i}/>)}<em>FLEX +5</em></div></article>
        <article><b>Large conference · 45 m²</b><small>One central table with illustrative 12 chair symbols.</small><div className="furniture-room conference"><i className="meeting-table"/>{Array.from({length:12},(_,i)=><i key={i}/> )}</div></article>
        <article><b>Small conference · 25 m²</b><small>Compact meeting table with illustrative 8 chair symbols.</small><div className="furniture-room small-conference"><i className="meeting-table"/>{Array.from({length:8},(_,i)=><i key={i}/> )}</div></article>
        <article><b>Reception · 45 m²</b><small>Reception counter and waiting seats; visitor queue kept out of the inner route.</small><div className="furniture-room reception"><i className="counter"/>{Array.from({length:4},(_,i)=><i key={i}/> )}</div></article>
        <article><b>Kitchen + dining · 65 m²</b><small>Service counter and four shared tables; kitchen equipment and clearances unresolved.</small><div className="furniture-room dining"><i className="counter"/>{Array.from({length:4},(_,i)=><i key={i}/> )}</div></article>
        <article><b>Manager office · 18 m²</b><small>Desk, task chair and two visitor chairs.</small><div className="furniture-room office"><i className="counter"/>{Array.from({length:3},(_,i)=><i key={i}/> )}</div></article>
        <article><b>IT / server + storage</b><small>Rack and shelving footprints only; ventilation, fire protection and access clearances need design.</small><div className="furniture-room support">{Array.from({length:5},(_,i)=><i key={i}/> )}</div></article>
      </div>
      <p className="campus-furniture-note">These are programme-level furniture symbols, not fitted layouts. They do not prove that the furniture fits inside the current sector-shaped room bays. The next architectural test must use surveyed internal faces, wall thicknesses, columns, door swings, accessible routes, actual furniture dimensions and required clearances. The classroom 20-desk sketch is a starting test, not a confirmed 20–25 learner capacity; the ODC 25 + 5-flex arrangement is also unverified.</p>
    </section>
  </div>
}
