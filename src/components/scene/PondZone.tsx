import { PondEquipmentShelter } from '../FarmArchitecture'
import { PondMonitoring } from '../Phase4Infrastructure'
import { getSceneZoneCenter, getZoneRect } from '../../domain/site/site.geometry'
import { Label, Pad } from './ScenePrimitives'

export function Pond({active}:{active:boolean}) {
  const zone=getZoneRect('pond')
  const fishPositions=[[-10,-3],[0,-3],[10,-3],[-10,3],[0,3],[10,3]]
  const bankColor=active?'#b9a77f':'#a99168'
  return <group position={getSceneZoneCenter('pond')}>
    <Pad x={0} z={0} w={zone.width} d={zone.depth} color="#9b8a69" active={active}/>
    {/* Broad, stepped earthen bank: visual massing only, not a designed pond section. */}
    <mesh position={[0,.22,0]} receiveShadow><boxGeometry args={[zone.width-1,.28,zone.depth-1]}/><meshStandardMaterial color={bankColor} roughness={1}/></mesh>
    <mesh position={[0,.38,0]} receiveShadow><boxGeometry args={[zone.width-3,.18,zone.depth-3]}/><meshStandardMaterial color="#b9a47b" roughness={1}/></mesh>
    {/* Recessed water footprint leaves a visible perimeter maintenance / inspection margin. */}
    <mesh position={[0,.43,0]}><boxGeometry args={[zone.width-6,.08,zone.depth-6]}/><meshStandardMaterial color="#286f88" roughness={.16} metalness={.12}/></mesh>
    <mesh position={[0,.48,0]}><boxGeometry args={[zone.width-6.6,.025,zone.depth-6.6]}/><meshStandardMaterial color="#65b1b2" transparent opacity={.3} roughness={.12}/></mesh>
    {/* Static concentric highlights add surface depth; they do not simulate water movement. */}
    {[1.8,2.7,3.6].map((radius,i)=><mesh key={'water-ripple-'+i} position={[0,.495+i*.002,0]} rotation={[-Math.PI/2,0,0]}>
      <ringGeometry args={[radius,radius+.07,48]}/><meshStandardMaterial color="#b4d7d0" transparent opacity={.22-i*.045} roughness={.18}/>
    </mesh>)}
    {[-1,1].flatMap(side=>[-14,-7,0,7,14].map((x,i)=><group key={'pond-reed-'+side+'-'+i} position={[x,.52,side*8.15]}>
      <mesh position={[0,.34,0]} rotation={[0,0,(i%2?-.12:.12)]}><cylinderGeometry args={[.025,.045,.68,5]}/><meshStandardMaterial color="#657d4b"/></mesh>
      <mesh position={[.08,.56,0]} rotation={[0,0,-.35]}><coneGeometry args={[.055,.42,5]}/><meshStandardMaterial color="#7c9657"/></mesh>
    </group>))}
    {/* Repeated shallow gravel shelves and edge stones clarify the conceptual bank transition. */}
    {[-1,1].flatMap(side=>[-1,1].map(edge=><group key={'bank-shelf-'+side+'-'+edge} position={[side*(zone.width/2-2.1),.31,edge*(zone.depth/2-2.1)]}>
      <mesh><boxGeometry args={[1.15,.12,1.15]}/><meshStandardMaterial color="#c0ad85" roughness={1}/></mesh>
      {[0,1,2].map(i=><mesh key={i} position={[(i-1)*.25,.1,.12]}><dodecahedronGeometry args={[.13,0]}/><meshStandardMaterial color={i===1?'#8f876f':'#a59a7d'} roughness={1}/></mesh>)}
    </group>))}
    <mesh position={[0,.32,zone.depth/2-1.55]}><boxGeometry args={[zone.width-5,.09,.55]}/><meshStandardMaterial color="#b4a17d" roughness={1}/></mesh>
    <mesh position={[0,.32,-zone.depth/2+1.55]}><boxGeometry args={[zone.width-5,.09,.55]}/><meshStandardMaterial color="#b4a17d" roughness={1}/></mesh>
    {/* Stone / grass edge markers make the water-to-bank transition readable. */}
    {[-1,1].flatMap(side=>[-1,1].map(edge=><mesh key={'bank-edge-'+side+'-'+edge} position={[side*(zone.width/2-3),.53,edge*(zone.depth/2-3)]}><boxGeometry args={[.32,.16,.32]}/><meshStandardMaterial color="#81765e" roughness={1}/></mesh>))}
    {/* Feed platform with a short, clearly separated service approach. */}
    <group position={[-10,.58,-7.2]}>
      <mesh position={[0,0,0]} castShadow><boxGeometry args={[5,.22,2.1]}/><meshStandardMaterial color="#927653" roughness={.82}/></mesh>
      {[-2.15,2.15].map(x=><mesh key={x} position={[x,-.36,0]}><boxGeometry args={[.16,.72,.16]}/><meshStandardMaterial color="#6e6551"/></mesh>)}
      <mesh position={[0,.18,0]}><boxGeometry args={[1.8,.08,.9]}/><meshStandardMaterial color="#b9a77f"/></mesh>
      <Label>FISH FEEDING PLATFORM · CONCEPT</Label>
    </group>
    <group position={[-10,.16,-9]}>
      <mesh><boxGeometry args={[2.2,.12,2.0]}/><meshStandardMaterial color="#b6a98d" roughness={1}/></mesh>
      <Label>SERVICE ACCESS</Label>
    </group>
    {/* Inlet and outlet are distinct visual placeholders; no flow direction or pipe sizing is implied. */}
    <group position={[-zone.width/2+1.9,.62,0]}>
      <mesh rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.22,.22,2.4,12]}/><meshStandardMaterial color="#718b8a" metalness={.35}/></mesh>
      <mesh position={[.85,-.18,0]}><boxGeometry args={[.7,.45,.8]}/><meshStandardMaterial color="#a6b5a8"/></mesh>
      <Label>WATER INLET · PLACEHOLDER</Label>
    </group>
    <group position={[zone.width/2-2,.62,0]}>
      <mesh rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.2,.2,2.1,12]}/><meshStandardMaterial color="#718b8a" metalness={.35}/></mesh>
      <mesh position={[-.85,-.2,0]}><boxGeometry args={[.65,.42,.75]}/><meshStandardMaterial color="#a6b5a8"/></mesh>
      <Label>OUTLET / OVERFLOW · PLACEHOLDER</Label>
    </group>
    {/* Compact filter / circulation skid on the north bank, outside the water footprint. */}
    <group position={[10,.55,-7.2]}>
      <mesh position={[0,.42,0]}><boxGeometry args={[5.2,.22,2.1]}/><meshStandardMaterial color="#7f8e83"/></mesh>
      {[-1.45,0,1.45].map((x,i)=><group key={x} position={[x,1.0,0]}>
        <mesh><cylinderGeometry args={[.48,.48,.95,16]}/><meshStandardMaterial color={i===1?'#779b9a':'#b1b9a7'} metalness={.18}/></mesh>
        <mesh position={[0,.52,0]}><cylinderGeometry args={[.5,.5,.08,16]}/><meshStandardMaterial color="#65766e"/></mesh>
      </group>)}
      <mesh position={[0,.78,1.05]}><boxGeometry args={[1.1,.48,.18]}/><meshStandardMaterial color="#526f68"/></mesh>
      <Label>FILTRATION / CIRCULATION · CONCEPT</Label>
    </group>
    {/* Surface aerator remains a selectable visual placeholder. */}
    <mesh position={[zone.width/2-5,.58,0]}><cylinderGeometry args={[.75,.9,.18,20]}/><meshStandardMaterial color="#d5d9c8" metalness={.25}/></mesh>
    <mesh position={[zone.width/2-5,.82,0]}><cylinderGeometry args={[.12,.12,.48,10]}/><meshStandardMaterial color="#526f68" metalness={.4}/></mesh>
    {[0,1,2,3].map(i=><mesh key={i} position={[zone.width/2-5,.82,0]} rotation={[0,i*Math.PI/2,0]}><boxGeometry args={[1.1,.08,.14]}/><meshStandardMaterial color="#718d7c"/></mesh>)}
    <mesh position={[zone.width/2-5,.5,0]} rotation={[-Math.PI/2,0,0]}><ringGeometry args={[1.25,1.5,32]}/><meshStandardMaterial color="#b6d2c7" transparent opacity={.45}/></mesh>
    {fishPositions.map(([x,z],i)=><mesh key={i} position={[x,.5,z]} rotation={[-Math.PI/2,0,0]}><circleGeometry args={[.62,20]}/><meshStandardMaterial color="#4e8265"/></mesh>)}
    <PondEquipmentShelter/>
    <PondMonitoring/>
    <Label active={active}>800 m² POND · 400 FISH TARGET · CONCEPT</Label>
  </group>
}
