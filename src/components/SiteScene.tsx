import { Html, OrbitControls, PerspectiveCamera, PointerLockControls } from '@react-three/drei'
import type { ThreeEvent } from '@react-three/fiber'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef, type ReactNode } from 'react'
import * as THREE from 'three'
import type { ZoneId } from '../data'
import { SITE } from '../data'
import { CIRCULATION_CANDIDATE } from '../domain/site/site.circulation'
import { getSceneRectCenter, getSceneZoneCenter, getZoneRect } from '../domain/site/site.geometry'
import { getOperationalBuffers, getOperationalSubzones } from '../domain/site/site.operations'
import { CropHandlingShed, LivestockStoreBuildings, PondEquipmentShelter, PoultryServiceAnnex, UtilitiesWorkshopFacade } from './FarmArchitecture'
import { CompostBays, FeedDistribution, GreenhouseWorkstation, LoadingRamp, PoultryBiosecurity } from './Phase3FarmOperations'
import { BackupPowerSystem, BorewellAndTreatment, IrrigationManifold, LivestockDrainage, PondMonitoring } from './Phase4Infrastructure'
import { EmergencySafety, LivestockWaterSanitation, PerimeterSecurity, SiteLighting, WasteSegregation } from './Phase5SafetyReadiness'

export type SiteAssetId='campus'|'cattle-shelter'|'goat-shelter'|'greenhouse'|'pond-aerator'|'water-storage'
type Props={selected:ZoneId;onSelect:(id:ZoneId)=>void;view:'drone'|'top'|'walk';onAssetSelect:(id:SiteAssetId)=>void;selectedAsset:SiteAssetId|null;tourRoomIndex:number|null;tourJumpKey:number}
type SceneRect={x:number;y:number;width:number;depth:number}

function AssetTarget({id,position,size,onSelect,active=false}:{id:SiteAssetId;position:[number,number,number];size:[number,number,number];onSelect:(id:SiteAssetId)=>void;active?:boolean}) {
  return <mesh position={position} onClick={e=>{e.stopPropagation();onSelect(id)}}><boxGeometry args={size}/><meshBasicMaterial color={active?'#f0c75e':'#ffffff'} transparent opacity={active ? 0.22 : 0.001} depthWrite={false}/></mesh>
}
function Label({children,active=false}:{children:string;active?:boolean}) {
  return <Html center distanceFactor={34} style={{pointerEvents:'none',whiteSpace:'nowrap'}}>
    <div className={'scene-label '+(active?'scene-label-active':'')}>{children}</div>
  </Html>
}
function Pad({x,z,w,d,color,active=false}:{x:number;z:number;w:number;d:number;color:string;active?:boolean}) {
  return <mesh position={[x,.04,z]} receiveShadow>
    <boxGeometry args={[w,.08,d]}/>
    <meshStandardMaterial color={color} emissive={active?'#345b3c':'#000'} emissiveIntensity={active ? 0.12 : 0}/>
  </mesh>
}
function Tree({position,scale=1}:{position:[number,number,number];scale?:number}) {
  return <group position={position} scale={scale}>
    <mesh position={[0,1,0]} castShadow><cylinderGeometry args={[.13,.22,2,9]}/><meshStandardMaterial color="#76533a" roughness={1}/></mesh>
    <mesh position={[0,.12,0]}><cylinderGeometry args={[.42,.5,.18,10]}/><meshStandardMaterial color="#806044" roughness={1}/></mesh>
    <mesh position={[0,2.25,0]} castShadow><sphereGeometry args={[1.05,12,10]}/><meshStandardMaterial color="#39784a" roughness={1}/></mesh>
    {[-1,1].map(side=><mesh key={'canopy-'+side} position={[side*.58,2.05,.08]} castShadow><sphereGeometry args={[.72,10,8]}/><meshStandardMaterial color={side===1?'#477f4d':'#548653'} roughness={1}/></mesh>)}
    <mesh position={[0,2.95,0]} castShadow><sphereGeometry args={[.58,9,7]}/><meshStandardMaterial color="#628e53" roughness={1}/></mesh>
  </group>
}
function PerimeterPlant({position,variant=0}:{position:[number,number,number];variant?:number}) {
  const leaf=variant%2?'#567b4b':'#668653'
  return <group position={position}>
    <mesh position={[0,.42,0]} castShadow><sphereGeometry args={[.62,8,7]}/><meshStandardMaterial color={leaf} roughness={1}/></mesh>
    <mesh position={[-.38,.3,.16]} castShadow><sphereGeometry args={[.42,8,7]}/><meshStandardMaterial color="#78945b" roughness={1}/></mesh>
    <mesh position={[.36,.34,-.12]} castShadow><sphereGeometry args={[.46,8,7]}/><meshStandardMaterial color={variant%2?'#718e55':'#4f7548'} roughness={1}/></mesh>
    <mesh position={[.12,.08,.56]} rotation={[0,.25,0]}><dodecahedronGeometry args={[.22,0]}/><meshStandardMaterial color="#8c8a78" roughness={1}/></mesh>
  </group>
}
function PerimeterLandscape() {
  const edge=-53.55
  const offsets=Array.from({length:10},(_,i)=>-45+i*10)
  const plants=[
    ...offsets.map((v,i)=>({position:[edge,.08,v] as [number,number,number],variant:i})),
    ...offsets.map((v,i)=>({position:[-edge,.08,v] as [number,number,number],variant:i+1})),
    ...offsets.filter(v=>Math.abs(v)>5).map((v,i)=>({position:[v,.08,edge] as [number,number,number],variant:i+2})),
    ...offsets.map((v,i)=>({position:[v,.08,-edge] as [number,number,number],variant:i+3})),
  ]
  return <group>
    {/* Low planting strips sit in the provisional perimeter band, not in the zone envelopes. */}
    <mesh position={[edge,.035,0]} receiveShadow><boxGeometry args={[2.8,.07,104.0]}/><meshStandardMaterial color="#8a936f" roughness={1}/></mesh>
    <mesh position={[-edge,.035,0]} receiveShadow><boxGeometry args={[2.8,.07,104.0]}/><meshStandardMaterial color="#8a936f" roughness={1}/></mesh>
    <mesh position={[0,.035,edge]} receiveShadow><boxGeometry args={[104.0,.07,2.8]}/><meshStandardMaterial color="#8a936f" roughness={1}/></mesh>
    <mesh position={[0,.035,-edge]} receiveShadow><boxGeometry args={[104.0,.07,2.8]}/><meshStandardMaterial color="#8a936f" roughness={1}/></mesh>
    {plants.map((plant,i)=><PerimeterPlant key={'perimeter-plant-'+i} position={plant.position} variant={plant.variant}/>)}
  </group>
}
function Barn({x,z,w,d,color='#c5b99f',h=3,roof='#52695b'}:{x:number;z:number;w:number;d:number;color?:string;h?:number;roof?:string}) {
  const rise=Math.min(1.45,w*.11)
  const slopeLength=Math.sqrt((w/2)*(w/2)+rise*rise)
  const roofAngle=Math.atan2(rise,w/2)
  const doorWidth=Math.min(2.2,w*.24)
  const gable=new THREE.Shape()
  gable.moveTo(-w/2,0); gable.lineTo(w/2,0); gable.lineTo(0,rise); gable.closePath()
  return <group position={[x,0,z]}>
    {/* Walkable shell: four walls and a clear front doorway instead of a solid blocking box. */}
    <mesh position={[0,.08,0]} receiveShadow><boxGeometry args={[w,.16,d]}/><meshStandardMaterial color={color} roughness={.92}/></mesh>
    {[-1,1].map(side=><mesh key={'barn-side-wall-'+side} position={[side*(w/2-.09),h/2,0]} castShadow receiveShadow><boxGeometry args={[.18,h,d]}/><meshStandardMaterial color={color} roughness={.88}/></mesh>)}
    <mesh position={[0,h/2,-d/2+.09]} castShadow receiveShadow><boxGeometry args={[w,h,.18]}/><meshStandardMaterial color={color} roughness={.88}/></mesh>
    {[-1,1].map(side=><mesh key={'barn-front-pier-'+side} position={[side*(doorWidth/2+(w-doorWidth)/4),h/2,d/2-.09]} castShadow receiveShadow><boxGeometry args={[(w-doorWidth)/2,h,.18]}/><meshStandardMaterial color={color} roughness={.88}/></mesh>)}
    <mesh position={[0,h-.09,d/2-.09]} castShadow><boxGeometry args={[doorWidth,.18,.18]}/><meshStandardMaterial color={color} roughness={.88}/></mesh>
    <mesh position={[0,h+rise/3,d/2+.012]}><shapeGeometry args={[gable]}/><meshStandardMaterial color={color} side={THREE.DoubleSide}/></mesh>
    <mesh position={[0,h+rise/3,-d/2-.012]} rotation={[0,Math.PI,0]}><shapeGeometry args={[gable]}/><meshStandardMaterial color={color} side={THREE.DoubleSide}/></mesh>
    <mesh position={[-w/4,h+rise/2,0]} rotation={[0,0,roofAngle]} castShadow><boxGeometry args={[slopeLength,.18,d+.55]}/><meshStandardMaterial color={roof} roughness={.8}/></mesh>
    <mesh position={[w/4,h+rise/2,0]} rotation={[0,0,-roofAngle]} castShadow><boxGeometry args={[slopeLength,.18,d+.55]}/><meshStandardMaterial color={roof} roughness={.8}/></mesh>
    {[-1,1].flatMap(side=>Array.from({length:5},(_,i)=>{
      const x=side*(w/2-(i+1)*w/12)
      const y=h+rise*(1-Math.abs(x)/(w/2))+.12
      return <mesh key={'roof-rib-'+side+'-'+i} position={[x,y,0]}><boxGeometry args={[.045,.055,d+.58]}/><meshStandardMaterial color="#35483e" roughness={.72}/></mesh>
    }))}
    <mesh position={[0,h+rise+.08,d/2+.12]}><boxGeometry args={[w+.5,.16,.18]}/><meshStandardMaterial color="#394b40"/></mesh>
    <mesh position={[0,h+rise+.08,-d/2-.12]}><boxGeometry args={[w+.5,.16,.18]}/><meshStandardMaterial color="#394b40"/></mesh>
    {/* Door leaf omitted in tour mode so the opening remains passable. */}
    {[-1,1].map(side=><group key={side}>
      <mesh position={[side*w*.32, h*.58, d/2+.085]}><boxGeometry args={[Math.min(1.15,w*.13),.72,.08]}/><meshStandardMaterial color="#9fc2bd" metalness={.12} roughness={.25}/></mesh>
      <mesh position={[side*w*.32, h*.58, -d/2-.085]}><boxGeometry args={[Math.min(1.15,w*.13),.72,.08]}/><meshStandardMaterial color="#9fc2bd" metalness={.12} roughness={.25}/></mesh>
    </group>)}
    <mesh position={[0,h+rise+.12,0]}><boxGeometry args={[.18,.18,d+.7]}/><meshStandardMaterial color="#384a3d"/></mesh>
  </group>
}
function LivestockShelter({x,z,width,depth,kind}:{x:number;z:number;width:number;depth:number;kind:'cattle'|'goat'}) {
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
function LivestockPens() {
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

function LivestockServiceYard() {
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

function FarmAnimal({position,kind='cow',rotation=0}:{position:[number,number,number];kind?:'cow'|'goat'|'hen';rotation?:number}) {
  const isHen=kind==='hen', isGoat=kind==='goat'
  const scale=isHen ? 0.38 : isGoat ? 0.72 : 1
  const bodyColor=kind==='cow'?'#f0eee3':kind==='goat'?'#d8c6a5':'#b77a43'
  const legColor=kind==='cow'?'#4c493f':isGoat?'#786047':'#a66b2f'
  return <group position={position} rotation={[0,rotation,0]} scale={scale}>
    {/* Body and neck */}
    <mesh position={[0,.72,0]} castShadow><sphereGeometry args={[isHen ? .42 : .72,16,12]}/><meshStandardMaterial color={bodyColor} roughness={.9}/></mesh>
    <mesh position={[0,.78,.62]} castShadow><sphereGeometry args={[isHen ? .22 : isGoat ? .28 : .34,12,10]}/><meshStandardMaterial color={bodyColor} roughness={.88}/></mesh>
    {isHen ? <>
      {/* Wings, tail feathers, comb, wattle and beak */}
      {[-1,1].map(side=><mesh key={'wing-'+side} position={[side*.34,.78,-.02]} rotation={[0,0,side*.18]} scale={[.52,.72,.28]} castShadow><sphereGeometry args={[.42,10,8]}/><meshStandardMaterial color="#986039" roughness={.9}/></mesh>)}
      {[-1,0,1].map(i=><mesh key={'tail-'+i} position={[i*.13,.91,-.43]} rotation={[.28,0,i*.22]}><coneGeometry args={[.12,.5,7]}/><meshStandardMaterial color="#85552f"/></mesh>)}
      <mesh position={[0,1.19,.63]}><sphereGeometry args={[.12,8,7]}/><meshStandardMaterial color="#b63f32"/></mesh>
      <mesh position={[0,1.31,.63]}><coneGeometry args={[.09,.22,6]}/><meshStandardMaterial color="#c84c3d"/></mesh>
      <mesh position={[0,.66,.85]}><coneGeometry args={[.09,.24,6]}/><meshStandardMaterial color="#d3a13e"/></mesh>
      <mesh position={[0,.57,.72]}><sphereGeometry args={[.065,8,6]}/><meshStandardMaterial color="#b63f32"/></mesh>
      {[-1,1].map(side=><group key={'hen-eye-'+side}>
        <mesh position={[side*.17,.84,.79]}><sphereGeometry args={[.045,8,6]}/><meshStandardMaterial color="#f4e7cb"/></mesh>
        <mesh position={[side*.18,.84,.824]}><sphereGeometry args={[.022,8,6]}/><meshStandardMaterial color="#211e19"/></mesh>
      </group>)}
      {[-1,1].map(side=><group key={'hen-leg-'+side} position={[side*.16,.28,.05]}>
        <mesh position={[0,-.12,0]}><cylinderGeometry args={[.035,.035,.28,7]}/><meshStandardMaterial color="#b77b35"/></mesh>
        <mesh position={[0,-.25,.1]}><boxGeometry args={[.22,.045,.24]}/><meshStandardMaterial color="#b77b35"/></mesh>
      </group>)}
    </> : <>
      {/* Four legs and split-hoof cues */}
      {[-.42,.42].flatMap(x=>[-.38,.38].map(z=><group key={'leg-'+x+'-'+z} position={[x,.28,z]}>
        <mesh castShadow><cylinderGeometry args={[.075,.09,.55,8]}/><meshStandardMaterial color={legColor}/></mesh>
        <mesh position={[0,-.27,.025]}><boxGeometry args={[.17,.12,.2]}/><meshStandardMaterial color={kind==='cow'?'#292923':'#554638'}/></mesh>
      </group>))}
      {/* Ears and eyes on both sides of the head */}
      {[-1,1].map(side=><group key={'head-detail-'+side}>
        <mesh position={[side*(isGoat ? .38 : .43),1.02,.52]} rotation={[0,0,side*(isGoat ? .22 : .55)]} scale={isGoat?[1.5,.42,.55]:[1,.55,.65]}>
          <sphereGeometry args={[.22,10,8]}/><meshStandardMaterial color={isGoat?'#b99f7b':'#eee5d7'}/>
        </mesh>
        <mesh position={[side*.17,.9,.91]}><sphereGeometry args={[.055,8,6]}/><meshStandardMaterial color="#f5eee0"/></mesh>
        <mesh position={[side*.18,.9,.953]}><sphereGeometry args={[.027,8,6]}/><meshStandardMaterial color="#211e19"/></mesh>
      </group>)}
      {isGoat ? <>
        {/* Back-curving horns and beard */}
        {[-1,1].map(side=><mesh key={'goat-horn-'+side} position={[side*.17,1.23,.54]} rotation={[.35,0,side*.2]}><coneGeometry args={[.065,.42,7]}/><meshStandardMaterial color="#8c7657"/></mesh>)}
        <mesh position={[0,.55,.83]} rotation={[-.22,0,0]}><coneGeometry args={[.12,.34,7]}/><meshStandardMaterial color="#9b8060"/></mesh>
        <mesh position={[0,.79,.91]}><sphereGeometry args={[.2,10,8]}/><meshStandardMaterial color="#bfa984"/></mesh>
      </> : <>
        {/* Cow facial muzzle, horns, markings and tail */}
        <mesh position={[0,.69,1.0]} scale={[1,.68,.5]}><sphereGeometry args={[.27,12,8]}/><meshStandardMaterial color="#d7b8a9"/></mesh>
        {[-1,1].map(side=><mesh key={'cow-horn-'+side} position={[side*.24,1.13,.52]} rotation={[.1,0,side*.45]}><coneGeometry args={[.075,.3,7]}/><meshStandardMaterial color="#d9cdb5"/></mesh>)}
        <mesh position={[-.42,.91,-.2]} scale={[.34,.42,.12]}><sphereGeometry args={[1,10,8]}/><meshStandardMaterial color="#30302d"/></mesh>
        <mesh position={[.43,.57,.08]} scale={[.25,.32,.12]}><sphereGeometry args={[1,10,8]}/><meshStandardMaterial color="#30302d"/></mesh>
        <mesh position={[0,.95,-.82]} rotation={[.2,0,.2]}><cylinderGeometry args={[.035,.035,.65,7]}/><meshStandardMaterial color="#51483e"/></mesh>
        <mesh position={[0,.62,-1.13]}><sphereGeometry args={[.11,8,6]}/><meshStandardMaterial color="#51483e"/></mesh>
      </>}
    </>}
  </group>
}
function SceneZone({id,onSelect,children}:{id:ZoneId;active:boolean;onSelect:(id:ZoneId)=>void;children:ReactNode}) {
  return <group onClick={(e:ThreeEvent<MouseEvent>)=>{e.stopPropagation();onSelect(id)}}>{children}</group>
}
function MobilityTile({rect,color,label}:{rect:SceneRect;color:string;label:string}) {
  const center=getSceneRectCenter(rect)
  const isRoad=label.includes('MAIN ACCESS ROAD')
  const isParking=label.includes('PARKING')
  const longAxis=Math.max(rect.width,rect.depth)
  const horizontal=rect.width>=rect.depth
  const dashCount=Math.max(2,Math.floor(longAxis/5))
  return <group position={center}>
    <mesh position={[0,.13,0]} receiveShadow>
      <boxGeometry args={[rect.width,.16,rect.depth]}/>
      <meshStandardMaterial color={color} roughness={isRoad ? .96 : .9} metalness={isRoad ? .02 : 0}/>
    </mesh>
    {isRoad && <>
      {[-1,1].map(side=><mesh key={'road-edge-'+side} position={[horizontal ? 0 : side*(rect.width/2-.16),.225,horizontal ? side*(rect.depth/2-.16) : 0]}>
        <boxGeometry args={[horizontal ? rect.width-.2 : .12,.035,horizontal ? .12 : rect.depth-.2]}/>
        <meshStandardMaterial color="#c6c3aa" roughness={1}/>
      </mesh>)}
      {Array.from({length:dashCount},(_,i)=><mesh key={'road-dash-'+i} position={[horizontal ? -longAxis/2+(i+.5)*longAxis/dashCount : 0,.225,horizontal ? 0 : -longAxis/2+(i+.5)*longAxis/dashCount]}>
        <boxGeometry args={[horizontal ? Math.min(1.7,longAxis/dashCount*.48) : .12,.025,horizontal ? .12 : Math.min(1.7,longAxis/dashCount*.48)]}/>
        <meshStandardMaterial color="#e7dfb9" roughness={1}/>
      </mesh>)}
    </>}
    {isParking && Array.from({length:5},(_,i)=><mesh key={'parking-bay-'+i} position={[-rect.width/2+(i+1)*rect.width/6,.225,rect.depth/2-2.7]}>
      <boxGeometry args={[.055,.025,5.2]}/><meshStandardMaterial color="#e6e2d3" roughness={1}/>
    </mesh>)}
    <Label>{label}</Label>
  </group>
}

function FarmAccessPath({points,width=1.8}:{points:Array<[number,number]>;width?:number}) {
  return <group>
    {points.slice(0,-1).map((point,i)=>{
      const next=points[i+1]
      const dx=next[0]-point[0], dz=next[1]-point[1]
      const length=Math.hypot(dx,dz)
      const rotation=Math.atan2(dx,dz)
      const centre:[number,number,number]=[(point[0]+next[0])/2,.13,(point[1]+next[1])/2]
      return <group key={'access-path-'+i} position={centre} rotation={[0,rotation,0]}>
        <mesh receiveShadow><boxGeometry args={[width,.12,length]}/><meshStandardMaterial color="#c2b69a" roughness={1}/></mesh>
        {[-1,1].map(side=><mesh key={side} position={[side*(width/2-.06),.068,0]}>
          <boxGeometry args={[.055,.025,length]}/><meshStandardMaterial color="#887f6b" roughness={1}/>
        </mesh>)}
      </group>
    })}
  </group>
}

function InternalAccessPaths() {
  // Conceptual pedestrian/service links only; route alignment and levels require site survey.
  return <group>
    {/* Poultry: connect the candidate access-road edge to the existing hen-house entry apron. */}
    <FarmAccessPath points={[[-2.5,10.5],[-15.3,10.5]]} width={1.8}/>
    {/* Livestock: continuous service strip along the shelter fronts, clear of current animal placements. */}
    <FarmAccessPath points={[[-2.5,23.8],[-47.3,23.8]]} width={1.8}/>
    {/* Private villa: short direct approach to the existing building entrance. */}
    <FarmAccessPath points={[[-2.5,-12.4],[-17.5,-12.4]]} width={1.6}/>
    {/* Utilities: approach to the existing utility-building frontage, offset from tank placeholders. */}
    <FarmAccessPath points={[[4.5,-14.9],[20.5,-14.9]]} width={1.6}/>
    {/* Pond: follow the south-bank service margin to the existing inspection landing. */}
    <FarmAccessPath points={[[4.5,-6.9],[14.5,-6.9]]} width={1.5}/>
    {/* Cultivation: link the end of the candidate access road to the greenhouse door approach. */}
    <FarmAccessPath points={[[0,-34.1],[-14.8,-40.8]]} width={1.8}/>
  </group>
}

function OperationalTiles({zoneId}:{zoneId:'livestock'|'poultry'|'cultivation'}) {
  const parent=getZoneRect(zoneId)
  const items=[...getOperationalBuffers(zoneId),...getOperationalSubzones(zoneId)]
  return <group>
    {items.map(item=>{
      const x=item.x+item.width/2-parent.width/2
      const z=parent.depth/2-(item.y+item.depth/2)
      const buffer=item.kind==='buffer'
      return <group key={item.id} position={[x,.16,z]}>
        <mesh receiveShadow>
          <boxGeometry args={[item.width,.08,item.depth]}/>
          <meshStandardMaterial color={item.color} transparent={buffer} opacity={buffer ? .42 : 1}
            roughness={.95}/>
        </mesh>
        {!buffer && item.width>9 && item.id!=='greenhouse-pad' && <Label>{item.label.toUpperCase()}</Label>}
      </group>
    })}
  </group>
}

function CampusModule({angle,index}:{angle:number;index:number}) {
  const width=3.6, depth=5.1
  const isOffice=index<7
  const isClassroom=index===7 || index===8
  const moduleName=isOffice?'ODC WORKSPACE':isClassroom?'TRAINING ROOM':index===9?'CONFERENCE':index===10?'RECEPTION':index===11?'LIBRARY':'SUPPORT'
  const floorColor=isOffice?'#b8b2a5':isClassroom?'#c2b9a7':index===11?'#b39a79':'#c3b9a7'
  return <group position={[Math.sin(angle)*13.15,0,Math.cos(angle)*13.15]} rotation={[0,angle,0]}>
    <mesh position={[0,.12,0]} receiveShadow><boxGeometry args={[width,.24,depth]}/><meshStandardMaterial color="#c8c0af" roughness={.9}/></mesh>
    <mesh position={[0,.252,0]} receiveShadow><boxGeometry args={[width-.34,.018,depth-.34]}/><meshStandardMaterial color={floorColor} roughness={.94}/></mesh>
    {[-1,1].map(side=><mesh key={'interior-skirting-'+side} position={[side*1.61,.34,0]}><boxGeometry args={[.045,.16,depth-.28]}/><meshStandardMaterial color="#8f8b7d" roughness={.9}/></mesh>)}
    <mesh position={[0,.34,2.43]}><boxGeometry args={[width-.28,.16,.045]}/><meshStandardMaterial color="#8f8b7d" roughness={.9}/></mesh>
    <mesh position={[0,1.65,depth/2-.08]}><boxGeometry args={[width,3.05,.16]}/><meshStandardMaterial color="#ded9ca"/></mesh>
    {[-1,1].map(side=><mesh key={side} position={[side*(width/2-.08),1.65,0]}><boxGeometry args={[.16,3.05,depth]}/><meshStandardMaterial color="#d5d0c1"/></mesh>)}
    {[-1,1].map(side=><mesh key={'inner-wall-'+side} position={[side*1.22,1.65,-depth/2+.08]}><boxGeometry args={[.96,3.05,.16]}/><meshStandardMaterial color="#d5d0c1"/></mesh>)}
    {/* Room doors face the shared internal courtyard; the outward-facing wall remains closed. */}
    {/* Inward-facing door assembly: the leaf is shown partly open into the room, never toward the exterior. */}
    <group position={[0,0,-depth/2+.02]}>
      {[-.55,.55].map(side=><mesh key={'inner-door-jamb-'+side} position={[side,1.12,0]}><boxGeometry args={[.1,2.24,.2]}/><meshStandardMaterial color="#536d5b"/></mesh>)}
      <mesh position={[0,2.25,0]}><boxGeometry args={[1.2,.14,.2]}/><meshStandardMaterial color="#536d5b"/></mesh>
      <group position={[-.5,1.08,0]} rotation={[0,Math.PI/2,0]}>
        <mesh position={[.46,0,.045]} castShadow><boxGeometry args={[.9,2.0,.085]}/><meshStandardMaterial color="#806b50" roughness={.76}/></mesh>
        <mesh position={[.46,0,.092]}><boxGeometry args={[.72,1.78,.018]}/><meshStandardMaterial color="#927b5e" roughness={.82}/></mesh>
        <mesh position={[.82,0,.11]}><boxGeometry args={[.045,.16,.055]}/><meshStandardMaterial color="#c6ad72" metalness={.55} roughness={.32}/></mesh>
        <mesh position={[.08,.72,.045]}><boxGeometry args={[.045,.16,.12]}/><meshStandardMaterial color="#c6ad72" metalness={.55} roughness={.32}/></mesh>
        <mesh position={[.08,-.72,.045]}><boxGeometry args={[.045,.16,.12]}/><meshStandardMaterial color="#c6ad72" metalness={.55} roughness={.32}/></mesh>
      </group>
      <mesh position={[0,2.68,.06]}><boxGeometry args={[1.15,.55,.12]}/><meshStandardMaterial color="#9fc6c3" metalness={.1} roughness={.22}/></mesh>
      <mesh position={[.36,1.1,-.055]}><sphereGeometry args={[.045,8,6]}/><meshStandardMaterial color="#d5c18b" metalness={.5}/></mesh>
    </group>
    {/* Room identification is mounted above the courtyard-facing entrance only. */}
    <group position={[0,2.62,-depth/2-.22]}>
      <mesh><boxGeometry args={[1.18,.38,.07]}/><meshStandardMaterial color="#536d5b" roughness={.72}/></mesh>
      <mesh position={[0,0,.041]}><boxGeometry args={[1.04,.26,.018]}/><meshStandardMaterial color="#e1d8c5" roughness={.82}/></mesh>
      <Label>{'ROOM '+String(index+1).padStart(2,'0')}</Label>
    </group>
    {/* A slim threshold strip clarifies the transition from courtyard path into the room. */}
    <mesh position={[0,.19,-depth/2-.24]}><boxGeometry args={[1.22,.08,.42]}/><meshStandardMaterial color="#9b8a6b" roughness={1}/></mesh>
    <mesh position={[0,3.22,0]} castShadow><boxGeometry args={[width+.22,.22,depth+.22]}/><meshStandardMaterial color="#657a6b" roughness={.8}/></mesh>
    <mesh position={[0,2.0,depth/2+.015]}><boxGeometry args={[1.8,.85,.045]}/><meshStandardMaterial color="#9fc6c3" metalness={.1} roughness={.22}/></mesh>
    {/* Exterior glazing receives a restrained frame and mullion grid; the wall remains closed. */}
    <group position={[0,2.0,depth/2+.052]}>
      <mesh position={[0,.46,0]}><boxGeometry args={[1.94,.075,.09]}/><meshStandardMaterial color="#536d5b" metalness={.18} roughness={.62}/></mesh>
      <mesh position={[0,-.46,0]}><boxGeometry args={[1.94,.075,.09]}/><meshStandardMaterial color="#536d5b" metalness={.18} roughness={.62}/></mesh>
      {[-.96,.96].map(x=><mesh key={'window-side-frame-'+x} position={[x,0,0]}><boxGeometry args={[.075,.98,.09]}/><meshStandardMaterial color="#536d5b" metalness={.18} roughness={.62}/></mesh>)}
      {[-.32,.32].map(x=><mesh key={'window-mullion-'+x} position={[x,0,.012]}><boxGeometry args={[.045,.84,.075]}/><meshStandardMaterial color="#657d70" metalness={.16} roughness={.62}/></mesh>)}
      <mesh position={[0,0,.012]}><boxGeometry args={[1.84,.045,.075]}/><meshStandardMaterial color="#657d70" metalness={.16} roughness={.62}/></mesh>
      <mesh position={[0,-.53,.015]}><boxGeometry args={[2.02,.08,.16]}/><meshStandardMaterial color="#b9ad91" roughness={.86}/></mesh>
    </group>
    {/* Exterior-facing facade piers and base / head bands add a clear frame without opening the wall. */}
    {[-1,1].map(side=><mesh key={'outer-facade-pier-'+side} position={[side*(width/2-.12),1.65,depth/2+.055]} castShadow>
      <boxGeometry args={[.2,2.9,.22]}/><meshStandardMaterial color="#b8b09f" roughness={.88}/>
    </mesh>)}
    <mesh position={[0,.29,depth/2+.055]}><boxGeometry args={[width-.12,.18,.22]}/><meshStandardMaterial color="#b8b09f" roughness={.88}/></mesh>
    <mesh position={[0,3.0,depth/2+.055]}><boxGeometry args={[width-.12,.18,.22]}/><meshStandardMaterial color="#b8b09f" roughness={.88}/></mesh>
    <mesh position={[0,2.72,depth/2+.39]} castShadow><boxGeometry args={[2.5,.12,.78]}/><meshStandardMaterial color="#657a6b" roughness={.82}/></mesh>
    {[-1,1].map(side=><group key={'window-shade-fin-'+side}>
      <mesh position={[side*1.12,2.02,depth/2+.22]} castShadow><boxGeometry args={[.1,1.28,.32]}/><meshStandardMaterial color="#536d5b" roughness={.78}/></mesh>
      <mesh position={[side*.82,2.64,depth/2+.22]}><boxGeometry args={[.1,.48,.12]}/><meshStandardMaterial color="#536d5b" roughness={.78}/></mesh>
    </group>)}
    {/* Conceptual rainwater collection details along the exterior roof edge; no drainage capacity is implied. */}
    <mesh position={[0,3.08,depth/2+.24]}><boxGeometry args={[width+.18,.12,.16]}/><meshStandardMaterial color="#596e63" metalness={.12} roughness={.7}/></mesh>
    {[-1,1].map(side=><mesh key={'gutter-end-'+side} position={[side*(width/2+.02),3.08,depth/2+.24]}><boxGeometry args={[.08,.16,.2]}/><meshStandardMaterial color="#596e63" metalness={.12} roughness={.7}/></mesh>)}
    <group position={[width/2-.28,1.62,depth/2+.25]}>
      <mesh><cylinderGeometry args={[.045,.045,2.82,8]}/><meshStandardMaterial color="#657a6b" metalness={.18} roughness={.62}/></mesh>
      {[-.82,0,.82].map(y=><mesh key={'downpipe-clip-'+y} position={[0,y,0]}><torusGeometry args={[.052,.012,6,12]}/><meshStandardMaterial color="#4d5f55" metalness={.25}/></mesh>)}
      <mesh position={[0,-1.43,.04]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[.07,.025,6,12,Math.PI/2]}/><meshStandardMaterial color="#657a6b" metalness={.18}/></mesh>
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
function CampusCirculation() {
  // The internal courtyard ring is the shared loop; short links reach each inward-facing room door.
  return <group>
    {Array.from({length:16},(_,i)=>{
      const angle=Math.PI*16/180+i*(Math.PI*328/180/15)
      const x=Math.sin(angle)*10.0
      const z=Math.cos(angle)*10.0
      return <group key={'campus-walk-link-'+i} position={[x,.38,z]} rotation={[0,angle,0]}>
        <mesh receiveShadow><boxGeometry args={[1.35,.12,1.35]}/><meshStandardMaterial color="#c2b69a" roughness={1}/></mesh>
        <mesh position={[-.62,.068,0]}><boxGeometry args={[.045,.025,1.28]}/><meshStandardMaterial color="#887f6b" roughness={1}/></mesh>
        <mesh position={[.62,.068,0]}><boxGeometry args={[.045,.025,1.28]}/><meshStandardMaterial color="#887f6b" roughness={1}/></mesh>
      </group>
    })}
    {/* One clear approach connects the sole north gate to the internal courtyard loop. */}
    <mesh position={[0,.38,14.7]} receiveShadow><boxGeometry args={[1.8,.12,9.8]}/><meshStandardMaterial color="#c2b69a" roughness={1}/></mesh>
    <Label>INTERNAL COURTYARD LOOP + ROOM APPROACHES · CONCEPT</Label>
  </group>
}

function CampusCourtyardLandscape() {
  // Low planters and benches occupy the courtyard's open annulus, clear of the central feature.
  const benchAngles=[0,Math.PI/2,Math.PI,Math.PI*1.5]
  const planterAngles=[Math.PI/4,Math.PI*3/4,Math.PI*5/4,Math.PI*7/4]
  return <group>
    {benchAngles.map((angle,i)=>{
      const x=Math.sin(angle)*6.35, z=Math.cos(angle)*6.35
      return <group key={'courtyard-bench-'+i} position={[x,.0,z]} rotation={[0,angle,0]}>
        <mesh position={[0,.42,0]} castShadow><boxGeometry args={[2.35,.16,.58]}/><meshStandardMaterial color="#927b5e" roughness={.88}/></mesh>
        <mesh position={[0,.78,-.22]} castShadow><boxGeometry args={[2.35,.62,.12]}/><meshStandardMaterial color="#806b53" roughness={.9}/></mesh>
        {[-.92,.92].map(side=><mesh key={side} position={[side,.2,0]}><boxGeometry args={[.12,.42,.48]}/><meshStandardMaterial color="#596b5d" metalness={.18}/></mesh>)}
        <mesh position={[0,.09,0]}><boxGeometry args={[2.55,.08,.72]}/><meshStandardMaterial color="#b9ad96" roughness={1}/></mesh>
      </group>
    })}
    {planterAngles.map((angle,i)=>{
      const x=Math.sin(angle)*6.45, z=Math.cos(angle)*6.45
      return <group key={'courtyard-planter-'+i} position={[x,0,z]} rotation={[0,angle,0]}>
        <mesh position={[0,.22,0]} receiveShadow><boxGeometry args={[2.55,.44,1.35]}/><meshStandardMaterial color="#a28d70" roughness={1}/></mesh>
        <mesh position={[0,.46,0]}><boxGeometry args={[2.32,.08,1.12]}/><meshStandardMaterial color="#554c3b" roughness={1}/></mesh>
        {[-.72,0,.72].map((offset,j)=><group key={offset} position={[offset,.5,0]}>
          <mesh position={[0,.32,0]} castShadow><sphereGeometry args={[.36,9,7]}/><meshStandardMaterial color={j%2?'#628653':'#527947'} roughness={1}/></mesh>
          <mesh position={[.16,.48,.08]} castShadow><sphereGeometry args={[.23,8,7]}/><meshStandardMaterial color="#78965e" roughness={1}/></mesh>
        </group>)}
      </group>
    })}
  </group>
}

function CampusEntryLearning() {
  // Two compact shaded seating alcoves flank the single central arrival route.
  return <group>
    {[-1,1].map(side=><group key={'entry-learning-'+side} position={[side*4.25,0,17.05]}>
      {[-1,1].flatMap(x=>[-1,1].map(z=><mesh key={'pergola-post-'+x+'-'+z} position={[x*1.25,1.28,z*.88]} castShadow><boxGeometry args={[.12,2.56,.12]}/><meshStandardMaterial color="#536d5b" roughness={.82}/></mesh>))}
      <mesh position={[0,2.62,0]} castShadow><boxGeometry args={[2.75,.16,2.05]}/><meshStandardMaterial color="#657a6b" roughness={.86}/></mesh>
      {Array.from({length:7},(_,i)=><mesh key={'pergola-slat-'+i} position={[-1.12+i*.37,2.73,0]}><boxGeometry args={[.055,.08,1.95]}/><meshStandardMaterial color="#b49a72" roughness={.82}/></mesh>)}
      <mesh position={[0,.48,-.35]}><boxGeometry args={[1.7,.12,.48]}/><meshStandardMaterial color="#927b5e" roughness={.88}/></mesh>
      <mesh position={[0,.78,-.52]}><boxGeometry args={[1.7,.52,.1]}/><meshStandardMaterial color="#806b53" roughness={.9}/></mesh>
      <mesh position={[0,.48,.48]}><boxGeometry args={[.82,.1,.62]}/><meshStandardMaterial color="#987c5d" roughness={.8}/></mesh>
      <mesh position={[0,.08,0]} receiveShadow><boxGeometry args={[2.9,.12,2.25]}/><meshStandardMaterial color="#b9ad91" roughness={1}/></mesh>
      <mesh position={[0,2.88,0]}><boxGeometry args={[.32,.08,.32]}/><meshStandardMaterial color="#e5d9a8" emissive="#d4b96c" emissiveIntensity={.3}/></mesh>
    </group>)}
  </group>
}

function Campus({active}:{active:boolean}) {
  const zone=getZoneRect('campus')
  return <group position={getSceneZoneCenter('campus')}>
    <Pad x={0} z={0} w={zone.width} d={zone.depth} color="#c9c0ad" active={active}/>
    <mesh position={[0,.18,0]}><cylinderGeometry args={[18.5,18.5,.32,80]}/><meshStandardMaterial color="#b8ad96"/></mesh>
    <mesh position={[0,.37,0]} rotation={[Math.PI/2,0,0]}><ringGeometry args={[9.2,10.2,80]}/><meshStandardMaterial color="#d6cdb9"/></mesh>
    <mesh position={[0,.14,0]}><cylinderGeometry args={[8.8,8.8,.2,64]}/><meshStandardMaterial color="#7f9b72"/></mesh>
    <CampusCirculation/>
    <CampusCourtyardLandscape/>
    <CampusEntryLearning/>
    <mesh position={[0,.26,0]}><cylinderGeometry args={[3.8,3.8,.12,48]}/><meshStandardMaterial color="#6e9a9c"/></mesh>
    {Array.from({length:16},(_,i)=><CampusModule key={i} index={i} angle={Math.PI*16/180+i*(Math.PI*328/180/15)}/>)}
    {Array.from({length:8},(_,i)=>{
      const angle=Math.PI/8+i*Math.PI/4
      const x=Math.sin(angle)*18.6, z=Math.cos(angle)*18.6
      return <group key={'campus-light-'+i} position={[x,0,z]}>
        <mesh position={[0,1.7,0]}><cylinderGeometry args={[.065,.09,3.4,8]}/><meshStandardMaterial color="#53685d" metalness={.4}/></mesh>
        <mesh position={[0,3.45,0]}><sphereGeometry args={[.18,10,8]}/><meshStandardMaterial color="#fff0c8" emissive="#e6c77a" emissiveIntensity={.55}/></mesh>
        <pointLight position={[0,3.25,0]} color="#f6dfad" intensity={.22} distance={5.5} decay={2}/>
      </group>
    })}
    {/* Single north-side gateway; the boundary is closed on all other sides. */}
    <group>
      {[-1,1].map(side=><mesh key={'campus-west-east-wall-'+side} position={[side*19.6,.68,0]}><boxGeometry args={[.18,1.36,39.2]}/><meshStandardMaterial color="#8b927d" roughness={1}/></mesh>)}
      <mesh position={[0,.68,-19.6]}><boxGeometry args={[39.2,1.36,.18]}/><meshStandardMaterial color="#8b927d" roughness={1}/></mesh>
      {[-1,1].map(side=><mesh key={'campus-north-wall-'+side} position={[side*10.7,.68,19.6]}><boxGeometry args={[17.8,1.36,.18]}/><meshStandardMaterial color="#8b927d" roughness={1}/></mesh>)}
      {[-1,1].map(side=><mesh key={'campus-gate-post-'+side} position={[side*1.8,.9,19.6]}><boxGeometry args={[.28,1.8,.3]}/><meshStandardMaterial color="#536d5b"/></mesh>)}
      {/* Two leaves are shown swung inward; together they belong to the single north-side gate opening. */}
      {[-1,1].map(side=><group key={'single-gate-leaf-'+side} position={[side*1.8,.12,19.6]}>
        <mesh position={[0,.66,.82]}><boxGeometry args={[.09,1.2,1.64]}/><meshStandardMaterial color="#6f806e" metalness={.12} roughness={.78}/></mesh>
        {[-1,1].map(level=><mesh key={level} position={[0,.66+level*.38,.82]}><boxGeometry args={[.13,.09,1.72]}/><meshStandardMaterial color="#536d5b"/></mesh>)}
        {[0,1.64].map(end=><mesh key={end} position={[0,.66,end]}><boxGeometry args={[.14,1.28,.14]}/><meshStandardMaterial color="#536d5b"/></mesh>)}
      </group>)}
    </group>
    <group position={[0,0,16.8]}>
      {[-1.8,1.8].map(x=><mesh key={x} position={[x,1.45,0]}><boxGeometry args={[.2,2.9,.2]}/><meshStandardMaterial color="#536d5b"/></mesh>)}
      <mesh position={[0,2.95,0]}><boxGeometry args={[4.0,.22,3.4]}/><meshStandardMaterial color="#536d5b"/></mesh>
      <mesh position={[0,.08,1.7]}><boxGeometry args={[4.4,.16,3.5]}/><meshStandardMaterial color="#b4a78e"/></mesh>
      <group position={[0,3.42,1.72]}>
        <mesh><boxGeometry args={[3.5,.58,.14]}/><meshStandardMaterial color="#e1d8c5" roughness={.82}/></mesh>
        <Label>GREENHABITAT · LEARNING CAMPUS</Label>
      </group>
      <Label active={active}>ONLY CAMPUS ENTRANCE</Label>
    </group>
    <Label active={active}>36 m CIRCULAR ODC · 28 DESK PLACEHOLDERS · COURTYARD</Label>
  </group>
}


function PipeRun({points,color='#5d8990'}:{points:Array<[number,number,number]>;color?:string}) {
  return <group>
    {points.slice(0,-1).map((point,i)=>{
      const next=points[i+1]
      const dx=next[0]-point[0], dz=next[2]-point[2]
      const length=Math.hypot(dx,dz)
      return <mesh key={'pipe-'+i} position={[(point[0]+next[0])/2,(point[1]+next[1])/2,(point[2]+next[2])/2]} rotation={[0,-Math.atan2(dz,dx),0]}>
        <boxGeometry args={[length,.16,.16]}/>
        <meshStandardMaterial color={color} metalness={.28} roughness={.48}/>
      </mesh>
    })}
    {points.slice(1,-1).map((point,i)=><mesh key={'pipe-joint-'+i} position={point}>
      <sphereGeometry args={[.13,10,8]}/>
      <meshStandardMaterial color={color} metalness={.25} roughness={.5}/>
    </mesh>)}
  </group>
}
function WaterValve({position,label}:{position:[number,number,number];label:string}) {
  return <group position={position}>
    <mesh position={[0,.18,0]}><cylinderGeometry args={[.22,.22,.38,12]}/><meshStandardMaterial color="#b6a36f" metalness={.3}/></mesh>
    <mesh position={[0,.43,0]}><cylinderGeometry args={[.045,.045,.42,8]}/><meshStandardMaterial color="#596d61"/></mesh>
    <mesh position={[0,.66,0]}><torusGeometry args={[.2,.035,8,16]}/><meshStandardMaterial color="#c6a85e" metalness={.35}/></mesh>
    <Label>{label}</Label>
  </group>
}
function WaterDistributionRoutes() {
  // Schematic visual corridors only: no surveyed route, burial depth, diameter or hydraulic duty.
  const pondRoute:[[number,number,number],[number,number,number],[number,number,number],[number,number,number]]=[
    [30.5,.52,-19.9],[30.5,.52,-8.25],[-.6,.52,-8.25],[-.6,.52,2.1],
  ]
  const greenhouseRoute:[[number,number,number],[number,number,number],[number,number,number],[number,number,number],[number,number,number]]=[
    [30.5,.52,-19.9],[48.5,.52,-19.9],[48.5,.52,-51.35],[-14.3,.52,-51.35],[-14.3,.52,-44.3],
  ]
  return <group>
    <PipeRun points={pondRoute}/>
    <PipeRun points={greenhouseRoute} color="#668f78"/>
    <WaterValve position={[30.5,.52,-8.25]} label="POND BRANCH VALVE · CONCEPT"/>
    <WaterValve position={[-.6,.52,-8.25]} label="POND ISOLATION · CONCEPT"/>
    <WaterValve position={[-14.3,.52,-51.35]} label="IRRIGATION ZONE VALVE · CONCEPT"/>
  </group>
}

function Pond({active}:{active:boolean}) {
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
function Greenhouse({position}:{position:[number,number,number]}) {
  const width=10, depth=6, wallHeight=2.35, roofRise=1.35
  const glass=new THREE.MeshStandardMaterial({color:'#a9c9bd',transparent:true,opacity:.34,roughness:.22,metalness:.08,side:THREE.DoubleSide})
  const frame=new THREE.MeshStandardMaterial({color:'#526f61',roughness:.65})
  return <group position={position}>
    <mesh position={[0,wallHeight/2,0]}><boxGeometry args={[width,wallHeight,depth]}/><primitive object={glass} attach="material"/></mesh>
    {[-1,1].map(side=><mesh key={side} position={[side*width/2,wallHeight/2,0]}><boxGeometry args={[.12,wallHeight,depth]}/><primitive object={frame} attach="material"/></mesh>)}
    {[-1,1].map(side=><mesh key={'end-'+side} position={[0,wallHeight/2,side*depth/2]}><boxGeometry args={[width,wallHeight,.12]}/><primitive object={frame} attach="material"/></mesh>)}
    {[-1,0,1].map(x=><mesh key={'greenhouse-mullion-'+x} position={[x*width*.25,wallHeight/2,depth/2+.07]}><boxGeometry args={[.075,wallHeight,.08]}/><primitive object={frame} attach="material"/></mesh>)}
    {[-1,1].map(side=><mesh key={'greenhouse-rail-'+side} position={[0,wallHeight*.72,side*depth/2+.07]}><boxGeometry args={[width,.07,.08]}/><primitive object={frame} attach="material"/></mesh>)}
    {[-1,1].map(side=><mesh key={'greenhouse-roof-rafter-'+side} position={[side*width/4,wallHeight+roofRise/2,0]} rotation={[0,0,side*Math.atan2(roofRise,width/2)]}><boxGeometry args={[.09,.1,depth+.12]}/><primitive object={frame} attach="material"/></mesh>)}
    <mesh position={[-width/4,wallHeight+roofRise/2,0]} rotation={[0,0,Math.atan2(roofRise,width/2)]}><boxGeometry args={[Math.sqrt((width/2)**2+roofRise**2),.12,depth]}/><primitive object={glass} attach="material"/></mesh>
    <mesh position={[width/4,wallHeight+roofRise/2,0]} rotation={[0,0,-Math.atan2(roofRise,width/2)]}><boxGeometry args={[Math.sqrt((width/2)**2+roofRise**2),.12,depth]}/><primitive object={glass} attach="material"/></mesh>
    <mesh position={[0,wallHeight+roofRise+.05,0]}><boxGeometry args={[.14,.14,depth+.2]}/><primitive object={frame} attach="material"/></mesh>
    {[-1,0,1].map(x=><group key={'grow-bed-'+x} position={[x*3.1,.12,0]}>
      <mesh><boxGeometry args={[.85,.18,depth-1]}/><meshStandardMaterial color="#765f45"/></mesh>
      <mesh position={[0,.105,0]}><boxGeometry args={[.72,.035,depth-1.15]}/><meshStandardMaterial color="#493d2d"/></mesh>
      <mesh position={[0,.31,0]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.025,.025,depth-1.5,8]}/><meshStandardMaterial color="#648f9a"/></mesh>
      {Array.from({length:6},(_,i)=><group key={'greenhouse-crop-'+i} position={[0,.2,-1.85+i*.74]}>
        <mesh position={[-.2,.23,0]}><cylinderGeometry args={[.035,.045,.42,6]}/><meshStandardMaterial color="#47784a"/></mesh>
        <mesh position={[-.32,.34,0]} rotation={[0,0,-.45]}><sphereGeometry args={[.16,7,6]}/><meshStandardMaterial color="#6e9a58"/></mesh>
        <mesh position={[-.08,.34,0]} rotation={[0,0,.45]}><sphereGeometry args={[.16,7,6]}/><meshStandardMaterial color="#7da75f"/></mesh>
        <mesh position={[.2,.23,0]}><cylinderGeometry args={[.035,.045,.42,6]}/><meshStandardMaterial color="#47784a"/></mesh>
        <mesh position={[.32,.34,0]} rotation={[0,0,-.45]}><sphereGeometry args={[.16,7,6]}/><meshStandardMaterial color="#6e9a58"/></mesh>
        <mesh position={[.08,.34,0]} rotation={[0,0,.45]}><sphereGeometry args={[.16,7,6]}/><meshStandardMaterial color="#7da75f"/></mesh>
      </group>)}
      {Array.from({length:6},(_,i)=><mesh key={'drip-emitter-'+i} position={[0,.17,-1.85+i*.74]}><sphereGeometry args={[.045,6,5]}/><meshStandardMaterial color="#79aeb0"/></mesh>)}
    </group>)}
    <mesh position={[0,1.05,depth/2+.07]}><boxGeometry args={[1.1,2.1,.1]}/><meshStandardMaterial color="#55705f"/></mesh>
    <Label>GREENHOUSE · CONCEPT</Label>
  </group>
}
function CropBeds() {
  return <group>
    {/* Compacted-earth service strips separate the raised beds; all levels are illustrative. */}
    {[-6,-2,2,6].map((z,i)=><mesh key={'cultivation-path-'+i} position={[-11,.095,z]} receiveShadow>
      <boxGeometry args={[21,.07,1.75]}/><meshStandardMaterial color="#b5a17b" roughness={1}/>
    </mesh>)}
    {Array.from({length:4},(_,row)=><group key={row} position={[-11,.18,-8+row*4]}>
      {/* Raised soil bed, dark topsoil and simple retaining-edge cues. */}
      <mesh receiveShadow><boxGeometry args={[21,.22,1.45]}/><meshStandardMaterial color={row%2?'#9c895f':'#a99469'} roughness={1}/></mesh>
      <mesh position={[0,.125,0]}><boxGeometry args={[20.72,.035,1.22]}/><meshStandardMaterial color="#574a35" roughness={1}/></mesh>
      {[-1,1].map(side=><mesh key={'bed-edge-'+side} position={[0,.16,side*.69]}><boxGeometry args={[21,.24,.09]}/><meshStandardMaterial color="#806044" roughness={1}/></mesh>)}
      <mesh position={[0,.16,-.48]}><boxGeometry args={[20.4,.035,.035]}/><meshStandardMaterial color="#b6a477" roughness={1}/></mesh>
      <mesh position={[0,.16,.48]}><boxGeometry args={[20.4,.035,.035]}/><meshStandardMaterial color="#b6a477" roughness={1}/></mesh>
      {Array.from({length:12},(_,i)=><group key={i} position={[-9.4+i*1.7,.18,0]}>
        <mesh position={[0,.42,0]}><cylinderGeometry args={[.055,.075,.72,6]}/><meshStandardMaterial color="#47784a"/></mesh>
        <mesh position={[-.16,.58,0]} rotation={[0,0,-.55]}><sphereGeometry args={[.22,7,6]}/><meshStandardMaterial color="#6e9a58"/></mesh>
        <mesh position={[.16,.58,0]} rotation={[0,0,.55]}><sphereGeometry args={[.22,7,6]}/><meshStandardMaterial color="#7da75f"/></mesh>
      </group>)}
    </group>)}
  </group>
}

function Poultry({active}:{active:boolean}) {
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
function Site({selected,onSelect,onAssetSelect,selectedAsset}:{selected:ZoneId;onSelect:(id:ZoneId)=>void;onAssetSelect:(id:SiteAssetId)=>void;selectedAsset:SiteAssetId|null}) {
  const campusActive=selected==='campus'
  const pondActive=selected==='pond'
  const poultryActive=selected==='poultry'
  const villaActive=selected==='villa'
  const livestockActive=selected==='livestock'
  const cultivationActive=selected==='cultivation'
  const utilitiesActive=selected==='utilities'
  const road=CIRCULATION_CANDIDATE.roads[0]
  const parking=CIRCULATION_CANDIDATE.parking[0]
  const turning=CIRCULATION_CANDIDATE.turningAreas[0]
  const livestock=getZoneRect('livestock')
  const villa=getZoneRect('villa')
  const cultivation=getZoneRect('cultivation')
  const utilities=getZoneRect('utilities')

  return <>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.22,0]} receiveShadow>
      <planeGeometry args={[SITE.sideM,SITE.sideM]}/><meshStandardMaterial color="#8ba078"/>
    </mesh>
    <mesh position={[0,-.12,0]}>
      <boxGeometry args={[SITE.sideM,.25,SITE.sideM]}/><meshStandardMaterial color="#b6a27c"/>
    </mesh>
    <mesh position={[0,.02,0]}>
      <boxGeometry args={[SITE.sideM-1,.12,SITE.sideM-1]}/><meshStandardMaterial color="#91a77e"/>
    </mesh>
    <lineSegments position={[0,.12,0]}>
      <edgesGeometry args={[new THREE.BoxGeometry(SITE.sideM,.1,SITE.sideM)]}/><lineBasicMaterial color="#e4e6d3"/>
    </lineSegments>
    <PerimeterLandscape/>
    <PerimeterSecurity/><EmergencySafety/><SiteLighting/>
    <InternalAccessPaths/>
    <WaterDistributionRoutes/>

    <SceneZone id="campus" active={campusActive} onSelect={onSelect}><Campus active={campusActive}/><AssetTarget id="campus" position={[0,2,0]} size={[37,4,37]} onSelect={onAssetSelect} active={selectedAsset==='campus'}/></SceneZone>
    <SceneZone id="pond" active={pondActive} onSelect={onSelect}><Pond active={pondActive}/><AssetTarget id="pond-aerator" position={[getZoneRect('pond').width/2-5,1,0]} size={[3,2,3]} onSelect={onAssetSelect} active={selectedAsset==='pond-aerator'}/></SceneZone>
    <SceneZone id="poultry" active={poultryActive} onSelect={onSelect}><Poultry active={poultryActive}/></SceneZone>

    <SceneZone id="villa" active={villaActive} onSelect={onSelect}>
      <group position={getSceneZoneCenter('villa')}>
        <Pad x={0} z={0} w={villa.width} d={villa.depth} color="#d7c6a9" active={villaActive}/>
        <Barn x={0} z={0} w={13} d={11} h={3.1} color="#e1d9ca"/>
        <mesh position={[0,3.55,0]}><boxGeometry args={[14,.18,12]}/><meshStandardMaterial color="#647b6d"/></mesh>
        <Label active={villaActive}>PRIVATE FAMILY VILLA</Label>
      </group>
    </SceneZone>

    <SceneZone id="livestock" active={livestockActive} onSelect={onSelect}>
      <group position={getSceneZoneCenter('livestock')}>
        <Pad x={0} z={0} w={livestock.width} d={livestock.depth} color="#b5bd9d" active={livestockActive}/>
        <LivestockShelter x={-13} z={-3} width={13} depth={10} kind="cattle"/><AssetTarget id="cattle-shelter" position={[-13,2,-3]} size={[13,4,10]} onSelect={onAssetSelect} active={selectedAsset==='cattle-shelter'}/>
        <LivestockShelter x={3} z={-3} width={9} depth={8} kind="goat"/><AssetTarget id="goat-shelter" position={[3,2,-3]} size={[9,4,8]} onSelect={onAssetSelect} active={selectedAsset==='goat-shelter'}/>
        <mesh position={[7,.16,6]}><boxGeometry args={[20,.25,10]}/><meshStandardMaterial color="#a5b78b"/></mesh>
        <LivestockPens/><LivestockServiceYard/><LivestockStoreBuildings/><LoadingRamp/><CompostBays/><FeedDistribution/><LivestockDrainage/><LivestockWaterSanitation/><WasteSegregation/>
        {Array.from({length:3},(_,i)=><FarmAnimal key={'cow-'+i} kind="cow" position={[-18+i*5,0,9]} rotation={Math.PI/2}/>)}
        {Array.from({length:15},(_,i)=><FarmAnimal key={'goat-'+i} kind="goat" position={[6+(i%5)*3.7,0,3.5+Math.floor(i/5)*2.8]} rotation={Math.PI/2}/>)}
        <OperationalTiles zoneId="livestock"/>
        <Label active={livestockActive}>3 COWS + 15 GOATS · CAPACITY REVIEW</Label>
      </group>
    </SceneZone>

    <SceneZone id="cultivation" active={cultivationActive} onSelect={onSelect}>
      <group position={getSceneZoneCenter('cultivation')}>
        <Pad x={0} z={0} w={cultivation.width} d={cultivation.depth} color="#9eae7a" active={cultivationActive}/>
        <CropBeds/>
        <Greenhouse position={[13,.18,-4.8]} /><AssetTarget id="greenhouse" position={[13,2,-4.8]} size={[10,4.5,6]} onSelect={onAssetSelect} active={selectedAsset==='greenhouse'}/>
        <CropHandlingShed/><GreenhouseWorkstation/><IrrigationManifold/>
        {Array.from({length:6},(_,i)=><Tree key={i} position={[-19+(i%6)*7.5,.2,9.2]} scale={.42}/>)}
        <OperationalTiles zoneId="cultivation"/>
        <Label active={cultivationActive}>FODDER + CULTIVATION · 1,249 m²</Label>
      </group>
    </SceneZone>

    <SceneZone id="utilities" active={utilitiesActive} onSelect={onSelect}>
      <group position={getSceneZoneCenter('utilities')}>
        <Pad x={0} z={0} w={utilities.width} d={utilities.depth} color="#b8c1b6" active={utilitiesActive}/>
        <Barn x={-4} z={-2} w={10} d={8} color="#aeb6a5"/>
        <UtilitiesWorkshopFacade/>
        {/* Ground-mounted PV panel placeholders with visible rack members. */}
        {Array.from({length:4},(_,i)=><group key={'pv-rack-'+i} position={[-6+i*4,0,5]}>
          <mesh position={[0,1.1,0]} rotation={[-.22,0,0]} castShadow><boxGeometry args={[3.2,.12,3.6]}/><meshStandardMaterial color="#365a72" metalness={.4} roughness={.35}/></mesh>
          {[-1,1].map(side=><mesh key={'pv-leg-'+side} position={[side*1.25,.48,side*.35]}><boxGeometry args={[.1,.96,.1]}/><meshStandardMaterial color="#697a79" metalness={.35}/></mesh>)}
          {[-1,1].map(side=><mesh key={'pv-rail-'+side} position={[0,.88,side*1.38]} rotation={[-.22,0,0]}><boxGeometry args={[3.35,.09,.12]}/><meshStandardMaterial color="#778783" metalness={.35}/></mesh>)}
        </group>)}
        {/* Electrical cabinets and conduit are schematic; no equipment rating or battery is implied. */}
        <group position={[-12,0,-3]}>
          <mesh position={[0,.9,0]} castShadow><boxGeometry args={[1.35,1.8,.85]}/><meshStandardMaterial color="#d2d7cf" metalness={.18} roughness={.62}/></mesh>
          <mesh position={[0,.92,.44]}><boxGeometry args={[.72,1.12,.035]}/><meshStandardMaterial color="#657d7b" metalness={.25}/></mesh>
          <mesh position={[.42,1.48,.47]}><sphereGeometry args={[.055,8,6]}/><meshStandardMaterial color="#c6a85e" emissive="#8a6d2d" emissiveIntensity={.18}/></mesh>
          <Label>PV INVERTER / ISOLATOR · CONCEPT</Label>
        </group>
        <group position={[-12,0,0]}>
          <mesh position={[0,.78,0]} castShadow><boxGeometry args={[1.35,1.55,.85]}/><meshStandardMaterial color="#b9c3bc" metalness={.16} roughness={.65}/></mesh>
          <mesh position={[0,.8,.44]}><boxGeometry args={[.72,.92,.035]}/><meshStandardMaterial color="#687e7a" metalness={.2}/></mesh>
          <Label>ELECTRICAL CONTROL CABINET · CONCEPT</Label>
        </group>
        <PipeRun points={[[-6,.22,5],[-10,.22,5],[-10,.22,-3],[-12,.22,-3]]} color="#c18a48"/>
        <PipeRun points={[[-12,.22,-3],[-12,.22,0]]} color="#c18a48"/>
        <group position={[-10,.22,5]}>
          <mesh position={[0,.22,0]}><boxGeometry args={[.42,.44,.28]}/><meshStandardMaterial color="#d5d9ce" metalness={.18}/></mesh>
          <mesh position={[0,.52,.16]} rotation={[0,0,-.55]}><boxGeometry args={[.08,.42,.08]}/><meshStandardMaterial color="#c18a48" metalness={.25}/></mesh>
          <Label>PV DC ISOLATOR · CONCEPT</Label>
        </group>
        <group position={[8,0,-3]}>
          {[0,1].map(i=><group key={i} position={[i*5,0,0]}>
            <mesh position={[0,1.7,0]} castShadow><cylinderGeometry args={[1.45,1.45,3.4,24]}/><meshStandardMaterial color="#d5e0dc" metalness={.25} roughness={.32}/></mesh>
            <mesh position={[0,3.42,0]}><cylinderGeometry args={[1.45,1.45,.12,24]}/><meshStandardMaterial color="#7d9c9b"/></mesh>
            <mesh position={[0,3.5,0]}><sphereGeometry args={[.12,8,6]}/><meshStandardMaterial color="#547e7d"/></mesh>
          </group>)}
        </group>
        {/* Visible low-level tank outlets and a shared header; pipework is schematic, not sized. */}
        <PipeRun points={[[8,.58,-3],[8,.58,-4.1],[13,.58,-4.1],[13,.58,-3]]} color="#5d8990"/>
        <PipeRun points={[[13,.58,-4.1],[13,.58,-6.0],[13.5,.58,-6.0]]} color="#5d8990"/>
        <group position={[13.5,.16,-6.0]}>
          <mesh position={[0,.32,0]}><boxGeometry args={[2.2,.64,1.25]}/><meshStandardMaterial color="#7d9186" metalness={.18}/></mesh>
          <mesh position={[0,.72,0]}><cylinderGeometry args={[.42,.42,.18,16]}/><meshStandardMaterial color="#596f67" metalness={.25}/></mesh>
          <Label>PUMP / FILTER SKID · CONCEPT</Label>
        </group>
        <WaterValve position={[13,.58,-4.1]} label="TANK HEADER VALVE"/>
        <BorewellAndTreatment/><BackupPowerSystem/>
        <AssetTarget id="water-storage" position={[10.5,2,-3]} size={[11,4,5]} onSelect={onAssetSelect} active={selectedAsset==='water-storage'}/><Label active={utilitiesActive}>WATER · SOLAR · STORAGE</Label>
      </group>
    </SceneZone>

    <SceneZone id="mobility" active={selected==='mobility'} onSelect={onSelect}>
      <MobilityTile rect={road} color="#17191c" label="5 m MAIN ACCESS ROAD"/>
      <MobilityTile rect={parking} color="#9ba5a2" label="PARKING · 20 × 18 m"/>
      <MobilityTile rect={turning} color="#367d91" label="TURNING HEAD · 18 × 18 m"/>
    </SceneZone>
    <SceneZone id="buffer" active={selected==='buffer'} onSelect={onSelect}>
      <group position={[-44,.1,42]}><Label>LANDSCAPE + EXPANSION RESERVE · NOT YET POLYGONISED</Label></group>
    </SceneZone>
  </>
}


function FirstPersonWalker({selected,tourRoomIndex,tourJumpKey}:{selected:ZoneId;tourRoomIndex:number|null;tourJumpKey:number}) {
  const { camera, scene } = useThree()
  const keys = useRef(new Set<string>())
  const velocity = useRef(new THREE.Vector3())
  const raycaster = useRef(new THREE.Raycaster())
  const forward = useRef(new THREE.Vector3())
  const right = useRef(new THREE.Vector3())
  const origin = useRef(new THREE.Vector3())
  const direction = useRef(new THREE.Vector3())

  useEffect(() => {
    const centre = getSceneZoneCenter(selected)
    const offsets:Record<ZoneId,{x:number;z:number;yaw:number}> = {
      campus:{x:0,z:18.0,yaw:0},
      villa:{x:0,z:8,yaw:0},
      pond:{x:0,z:12,yaw:0},
      poultry:{x:12,z:7,yaw:0},
      livestock:{x:-13,z:4,yaw:0},
      cultivation:{x:13,z:2,yaw:0},
      utilities:{x:-4,z:5,yaw:0},
      mobility:{x:0,z:0,yaw:Math.PI},
      buffer:{x:-8,z:0,yaw:Math.PI}
    }
    const offset=offsets[selected]
    if (selected==='campus' && tourRoomIndex!==null) {
      const angle=Math.PI*16/180+tourRoomIndex*(Math.PI*328/180/15)
      camera.position.set(centre[0]+Math.sin(angle)*13.15,1.65,centre[2]+Math.cos(angle)*13.15)
      camera.rotation.order = 'YXZ'
      camera.up.set(0,1,0)
      camera.rotation.set(0,angle,0)
    } else {
      camera.position.set(centre[0]+offset.x,1.65,centre[2]+offset.z)
      camera.rotation.order = 'YXZ'
      camera.up.set(0,1,0)
      camera.rotation.set(0,offset.yaw,0)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight'].includes(event.code)) {
        event.preventDefault()
        keys.current.add(event.code)
      }
    }
    const onKeyUp = (event: KeyboardEvent) => keys.current.delete(event.code)
    const clearKeys = () => keys.current.clear()
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('blur', clearKeys)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', clearKeys)
    }
  }, [camera,selected,tourRoomIndex,tourJumpKey])

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05)
    if (!document.pointerLockElement) {
      velocity.current.set(0, 0, 0)
      return
    }
    const pressed = keys.current
    const forwardInput = Number(pressed.has('KeyW') || pressed.has('ArrowUp')) - Number(pressed.has('KeyS') || pressed.has('ArrowDown'))
    const sideInput = Number(pressed.has('KeyD') || pressed.has('ArrowRight')) - Number(pressed.has('KeyA') || pressed.has('ArrowLeft'))
    camera.getWorldDirection(forward.current)
    forward.current.y = 0
    forward.current.normalize()
    right.current.crossVectors(forward.current, camera.up).normalize()
    direction.current.copy(forward.current).multiplyScalar(forwardInput).addScaledVector(right.current, sideInput)
    if (direction.current.lengthSq() > 1) direction.current.normalize()
    const speed = pressed.has('ShiftLeft') || pressed.has('ShiftRight') ? 5.2 : 2.8
    velocity.current.lerp(direction.current.clone().multiplyScalar(speed), Math.min(1, delta * 11))

    const canMove = (dx: number, dz: number) => {
      const nextX = camera.position.x + dx
      const nextZ = camera.position.z + dz
      const limit = SITE.sideM / 2 - 3.2
      if (Math.abs(nextX) > limit || Math.abs(nextZ) > limit) return false
      const distance = Math.hypot(dx, dz)
      if (distance < 0.0001) return true
      origin.current.set(camera.position.x, 0.9, camera.position.z)
      direction.current.set(dx / distance, 0, dz / distance)
      raycaster.current.set(origin.current, direction.current)
      raycaster.current.far = 0.72
      const hits = raycaster.current.intersectObjects(scene.children, true)
      return !hits.some(hit => {
        if (hit.distance > 0.72 || hit.point.y < 0.2 || hit.point.y > 1.65) return false
        const material = (hit.object as THREE.Mesh).material
        if (!material) return false
        const materials = Array.isArray(material) ? material : [material]
        return materials.some(item => !item.transparent || item.opacity > 0.08)
      })
    }
    const dx = velocity.current.x * delta
    const dz = velocity.current.z * delta
    if (canMove(dx, 0)) camera.position.x += dx
    if (canMove(0, dz)) camera.position.z += dz
    camera.position.y = 1.7
  })
  return null
}

export default function SiteScene({selected,onSelect,view,onAssetSelect,selectedAsset,tourRoomIndex,tourJumpKey}:Props) {
  const camera=view==='top'?[0,145,.01]:view==='walk'?[22.5,1.65,50.092]:[88,83,-104]
  const target:[number,number,number]=[0,0,0]
  return <div className={`scene-wrap ${view === 'walk' ? 'walk-mode' : ''}`}>
    <Canvas shadows dpr={[1,1.6]} gl={{antialias:true}}>
      <PerspectiveCamera makeDefault position={camera as [number,number,number]} fov={view==='walk'?75:42} near={.1} far={500}/>
      <color attach="background" args={['#dbe5d7']}/>
      <fog attach="fog" args={['#dbe5d7',140,240]}/>
      <ambientLight intensity={1.0}/>
      <hemisphereLight args={['#eff8ee','#7b8d68',1.1]}/>
      <directionalLight position={[-38,92,-52]} intensity={2.15} castShadow shadow-mapSize={[2048,2048]}/>
      <Site selected={selected} onSelect={onSelect} onAssetSelect={onAssetSelect} selectedAsset={selectedAsset}/>
      {view === 'walk' ? <><FirstPersonWalker selected={selected} tourRoomIndex={tourRoomIndex} tourJumpKey={tourJumpKey}/><PointerLockControls makeDefault/></> : <OrbitControls makeDefault enableDamping dampingFactor={.08} minDistance={20} maxDistance={205} maxPolarAngle={Math.PI/2.04} target={target}/>} 
    </Canvas>
    {view !== 'walk' && <div className="scene-compass"><span>N</span><div className="compass-arrow"/></div>}
    {view === 'walk' && <div className="walk-hud"><strong>FIRST-PERSON WALKTHROUGH</strong><span>Click the scene to capture the mouse · Esc to release</span><span>W A S D / Arrow keys to walk · Shift to move faster · Mouse to look</span></div>}
    {view !== 'walk' && <div className="scene-scale">Reference envelope · {SITE.sideM.toFixed(3)} × {SITE.sideM.toFixed(3)} m · 1 scene unit = 1 m</div>}
  </div>
}
