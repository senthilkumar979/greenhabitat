import { useMemo } from 'react'

type Room = { name: string; area: number; color: string; note?: string }
const rooms: Room[] = [
  { name: 'ODC workspace', area: 180, color: '#b9c9b0', note: '25–30 desks' },
  { name: 'MentorBridge A', area: 60, color: '#d8c6a9', note: '20–25 learners' },
  { name: 'MentorBridge B', area: 60, color: '#d8c6a9', note: '20–25 learners' },
  { name: 'Large conference', area: 45, color: '#c4d2d7' },
  { name: 'Small conference', area: 25, color: '#c4d2d7' },
  { name: 'Manager office', area: 18, color: '#d6c9b8' },
  { name: 'Reception', area: 45, color: '#d9d5bd' },
  { name: 'Kitchen + dining', area: 65, color: '#d9c6a9' },
  { name: 'IT / server', area: 15, color: '#aebfc2' },
  { name: 'Storage + support', area: 50, color: '#c9d1c5' },
]
const total = rooms.reduce((s, r) => s + r.area, 0)
const polar = (r: number, a: number) => [380 + r * Math.cos(a), 380 + r * Math.sin(a)] as const
const sector = (r1: number, r2: number, a0: number, a1: number) => {
  const p1=polar(r2,a0), p2=polar(r2,a1), p3=polar(r1,a1), p4=polar(r1,a0)
  return `M ${p1[0]} ${p1[1]} A ${r2} ${r2} 0 ${a1-a0>Math.PI?1:0} 1 ${p2[0]} ${p2[1]} L ${p3[0]} ${p3[1]} A ${r1} ${r1} 0 ${a1-a0>Math.PI?1:0} 0 ${p4[0]} ${p4[1]} Z`
}
export default function CampusPlan2D() {
  const slices = useMemo(() => {
    let angle = -Math.PI/2
    return rooms.map(room => {
      const next = angle + (room.area/total)*Math.PI*2
      const mid = (angle+next)/2
      const item = { ...room, path: sector(199,300,angle,next), label: polar(249,mid), areaLabel: polar(225,mid) }
      angle = next
      return item
    })
  }, [])
  return <div className="campus-plan">
    <div className="campus-plan-meta"><span>CONCEPT FLOOR PLAN · SINGLE STOREY</span><span>NORTH ↑ · NOT TO CONSTRUCTION SCALE</span></div>
    <svg viewBox="0 0 760 760" role="img" aria-label="Conceptual circular campus floor plan with ten functional room areas around a central open courtyard">
      <circle cx="380" cy="380" r="300" fill="#e9e5d8" stroke="#435a47" strokeWidth="3"/>
      {slices.map((s,i)=><g key={s.name}><path d={s.path} fill={s.color} stroke="#526653" strokeWidth="2"/><text x={s.label[0]} y={s.label[1]-4} textAnchor="middle" className="campus-room-label">{s.name}</text><text x={s.areaLabel[0]} y={s.areaLabel[1]+11} textAnchor="middle" className="campus-room-area">{s.area} m²</text></g>)}
      <circle cx="380" cy="380" r="199" fill="#e5eee0" stroke="#5d765d" strokeWidth="2"/>
      <circle cx="380" cy="380" r="150" fill="#c6d6c0" stroke="#5d765d" strokeWidth="2"/>
      <text x="380" y="350" textAnchor="middle" className="campus-centre-title">OPEN COURTYARD</text>
      <text x="380" y="372" textAnchor="middle" className="campus-centre-sub">18 m diameter</text>
      <text x="380" y="394" textAnchor="middle" className="campus-centre-sub">Open-air auditorium</text>
      <text x="380" y="414" textAnchor="middle" className="campus-centre-sub">Stage · curved seating · canopy</text>
      <circle cx="380" cy="380" r="174" fill="none" stroke="#6b856b" strokeWidth="1.5" strokeDasharray="5 4"/>
      <text x="380" y="193" textAnchor="middle" className="campus-circulation">~2.9 m CIRCULATION / TOILET BAND</text>
      <path d="M 347 80 L 413 80 L 413 112 L 347 112 Z" fill="#52775a" stroke="#fff" strokeWidth="2"/>
      <text x="380" y="101" textAnchor="middle" className="campus-entry">NORTH ENTRY</text>
      <path d="M 347 648 L 413 648 L 413 680 L 347 680 Z" fill="#52775a" stroke="#fff" strokeWidth="2"/>
      <text x="380" y="669" textAnchor="middle" className="campus-entry">SOUTH ENTRY</text>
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
    <div className="campus-plan-note"><strong>Important:</strong> This is a programme adjacency diagram, not a dimensioned architectural floor plan. Room wedges are schematic and their displayed areas are the current brief's allowances, not surveyed net internal areas. The annular circulation band is diagrammed at approximately 2.9 m radial depth, about 190 m² gross. Toilets must be fitted into the shared support programme and coordinated with the final room geometry. Doors, wall thicknesses, accessible turning spaces, fire exits, travel distances, ventilation, daylight and structural grid require architectural coordination. The 753 m² programme remains approximate; the 36 m / 18 m annulus has approximately 763 m² gross area, and the difference is not a verified wall allowance.</div>
    <div className="campus-room-list">{rooms.map(r=><div key={r.name}><i style={{background:r.color}}/><b>{r.name}</b><span>{r.area} m²</span>{r.note&&<small>{r.note}</small>}</div>)}</div>
  </div>
}
