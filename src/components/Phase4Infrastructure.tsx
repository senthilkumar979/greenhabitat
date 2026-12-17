import { Html } from '@react-three/drei'

function InfraLabel({ children }: { children: string }) {
  return <Html center distanceFactor={32} style={{ pointerEvents: 'none', whiteSpace: 'nowrap' }}>
    <div className="scene-label">{children}</div>
  </Html>
}

/** Batch 66 — conceptual borewell head and compact water-treatment train. */
export function BorewellAndTreatment() {
  return <group>
    {/* Pond-edge borewell — kept clear of the west PV strip */}
    <group position={[-6.5, 0, 7.2]}>
      <mesh position={[0, .48, 0]}><cylinderGeometry args={[.42, .5, .96, 16]}/><meshStandardMaterial color="#788b83" metalness={.3}/></mesh>
      <mesh position={[0, 1.02, 0]}><cylinderGeometry args={[.3, .3, .12, 16]}/><meshStandardMaterial color="#536d68" metalness={.45}/></mesh>
      <mesh position={[0, 1.18, 0]}><boxGeometry args={[.62, .08, .62]}/><meshStandardMaterial color="#c4b58e"/></mesh>
      <mesh position={[.62, .42, 0]}><boxGeometry args={[.42, .72, .36]}/><meshStandardMaterial color="#cbd3ca" metalness={.16}/></mesh>
      <InfraLabel>BOREWELL HEAD · CONCEPT</InfraLabel>
    </group>
    <group position={[3.5, 0, -7]}>
      <mesh position={[0, .18, 0]}><boxGeometry args={[4.8, .36, 2.6]}/><meshStandardMaterial color="#a9ad9f" roughness={.9}/></mesh>
      {[-1.45, 0, 1.45].map((x, i) => <group key={x} position={[x, .4, 0]}>
        <mesh position={[0, .76, 0]}><cylinderGeometry args={[.38, .38, 1.45, 16]}/><meshStandardMaterial color={i === 1 ? '#8ca9a2' : '#c5d0c8'} metalness={.2}/></mesh>
        <mesh position={[0, 1.51, 0]}><cylinderGeometry args={[.4, .4, .08, 16]}/><meshStandardMaterial color="#647c73" metalness={.3}/></mesh>
      </group>)}
      <mesh position={[2.05, .72, 0]}><boxGeometry args={[.72, 1.1, .82]}/><meshStandardMaterial color="#d3d8ce" metalness={.18}/></mesh>
      <InfraLabel>RAW WATER · FILTER · TREATMENT</InfraLabel>
    </group>
    <mesh position={[-6.5, .12, 7.2]}><boxGeometry args={[2.1, .12, 2.1]}/><meshStandardMaterial color="#aaa998"/></mesh>
  </group>
}

/** Batch 67 — bank-side water sampling and pond overflow inspection cues. */
export function PondMonitoring() {
  return <group>
    <group position={[-8, .48, 7.6]}>
      <mesh receiveShadow><boxGeometry args={[4.2, .22, 1.35]}/><meshStandardMaterial color="#927b59" roughness={.9}/></mesh>
      {[-1.75, 1.75].map(x => <mesh key={x} position={[x, -.42, 0]}><boxGeometry args={[.16, .9, .16]}/><meshStandardMaterial color="#6e6551"/></mesh>)}
      <mesh position={[0, .55, -.2]}><boxGeometry args={[.42, .85, .42]}/><meshStandardMaterial color="#d0d5c9" metalness={.18}/></mesh>
      <mesh position={[0, 1.02, -.2]}><boxGeometry args={[.52, .08, .52]}/><meshStandardMaterial color="#647f79"/></mesh>
      <InfraLabel>WATER QUALITY SAMPLING POINT</InfraLabel>
    </group>
    <group position={[17.2, .42, 7.5]}>
      <mesh position={[0, .04, 0]}><boxGeometry args={[2.4, .18, 1.1]}/><meshStandardMaterial color="#9d927b"/></mesh>
      <mesh position={[0, .18, 0]}><boxGeometry args={[1.8, .16, .72]}/><meshStandardMaterial color="#748c82"/></mesh>
      <mesh position={[0, .55, -.18]}><cylinderGeometry args={[.12, .12, .62, 10]}/><meshStandardMaterial color="#8ba6a0" metalness={.2}/></mesh>
      <InfraLabel>OVERFLOW INSPECTION · CONCEPT</InfraLabel>
    </group>
    <mesh position={[18.2, .27, 4.1]}><boxGeometry args={[.42, .12, 5.8]}/><meshStandardMaterial color="#9a927e" roughness={1}/></mesh>
  </group>
}

/** Batch 68 — cultivation-zone manifold and schematic crop-bed laterals. */
export function IrrigationManifold() {
  return <group>
    <mesh position={[-22, .2, -2]}><boxGeometry args={[.32, .24, 12.5]}/><meshStandardMaterial color="#4d8290" metalness={.12}/></mesh>
    {[-8, -4, 0, 4].map((z, i) => <group key={z}>
      <mesh position={[-11.4, .2, z]}><boxGeometry args={[21.2, .16, .13]}/><meshStandardMaterial color="#628f9a" metalness={.08}/></mesh>
      <mesh position={[-22, .34, z]}><cylinderGeometry args={[.12, .12, .2, 10]}/><meshStandardMaterial color="#c1a56a" metalness={.2}/></mesh>
      <mesh position={[-1, .23, z]}><boxGeometry args={[.18, .24, .24]}/><meshStandardMaterial color="#6b8876"/></mesh>
      {i === 0 && <InfraLabel>IRRIGATION MANIFOLD · ZONE VALVES</InfraLabel>}
    </group>)}
    <group position={[-22, .22, -2]}>
      <mesh position={[0, .18, 0]}><boxGeometry args={[1.2, .32, 1.5]}/><meshStandardMaterial color="#a9b5a9"/></mesh>
      <mesh position={[0, .38, 0]}><boxGeometry args={[.72, .12, .9]}/><meshStandardMaterial color="#6e8d86"/></mesh>
    </group>
  </group>
}

/** Batch 69 — surface drainage channel and collection sump placeholder. */
export function LivestockDrainage() {
  return <group>
    <mesh position={[11, .045, -10.35]}><boxGeometry args={[18, .09, .42]}/><meshStandardMaterial color="#7b8278" roughness={1}/></mesh>
    <mesh position={[11, .105, -10.35]}><boxGeometry args={[17.5, .035, .12]}/><meshStandardMaterial color="#536f70" roughness={.5}/></mesh>
    {Array.from({ length: 7 }, (_, i) => <mesh key={i} position={[3 + i * 2.65, .12, -10.35]}><boxGeometry args={[.08, .045, .48]}/><meshStandardMaterial color="#b4ad99"/></mesh>)}
    <group position={[21.2, 0, -10.35]}>
      <mesh position={[0, .22, 0]}><boxGeometry args={[2.1, .44, 1.8]}/><meshStandardMaterial color="#858b80"/></mesh>
      <mesh position={[0, .47, 0]}><boxGeometry args={[1.35, .08, 1.1]}/><meshStandardMaterial color="#596e68"/></mesh>
      <mesh position={[0, .53, 0]}><boxGeometry args={[.7, .05, .55]}/><meshStandardMaterial color="#b8c5b9"/></mesh>
      <InfraLabel>SURFACE WATER COLLECTION · CONCEPT</InfraLabel>
    </group>
  </group>
}

/** Batch 70 — battery enclosure and standby generator massing. */
export function BackupPowerSystem() {
  return <group>
    <group position={[9.2, 0, 7]}>
      <mesh position={[0, .95, 0]} castShadow><boxGeometry args={[2.6, 1.9, 1.8]}/><meshStandardMaterial color="#b9c5bb" metalness={.12}/></mesh>
      <mesh position={[0, .98, .93]}><boxGeometry args={[1.75, 1.25, .06]}/><meshStandardMaterial color="#71877e" metalness={.18}/></mesh>
      {[-.82, .82].map(x => <mesh key={x} position={[x, .95, .98]}><boxGeometry args={[.08, 1.4, .06]}/><meshStandardMaterial color="#566c64"/></mesh>)}
      <InfraLabel>BATTERY STORAGE · CONCEPT</InfraLabel>
    </group>
    <group position={[13, 0, 7]}>
      <mesh position={[0, .58, 0]} castShadow><boxGeometry args={[1.65, 1.16, 1.45]}/><meshStandardMaterial color="#8d9990" metalness={.18}/></mesh>
      <mesh position={[0, 1.2, -.25]}><cylinderGeometry args={[.09, .09, .8, 10]}/><meshStandardMaterial color="#59645d" metalness={.35}/></mesh>
      <mesh position={[0, .58, .76]}><boxGeometry args={[.9, .55, .06]}/><meshStandardMaterial color="#5c7168"/></mesh>
      <InfraLabel>STANDBY GENERATOR · CONCEPT</InfraLabel>
    </group>
  </group>
}
