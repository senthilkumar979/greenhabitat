import { Label } from './ScenePrimitives'

export function PipeRun({points,color='#5d8990'}:{points:Array<[number,number,number]>;color?:string}) {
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
export function WaterValve({position,label}:{position:[number,number,number];label:string}) {
  return <group position={position}>
    <mesh position={[0,.18,0]}><cylinderGeometry args={[.22,.22,.38,12]}/><meshStandardMaterial color="#b6a36f" metalness={.3}/></mesh>
    <mesh position={[0,.43,0]}><cylinderGeometry args={[.045,.045,.42,8]}/><meshStandardMaterial color="#596d61"/></mesh>
    <mesh position={[0,.66,0]}><torusGeometry args={[.2,.035,8,16]}/><meshStandardMaterial color="#c6a85e" metalness={.35}/></mesh>
    <Label>{label}</Label>
  </group>
}
export function WaterDistributionRoutes() {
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
