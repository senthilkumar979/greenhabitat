import { PoultryServiceAnnex } from '../FarmArchitecture'
import { PoultryBiosecurity } from '../Phase3FarmOperations'
import { getSceneZoneCenter, getZoneRect } from '../../domain/site/site.geometry'
import { Barn, FarmAnimal, Label, Pad } from './ScenePrimitives'
import { OperationalTiles } from './MobilityPaths'

export function Poultry({active}:{active:boolean}) {
  const zone=getZoneRect('poultry')
  const paddocks=[[-12,-4],[-3,-4],[-12,4],[-3,4]] as const
  return <group position={getSceneZoneCenter('poultry')}>
    <Pad x={0} z={0} w={zone.width} d={zone.depth} color="#d5c79f" active={active}/>
    <group position={[12,0,0]}>
      <Barn x={0} z={0} w={10.8} d={7.8} h={3} color="#d0bd96"/>
      <mesh position={[0,.18,0]}><boxGeometry args={[9.9,.12,6.9]}/><meshStandardMaterial color="#b49d76" roughness={1}/></mesh>
      {[-3.1,-1.55,0,1.55,3.1].map(x=><mesh key={'roost-'+x} position={[x,1.05,-1.65]}><cylinderGeometry args={[.055,.055,2.6,8]}/><meshStandardMaterial color="#8a6c4c"/></mesh>)}
      {[-1,0,1].map(x=><group key={'nest-'+x} position={[x*2.7,.95,2.35]}>
        <mesh><boxGeometry args={[1.45,.85,.85]}/><meshStandardMaterial color="#8c7454"/></mesh>
        <mesh position={[0,.44,.03]}><boxGeometry args={[1.5,.08,.9]}/><meshStandardMaterial color="#b69a70"/></mesh>
      </group>)}
      {[-2.8,0,2.8].map(x=><group key={'feeder-'+x} position={[x,.45,.25]}>
        <mesh><cylinderGeometry args={[.28,.34,.65,12]}/><meshStandardMaterial color="#c6a45f"/></mesh>
        <mesh position={[0,-.37,0]}><cylinderGeometry args={[.48,.48,.12,12]}/><meshStandardMaterial color="#a77f46"/></mesh>
      </group>)}
      {[-2,2].map(x=><mesh key={'drinker-'+x} position={[x,.65,-2.7]}><cylinderGeometry args={[.14,.14,.95,10]}/><meshStandardMaterial color="#779a9b"/></mesh>)}
      {[-5.2,5.2].flatMap(x=>[-3.6,3.6].map(z=><mesh key={x+'-'+z} position={[x,-1.15,z]}><cylinderGeometry args={[.2,.25,6,10]}/><meshStandardMaterial color="#65736b"/></mesh>))}
      {/* High-level louvre bands and ridge ventilation are architectural cues, not a ventilation design. */}
      {[-1,1].map(side=><group key={'poultry-louvre-'+side} position={[0,2.48,side*3.96]}>
        <mesh><boxGeometry args={[8.7,.58,.12]}/><meshStandardMaterial color="#6e7968" roughness={.9}/></mesh>
        {Array.from({length:13},(_,i)=><mesh key={'louvre-slat-'+i} position={[-4.05+i*.675,0,side*.075]}><boxGeometry args={[.045,.48,.06]}/><meshStandardMaterial color="#d6c6a5" roughness={.85}/></mesh>)}
      </group>)}
      {[-1,1].map(side=><mesh key={'gable-vent-'+side} position={[side*5.48,3.55,0]}><boxGeometry args={[.12,.62,1.8]}/><meshStandardMaterial color="#65776a" roughness={.9}/></mesh>)}
      <group position={[0,3.92,0]}>
        <mesh><boxGeometry args={[8.9,.18,.72]}/><meshStandardMaterial color="#53685d" roughness={.8}/></mesh>
        {[-1,1].map(side=><mesh key={'ridge-side-'+side} position={[0,-.16,side*.32]}><boxGeometry args={[8.9,.16,.08]}/><meshStandardMaterial color="#35483e" roughness={.8}/></mesh>)}
      </group>
      {/* Covered entry apron at the existing south-facing house door. */}
      <mesh position={[0,.12,4.55]} receiveShadow><boxGeometry args={[4.2,.2,1.35]}/><meshStandardMaterial color="#b9ad91" roughness={1}/></mesh>
      <mesh position={[0,2.72,4.45]} castShadow><boxGeometry args={[3.5,.16,1.45]}/><meshStandardMaterial color="#657a6b" roughness={.8}/></mesh>
      {[-1,1].map(side=><mesh key={'entry-post-'+side} position={[side*1.55,1.35,4.95]}><boxGeometry args={[.12,2.7,.12]}/><meshStandardMaterial color="#6b705f" roughness={.9}/></mesh>)}
      <mesh position={[0,.22,5.22]}><boxGeometry args={[2.8,.12,.55]}/><meshStandardMaterial color="#8f8c7c" roughness={1}/></mesh>
      <Label active={active}>HEN HOUSE · VENT / ENTRY DETAIL CONCEPT</Label>
    </group>
    <PoultryServiceAnnex/><PoultryBiosecurity/>
    <group position={[5,.16,0]}>
      <mesh><boxGeometry args={[1.6,.12,17]}/><meshStandardMaterial color="#b5a68a" roughness={1}/></mesh>
      {Array.from({length:9},(_,i)=><mesh key={i} position={[0,.08,-7.2+i*1.8]}><boxGeometry args={[1.15,.035,1.35]}/><meshStandardMaterial color="#d0c3a9" roughness={.95}/></mesh>)}
      <Label>POULTRY SERVICE WALKWAY · CONCEPT</Label>
    </group>
    {[-1,1].map(side=><group key={'poultry-light-'+side} position={[side*19,.0,-7]}>
      <mesh position={[0,1.8,0]}><cylinderGeometry args={[.07,.1,3.6,8]}/><meshStandardMaterial color="#53685d" metalness={.45}/></mesh>
      <mesh position={[0,3.65,0]}><cylinderGeometry args={[.22,.18,.18,10]}/><meshStandardMaterial color="#e5d9a8" emissive="#d4b96c" emissiveIntensity={.18}/></mesh>
    </group>)}
    {paddocks.map(([x,z],i)=><group key={i}>
      <mesh position={[x,.14,z]}><boxGeometry args={[8.5,.2,7.5]}/><meshStandardMaterial color={i%2?'#a4b77f':'#c0bd87'}/></mesh>
      {[-1,1].map(side=><group key={'fence-'+side}>
        <mesh position={[x+side*4.25,.72,z]}><boxGeometry args={[.12,1.35,7.5]}/><meshStandardMaterial color="#e7e1d0" transparent opacity={.48}/></mesh>
        {[-1,1].map(end=><mesh key={end} position={[x+side*4.25,.72,z+end*3.75]}><boxGeometry args={[.16,1.45,.16]}/><meshStandardMaterial color="#6d755e"/></mesh>)}
        <mesh position={[x+side*4.25,.42,z]}><boxGeometry args={[.1,.09,7.5]}/><meshStandardMaterial color="#8e9878"/></mesh>
        {[-1,1].map(end=><mesh key={'side-post-'+end} position={[x+side*4.25,.72,z+end*1.25]}><boxGeometry args={[.13,1.35,.13]}/><meshStandardMaterial color="#6d755e"/></mesh>)}
      </group>)}
      {[-1,1].map(end=><group key={'end-fence-'+end}>
        <mesh position={[x,.42,z+end*3.75]}><boxGeometry args={[8.5,.09,.1]}/><meshStandardMaterial color="#7c866b"/></mesh>
        <mesh position={[x,.76,z+end*3.75]}><boxGeometry args={[8.5,.08,.08]}/><meshStandardMaterial color="#9b9b7a"/></mesh>
        {[-1,1].map(side=><mesh key={'end-post-'+side} position={[x+side*2.15,.72,z+end*3.75]}><boxGeometry args={[.13,1.35,.13]}/><meshStandardMaterial color="#6d755e"/></mesh>)}
      </group>)}
      {/* Simple gate leaf and latch cue at each paddock's south edge. */}
      <group position={[x,.78,z+3.75]}>
        <mesh position={[0,0,.06]}><boxGeometry args={[1.8,.08,.08]}/><meshStandardMaterial color="#b29a70"/></mesh>
        <mesh position={[0,-.34,.06]}><boxGeometry args={[1.8,.08,.08]}/><meshStandardMaterial color="#b29a70"/></mesh>
        <mesh position={[-.82,0,.06]}><boxGeometry args={[.08,.72,.08]}/><meshStandardMaterial color="#8c7657"/></mesh>
      </group>
      {Array.from({length:8},(_,j)=><mesh key={'paddock-grass-'+j} position={[x-3.1+(j%4)*2.0,.28,z-2.6+Math.floor(j/4)*4.2]} rotation={[0,j*.7,0]}><coneGeometry args={[.16,.52,5]}/><meshStandardMaterial color={j%2?'#78965b':'#8ca36a'} roughness={1}/></mesh>)}
      <Label>{'PADDOCK '+(i+1)}</Label>
    </group>)}
    {Array.from({length:50},(_,i)=><FarmAnimal key={'hen-'+i} kind="hen" position={[-15+(i%10)*1.45,.18,-7+Math.floor(i/10)*2.4]} rotation={(i%4)*.35}/>)}
    <OperationalTiles zoneId="poultry"/>
    <Label active={active}>50 HENS · ROTATIONAL GRAZING</Label>
  </group>
}
