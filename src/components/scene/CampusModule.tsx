import { SCENE } from '../../constants/sceneMaterials'
import { AirConditioner, CeilingFan, TubeLight, WallSocket } from './BuildingElectrics'
import { Label } from './ScenePrimitives'

export function CampusModule({angle,index}:{angle:number;index:number}) {
  const width=3.6, depth=5.1
  const isOffice=index<7
  const isClassroom=index===7 || index===8
  const moduleName=isOffice?'ODC WORKSPACE':isClassroom?'TRAINING ROOM':index===9?'CONFERENCE':index===10?'RECEPTION':index===11?'LIBRARY':'SUPPORT'
  const floorColor=isOffice?'#c5cbc8':isClassroom?'#cdd4d0':index===11?'#b8c0b4':'#c9d0cc'
  return <group position={[Math.sin(angle)*13.15,0,Math.cos(angle)*13.15]} rotation={[0,angle,0]}>
    <mesh position={[0,.12,0]} receiveShadow><boxGeometry args={[width,.24,depth]}/><meshStandardMaterial color={SCENE.stoneDark} roughness={.9}/></mesh>
    <mesh position={[0,.252,0]} receiveShadow><boxGeometry args={[width-.34,.018,depth-.34]}/><meshStandardMaterial color={floorColor} roughness={.94}/></mesh>
    {[-1,1].map(side=><mesh key={'interior-skirting-'+side} position={[side*1.61,.34,0]}><boxGeometry args={[.045,.16,depth-.28]}/><meshStandardMaterial color={SCENE.trim} roughness={.9}/></mesh>)}
    <mesh position={[0,.34,2.43]}><boxGeometry args={[width-.28,.16,.045]}/><meshStandardMaterial color={SCENE.trim} roughness={.9}/></mesh>
    <mesh position={[0,1.65,depth/2-.08]}><boxGeometry args={[width,3.05,.16]}/><meshStandardMaterial color={SCENE.campusWall}/></mesh>
    {[-1,1].map(side=><mesh key={side} position={[side*(width/2-.08),1.65,0]}><boxGeometry args={[.16,3.05,depth]}/><meshStandardMaterial color={SCENE.wallAccent}/></mesh>)}
    {[-1,1].map(side=><mesh key={'inner-wall-'+side} position={[side*1.22,1.65,-depth/2+.08]}><boxGeometry args={[.96,3.05,.16]}/><meshStandardMaterial color={SCENE.wallAccent}/></mesh>)}
    {/* Room doors face the shared internal courtyard; the outward-facing wall remains closed. */}
    {/* Inward-facing door leaf is swung fully into the room, keeping the courtyard doorway clear. */}
    <group position={[0,0,-depth/2+.02]}>
      {[-.55,.55].map(side=><mesh key={'inner-door-jamb-'+side} position={[side,1.12,0]}><boxGeometry args={[.1,2.24,.2]}/><meshStandardMaterial color={SCENE.trim}/></mesh>)}
      <mesh position={[0,2.25,0]}><boxGeometry args={[1.2,.14,.2]}/><meshStandardMaterial color={SCENE.trim}/></mesh>
      <group position={[-.5,1.08,0]} rotation={[0,Math.PI/2,0]}>
        <mesh position={[.46,0,.045]} castShadow><boxGeometry args={[.9,2.0,.085]}/><meshStandardMaterial color={SCENE.door} roughness={.76}/></mesh>
        <mesh position={[.46,0,.092]}><boxGeometry args={[.72,1.78,.018]}/><meshStandardMaterial color={SCENE.steel} roughness={.82}/></mesh>
        <mesh position={[.82,0,.11]}><boxGeometry args={[.045,.16,.055]}/><meshStandardMaterial color={SCENE.tealSoft} metalness={.55} roughness={.32}/></mesh>
        <mesh position={[.08,.72,.045]}><boxGeometry args={[.045,.16,.12]}/><meshStandardMaterial color={SCENE.tealSoft} metalness={.55} roughness={.32}/></mesh>
        <mesh position={[.08,-.72,.045]}><boxGeometry args={[.045,.16,.12]}/><meshStandardMaterial color={SCENE.tealSoft} metalness={.55} roughness={.32}/></mesh>
      </group>
      <mesh position={[0,2.68,.06]}><boxGeometry args={[1.15,.55,.12]}/><meshStandardMaterial color={SCENE.glass} metalness={.1} roughness={.22}/></mesh>
      <mesh position={[.36,1.1,-.055]}><sphereGeometry args={[.045,8,6]}/><meshStandardMaterial color={SCENE.tealSoft} metalness={.5}/></mesh>
    </group>
    {/* Room identification is mounted above the courtyard-facing entrance only. */}
    <group position={[0,2.62,-depth/2-.22]}>
      <mesh><boxGeometry args={[1.18,.38,.07]}/><meshStandardMaterial color={SCENE.plaque} roughness={.72}/></mesh>
      <mesh position={[0,0,.041]}><boxGeometry args={[1.04,.26,.018]}/><meshStandardMaterial color={SCENE.plaqueFace} roughness={.82}/></mesh>
      <Label>{'ROOM '+String(index+1).padStart(2,'0')}</Label>
    </group>
    {/* A slim threshold strip clarifies the transition from courtyard path into the room. */}
    <mesh position={[0,.19,-depth/2-.24]}><boxGeometry args={[1.22,.08,.42]}/><meshStandardMaterial color={SCENE.path} roughness={1}/></mesh>
    <mesh position={[0,3.22,0]} castShadow><boxGeometry args={[width+.22,.22,depth+.22]}/><meshStandardMaterial color={SCENE.roof} roughness={.8}/></mesh>
    {/* Room electrics — wall tubes + fan + sockets + split AC */}
    <TubeLight position={[-(width / 2 - 0.12), 2.9, -0.6]} length={1.35} rotationY={Math.PI / 2} />
    <TubeLight position={[width / 2 - 0.12, 2.9, 0.5]} length={1.35} rotationY={-Math.PI / 2} />
    <CeilingFan position={[0, 2.95, 0.4]} />
    <AirConditioner position={[0, 2.55, depth / 2 - 0.2]} rotationY={Math.PI} width={0.9} />
    <WallSocket position={[-(width / 2 - 0.12), 0.42, 0.6]} rotationY={Math.PI / 2} />
    <WallSocket position={[width / 2 - 0.12, 0.42, -0.4]} rotationY={-Math.PI / 2} />
    <WallSocket position={[0.8, 0.42, depth / 2 - 0.14]} rotationY={Math.PI} />
    <mesh position={[0,2.0,depth/2+.015]}><boxGeometry args={[1.8,.85,.045]}/><meshStandardMaterial color={SCENE.glass} metalness={.1} roughness={.22}/></mesh>
    {/* Exterior glazing receives a restrained frame and mullion grid; the wall remains closed. */}
    <group position={[0,2.0,depth/2+.052]}>
      <mesh position={[0,.46,0]}><boxGeometry args={[1.94,.075,.09]}/><meshStandardMaterial color={SCENE.trim} metalness={.18} roughness={.62}/></mesh>
      <mesh position={[0,-.46,0]}><boxGeometry args={[1.94,.075,.09]}/><meshStandardMaterial color={SCENE.trim} metalness={.18} roughness={.62}/></mesh>
      {[-.96,.96].map(x=><mesh key={'window-side-frame-'+x} position={[x,0,0]}><boxGeometry args={[.075,.98,.09]}/><meshStandardMaterial color={SCENE.trim} metalness={.18} roughness={.62}/></mesh>)}
      {[-.32,.32].map(x=><mesh key={'window-mullion-'+x} position={[x,0,.012]}><boxGeometry args={[.045,.84,.075]}/><meshStandardMaterial color={SCENE.steel} metalness={.16} roughness={.62}/></mesh>)}
      <mesh position={[0,0,.012]}><boxGeometry args={[1.84,.045,.075]}/><meshStandardMaterial color={SCENE.steel} metalness={.16} roughness={.62}/></mesh>
      <mesh position={[0,-.53,.015]}><boxGeometry args={[2.02,.08,.16]}/><meshStandardMaterial color={SCENE.stoneDark} roughness={.86}/></mesh>
    </group>
    {/* Exterior-facing facade piers and base / head bands add a clear frame without opening the wall. */}
    {[-1,1].map(side=><mesh key={'outer-facade-pier-'+side} position={[side*(width/2-.12),1.65,depth/2+.055]} castShadow>
      <boxGeometry args={[.2,2.9,.22]}/><meshStandardMaterial color={SCENE.wallAccent} roughness={.88}/>
    </mesh>)}
    <mesh position={[0,.29,depth/2+.055]}><boxGeometry args={[width-.12,.18,.22]}/><meshStandardMaterial color={SCENE.wallAccent} roughness={.88}/></mesh>
    <mesh position={[0,3.0,depth/2+.055]}><boxGeometry args={[width-.12,.18,.22]}/><meshStandardMaterial color={SCENE.wallAccent} roughness={.88}/></mesh>
    <mesh position={[0,2.72,depth/2+.39]} castShadow><boxGeometry args={[2.5,.12,.78]}/><meshStandardMaterial color={SCENE.roofMetal} roughness={.82}/></mesh>
    {[-1,1].map(side=><group key={'window-shade-fin-'+side}>
      <mesh position={[side*1.12,2.02,depth/2+.22]} castShadow><boxGeometry args={[.1,1.28,.32]}/><meshStandardMaterial color={SCENE.trim} roughness={.78}/></mesh>
      <mesh position={[side*.82,2.64,depth/2+.22]}><boxGeometry args={[.1,.48,.12]}/><meshStandardMaterial color={SCENE.trim} roughness={.78}/></mesh>
    </group>)}
    {/* Conceptual rainwater collection details along the exterior roof edge; no drainage capacity is implied. */}
    <mesh position={[0,3.08,depth/2+.24]}><boxGeometry args={[width+.18,.12,.16]}/><meshStandardMaterial color={SCENE.roofMetal} metalness={.12} roughness={.7}/></mesh>
    {[-1,1].map(side=><mesh key={'gutter-end-'+side} position={[side*(width/2+.02),3.08,depth/2+.24]}><boxGeometry args={[.08,.16,.2]}/><meshStandardMaterial color={SCENE.roofMetal} metalness={.12} roughness={.7}/></mesh>)}
    <group position={[width/2-.28,1.62,depth/2+.25]}>
      <mesh><cylinderGeometry args={[.045,.045,2.82,8]}/><meshStandardMaterial color={SCENE.steel} metalness={.18} roughness={.62}/></mesh>
      {[-.82,0,.82].map(y=><mesh key={'downpipe-clip-'+y} position={[0,y,0]}><torusGeometry args={[.052,.012,6,12]}/><meshStandardMaterial color={SCENE.trim} metalness={.25}/></mesh>)}
      <mesh position={[0,-1.43,.04]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[.07,.025,6,12,Math.PI/2]}/><meshStandardMaterial color={SCENE.steel} metalness={.18}/></mesh>
    </group>
    {isOffice && [-.85,.85].flatMap(x=>[-.82,.82].map(z=><group key={x+'-'+z} position={[x,.25,z]}>
      <mesh position={[0,.55,0]}><boxGeometry args={[1.15,.12,.62]}/><meshStandardMaterial color="#987c5d" roughness={.76}/></mesh>
      {[-.48,.48].flatMap(dx=>[-.22,.22].map(dz=><mesh key={dx+'-'+dz} position={[dx,.28,dz]}><boxGeometry args={[.06,.55,.06]}/><meshStandardMaterial color="#5b655b"/></mesh>))}
      <mesh position={[0,1.0,-.18]}><boxGeometry args={[.48,.36,.045]}/><meshStandardMaterial color="#354a48" metalness={.18} roughness={.28}/></mesh>
      <mesh position={[0,.83,-.18]}><boxGeometry args={[.12,.2,.12]}/><meshStandardMaterial color="#59665e"/></mesh>
      <mesh position={[0,.61,-.35]}><boxGeometry args={[.42,.035,.16]}/><meshStandardMaterial color="#b9b8ad"/></mesh>
      <mesh position={[.32,.62,-.3]}><sphereGeometry args={[.035,8,6]}/><meshStandardMaterial color="#343a36"/></mesh>
      <mesh position={[0,.25,.58]}><cylinderGeometry args={[.22,.22,.48,10]}/><meshStandardMaterial color="#687e72"/></mesh>
      <mesh position={[0,.58,.79]}><boxGeometry args={[.42,.48,.1]}/><meshStandardMaterial color="#536d5b"/></mesh>
      {[-.25,.25].map(side=><mesh key={'chair-arm-'+side} position={[side,.48,.59]}><boxGeometry args={[.07,.08,.42]}/><meshStandardMaterial color="#536d5b"/></mesh>)}
    </group>))}
    {isClassroom && <>
      {Array.from({length:6},(_,i)=><group key={'class-desk-'+i} position={[-1.2+(i%2)*2.4,.25,-1.45+Math.floor(i/2)*1.25]}>
        <mesh position={[0,.55,0]}><boxGeometry args={[1.0,.1,.48]}/><meshStandardMaterial color="#a68b66" roughness={.78}/></mesh>
        <mesh position={[0,.25,.43]}><boxGeometry args={[.42,.5,.08]}/><meshStandardMaterial color="#687e72"/></mesh>
        <mesh position={[0,.34,.72]}><boxGeometry args={[.42,.09,.42]}/><meshStandardMaterial color="#687e72"/></mesh>
        <mesh position={[0,.68,.91]}><boxGeometry args={[.42,.55,.09]}/><meshStandardMaterial color="#536d5b"/></mesh>
        <mesh position={[0,.61,-.12]}><boxGeometry args={[.36,.025,.12]}/><meshStandardMaterial color="#d8d5ca"/></mesh>
      </group>)}
      <mesh position={[0,1.8,-2.36]}><boxGeometry args={[2.5,1.0,.07]}/><meshStandardMaterial color="#e5e3d8"/></mesh>
      <mesh position={[0,1.8,-2.31]}><boxGeometry args={[2.3,.82,.025]}/><meshStandardMaterial color="#426d68"/></mesh>
      <mesh position={[0,.55,1.65]}><boxGeometry args={[1.5,.9,.65]}/><meshStandardMaterial color="#8b7557"/></mesh>
    </>}
    {index===9 && <>
      <mesh position={[0,.82,0]}><boxGeometry args={[2.15,.12,1.15]}/><meshStandardMaterial color="#876b4d" roughness={.72}/></mesh>
      {[-.88,.88].flatMap(x=>[-.38,.38].map(z=><mesh key={'conference-leg-'+x+'-'+z} position={[x,.43,z]}><boxGeometry args={[.09,.72,.09]}/><meshStandardMaterial color="#5b655b"/></mesh>))}
      <mesh position={[0,.91,-.48]}><boxGeometry args={[1.15,.035,.12]}/><meshStandardMaterial color="#c9b58e"/></mesh>
      {Array.from({length:6},(_,i)=>{
        const angle=i*Math.PI/3
        return <group key={'meeting-chair-'+i} position={[Math.sin(angle)*1.35,.2,Math.cos(angle)*.78]}>
          <mesh position={[0,.42,0]}><boxGeometry args={[.42,.12,.42]}/><meshStandardMaterial color="#667a70"/></mesh>
          <mesh position={[0,.68,-.18]}><boxGeometry args={[.42,.48,.08]}/><meshStandardMaterial color="#53685d"/></mesh>
        </group>
      })}
    </>}
    {index===10 && <>
      <mesh position={[0,.72,-.45]}><boxGeometry args={[2.4,.95,.65]}/><meshStandardMaterial color="#8c7355"/></mesh>
      <mesh position={[0,1.22,-.45]}><boxGeometry args={[2.5,.08,.72]}/><meshStandardMaterial color="#b49a72"/></mesh>
      <mesh position={[0,1.15,1.15]}><boxGeometry args={[.55,.65,.55]}/><meshStandardMaterial color="#536d5b"/></mesh>
      <mesh position={[0,1.62,-.18]}><boxGeometry args={[.62,.38,.045]}/><meshStandardMaterial color="#263b3b" metalness={.18} roughness={.3}/></mesh>
      <mesh position={[.82,.4,1.15]}><boxGeometry args={[.72,.08,.52]}/><meshStandardMaterial color="#8c7355"/></mesh>
      <mesh position={[.82,.68,1.34]}><boxGeometry args={[.72,.48,.08]}/><meshStandardMaterial color="#536d5b"/></mesh>
    </>}
    {index===11 && <group position={[0,0,1.35]}>
      <mesh position={[0,.82,0]}><boxGeometry args={[1.5,.1,.62]}/><meshStandardMaterial color="#987c5d"/></mesh>
      {[-.62,.62].map(x=><mesh key={x} position={[x,.42,0]}><boxGeometry args={[.07,.8,.07]}/><meshStandardMaterial color="#5b655b"/></mesh>)}
      {[-.48,.48].map(x=><group key={x} position={[x,0,.68]}>
        <mesh position={[0,.35,0]}><boxGeometry args={[.42,.1,.42]}/><meshStandardMaterial color="#687e72"/></mesh>
        <mesh position={[0,.68,.18]}><boxGeometry args={[.42,.55,.08]}/><meshStandardMaterial color="#536d5b"/></mesh>
      </group>)}
    </group>}
    {index===11 && [-1,1].map(side=><group key={'library-shelf-'+side} position={[side*1.5,.0,-.55]}>
      <mesh position={[0,1.15,0]}><boxGeometry args={[.28,2.25,2.7]}/><meshStandardMaterial color="#806548"/></mesh>
      {[.45,1.05,1.65].map(y=><mesh key={y} position={[0,y,0]}><boxGeometry args={[.42,.07,2.7]}/><meshStandardMaterial color="#a98a62"/></mesh>)}
      {Array.from({length:8},(_,i)=><mesh key={'book-'+i} position={[0,.68+(i%3)*.6,-1.05+i*.3]}><boxGeometry args={[.2,.36,.2]}/><meshStandardMaterial color={['#9b5948','#526e76','#b39b68'][i%3]}/></mesh>)}
    </group>)}
    {(index===12 || index===13 || index===14 || index===15) && <>
      <mesh position={[0,.85,0]}><boxGeometry args={[1.7,1.25,.55]}/><meshStandardMaterial color="#8c7659"/></mesh>
      <mesh position={[0,1.52,0]}><boxGeometry args={[1.8,.08,.62]}/><meshStandardMaterial color="#b49a72"/></mesh>
      <mesh position={[-.62,1.1,.34]}><boxGeometry args={[.055,.65,.055]}/><meshStandardMaterial color="#6e5942"/></mesh>
      <mesh position={[.62,1.1,.34]}><boxGeometry args={[.055,.65,.055]}/><meshStandardMaterial color="#6e5942"/></mesh>
    </>}
    {/* Conceptual acoustic ceiling rafts sit below the roof slab and leave the central light fitting clear. */}
    {[-.85,.85].flatMap(x=>[-1.65,0,1.65].map(z=><mesh key={'ceiling-raft-'+x+'-'+z} position={[x,3.015,z]}>
      <boxGeometry args={[1.48,.045,1.38]}/><meshStandardMaterial color="#d9d7cb" roughness={.92}/>
    </mesh>))}
    {[-1,1].map(side=><mesh key={'ceiling-edge-trim-'+side} position={[side*1.72,3.015,0]}><boxGeometry args={[.045,.055,4.72]}/><meshStandardMaterial color="#a9aa9c" roughness={.8}/></mesh>)}
    <mesh position={[0,2.88,-.25]}><boxGeometry args={[.7,.06,.42]}/><meshStandardMaterial color="#f0e5c4" emissive="#e2d29a" emissiveIntensity={.72}/></mesh>
    <pointLight position={[0,2.62,-.1]} color="#ffe7bd" intensity={.48} distance={5.8} decay={2}/>
    <mesh position={[0,2.94,-.25]}><boxGeometry args={[.9,.035,.58]}/><meshStandardMaterial color="#e9e4d4" emissive="#e8d9ae" emissiveIntensity={.22}/></mesh>
    <Label>{moduleName}</Label>
  </group>
}
