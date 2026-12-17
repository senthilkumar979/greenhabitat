import { Html } from '@react-three/drei'
import type { ThreeEvent } from '@react-three/fiber'
import type { ReactNode } from 'react'
import * as THREE from 'three'
import { SCENE } from '../../constants/sceneMaterials'
import type { SiteAssetId, ZoneId } from '../../domain/types'

export function AssetTarget({id,position,size,onSelect,active=false}:{id:SiteAssetId;position:[number,number,number];size:[number,number,number];onSelect:(id:SiteAssetId)=>void;active?:boolean}) {
  return <mesh position={position} onClick={e=>{e.stopPropagation();onSelect(id)}}><boxGeometry args={size}/><meshBasicMaterial color={active?'#f0c75e':'#ffffff'} transparent opacity={active ? 0.22 : 0.001} depthWrite={false}/></mesh>
}
/** Floating name — hidden until hover (3D / top orbit). Walk mode hides via CSS. */
export function Label({children,active=false}:{children:string;active?:boolean}) {
  return <Html center distanceFactor={34} style={{pointerEvents:'auto',whiteSpace:'nowrap'}}>
    <div className={'scene-label-hit'+(active?' is-active':'')} title={children}>
      <div className={'scene-label'+(active?' scene-label-active':'')}>{children}</div>
    </div>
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
export function Barn({x,z,w,d,color=SCENE.shedWall,h=3,roof=SCENE.roof}:{x:number;z:number;w:number;d:number;color?:string;h?:number;roof?:string}) {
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
    {/* Gable base sits on wall top (y=h); peak meets roof ridge (y=h+rise). */}
    <mesh position={[0,h,d/2+.012]}><shapeGeometry args={[gable]}/><meshStandardMaterial color={color} side={THREE.DoubleSide}/></mesh>
    <mesh position={[0,h,-d/2-.012]} rotation={[0,Math.PI,0]}><shapeGeometry args={[gable]}/><meshStandardMaterial color={color} side={THREE.DoubleSide}/></mesh>
    <mesh position={[-w/4,h+rise/2,0]} rotation={[0,0,roofAngle]} castShadow><boxGeometry args={[slopeLength,.18,d+.55]}/><meshStandardMaterial color={roof} roughness={.8}/></mesh>
    <mesh position={[w/4,h+rise/2,0]} rotation={[0,0,-roofAngle]} castShadow><boxGeometry args={[slopeLength,.18,d+.55]}/><meshStandardMaterial color={roof} roughness={.8}/></mesh>
    {[-1,1].flatMap(side=>Array.from({length:5},(_,i)=>{
      const x=side*(w/2-(i+1)*w/12)
      const y=h+rise*(1-Math.abs(x)/(w/2))+.12
      return <mesh key={'roof-rib-'+side+'-'+i} position={[x,y,0]}><boxGeometry args={[.045,.055,d+.58]}/><meshStandardMaterial color={SCENE.plaque} roughness={.72}/></mesh>
    }))}
    <mesh position={[0,h+rise+.08,d/2+.12]}><boxGeometry args={[w+.5,.16,.18]}/><meshStandardMaterial color={SCENE.roofMetal}/></mesh>
    <mesh position={[0,h+rise+.08,-d/2-.12]}><boxGeometry args={[w+.5,.16,.18]}/><meshStandardMaterial color={SCENE.roofMetal}/></mesh>
    {/* Door leaf omitted in tour mode so the opening remains passable. */}
    {[-1,1].map(side=><group key={side}>
      <mesh position={[side*w*.32, h*.58, d/2+.085]}><boxGeometry args={[Math.min(1.15,w*.13),.72,.08]}/><meshStandardMaterial color={SCENE.glass} metalness={.12} roughness={.25}/></mesh>
      <mesh position={[side*w*.32, h*.58, -d/2-.085]}><boxGeometry args={[Math.min(1.15,w*.13),.72,.08]}/><meshStandardMaterial color={SCENE.glass} metalness={.12} roughness={.25}/></mesh>
    </group>)}
    <mesh position={[0,h+rise+.12,0]}><boxGeometry args={[.18,.18,d+.7]}/><meshStandardMaterial color={SCENE.plaque}/></mesh>
  </group>
}
export { FarmAnimal } from './FarmAnimal'
export function SceneZone({id,onSelect,children,active:_active}:{id:ZoneId;active:boolean;onSelect:(id:ZoneId)=>void;children:ReactNode}) {
  return <group onClick={(e:ThreeEvent<MouseEvent>)=>{e.stopPropagation();onSelect(id)}}>{children}</group>
}
