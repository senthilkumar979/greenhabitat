import { getSceneZoneCenter } from '../domain/site/site.geometry'
import { Html } from '@react-three/drei'

function SafetyLabel({ children }: { children: string }) {
  return <Html center distanceFactor={34} style={{ pointerEvents: 'none', whiteSpace: 'nowrap' }}>
    <div className="scene-label">{children}</div>
  </Html>
}

function FenceRun({ start, end, postSpacing = 5.5 }: {
  start: [number, number]; end: [number, number]; postSpacing?: number
}) {
  const dx = end[0] - start[0]
  const dz = end[1] - start[1]
  const length = Math.hypot(dx, dz)
  const angle = Math.atan2(dx, dz)
  const count = Math.floor(length / postSpacing)
  return <group position={[(start[0] + end[0]) / 2, 0, (start[1] + end[1]) / 2]} rotation={[0, angle, 0]}>
    {[0, 1].map(level => <mesh key={'rail-' + level} position={[0, .62 + level * .55, 0]}>
      <boxGeometry args={[.09, .09, length]}/><meshStandardMaterial color="#596b59" roughness={.82}/>
    </mesh>)}
    {Array.from({ length: count + 1 }, (_, i) => <mesh key={'post-' + i}
      position={[0, .72, -length / 2 + i * length / count]}>
      <boxGeometry args={[.16, 1.45, .16]}/><meshStandardMaterial color="#6e7664" roughness={.9}/>
    </mesh>)}
  </group>
}

/** Batch 72 — continuous perimeter fence with exactly one vehicle entrance on the south boundary. */
export function PerimeterSecurity() {
  const edge = 53.55
  const gateHalf = 2.5
  return <group>
    <FenceRun start={[-edge, -edge]} end={[edge, -edge]}/>
    <FenceRun start={[-edge, -edge]} end={[-edge, edge]}/>
    <FenceRun start={[edge, -edge]} end={[edge, edge]}/>
    <FenceRun start={[-edge, edge]} end={[-gateHalf, edge]}/>
    <FenceRun start={[gateHalf, edge]} end={[edge, edge]}/>
    {[-gateHalf, gateHalf].map(x => <mesh key={'gate-post-' + x} position={[x, .82, edge]}>
      <boxGeometry args={[.22, 1.65, .22]}/><meshStandardMaterial color="#4d5e51"/>
    </mesh>)}
    {[-1, 1].map(side => <group key={'gate-leaf-' + side} position={[side * 1.22, .72, edge]}>
      <mesh><boxGeometry args={[2.42, .1, .12]}/><meshStandardMaterial color="#64775f"/></mesh>
      {[-1, 1].map(level => <mesh key={level} position={[0, level * .31, -.015]}>
        <boxGeometry args={[2.35, .07, .08]}/><meshStandardMaterial color="#8c9a7e"/>
      </mesh>)}
      {[-1, 1].map(post => <mesh key={'bar-' + post} position={[post * .98, 0, 0]}>
        <boxGeometry args={[.08, .68, .1]}/><meshStandardMaterial color="#596b59"/>
      </mesh>)}
    </group>)}
    <SafetyLabel>ONE MAIN VEHICLE GATE · CONCEPT</SafetyLabel>
  </group>
}

function FirePoint({ position, label }: {
  position: [number, number, number]; label: string
}) {
  return <group position={position}>
    <mesh position={[0, .72, 0]}><boxGeometry args={[.62, 1.44, .42]}/><meshStandardMaterial color="#b84b3e" roughness={.72}/></mesh>
    <mesh position={[0, .72, .23]}><boxGeometry args={[.4, .92, .035]}/><meshStandardMaterial color="#e5ded0"/></mesh>
    <mesh position={[0, .76, .27]}><cylinderGeometry args={[.12, .12, .52, 12]}/><meshStandardMaterial color="#b84b3e" metalness={.15}/></mesh>
    <SafetyLabel>{label}</SafetyLabel>
  </group>
}

/** Batch 71 — distributed fire-point placeholders and an outdoor assembly marker. */
export function EmergencySafety() {
  const livestock = getSceneZoneCenter('livestock')
  const poultry = getSceneZoneCenter('poultry')
  const utilities = getSceneZoneCenter('utilities')
  const cultivation = getSceneZoneCenter('cultivation')
  return <group>
    <FirePoint position={[livestock[0] - 22, 0, livestock[2] - 7]} label="FIRE POINT · LIVESTOCK"/>
    <FirePoint position={[poultry[0] + 21, 0, poultry[2] + 7]} label="FIRE POINT · POULTRY"/>
    <FirePoint position={[utilities[0] - 14, 0, utilities[2] - 7]} label="FIRE POINT · UTILITIES"/>
    <FirePoint position={[cultivation[0] + 22, 0, cultivation[2] + 9]} label="FIRE POINT · CULTIVATION"/>
    <group position={[-14, .08, -43]}>
      <mesh receiveShadow><boxGeometry args={[7, .16, 5]}/><meshStandardMaterial color="#b7b69a" roughness={.95}/></mesh>
      <mesh position={[0, .12, 0]}><boxGeometry args={[6.3, .035, 4.3]}/><meshStandardMaterial color="#e1dfc7"/></mesh>
      {[-2.2, 2.2].map(x => <mesh key={x} position={[x, .24, 0]}><boxGeometry args={[.08, .08, 3.8]}/><meshStandardMaterial color="#647b60"/></mesh>)}
      <SafetyLabel>EMERGENCY ASSEMBLY AREA · CONCEPT</SafetyLabel>
    </group>
  </group>
}

/** Batch 73 — dedicated drinking troughs and a wash-down point in the livestock service margin. */
export function LivestockWaterSanitation() {
  return <group>
    {[-1, 1].map(side => <group key={side} position={[side * 20.5, 0, 9.5]}>
      <mesh position={[0, .46, 0]}><boxGeometry args={[2.5, .82, .9]}/><meshStandardMaterial color="#879e98" metalness={.2}/></mesh>
      <mesh position={[0, .9, 0]}><boxGeometry args={[2.3, .08, .72]}/><meshStandardMaterial color="#6da4a5" transparent opacity={.75}/></mesh>
      <mesh position={[0, .95, -.56]}><boxGeometry args={[.14, .8, .14]}/><meshStandardMaterial color="#697e76" metalness={.25}/></mesh>
    </group>)}
    <group position={[22, 0, -1.5]}>
      <mesh position={[0, .12, 0]}><boxGeometry args={[2.2, .22, 1.8]}/><meshStandardMaterial color="#a6a18f"/></mesh>
      <mesh position={[0, .38, 0]}><boxGeometry args={[.28, .52, .28]}/><meshStandardMaterial color="#788b83" metalness={.25}/></mesh>
      <mesh position={[.36, .72, 0]} rotation={[0, 0, Math.PI / 2]}><torusGeometry args={[.22, .045, 8, 16]}/><meshStandardMaterial color="#64766b" metalness={.25}/></mesh>
      <SafetyLabel>WASH-DOWN TAP · CONCEPT</SafetyLabel>
    </group>
  </group>
}

/** Batch 74 — covered, labelled waste segregation station beside the livestock service yard. */
export function WasteSegregation() {
  const bins = [
    { x: -1.35, color: '#78936c', label: 'ORGANIC' },
    { x: 0, color: '#64869a', label: 'RECYCLING' },
    { x: 1.35, color: '#777b78', label: 'GENERAL' },
  ]
  return <group position={[20.5, 0, -5.3]}>
    <mesh position={[0, .08, 0]}><boxGeometry args={[5.2, .16, 2.2]}/><meshStandardMaterial color="#a49b85"/></mesh>
    <mesh position={[0, 2.15, 0]}><boxGeometry args={[5.1, .14, 2.15]}/><meshStandardMaterial color="#617565" roughness={.82}/></mesh>
    {[-2.35, 2.35].map(x => <mesh key={x} position={[x, 1.1, 0]}><boxGeometry args={[.12, 2.1, .12]}/><meshStandardMaterial color="#687365"/></mesh>)}
    {bins.map(bin => <group key={bin.label} position={[bin.x, .2, 0]}>
      <mesh position={[0, .62, 0]}><boxGeometry args={[1.05, 1.2, 1.05]}/><meshStandardMaterial color={bin.color} roughness={.8}/></mesh>
      <mesh position={[0, 1.25, 0]}><boxGeometry args={[1.12, .12, 1.12]}/><meshStandardMaterial color="#4d5d52"/></mesh>
      <mesh position={[0, .66, .54]}><boxGeometry args={[.72, .48, .035]}/><meshStandardMaterial color="#e8e5d7"/></mesh>
      <SafetyLabel>{bin.label}</SafetyLabel>
    </group>)}
    <SafetyLabel>WASTE SEGREGATION · CONCEPT</SafetyLabel>
  </group>
}

/** Batch 75 — low-glare pathway and service-road lighting placeholders. */
export function SiteLighting() {
  const positions: Array<[number, number, number]> = [
    [3.8, 0, 43], [3.8, 0, 27], [3.8, 0, 11],
    [3.8, 0, -5], [3.8, 0, -21], [3.8, 0, -33],
    [-17, 0, 25], [-34, 0, 25], [17, 0, -17], [30, 0, -17],
  ]
  return <group>
    {positions.map(([x, y, z], i) => <group key={'site-light-' + i} position={[x, y, z]}>
      <mesh position={[0, 1.9, 0]}><cylinderGeometry args={[.055, .085, 3.8, 8]}/><meshStandardMaterial color="#566c60" metalness={.3}/></mesh>
      <mesh position={[0, 3.86, 0]}><cylinderGeometry args={[.24, .18, .18, 12]}/><meshStandardMaterial color="#e6d9a8" emissive="#d4b96c" emissiveIntensity={.22}/></mesh>
      <mesh position={[0, 3.68, 0]}><cylinderGeometry args={[.12, .12, .16, 10]}/><meshStandardMaterial color="#647a6d"/></mesh>
    </group>)}
  </group>
}
