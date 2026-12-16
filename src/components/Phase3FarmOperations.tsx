import { Html } from '@react-three/drei'

function Marker({children,position}:{children:string;position:[number,number,number]}) {
  return <Html center position={position} distanceFactor={30} style={{pointerEvents:'none',whiteSpace:'nowrap'}}>
    <div className="scene-label">{children}</div>
  </Html>
}

function LoadingRamp() {
  return <group position={[-20,0,8.5]}>
    {/* Low approach apron, sloped loading deck and guarded side rails. */}
    <mesh position={[0,.12,0]} receiveShadow><boxGeometry args={[5.2,.22,4.2]}/><meshStandardMaterial color="#aaa18a" roughness={1}/></mesh>
    <mesh position={[0,.62,-.65]} rotation={[-.16,0,0]} castShadow><boxGeometry args={[2.5,.18,3.8]}/><meshStandardMaterial color="#b9ad91" roughness={.9}/></mesh>
    {[-1,1].map(side=><group key={side}>
      <mesh position={[side*1.35,.88,-.65]} rotation={[-.16,0,0]}><boxGeometry args={[.12,.62,3.8]}/><meshStandardMaterial color="#806548"/></mesh>
      {[-2.1,-1.2,-.3,.6,1.5].map(z=><mesh key={z} position={[side*1.35,.5,z]}><boxGeometry args={[.16,.16,.16]}/><meshStandardMaterial color="#6d755e"/></mesh>)}
    </group>)}
    <mesh position={[0,.48,-2.05]}><boxGeometry args={[2.8,.82,.16]}/><meshStandardMaterial color="#806548"/></mesh>
    <mesh position={[0,.48,1.45]}><boxGeometry args={[2.8,.82,.16]}/><meshStandardMaterial color="#806548"/></mesh>
    <mesh position={[0,.2,2.25]}><boxGeometry args={[3.6,.16,1.2]}/><meshStandardMaterial color="#c2b69a" roughness={1}/></mesh>
    <Marker position={[0,2.0,-.4]}>LIVESTOCK LOADING RAMP · CONCEPT</Marker>
  </group>
}

function CompostBays() {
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

function FeedDistribution() {
  return <group position={[-21,0,1.1]}>
    {[ -1.35,1.35 ].map((x,i)=><group key={x} position={[x,0,0]}>
      <mesh position={[0,1.15,0]} castShadow><cylinderGeometry args={[.72,.84,2.3,16]}/><meshStandardMaterial color="#b7b9a7" roughness={.65}/></mesh>
      <mesh position={[0,2.34,0]}><coneGeometry args={[.78,.42,16]}/><meshStandardMaterial color="#657a6b" roughness={.75}/></mesh>
      <mesh position={[0,.18,0]}><cylinderGeometry args={[.88,.88,.18,16]}/><meshStandardMaterial color="#657a6b"/></mesh>
      <mesh position={[0,.25,.82]}><boxGeometry args={[.58,.22,.35]}/><meshStandardMaterial color="#8c9b8c"/></mesh>
      <Marker position={[0,2.95,0]}>{i===0?'CATTLE FEED':'GOAT FEED'}</Marker>
    </group>)}
    <mesh position={[0,.12,2.0]}><boxGeometry args={[5.8,.2,1.1]}/><meshStandardMaterial color="#b9ad91" roughness={1}/></mesh>
    <Marker position={[0,3.3,2.0]}>COVERED FEED DISPENSING POINTS · CONCEPT</Marker>
  </group>
}

function PoultryBiosecurity() {
  return <group position={[12,0,7.4]}>
    <mesh position={[0,.1,0]} receiveShadow><boxGeometry args={[4.8,.2,3.4]}/><meshStandardMaterial color="#b9ad91" roughness={1}/></mesh>
    <mesh position={[0,1.35,-.65]} castShadow><boxGeometry args={[3.6,2.5,1.8]}/><meshStandardMaterial color="#d0bd96" roughness={.9}/></mesh>
    <mesh position={[0,2.65,-.65]}><boxGeometry args={[3.9,.16,2.1]}/><meshStandardMaterial color="#657a6b"/></mesh>
    <mesh position={[0,1.05,.32]}><boxGeometry args={[1.0,2.0,.08]}/><meshStandardMaterial color="#6e5942"/></mesh>
    <mesh position={[-1.18,.32,.78]}><boxGeometry args={[.8,.22,.52]}/><meshStandardMaterial color="#779a9b"/></mesh>
    <mesh position={[1.18,.32,.78]}><boxGeometry args={[.8,.22,.52]}/><meshStandardMaterial color="#8c9b8c"/></mesh>
    <mesh position={[0,.24,1.35]}><boxGeometry args={[2.4,.12,.48]}/><meshStandardMaterial color="#657a6b"/></mesh>
    <Marker position={[0,3.25,-.6]}>POULTRY HYGIENE ENTRY · CONCEPT</Marker>
    <Marker position={[-1.2,.8,.9]}>BOOT DIP</Marker>
    <Marker position={[1.2,.8,.9]}>HANDWASH</Marker>
  </group>
}

function GreenhouseWorkstation() {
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
      {[-8,-4,0,4,8].map((x,i)=><group key={x} position={[x,0,0]}>
        <mesh><boxGeometry args={[.1,.08,5.2]}/><meshStandardMaterial color="#5d8990" metalness={.15}/></mesh>
        {[-1,1].map(side=><mesh key={side} position={[0,.12,side*1.8]}><cylinderGeometry args={[.055,.055,.32,7]}/><meshStandardMaterial color="#779a9b"/></mesh>)}
      </group>)}
      <mesh position={[-10,.28,-1.0]}><boxGeometry args={[.65,.55,.5]}/><meshStandardMaterial color="#6c8378"/></mesh>
      <Marker position={[0,1.0,0]}>IRRIGATION HEADER + DRIP LATERALS · CONCEPT</Marker>
    </group>
    <group position={[20.8,.0,2.2]}>
      <mesh position={[0,.65,2.8]}><boxGeometry args={[2.4,1.3,.12]}/><meshStandardMaterial color="#8c9b8c"/></mesh>
      <mesh position={[0,1.35,2.8]}><boxGeometry args={[2.8,.12,.7]}/><meshStandardMaterial color="#657a6b"/></mesh>
      <Marker position={[0,2.0,2.8]}>WASH / PACK BENCH</Marker>
    </group>
  </group>
}

export default function Phase3FarmOperations() {
  return <group>
    <LoadingRamp/>
    <CompostBays/>
    <FeedDistribution/>
    <PoultryBiosecurity/>
    <GreenhouseWorkstation/>
  </group>
}
