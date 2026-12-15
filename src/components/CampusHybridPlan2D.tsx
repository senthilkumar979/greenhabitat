const roomGroups = [
  { title: 'NORTH WING · MENTORBRIDGE', size: '20 × 9 m · 180 m² gross', rooms: [{name:'Classroom A',dim:'10 × 6 m',area:60},{name:'Classroom B',dim:'10 × 6 m',area:60}], residual:60 },
  { title: 'EAST WING · ODC', size: '20 × 9 m · 180 m² gross', rooms: [{name:'ODC workspace',dim:'20 × 9 m',area:180}], residual:0 },
  { title: 'SOUTH WING · PUBLIC / MEETING', size: '20 × 9 m · 180 m² gross', rooms: [{name:'Large conference',dim:'5 × 9 m',area:45},{name:'Reception',dim:'9 × 5 m',area:45},{name:'Small conference',dim:'5 × 5 m',area:25},{name:'Manager office',dim:'6 × 3 m',area:18}], residual:47 },
  { title: 'WEST WING · SERVICE', size: '20 × 9 m · 180 m² gross', rooms: [{name:'Kitchen + dining',dim:'10 × 6.5 m',area:65},{name:'Storage + support',dim:'10 × 5 m',area:50},{name:'IT / server',dim:'5 × 3 m',area:15}], residual:50 },
]
export default function CampusHybridPlan2D() {
  return <div className="campus-plan">
    <div className="campus-plan-meta"><span>OPTION C · HYBRID CIRCULAR HUB + RECTANGULAR WINGS</span><span>NORTH ↑ · CONCEPT STUDY</span></div>
    <svg viewBox="0 0 760 760" role="img" aria-label="Hybrid campus plan with an 18 metre open courtyard, circular circulation hub and four rectangular functional wings">
      <rect x="80" y="80" width="600" height="600" fill="#f7f8f2" stroke="#859582" strokeWidth="2" strokeDasharray="7 5"/>
      <text x="380" y="70" textAnchor="middle" className="campus-north">40 × 40 m CAMPUS ALLOCATION</text>
      <rect x="230" y="80" width="300" height="135" rx="4" fill="#e1d7c3" stroke="#6b795f" strokeWidth="2"/>
      <rect x="545" y="230" width="135" height="300" rx="4" fill="#c6d6c0" stroke="#6b795f" strokeWidth="2"/>
      <rect x="230" y="545" width="300" height="135" rx="4" fill="#d9d3c7" stroke="#6b795f" strokeWidth="2"/>
      <rect x="80" y="230" width="135" height="300" rx="4" fill="#d7dfe0" stroke="#6b795f" strokeWidth="2"/>
      <circle cx="380" cy="380" r="165" fill="#e9e5d8" stroke="#435a47" strokeWidth="3"/>
      <circle cx="380" cy="380" r="135" fill="#c6d6c0" stroke="#5d765d" strokeWidth="2"/>
      <circle cx="380" cy="380" r="150" fill="none" stroke="#6b856b" strokeWidth="1.5" strokeDasharray="5 4"/>
      <text x="380" y="360" textAnchor="middle" className="campus-centre-title">OPEN COURTYARD</text>
      <text x="380" y="382" textAnchor="middle" className="campus-centre-sub">18 m diameter · 254.5 m²</text>
      <text x="380" y="403" textAnchor="middle" className="campus-centre-sub">Open-air auditorium</text>
      <text x="380" y="423" textAnchor="middle" className="campus-centre-sub">Stage · audience · canopy</text>
      <text x="380" y="232" textAnchor="middle" className="campus-circulation">2 m CIRCULAR GALLERY</text>
      <text x="380" y="125" textAnchor="middle" className="campus-room-label">MENTORBRIDGE A + B</text>
      <text x="380" y="145" textAnchor="middle" className="campus-room-area">2 × 60 m² classrooms</text>
      <text x="612" y="365" textAnchor="middle" className="campus-room-label" transform="rotate(90 612 365)">ODC · 180 m²</text>
      <text x="380" y="605" textAnchor="middle" className="campus-room-label">RECEPTION · CONFERENCE · OFFICE</text>
      <text x="380" y="625" textAnchor="middle" className="campus-room-area">133 m² allocated rooms</text>
      <text x="148" y="365" textAnchor="middle" className="campus-room-label" transform="rotate(-90 148 365)">KITCHEN · STORAGE · IT</text>
      <text x="148" y="385" textAnchor="middle" className="campus-room-area" transform="rotate(-90 148 385)">130 m² allocated rooms</text>
      <rect x="350" y="185" width="60" height="60" fill="#e9e5d8" stroke="#52775a" strokeWidth="2"/>
      <rect x="515" y="350" width="60" height="60" fill="#e9e5d8" stroke="#52775a" strokeWidth="2"/>
      <rect x="350" y="515" width="60" height="60" fill="#e9e5d8" stroke="#52775a" strokeWidth="2"/>
      <rect x="185" y="350" width="60" height="60" fill="#e9e5d8" stroke="#52775a" strokeWidth="2"/>
      <text x="380" y="204" textAnchor="middle" className="campus-entry">4 m LINK</text>
      <text x="555" y="380" textAnchor="middle" className="campus-entry" transform="rotate(90 555 380)">4 m LINK</text>
      <text x="380" y="555" textAnchor="middle" className="campus-entry">4 m LINK</text>
      <text x="225" y="380" textAnchor="middle" className="campus-entry" transform="rotate(-90 225 380)">4 m LINK</text>
      <text x="380" y="30" textAnchor="middle" className="campus-dim">NORTH · TWO FLEXIBLE LEARNING ROOMS</text>
      <text x="380" y="715" textAnchor="middle" className="campus-dim">SOUTH · PUBLIC ARRIVAL + CONFERENCE</text>
      <text x="40" y="380" textAnchor="middle" className="campus-dim" transform="rotate(-90 40 380)">WEST · SERVICE</text>
      <text x="720" y="380" textAnchor="middle" className="campus-dim" transform="rotate(90 720 380)">EAST · CONTROLLED ODC</text>
      <text x="380" y="745" textAnchor="middle" className="campus-dim">HUB Ø22 m · COURTYARD Ø18 m · WINGS 20 × 9 m EACH</text>
    </svg>
    <div className="campus-program">
      <div><strong>22 m</strong><small>Outer circular hub diameter</small></div>
      <div><strong>18 m</strong><small>Open courtyard diameter</small></div>
      <div><strong>720 m²</strong><small>Four wings · 180 m² gross each</small></div>
      <div><strong>563 m²</strong><small>Functional room allocations</small></div>
    </div>
    <section className="campus-hybrid-schedule">
      <div className="campus-furniture-heading"><strong>Rectangular wing test-fit schedule</strong><span>AREA + NOMINAL ROOM DIMENSIONS</span></div>
      {roomGroups.map(group=><article className="hybrid-wing-card" key={group.title}>
        <header><b>{group.title}</b><span>{group.size}</span></header>
        <div className="hybrid-room-list">{group.rooms.map(room=><div key={room.name}><b>{room.name}</b><span>{room.dim}</span><strong>{room.area} m²</strong></div>)}</div>
        <footer><span>Unassigned gross balance for partitions / circulation / support</span><b>{group.residual} m²</b></footer>
      </article>)}
    </section>
    <section className="campus-hybrid-schedule">
      <div className="campus-furniture-heading"><strong>Rectangular wing test-fit schedule</strong><span>AREA + NOMINAL ROOM DIMENSIONS</span></div>
      {roomGroups.map(group=><article className="hybrid-wing-card" key={group.title}>
        <header><b>{group.title}</b><span>{group.size}</span></header>
        <div className="hybrid-room-list">{group.rooms.map(room=><div key={room.name}><b>{room.name}</b><span>{room.dim}</span><strong>{room.area} m²</strong></div>)}</div>
        <footer><span>Unassigned gross balance for partitions / circulation / support</span><b>{group.residual} m²</b></footer>
      </article>)}
    </section>
    <div className="campus-plan-note"><strong>Option C — preferred concept for further development.</strong> The 18 m open courtyard remains the centrepiece. A 22 m circular hub provides a nominal 2 m annular gallery, with four 20 × 9 m rectangular wings for rooms that need regular geometry. The north wing holds two 10 × 6 m classrooms; east is the controlled-access ODC; south holds reception, conference and manager spaces; west holds kitchen, storage and IT. The room dimensions are nominal planning rectangles, not measured clear internal dimensions. The SVG is a schematic: the wing-to-hub junctions, curved residual spaces, wall thicknesses, columns, doors, accessible routes, toilets, fire exits, travel distances, ventilation, daylight and service risers still need a coordinated architectural plan.</div>
    <div className="campus-dimension-warning"><strong>Area reconciliation:</strong> Four wings provide 720 m² gross against 563 m² of named rooms, leaving 157 m² gross for internal circulation, partitions, structure and support. The circular 22 m / 18 m annulus adds about 125.7 m² gross. The combined gross footprint is approximately 845.7 m². The existing circulation/toilet allowance is 190 m²; therefore at least 64.3 m² of the wing balance must also be reserved for circulation/toilets, leaving about 92.7 m² gross for walls, structure and other losses. This is a more credible starting allowance than the previous ring, but it is not proof of fit. The four wings touch the 40 × 40 m campus allocation boundary; actual junction geometry and setbacks may require borrowing area from the green buffer or reducing wing dimensions.</div>
    <div className="campus-furniture-note">Still open: exact WC placement and fixture count, accessible toilet, accessible routes from all wings to the courtyard and exits, 70–80-person concurrent use scenario, assembly occupant load, emergency access, kitchen extraction, IT cooling/fire protection, acoustic separation between ODC and event/classroom uses, and structural design. No auditorium capacity is assigned.</div>
  </div>
}
