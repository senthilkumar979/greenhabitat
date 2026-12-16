import { Html } from '@react-three/drei'

type OutbuildingProps = {
  position: [number, number, number]
  width: number
  depth: number
  height?: number
  wall?: string
  roof?: string
  label: string
  doorWidth?: number
}

function GableOutbuilding({position,width,depth,height=2.7,wall='#c8bea7',roof='#52695b',label,doorWidth=1.35}:OutbuildingProps) {
  const rise=Math.min(1.05,width*.16)
  const half=width/2
  const angle=Math.atan2(rise,half)
  const slope=Math.hypot(half,rise)
  return <group position={position}>
    <mesh position={[0,height/2,0]} castShadow receiveShadow>
      <boxGeometry args={[width,height,depth]}/>
      <meshStandardMaterial color={wall} roughness={.9}/>
    </mesh>
    <mesh position={[-width/4,height+rise/2,0]} rotation={[0,0,angle]} castShadow>
      <boxGeometry args={[slope,.16,depth+.35]}/>
      <meshStandardMaterial color={roof} roughness={.82}/>
    </mesh>
    <mesh position={[width/4,height+rise/2,0]} rotation={[0,0,-angle]} castShadow>
      <boxGeometry args={[slope,.16,depth+.35]}/>
      <meshStandardMaterial color={roof} roughness={.82}/>
    </mesh>
    <mesh position={[0,height+rise+.08,0]}>
      <boxGeometry args={[.14,.16,depth+.45]}/>
      <meshStandardMaterial color="#35483e"/>
    </mesh>
    <mesh position={[0,doorWidth*.0+1.02,depth/2+.085]}>
      <boxGeometry args={[doorWidth,2.04,.12]}/>
      <meshStandardMaterial color="#6e5942"/>
    </mesh>
    {[-1,1].map(side=><group key={'window-'+side}>
      <mesh position={[side*width*.31,height*.58,depth/2+.09]}>
        <boxGeometry args={[Math.min(.78,width*.18),.58,.08]}/>
        <meshStandardMaterial color="#9fc2bd" metalness={.12} roughness={.28}/>
      </mesh>
      <mesh position={[side*width*.31,height*.58,depth/2+.14]}>
        <boxGeometry args={[Math.min(.9,width*.2),.07,.06]}/>
        <meshStandardMaterial color="#52695b"/>
      </mesh>
    </group>)}
    <mesh position={[0,.11,0]}><boxGeometry args={[width+.18,.22,depth+.18]}/><meshStandardMaterial color="#aaa18a" roughness={1}/></mesh>
    <mesh position={[0,height+rise+.06,depth/2+.12]}><boxGeometry args={[width+.22,.12,.16]}/><meshStandardMaterial color="#596e63"/></mesh>
    <Html center position={[0,height+rise+1.0,0]} distanceFactor={28} style={{pointerEvents:'none',whiteSpace:'nowrap'}}>
      <div className="scene-label">{label}</div>
    </Html>
  </group>
}

// Livestock stores occupy the two existing store-placeholder positions.
export function LivestockStoreBuildings() {
  return <group>
    <GableOutbuilding position={[-22,0,-8]} width={5.2} depth={4.2} label="FEED / TOOL STORE" wall="#b89b70" roof="#52695b"/>
    <GableOutbuilding position={[11,0,-8]} width={4.6} depth={3.8} label="FARM UTILITY STORE" wall="#c2b9a7" roof="#657a6b"/>
  </group>
}

// Egg handling and entry hygiene are spatial placeholders, not a biosecurity layout.
export function PoultryServiceAnnex() {
  return <GableOutbuilding position={[20.1,0,-.2]} width={5.8} depth={4.2} height={2.55} label="EGG COLLECTION / HYGIENE · CONCEPT" wall="#d0bd96" roof="#6c725d" doorWidth={1.2}/>
}

// A covered equipment room is set on the opposite bank from the current filter skid.
export function PondEquipmentShelter() {
  return <GableOutbuilding position={[13,0,7.0]} width={6.2} depth={4.2} height={2.45} label="POND EQUIPMENT ROOM · CONCEPT" wall="#b8c5bb" roof="#526f68" doorWidth={1.25}/>
}

// Small crop handling / potting room, kept east of the greenhouse.
export function CropHandlingShed() {
  return <GableOutbuilding position={[20.6,0,-1.45]} width={6.0} depth={4.2} height={2.55} label="POTTING / CROP HANDLING · CONCEPT" wall="#c6b99b" roof="#667a65" doorWidth={1.3}/>
}

// Facade details upgrade the existing utilities barn without changing its footprint.
export function UtilitiesWorkshopFacade() {
  return <group position={[-4,0,-2]}>
    <mesh position={[0,2.82,4.16]} castShadow><boxGeometry args={[3.5,.16,1.35]}/><meshStandardMaterial color="#657a6b" roughness={.82}/></mesh>
    {[-1,1].map(side=><mesh key={'awning-post-'+side} position={[side*1.55,1.35,4.68]}><boxGeometry args={[.12,2.7,.12]}/><meshStandardMaterial color="#6b705f"/></mesh>)}
    {[-1,1].map(side=><group key={'workshop-vent-'+side} position={[side*3.65,2.05,4.08]}>
      <mesh><boxGeometry args={[1.15,.62,.12]}/><meshStandardMaterial color="#65776a"/></mesh>
      {Array.from({length:6},(_,i)=><mesh key={i} position={[-.46+i*.184,0,.08]}><boxGeometry args={[.045,.52,.06]}/><meshStandardMaterial color="#d6c6a5"/></mesh>)}
    </group>)}
    <mesh position={[0,.12,4.9]}><boxGeometry args={[5.2,.18,1.35]}/><meshStandardMaterial color="#aaa18a" roughness={1}/></mesh>
    <Html center position={[0,4.35,0]} distanceFactor={30} style={{pointerEvents:'none',whiteSpace:'nowrap'}}>
      <div className="scene-label">FARM WORKSHOP · CONCEPT</div>
    </Html>
  </group>
}
