import { Html } from '@react-three/drei'
import type { ThreeEvent } from '@react-three/fiber'
import type { ReactNode } from 'react'
import * as THREE from 'three'
import type { SiteAssetId, ZoneId } from '../../domain/types'

export function AssetTarget({id,position,size,onSelect,active=false}:{id:SiteAssetId;position:[number,number,number];size:[number,number,number];onSelect:(id:SiteAssetId)=>void;active?:boolean}) {
  return <mesh position={position} onClick={e=>{e.stopPropagation();onSelect(id)}}><boxGeometry args={size}/><meshBasicMaterial color={active?'#f0c75e':'#ffffff'} transparent opacity={active ? 0.22 : 0.001} depthWrite={false}/></mesh>
}
export function Label({children,active=false}:{children:string;active?:boolean}) {
  return <Html center distanceFactor={34} style={{pointerEvents:'none',whiteSpace:'nowrap'}}>
    <div className={'scene-label '+(active?'scene-label-active':'')}>{children}</div>
  </Html>
}
export function Pad({x,z,w,d,color,active=false}:{x:number;z:number;w:number;d:number;color:string;active?:boolean}) {
  return <mesh position={[x,.04,z]} receiveShadow>
    <boxGeometry args={[w,.08,d]}/>
    <meshStandardMaterial color={color} emissive={active?'#345b3c':'#000'} emissiveIntensity={active ? 0.12 : 0}/>
  </mesh>
}
export function Tree({position,scale=1}:{position:[number,number,number];scale?:number}) {
  return <group position={position} scale={scale}>
    <mesh position={[0,1,0]} castShadow><cylinderGeometry args={[.13,.22,2,9]}/><meshStandardMaterial color="#76533a" roughness={1}/></mesh>
    <mesh position={[0,.12,0]}><cylinderGeometry args={[.42,.5,.18,10]}/><meshStandardMaterial color="#806044" roughness={1}/></mesh>
    <mesh position={[0,2.25,0]} castShadow><sphereGeometry args={[1.05,12,10]}/><meshStandardMaterial color="#39784a" roughness={1}/></mesh>
    {[-1,1].map(side=><mesh key={'canopy-'+side} position={[side*.58,2.05,.08]} castShadow><sphereGeometry args={[.72,10,8]}/><meshStandardMaterial color={side===1?'#477f4d':'#548653'} roughness={1}/></mesh>)}
    <mesh position={[0,2.95,0]} castShadow><sphereGeometry args={[.58,9,7]}/><meshStandardMaterial color="#628e53" roughness={1}/></mesh>
  </group>
}
export function PerimeterPlant({position,variant=0}:{position:[number,number,number];variant?:number}) {
  const leaf=variant%2?'#567b4b':'#668653'
  return <group position={position}>
    <mesh position={[0,.42,0]} castShadow><sphereGeometry args={[.62,8,7]}/><meshStandardMaterial color={leaf} roughness={1}/></mesh>
    <mesh position={[-.38,.3,.16]} castShadow><sphereGeometry args={[.42,8,7]}/><meshStandardMaterial color="#78945b" roughness={1}/></mesh>
    <mesh position={[.36,.34,-.12]} castShadow><sphereGeometry args={[.46,8,7]}/><meshStandardMaterial color={variant%2?'#718e55':'#4f7548'} roughness={1}/></mesh>
    <mesh position={[.12,.08,.56]} rotation={[0,.25,0]}><dodecahedronGeometry args={[.22,0]}/><meshStandardMaterial color="#8c8a78" roughness={1}/></mesh>
  </group>
}
export function PerimeterLandscape() {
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
export function Barn({x,z,w,d,color='#c5b99f',h=3,roof='#52695b'}:{x:number;z:number;w:number;d:number;color?:string;h?:number;roof?:string}) {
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
export function FarmAnimal({position,kind='cow',rotation=0}:{position:[number,number,number];kind?:'cow'|'goat'|'hen';rotation?:number}) {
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
export function SceneZone({id,onSelect,children,active:_active}:{id:ZoneId;active:boolean;onSelect:(id:ZoneId)=>void;children:ReactNode}) {
  return <group onClick={(e:ThreeEvent<MouseEvent>)=>{e.stopPropagation();onSelect(id)}}>{children}</group>
}
