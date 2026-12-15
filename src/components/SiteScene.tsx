import {Html,OrbitControls,PerspectiveCamera} from '@react-three/drei'
import type {ThreeEvent} from '@react-three/fiber'
import {Canvas} from '@react-three/fiber'
import {type ReactNode} from 'react'
import * as THREE from 'three'
import type {ZoneId} from '../data'
import {SITE} from '../data'
import {getSceneRectCenter,getSceneZoneCenter,getZoneRect} from '../domain/site/site.geometry'
import {CIRCULATION_CANDIDATE} from '../domain/site/site.circulation'\nimport {getOperationalBuffers,getOperationalSubzones} from '../domain/site/site.operations'

type Props={selected:ZoneId;onSelect:(id:ZoneId)=>void;view:'drone'|'top'|'walk'}
type SceneRect={x:number;y:number;width:number;depth:number}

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
    <mesh position={[0,1,0]}><cylinderGeometry args={[.13,.22,2,7]}/><meshStandardMaterial color="#76533a"/></mesh>
    <mesh position={[0,2.4,0]} castShadow><sphereGeometry args={[1.2,9,8]}/><meshStandardMaterial color="#39784a"/></mesh>
  </group>
}
function Barn({x,z,w,d,color='#c5b99f',h=3}:{x:number;z:number;w:number;d:number;color?:string;h?:number}) {
  return <group position={[x,0,z]}>
    <mesh position={[0,h/2,0]} castShadow><boxGeometry args={[w,h,d]}/><meshStandardMaterial color={color}/></mesh>
    <mesh position={[0,h+.55,0]} castShadow><coneGeometry args={[Math.sqrt(w*w+d*d)/1.9,1.1,4]}/><meshStandardMaterial color="#52695b"/></mesh>
  </group>
}
function SceneZone({id,onSelect,children}:{id:ZoneId;active:boolean;onSelect:(id:ZoneId)=>void;children:ReactNode}) {
  return <group onClick={(e:ThreeEvent<MouseEvent>)=>{e.stopPropagation();onSelect(id)}}>{children}</group>
}
function MobilityTile({rect,color,label}:{rect:SceneRect;color:string;label:string}) {
  const center=getSceneRectCenter(rect)
  return <group position={center}>
    <mesh position={[0,.13,0]} receiveShadow>
      <boxGeometry args={[rect.width,.16,rect.depth]}/>
      <meshStandardMaterial color={color} roughness={.9}/>
    </mesh>
    <Label>{label}</Label>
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
        {!buffer && item.width>9 && <Label>{item.label.toUpperCase()}</Label>}
      </group>
    })}
  </group>
}
\nfunction Campus({active}:{active:boolean}) {
  const zone=getZoneRect('campus')
  return <group position={getSceneZoneCenter('campus')}>
    <Pad x={0} z={0} w={zone.width} d={zone.depth} color="#c9c0ad" active={active}/>
    <mesh position={[0,.18,0]}><cylinderGeometry args={[18.5,18.5,.32,80]}/><meshStandardMaterial color="#b8ad96"/></mesh>
    <mesh position={[0,1.0,0]}><cylinderGeometry args={[18,18,1.5,80,1,true]}/><meshStandardMaterial color="#ded8c9" side={THREE.DoubleSide}/></mesh>
    <mesh position={[0,1.85,0]}><cylinderGeometry args={[18.3,18.3,.18,80,1,true]}/><meshStandardMaterial color="#697e70" side={THREE.DoubleSide}/></mesh>
    <mesh position={[0,.14,0]}><cylinderGeometry args={[9,9,.2,64]}/><meshStandardMaterial color="#7f9b72"/></mesh>
    <mesh position={[0,.26,0]}><cylinderGeometry args={[4,4,.12,48]}/><meshStandardMaterial color="#6e9a9c"/></mesh>
    {Array.from({length:18},(_,i)=>{const a=i*Math.PI*2/18;return <mesh key={i} position={[Math.cos(a)*13.2,.9,Math.sin(a)*13.2]}><boxGeometry args={[5,1.35,5]}/><meshStandardMaterial color={i%3?'#c8c2b2':'#b9c9b6'}/></mesh>})}
    <Label active={active}>36 m CIRCULAR ODC + MENTORBRIDGE</Label>
  </group>
}
function Pond({active}:{active:boolean}) {
  const zone=getZoneRect('pond')
  const fishPositions=[[-10,-4],[0,-4],[10,-4],[-10,4],[0,4],[10,4]]
  return <group position={getSceneZoneCenter('pond')}>
    <Pad x={0} z={0} w={zone.width} d={zone.depth} color="#9b8a69" active={active}/>
    <mesh position={[0,.32,0]}><boxGeometry args={[zone.width-1.2,.12,zone.depth-1.2]}/><meshStandardMaterial color="#286f88" roughness={.25}/></mesh>
    <mesh position={[0,.4,0]}><boxGeometry args={[zone.width-1.8,.025,zone.depth-1.8]}/><meshStandardMaterial color="#65b1b2" transparent opacity={.4}/></mesh>
    {fishPositions.map(([x,z],i)=><mesh key={i} position={[x,.46,z]} rotation={[-Math.PI/2,0,0]}><circleGeometry args={[.75,20]}/><meshStandardMaterial color="#4e8265"/></mesh>)}
    <Label active={active}>800 m² POND · 400 FISH TARGET</Label>
  </group>
}
function Poultry({active}:{active:boolean}) {
  const zone=getZoneRect('poultry')
  const paddocks=[[-12,-4],[-3,-4],[-12,4],[-3,4]] as const
  return <group position={getSceneZoneCenter('poultry')}>
    <Pad x={0} z={0} w={zone.width} d={zone.depth} color="#d5c79f" active={active}/>
    <group position={[12,3.2,0]}>
      <Barn x={0} z={0} w={10.8} d={7.8} h={3} color="#d0bd96"/>
      {[-5.2,5.2].flatMap(x=>[-3.6,3.6].map(z=><mesh key={x+'-'+z} position={[x,-1.15,z]}><cylinderGeometry args={[.2,.25,6,10]}/><meshStandardMaterial color="#65736b"/></mesh>))}
      <Label active={active}>HEN HOUSE</Label>
    </group>
    {paddocks.map(([x,z],i)=><group key={i}>
      <mesh position={[x,.14,z]}><boxGeometry args={[8.5,.2,7.5]}/><meshStandardMaterial color={i%2?'#a4b77f':'#c0bd87'}/></mesh>
      <mesh position={[x,.85,z]}><boxGeometry args={[8.5,1.45,7.5]}/><meshStandardMaterial color="#e1e2d0" wireframe transparent opacity={.32}/></mesh>
      <Label>{'PADDOCK '+(i+1)}</Label>
    </group>)}
    <OperationalTiles zoneId="poultry"/>\n    <Label active={active}>50 HENS · ROTATIONAL GRAZING</Label>
  </group>
}
function Site({selected,onSelect}:{selected:ZoneId;onSelect:(id:ZoneId)=>void}) {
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

    <SceneZone id="campus" active={campusActive} onSelect={onSelect}><Campus active={campusActive}/></SceneZone>
    <SceneZone id="pond" active={pondActive} onSelect={onSelect}><Pond active={pondActive}/></SceneZone>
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
        <Barn x={-13} z={-3} w={13} d={10}/>
        <Barn x={3} z={-3} w={9} d={8} color="#c4b391"/>
        <mesh position={[7,.16,6]}><boxGeometry args={[20,.25,10]}/><meshStandardMaterial color="#a5b78b"/></mesh>
        <OperationalTiles zoneId="livestock"/>\n        <Label active={livestockActive}>3 COWS + 15 GOATS · CAPACITY REVIEW</Label>
      </group>
    </SceneZone>

    <SceneZone id="cultivation" active={cultivationActive} onSelect={onSelect}>
      <group position={getSceneZoneCenter('cultivation')}>
        <Pad x={0} z={0} w={cultivation.width} d={cultivation.depth} color="#9eae7a" active={cultivationActive}/>
        {Array.from({length:6},(_,i)=><mesh key={i} position={[0,.14,(i-2.5)*3.7]}><boxGeometry args={[45,.18,1.7]}/><meshStandardMaterial color={i%2?'#789b5c':'#b4ad70'}/></mesh>)}
        {Array.from({length:12},(_,i)=><Tree key={i} position={[-20+(i%6)*8,.2,-8+Math.floor(i/6)*15]} scale={.3}/>)}
        <OperationalTiles zoneId="cultivation"/>\n        <Label active={cultivationActive}>FODDER + CULTIVATION · 1,249 m²</Label>
      </group>
    </SceneZone>

    <SceneZone id="utilities" active={utilitiesActive} onSelect={onSelect}>
      <group position={getSceneZoneCenter('utilities')}>
        <Pad x={0} z={0} w={utilities.width} d={utilities.depth} color="#b8c1b6" active={utilitiesActive}/>
        <Barn x={-4} z={-2} w={10} d={8} color="#aeb6a5"/>
        {Array.from({length:4},(_,i)=><mesh key={i} position={[-6+i*4,1.1,5]} rotation={[-.22,0,0]}><boxGeometry args={[3.2,.12,3.6]}/><meshStandardMaterial color="#365a72" metalness={.4}/></mesh>)}
        <Label active={utilitiesActive}>WATER · SOLAR · STORAGE</Label>
      </group>
    </SceneZone>

    <SceneZone id="mobility" active={selected==='mobility'} onSelect={onSelect}>
      <MobilityTile rect={road} color="#4d91a6" label="5 m MAIN ACCESS ROAD"/>
      <MobilityTile rect={parking} color="#9ba5a2" label="PARKING · 20 × 18 m"/>
      <MobilityTile rect={turning} color="#367d91" label="TURNING HEAD · 18 × 18 m"/>
    </SceneZone>
    <SceneZone id="buffer" active={selected==='buffer'} onSelect={onSelect}>
      <group position={[-44,.1,42]}><Label>LANDSCAPE + EXPANSION RESERVE · NOT YET POLYGONISED</Label></group>
    </SceneZone>
  </>
}

export default function SiteScene({selected,onSelect,view}:Props) {
  const camera=view==='top'?[0,145,.01]:view==='walk'?[18,5.5,-48]:[88,83,-104]
  const target:[number,number,number]=view==='walk'?[0,1.5,0]:[0,0,0]
  return <div className="scene-wrap">
    <Canvas shadows dpr={[1,1.6]} gl={{antialias:true}}>
      <PerspectiveCamera makeDefault position={camera as [number,number,number]} fov={view==='walk'?58:42} near={.1} far={500}/>
      <color attach="background" args={['#dbe5d7']}/>
      <fog attach="fog" args={['#dbe5d7',140,240]}/>
      <ambientLight intensity={1.15}/>
      <hemisphereLight args={['#eff8ee','#7b8d68',1.1]}/>
      <directionalLight position={[45,85,-25]} intensity={2} castShadow shadow-mapSize={[2048,2048]}/>
      <Site selected={selected} onSelect={onSelect}/>
      <OrbitControls makeDefault enableDamping dampingFactor={.08} minDistance={20} maxDistance={205} maxPolarAngle={Math.PI/2.04} target={target}/>
    </Canvas>
    <div className="scene-compass"><span>N</span><div className="compass-arrow"/></div>
    <div className="scene-scale">Reference envelope · {SITE.sideM.toFixed(3)} × {SITE.sideM.toFixed(3)} m · 1 scene unit = 1 m</div>
  </div>
}
