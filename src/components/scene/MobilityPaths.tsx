import { getSceneRectCenter, getZoneRect } from '../../domain/site/site.geometry'
import { getOperationalBuffers, getOperationalSubzones } from '../../domain/site/site.operations'
import type { SceneRect } from './types'
import { Label } from './ScenePrimitives'

export function MobilityTile({rect,color,label}:{rect:SceneRect;color:string;label:string}) {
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

export function FarmAccessPath({points,width=1.8}:{points:Array<[number,number]>;width?:number}) {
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

export function InternalAccessPaths() {
  // Conceptual pedestrian/service links only; route alignment and levels require site survey.
  return <group>
    {/* Poultry hen house, hygiene entry, and egg-collection annex */}
    <FarmAccessPath points={[[-2.5, 10.5], [-15.3, 10.5]]} width={1.8} />
    <FarmAccessPath points={[[-15.3, 10.5], [-15.3, 9.2]]} width={1.5} />
    <FarmAccessPath points={[[-15.3, 10.5], [-15.3, 2.2], [-7.2, 2.2]]} width={1.5} />
    {/* Livestock shelters + feed / utility stores */}
    <FarmAccessPath points={[[-2.5, 23.8], [-47.3, 23.8]]} width={1.8} />
    <FarmAccessPath points={[[-16.3, 23.8], [-16.3, 16.0]]} width={1.5} />
    <FarmAccessPath points={[[-47.3, 23.8], [-49.3, 23.8], [-49.3, 16.0]]} width={1.5} />
    {/* Villa entrance + kids play area west of the plot */}
    <FarmAccessPath points={[[-2.5, -12.4], [-17.5, -12.4]]} width={1.6} />
    <FarmAccessPath points={[[-17.5, -12.4], [-17.5, -17.9], [-39.7, -17.9]]} width={1.5} />
    {/* Utilities / storage workshop */}
    <FarmAccessPath points={[[4.5, -14.9], [20.5, -14.9]]} width={1.6} />
    {/* Pond south bank → equipment room on the north bank */}
    <FarmAccessPath points={[[4.5, -6.9], [14.5, -6.9], [22.5, -6.9], [22.5, 12.0]]} width={1.5} />
    {/* Cultivation: greenhouse door + potting / crop-handling shed */}
    <FarmAccessPath points={[[0, -34.1], [-14.8, -40.8], [-14.3, -41.5]]} width={1.8} />
    <FarmAccessPath points={[[-14.8, -40.8], [-6.5, -40.8], [-6.5, -34.5]]} width={1.5} />
    {/* Campus sole south gate from the main-road edge */}
    <FarmAccessPath points={[[2.5, 51.7], [22.5, 51.7]]} width={1.8} />
  </group>
}

export function OperationalTiles({zoneId}:{zoneId:'livestock'|'poultry'|'cultivation'}) {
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
