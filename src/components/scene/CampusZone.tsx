import { SCENE } from '../../constants/sceneMaterials'
import { getSceneZoneCenter, getZoneRect } from '../../domain/site/site.geometry'
import { Label, Pad } from './ScenePrimitives'
import { CampusModule } from './CampusModule'

export function CampusCirculation() {
  // The internal courtyard ring is the shared loop; short links reach each inward-facing room door.
  return <group>
    {Array.from({length:16},(_,i)=>{
      const angle=Math.PI*16/180+i*(Math.PI*328/180/15)
      const x=Math.sin(angle)*10.0
      const z=Math.cos(angle)*10.0
      return <group key={'campus-walk-link-'+i} position={[x,.38,z]} rotation={[0,angle,0]}>
        <mesh receiveShadow><boxGeometry args={[1.35,.12,1.35]}/><meshStandardMaterial color={SCENE.path} roughness={1}/></mesh>
        <mesh position={[-.62,.068,0]}><boxGeometry args={[.045,.025,1.28]}/><meshStandardMaterial color={SCENE.stoneDark} roughness={1}/></mesh>
        <mesh position={[.62,.068,0]}><boxGeometry args={[.045,.025,1.28]}/><meshStandardMaterial color={SCENE.stoneDark} roughness={1}/></mesh>
      </group>
    })}
    {/* One clear approach connects the sole north gate to the internal courtyard loop. */}
    <mesh position={[0,.38,14.7]} receiveShadow><boxGeometry args={[1.8,.12,9.8]}/><meshStandardMaterial color={SCENE.path} roughness={1}/></mesh>
    <Label>INTERNAL COURTYARD LOOP + ROOM APPROACHES · CONCEPT</Label>
  </group>
}

export function CampusCourtyardLandscape() {
  // Low planters and benches occupy the courtyard's open annulus, clear of the central feature.
  const benchAngles=[0,Math.PI/2,Math.PI,Math.PI*1.5]
  const planterAngles=[Math.PI/4,Math.PI*3/4,Math.PI*5/4,Math.PI*7/4]
  return <group>
    {benchAngles.map((angle,i)=>{
      const x=Math.sin(angle)*6.35, z=Math.cos(angle)*6.35
      return <group key={'courtyard-bench-'+i} position={[x,.0,z]} rotation={[0,angle,0]}>
        <mesh position={[0,.42,0]} castShadow><boxGeometry args={[2.35,.16,.58]}/><meshStandardMaterial color={SCENE.trim} roughness={.88}/></mesh>
        <mesh position={[0,.78,-.22]} castShadow><boxGeometry args={[2.35,.62,.12]}/><meshStandardMaterial color={SCENE.door} roughness={.9}/></mesh>
        {[-.92,.92].map(side=><mesh key={side} position={[side,.2,0]}><boxGeometry args={[.12,.42,.48]}/><meshStandardMaterial color={SCENE.steel} metalness={.18}/></mesh>)}
        <mesh position={[0,.09,0]}><boxGeometry args={[2.55,.08,.72]}/><meshStandardMaterial color={SCENE.stone} roughness={1}/></mesh>
      </group>
    })}
    {planterAngles.map((angle,i)=>{
      const x=Math.sin(angle)*6.45, z=Math.cos(angle)*6.45
      return <group key={'courtyard-planter-'+i} position={[x,0,z]} rotation={[0,angle,0]}>
        <mesh position={[0,.22,0]} receiveShadow><boxGeometry args={[2.55,.44,1.35]}/><meshStandardMaterial color={SCENE.stoneDark} roughness={1}/></mesh>
        <mesh position={[0,.46,0]}><boxGeometry args={[2.32,.08,1.12]}/><meshStandardMaterial color={SCENE.trim} roughness={1}/></mesh>
        {[-.72,0,.72].map((offset,j)=><group key={offset} position={[offset,.5,0]}>
          <mesh position={[0,.32,0]} castShadow><sphereGeometry args={[.36,9,7]}/><meshStandardMaterial color={j%2?'#628653':'#527947'} roughness={1}/></mesh>
          <mesh position={[.16,.48,.08]} castShadow><sphereGeometry args={[.23,8,7]}/><meshStandardMaterial color="#78965e" roughness={1}/></mesh>
        </group>)}
      </group>
    })}
  </group>
}

export function CampusEntryLearning() {
  // Two compact shaded seating alcoves flank the single central arrival route.
  return <group>
    {[-1,1].map(side=><group key={'entry-learning-'+side} position={[side*4.25,0,17.05]}>
      {[-1,1].flatMap(x=>[-1,1].map(z=><mesh key={'pergola-post-'+x+'-'+z} position={[x*1.25,1.28,z*.88]} castShadow><boxGeometry args={[.12,2.56,.12]}/><meshStandardMaterial color={SCENE.trim} roughness={.82}/></mesh>))}
      <mesh position={[0,2.62,0]} castShadow><boxGeometry args={[2.75,.16,2.05]}/><meshStandardMaterial color={SCENE.roofMetal} roughness={.86}/></mesh>
      {Array.from({length:7},(_,i)=><mesh key={'pergola-slat-'+i} position={[-1.12+i*.37,2.73,0]}><boxGeometry args={[.055,.08,1.95]}/><meshStandardMaterial color={SCENE.steel} roughness={.82}/></mesh>)}
      <mesh position={[0,.48,-.35]}><boxGeometry args={[1.7,.12,.48]}/><meshStandardMaterial color={SCENE.trim} roughness={.88}/></mesh>
      <mesh position={[0,.78,-.52]}><boxGeometry args={[1.7,.52,.1]}/><meshStandardMaterial color={SCENE.door} roughness={.9}/></mesh>
      <mesh position={[0,.48,.48]}><boxGeometry args={[.82,.1,.62]}/><meshStandardMaterial color={SCENE.steel} roughness={.8}/></mesh>
      <mesh position={[0,.08,0]} receiveShadow><boxGeometry args={[2.9,.12,2.25]}/><meshStandardMaterial color={SCENE.path} roughness={1}/></mesh>
      <mesh position={[0,2.88,0]}><boxGeometry args={[.32,.08,.32]}/><meshStandardMaterial color="#e8f0ee" emissive={SCENE.tealSoft} emissiveIntensity={.25}/></mesh>
    </group>)}
  </group>
}

export function Campus({active}:{active:boolean}) {
  const zone=getZoneRect('campus')
  return <group position={getSceneZoneCenter('campus')}>
    <Pad x={0} z={0} w={zone.width} d={zone.depth} color={SCENE.stone} active={active}/>
    <mesh position={[0,.18,0]}><cylinderGeometry args={[18.5,18.5,.32,80]}/><meshStandardMaterial color={SCENE.stoneDark}/></mesh>
    <mesh position={[0,.37,0]} rotation={[Math.PI/2,0,0]}><ringGeometry args={[9.2,10.2,80]}/><meshStandardMaterial color={SCENE.path}/></mesh>
    <mesh position={[0,.14,0]}><cylinderGeometry args={[8.8,8.8,.2,64]}/><meshStandardMaterial color={SCENE.lawn}/></mesh>
    <CampusCirculation/>
    <CampusCourtyardLandscape/>
    <CampusEntryLearning/>
    <mesh position={[0,.26,0]}><cylinderGeometry args={[3.8,3.8,.12,48]}/><meshStandardMaterial color={SCENE.teal}/></mesh>
    {Array.from({length:16},(_,i)=><CampusModule key={i} index={i} angle={Math.PI*16/180+i*(Math.PI*328/180/15)}/>)}
    {Array.from({length:8},(_,i)=>{
      const angle=Math.PI/8+i*Math.PI/4
      const x=Math.sin(angle)*18.6, z=Math.cos(angle)*18.6
      return <group key={'campus-light-'+i} position={[x,0,z]}>
        <mesh position={[0,1.7,0]}><cylinderGeometry args={[.065,.09,3.4,8]}/><meshStandardMaterial color={SCENE.trim} metalness={.4}/></mesh>
        <mesh position={[0,3.45,0]}><sphereGeometry args={[.18,10,8]}/><meshStandardMaterial color="#e8f2f0" emissive={SCENE.tealSoft} emissiveIntensity={.4}/></mesh>
        <pointLight position={[0,3.25,0]} color="#d8ecea" intensity={.22} distance={5.5} decay={2}/>
      </group>
    })}
    {/* Single north-side gateway; the boundary is closed on all other sides. */}
    <group>
      {[-1,1].map(side=><mesh key={'campus-west-east-wall-'+side} position={[side*19.6,.68,0]}><boxGeometry args={[.18,1.36,39.2]}/><meshStandardMaterial color={SCENE.steel} roughness={1}/></mesh>)}
      <mesh position={[0,.68,-19.6]}><boxGeometry args={[39.2,1.36,.18]}/><meshStandardMaterial color={SCENE.steel} roughness={1}/></mesh>
      {[-1,1].map(side=><mesh key={'campus-north-wall-'+side} position={[side*10.7,.68,19.6]}><boxGeometry args={[17.8,1.36,.18]}/><meshStandardMaterial color={SCENE.steel} roughness={1}/></mesh>)}
      {[-1,1].map(side=><mesh key={'campus-gate-post-'+side} position={[side*1.8,.9,19.6]}><boxGeometry args={[.28,1.8,.3]}/><meshStandardMaterial color={SCENE.plaque}/></mesh>)}
      {/* Two leaves are shown swung inward; together they belong to the single north-side gate opening. */}
      {[-1,1].map(side=><group key={'single-gate-leaf-'+side} position={[side*1.8,.12,19.6]}>
        <mesh position={[0,.66,.82]}><boxGeometry args={[.09,1.2,1.64]}/><meshStandardMaterial color={SCENE.teal} metalness={.12} roughness={.78}/></mesh>
        {[-1,1].map(level=><mesh key={level} position={[0,.66+level*.38,.82]}><boxGeometry args={[.13,.09,1.72]}/><meshStandardMaterial color={SCENE.trim}/></mesh>)}
        {[0,1.64].map(end=><mesh key={end} position={[0,.66,end]}><boxGeometry args={[.14,1.28,.14]}/><meshStandardMaterial color={SCENE.trim}/></mesh>)}
      </group>)}
    </group>
    <group position={[0,0,16.8]}>
      {[-1.8,1.8].map(x=><mesh key={x} position={[x,1.45,0]}><boxGeometry args={[.2,2.9,.2]}/><meshStandardMaterial color={SCENE.plaque}/></mesh>)}
      <mesh position={[0,2.95,0]}><boxGeometry args={[4.0,.22,3.4]}/><meshStandardMaterial color={SCENE.roof}/></mesh>
      <mesh position={[0,.08,1.7]}><boxGeometry args={[4.4,.16,3.5]}/><meshStandardMaterial color={SCENE.path}/></mesh>
      <group position={[0,3.42,1.72]}>
        <mesh><boxGeometry args={[3.5,.58,.14]}/><meshStandardMaterial color={SCENE.plaque} roughness={.82}/></mesh>
        <mesh position={[0,0,.08]}><boxGeometry args={[3.2,.42,.04]}/><meshStandardMaterial color={SCENE.plaqueFace} roughness={.75}/></mesh>
        <Label>GREENHABITAT · LEARNING CAMPUS</Label>
      </group>
      <Label active={active}>ONLY CAMPUS ENTRANCE</Label>
    </group>
    <Label active={active}>36 m CIRCULAR ODC · 28 DESK PLACEHOLDERS · COURTYARD</Label>
  </group>
}
