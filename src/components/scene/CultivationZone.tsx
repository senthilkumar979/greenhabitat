import * as THREE from 'three'
import { CropHandlingShed } from '../FarmArchitecture'
import { GreenhouseWorkstation } from '../Phase3FarmOperations'
import { IrrigationManifold } from '../Phase4Infrastructure'
import { getSceneZoneCenter, getZoneRect } from '../../domain/site/site.geometry'
import type { SiteAssetId } from './types'
import { AssetTarget, Label, Pad, Tree } from './ScenePrimitives'
import { OperationalTiles } from './MobilityPaths'

export function Greenhouse({position}:{position:[number,number,number]}) {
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
export function CropBeds() {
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

interface CultivationZoneProps {
  active: boolean
  onAssetSelect: (id: SiteAssetId) => void
  selectedAsset: SiteAssetId | null
}

export function CultivationZone({ active, onAssetSelect, selectedAsset }: CultivationZoneProps) {
  const cultivation = getZoneRect('cultivation')
  return (
    <group position={getSceneZoneCenter('cultivation')}>
      <Pad x={0} z={0} w={cultivation.width} d={cultivation.depth} color="#9eae7a" active={active}/>
      <CropBeds/>
      <Greenhouse position={[13, .18, -4.8]} />
      <AssetTarget id="greenhouse" position={[13, 2, -4.8]} size={[10, 4.5, 6]} onSelect={onAssetSelect} active={selectedAsset === 'greenhouse'}/>
      <CropHandlingShed/><GreenhouseWorkstation/><IrrigationManifold/>
      {Array.from({ length: 6 }, (_, i) => <Tree key={i} position={[-19 + (i % 6) * 7.5, .2, 9.2]} scale={.42}/>)}
      <OperationalTiles zoneId="cultivation"/>
      <Label active={active}>FODDER + CULTIVATION · 1,249 m²</Label>
    </group>
  )
}
