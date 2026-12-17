import { Html } from '@react-three/drei'
import { HygieneEntryInterior } from './scene/HygieneEntryInterior'

function Marker({children,position}:{children:string;position:[number,number,number]}) {
  return <Html center position={position} distanceFactor={30} style={{pointerEvents:'none',whiteSpace:'nowrap'}}>
    <div className="scene-label">{children}</div>
  </Html>
}

export function LoadingRamp() {
  return <group position={[-22.5,0,8.5]}>
    {/* Low approach apron, sloped loading deck and guarded side rails. */}
    <mesh position={[0,.12,0]} receiveShadow><boxGeometry args={[3.8,.22,4.2]}/><meshStandardMaterial color="#aaa18a" roughness={1}/></mesh>
    <mesh position={[0,.62,-.65]} rotation={[-.16,0,0]} castShadow><boxGeometry args={[2.2,.18,3.8]}/><meshStandardMaterial color="#b9ad91" roughness={.9}/></mesh>
    {[-1,1].map(side=><group key={side}>
      <mesh position={[side*1.15,.88,-.65]} rotation={[-.16,0,0]}><boxGeometry args={[.12,.62,3.8]}/><meshStandardMaterial color="#806548"/></mesh>
      {[-2.1,-1.2,-.3,.6,1.5].map(z=><mesh key={z} position={[side*1.35,.5,z]}><boxGeometry args={[.16,.16,.16]}/><meshStandardMaterial color="#6d755e"/></mesh>)}
    </group>)}
    <mesh position={[0,.48,-2.05]}><boxGeometry args={[2.4,.82,.16]}/><meshStandardMaterial color="#806548"/></mesh>
    <mesh position={[0,.48,1.45]}><boxGeometry args={[2.8,.82,.16]}/><meshStandardMaterial color="#806548"/></mesh>
    <mesh position={[0,.2,2.25]}><boxGeometry args={[3.6,.16,1.2]}/><meshStandardMaterial color="#c2b69a" roughness={1}/></mesh>
    <Marker position={[0,2.0,-.4]}>LIVESTOCK LOADING RAMP · CONCEPT</Marker>
  </group>
}

export function CompostBays() {
  return <group position={[17,0,7.2]}>
    <mesh position={[0,.1,0]} receiveShadow><boxGeometry args={[9.2,.2,5.6]}/><meshStandardMaterial color="#aaa18a" roughness={1}/></mesh>
    {[ -3.05,0,3.05 ].map((x,i)=><group key={x} position={[x,0,0]}>
      <mesh position={[0,.68,-2.55]}><boxGeometry args={[.16,1.36,.16]}/><meshStandardMaterial color="#82745d"/></mesh>
      <mesh position={[0,.68,2.55]}><boxGeometry args={[.16,1.36,.16]}/><meshStandardMaterial color="#82745d"/></mesh>
      <mesh position={[0,.68,0]}><boxGeometry args={[.16,1.36,5.1]}/><meshStandardMaterial color="#9b8a6b"/></mesh>
      <mesh position={[0,.68,0]}><boxGeometry args={[5.9,.12,.12]}/><meshStandardMaterial color="#806548"/></mesh>
      <mesh position={[0,.2,0]}><boxGeometry args={[2.8,.28,4.6]}/><meshStandardMaterial color={['#705a3f','#806548','#66523b'][i]} roughness={1}/></mesh>
      {Array.from({length:7},(_,j)=><mesh key={j} position={[-1.05+(j%4)*.7,.42, -.9+Math.floor(j/4)*1.3]} rotation={[0,j*.4,0]}><dodecahedronGeometry args={[.28,0]}/><meshStandardMaterial color={i===1?'#8a7049':'#6d573c'} roughness={1}/></mesh>)}
      <Marker position={[0,1.65,0]}>{['FRESH','ACTIVE','MATURE'][i]}</Marker>
    </group>)}
    <mesh position={[0,.14,3.05]}><boxGeometry args={[8.8,.18,.7]}/><meshStandardMaterial color="#c2b69a" roughness={1}/></mesh>
    <Marker position={[0,2.5,-3.3]}>THREE-BAY COMPOSTING AREA · CONCEPT</Marker>
  </group>
}

export function FeedDistribution() {
  return <group position={[-22.6,0,1.1]}>
    {[ -1.15,1.15 ].map((x,i)=><group key={x} position={[x,0,0]}>
      <mesh position={[0,1.15,0]} castShadow><cylinderGeometry args={[.72,.84,2.3,16]}/><meshStandardMaterial color="#b7b9a7" roughness={.65}/></mesh>
      <mesh position={[0,2.34,0]}><coneGeometry args={[.78,.42,16]}/><meshStandardMaterial color="#657a6b" roughness={.75}/></mesh>
      <mesh position={[0,.18,0]}><cylinderGeometry args={[.88,.88,.18,16]}/><meshStandardMaterial color="#657a6b"/></mesh>
      <mesh position={[0,.25,.82]}><boxGeometry args={[.58,.22,.35]}/><meshStandardMaterial color="#8c9b8c"/></mesh>
      <Marker position={[0,2.95,0]}>{i===0?'CATTLE FEED':'GOAT FEED'}</Marker>
    </group>)}
    <mesh position={[0,.12,2.0]}><boxGeometry args={[4.0,.2,1.1]}/><meshStandardMaterial color="#b9ad91" roughness={1}/></mesh>
    <Marker position={[0,3.3,2.0]}>COVERED FEED DISPENSING POINTS · CONCEPT</Marker>
  </group>
}

/** Walk-in hygiene vestibule at the hen-house approach (was a solid empty box). */
export function PoultryBiosecurity() {
  const w = 4.2
  const d = 3.2
  const h = 2.45
  const doorW = 1.15
  const front = d / 2
  const wall = '#d0bd96'
  return (
    <group position={[12, 0, 7.4]}>
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <boxGeometry args={[w + 0.2, 0.16, d + 0.2]} /><meshStandardMaterial color="#b9ad91" roughness={1} />
      </mesh>
      {([-1, 1] as const).map(s => (
        <mesh key={s} position={[s * (w / 2 - 0.08), h / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.16, h, d]} /><meshStandardMaterial color={wall} roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[0, h / 2, -front + 0.08]} castShadow receiveShadow>
        <boxGeometry args={[w, h, 0.16]} /><meshStandardMaterial color={wall} roughness={0.9} />
      </mesh>
      {([-1, 1] as const).map(s => (
        <mesh key={`f${s}`} position={[s * (doorW / 2 + (w - doorW) / 4), h / 2, front - 0.08]} castShadow>
          <boxGeometry args={[(w - doorW) / 2, h, 0.16]} /><meshStandardMaterial color={wall} roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[0, h - 0.16, front - 0.08]}>
        <boxGeometry args={[doorW + 0.2, 0.32, 0.18]} /><meshStandardMaterial color={wall} />
      </mesh>
      <group position={[doorW / 2 - 0.04, 0, front - 0.08]} rotation={[0, -1.05, 0]}>
        <mesh position={[0.5, 1.0, 0]} castShadow>
          <boxGeometry args={[1.0, 2.0, 0.06]} /><meshStandardMaterial color="#6e5942" roughness={0.82} />
        </mesh>
      </group>
      <mesh position={[0, h + 0.08, 0]} castShadow>
        <boxGeometry args={[w + 0.35, 0.16, d + 0.35]} /><meshStandardMaterial color="#657a6b" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.06, front + 0.55]} receiveShadow>
        <boxGeometry args={[doorW + 1.0, 0.1, 0.9]} /><meshStandardMaterial color="#b9ad91" roughness={1} />
      </mesh>
      <HygieneEntryInterior />
      <Marker position={[0, 3.1, 0]}>HYGIENE ENTRY · BOOT DIP / PPE / HANDWASH</Marker>
    </group>
  )
}

export function GreenhouseWorkstation() {
  return <group>
    <group position={[6,0,8]}>
      <mesh position={[0,.82,0]}><boxGeometry args={[4.2,.16,1.25]}/><meshStandardMaterial color="#8b7658"/></mesh>
      {[-1.8,1.8].map(x=><mesh key={x} position={[x,.4,0]}><boxGeometry args={[.12,.8,1.0]}/><meshStandardMaterial color="#657a6b"/></mesh>)}
      {Array.from({length:8},(_,i)=><group key={i} position={[-1.65+(i%4)*1.1,.94,(i<4?-.28:.28)]}>
        <mesh><boxGeometry args={[.72,.16,.34]}/><meshStandardMaterial color="#8c7454"/></mesh>
        <mesh position={[0,.22,0]}><cylinderGeometry args={[.07,.1,.36,7]}/><meshStandardMaterial color="#47784a"/></mesh>
        <mesh position={[-.12,.32,0]}><sphereGeometry args={[.15,7,6]}/><meshStandardMaterial color="#6e9a58"/></mesh>
      </group>)}
      <Marker position={[0,1.8,0]}>SEEDLING / POTTING BENCH</Marker>
    </group>
    {/* Main irrigation header, branch lines and small control manifold. */}
    <group position={[-11,.22,8]}>
      <mesh><boxGeometry args={[21,.12,.12]}/><meshStandardMaterial color="#5d8990" metalness={.15}/></mesh>
      {[-8,-4,0,4,8].map((x)=><group key={x} position={[x,0,0]}>
        <mesh><boxGeometry args={[.1,.08,5.2]}/><meshStandardMaterial color="#5d8990" metalness={.15}/></mesh>
        {[-1,1].map(side=><mesh key={side} position={[0,.12,side*1.8]}><cylinderGeometry args={[.055,.055,.32,7]}/><meshStandardMaterial color="#779a9b"/></mesh>)}
      </group>)}
      <mesh position={[-10,.28,-1.0]}><boxGeometry args={[.65,.55,.5]}/><meshStandardMaterial color="#6c8378"/></mesh>
      <Marker position={[0,1.0,0]}>IRRIGATION HEADER + DRIP LATERALS · CONCEPT</Marker>
    </group>
    {/* Wash / pack moved inside CropHandlingShed — outdoor massing here was blocking the door. */}
  </group>
}
