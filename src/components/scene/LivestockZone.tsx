import { LivestockStoreBuildings } from '../FarmArchitecture'
import { CompostBays, FeedDistribution, LoadingRamp } from '../Phase3FarmOperations'
import { LivestockDrainage } from '../Phase4Infrastructure'
import { LivestockWaterSanitation, WasteSegregation } from '../Phase5SafetyReadiness'
import { getSceneZoneCenter, getZoneRect } from '../../domain/site/site.geometry'
import type { SiteAssetId } from './types'
import { AssetTarget, FarmAnimal, Label, Pad } from './ScenePrimitives'
import { OperationalTiles } from './MobilityPaths'

export function LivestockShelter({x,z,width,depth,kind}:{x:number;z:number;width:number;depth:number;kind:'cattle'|'goat'}) {
  const roofColor=kind==='cattle'?'#52695b':'#786d55'
  const railColor='#77664d'
  const troughLength=width*.72
  return <group position={[x,0,z]}>
    {[-1,1].flatMap(side=>[-1,1].map(end=><mesh key={side+'-'+end} position={[side*(width/2-.2),1.55,end*(depth/2-.2)]}><boxGeometry args={[.18,3.1,.18]}/><meshStandardMaterial color="#6b705f"/></mesh>))}
    {[-1,1].flatMap(side=>[-1,1].map(end=><mesh key={'mid-post-'+side+'-'+end} position={[side*(width/4),1.55,end*(depth/2-.2)]}><boxGeometry args={[.14,3.1,.14]}/><meshStandardMaterial color="#777968"/></mesh>))}
    <mesh position={[0,3.15,0]} rotation={[0,0,.035]} castShadow><boxGeometry args={[width+.7,.2,depth+.7]}/><meshStandardMaterial color={roofColor} roughness={.82}/></mesh>
    <mesh position={[0,3.0,0]}><boxGeometry args={[width+.45,.12,depth+.45]}/><meshStandardMaterial color="#b9ad91"/></mesh>
    <mesh position={[0,.9,-depth/2+.12]}><boxGeometry args={[width-.4,1.65,.16]}/><meshStandardMaterial color="#c3b89f"/></mesh>
    {[-1,1].map(side=><group key={side}>
      <mesh position={[side*(width/2-.1),.68,0]}><boxGeometry args={[.12,1.3,depth]}/><meshStandardMaterial color={railColor}/></mesh>
      {[-1,1].map(end=><mesh key={end} position={[side*(width/2-.1),1.1,end*depth*.25]}><boxGeometry args={[.14,.12,.14]}/><meshStandardMaterial color="#626d5b"/></mesh>)}
    </group>)}
    {/* Textured bedding pad and internal feed / water service zone. */}
    <mesh position={[0,.16,-.25]}><boxGeometry args={[width-1.0,.12,depth-1.4]}/><meshStandardMaterial color={kind==='cattle'?'#9b8968':'#a18c6d'} roughness={1}/></mesh>
    {Array.from({length:kind==='cattle'?8:5},(_,i)=><mesh key={'bedding-mark-'+i} position={[-width*.36+(i%4)*width*.24,.235,-depth*.35+Math.floor(i/4)*.7]} rotation={[0,(i%3)*.4,0]}><dodecahedronGeometry args={[.12,0]}/><meshStandardMaterial color="#b5a27e" roughness={1}/></mesh>)}
    <mesh position={[0,.62,depth/2-.5]}><boxGeometry args={[troughLength,.42,.72]}/><meshStandardMaterial color="#8c9b8c" metalness={.18}/></mesh>
    <mesh position={[0,.86,depth/2-.5]}><boxGeometry args={[troughLength-.15,.05,.58]}/><meshStandardMaterial color="#b4c9bd" metalness={.25}/></mesh>
    <mesh position={[width*.32,.42,-depth*.22]}><boxGeometry args={[1.1,.55,.65]}/><meshStandardMaterial color="#7fa3a0"/></mesh>
    {[-1,1].map(side=><group key={'hay-stack-'+side} position={[side*width*.27,.0,-depth*.28]}>
      <mesh position={[0,.36,0]}><boxGeometry args={[.9,.7,.72]}/><meshStandardMaterial color="#c0a36a" roughness={1}/></mesh>
      {[-1,1].map(layer=><mesh key={layer} position={[side*.12,.72,layer*.12]}><boxGeometry args={[.68,.48,.58]}/><meshStandardMaterial color="#d0b77d" roughness={1}/></mesh>)}
    </group>)}
    {kind==='cattle' && <mesh position={[0,.72,-depth*.05]}><boxGeometry args={[.12,1.05,.12]}/><meshStandardMaterial color="#77664d"/></mesh>}
    {kind==='goat' && [-1,1].map(side=><mesh key={'loft-'+side} position={[side*width*.25,1.0,-depth*.18]}><boxGeometry args={[width*.32,.18,depth*.34]}/><meshStandardMaterial color="#b6a27d"/></mesh>)}
    <Label>
      {kind==='cattle' ? 'CATTLE SHED' : 'GOAT SHED'}
    </Label>
  </group>
}
export function LivestockPens() {
  const rail=(x:number,z:number,width:number,depth:number)=> <group position={[x,.55,z]}>
    {[-1,1].map(side=><mesh key={side} position={[side*width/2,0,0]}><boxGeometry args={[.14,1.1,depth]}/><meshStandardMaterial color="#77664d"/></mesh>)}
    {[-1,1].map(end=><mesh key={end} position={[0,0,end*depth/2]}><boxGeometry args={[width,1.1,.14]}/><meshStandardMaterial color="#77664d"/></mesh>)}
    {[-1,1].map(level=><mesh key={'rail-'+level} position={[0,level*.28,0]}><boxGeometry args={[width,.09,.09]}/><meshStandardMaterial color="#9b8665"/></mesh>)}
  </group>
  return <group>
    {rail(-13,8,13,7)}
    {rail(3,8,12,7)}
    <mesh position={[-13,.25,12]}><boxGeometry args={[4,.45,1.2]}/><meshStandardMaterial color="#849a88"/></mesh>
    <mesh position={[3,.25,12]}><boxGeometry args={[3,.45,1.0]}/><meshStandardMaterial color="#849a88"/></mesh>
    {/* Gate leaves, latch posts and visible approach pads for the two existing pens. */}
    {[-13,3].map((x,i)=><group key={'pen-gate-'+i} position={[x,.72,11.5]}>
      <mesh position={[0,0,.08]}><boxGeometry args={[i===0?2.4:2.0,.08,.09]}/><meshStandardMaterial color="#b49a72"/></mesh>
      <mesh position={[0,-.3,.08]}><boxGeometry args={[i===0?2.4:2.0,.08,.09]}/><meshStandardMaterial color="#b49a72"/></mesh>
      <mesh position={[-(i===0?1.1:.9),0,.08]}><boxGeometry args={[.08,.72,.09]}/><meshStandardMaterial color="#806548"/></mesh>
      <mesh position={[(i===0?1.1:.9),0,.08]}><boxGeometry args={[.08,.72,.09]}/><meshStandardMaterial color="#806548"/></mesh>
    </group>)}
    {[-13,3].map((x,i)=><group key={'pen-approach-'+i} position={[x,.12,12.0]}>
      <mesh receiveShadow><boxGeometry args={[i===0?5.0:4.0,.18,1.0]}/><meshStandardMaterial color="#b9ad91" roughness={1}/></mesh>
      {Array.from({length:3},(_,j)=><mesh key={j} position={[-1.2+j*1.2,.11,.0]}><boxGeometry args={[.85,.035,1.8]}/><meshStandardMaterial color="#d4c9b2" roughness={1}/></mesh>)}
    </group>)}
    <Label>SEPARATE EXERCISE / HANDLING PENS · CONCEPT</Label>
  </group>
}

export function LivestockServiceYard() {
  return <group>
    {/* Distinct service hardstanding beside the shelter fronts; no drainage fall is implied. */}
    <mesh position={[-13,.105,2.2]} receiveShadow><boxGeometry args={[14,.16,2.2]}/><meshStandardMaterial color="#aaa18a" roughness={1}/></mesh>
    <mesh position={[3,.105,2.2]} receiveShadow><boxGeometry args={[13,.16,2.2]}/><meshStandardMaterial color="#aaa18a" roughness={1}/></mesh>
    {[-19,-16,-13,-10,-7].map(x=><mesh key={'cattle-service-joint-'+x} position={[x,.195,2.2]}><boxGeometry args={[.035,.025,2.05]}/><meshStandardMaterial color="#817d6e"/></mesh>)}
    {[-2,1,4,7,10].map(x=><mesh key={'goat-service-joint-'+x} position={[x,.195,2.2]}><boxGeometry args={[.035,.025,2.05]}/><meshStandardMaterial color="#817d6e"/></mesh>)}
    {/* Store placeholders upgraded to enclosed farm outbuildings in Phase 2. */}
    {/* Water point and wash-down hose reel are representational, not plumbing design. */}
    <group position={[-5,.0,5.4]}>
      <mesh position={[0,.62,0]}><cylinderGeometry args={[.16,.2,1.2,10]}/><meshStandardMaterial color="#779a9b" metalness={.2}/></mesh>
      <mesh position={[0,1.25,0]}><boxGeometry args={[.42,.16,.28]}/><meshStandardMaterial color="#8c9b8c"/></mesh>
      <mesh position={[.32,.42,0]}><torusGeometry args={[.28,.045,8,16]}/><meshStandardMaterial color="#596f67"/></mesh>
      <Label>WATER POINT · CONCEPT</Label>
    </group>
  </group>
}

interface LivestockZoneProps {
  active: boolean
  onAssetSelect: (id: SiteAssetId) => void
  selectedAsset: SiteAssetId | null
}

export function LivestockZone({ active, onAssetSelect, selectedAsset }: LivestockZoneProps) {
  const livestock = getZoneRect('livestock')
  return (
    <group position={getSceneZoneCenter('livestock')}>
      <Pad x={0} z={0} w={livestock.width} d={livestock.depth} color="#b5bd9d" active={active}/>
      <LivestockShelter x={-13} z={-3} width={13} depth={10} kind="cattle"/>
      <AssetTarget id="cattle-shelter" position={[-13, 2, -3]} size={[13, 4, 10]} onSelect={onAssetSelect} active={selectedAsset === 'cattle-shelter'}/>
      <LivestockShelter x={3} z={-3} width={9} depth={8} kind="goat"/>
      <AssetTarget id="goat-shelter" position={[3, 2, -3]} size={[9, 4, 8]} onSelect={onAssetSelect} active={selectedAsset === 'goat-shelter'}/>
      <mesh position={[7, .16, 6]}><boxGeometry args={[20, .25, 10]}/><meshStandardMaterial color="#a5b78b"/></mesh>
      <LivestockPens/><LivestockServiceYard/><LivestockStoreBuildings/><LoadingRamp/><CompostBays/><FeedDistribution/><LivestockDrainage/><LivestockWaterSanitation/><WasteSegregation/>
      {Array.from({ length: 3 }, (_, i) => <FarmAnimal key={'cow-' + i} kind="cow" position={[-18 + i * 5, 0, 9]} rotation={Math.PI / 2}/>)}
      {Array.from({ length: 15 }, (_, i) => <FarmAnimal key={'goat-' + i} kind="goat" position={[6 + (i % 5) * 3.7, 0, 3.5 + Math.floor(i / 5) * 2.8]} rotation={Math.PI / 2}/>)}
      <OperationalTiles zoneId="livestock"/>
      <Label active={active}>3 COWS + 15 GOATS · CAPACITY REVIEW</Label>
    </group>
  )
}
