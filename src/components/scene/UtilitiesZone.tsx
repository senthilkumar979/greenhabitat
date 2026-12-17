import { BackupPowerSystem, BorewellAndTreatment } from '../Phase4Infrastructure'
import { getSceneZoneCenter, getZoneRect } from '../../domain/site/site.geometry'
import type { SiteAssetId } from './types'
import { AssetTarget, Label, Pad } from './ScenePrimitives'
import { SolarArray } from './SolarPanels'
import { StorageWorkshop } from './StorageWorkshop'
import { UtilitiesStorageInterior } from './UtilitiesStorage'
import { PipeRun, WaterValve } from './WaterInfrastructure'

interface UtilitiesZoneProps {
  active: boolean
  onAssetSelect: (id: SiteAssetId) => void
  selectedAsset: SiteAssetId | null
}

export function UtilitiesZone({ active, onAssetSelect, selectedAsset }: UtilitiesZoneProps) {
  const utilities = getZoneRect('utilities')
  return (
    <group position={getSceneZoneCenter('utilities')}>
      <Pad x={0} z={0} w={utilities.width} d={utilities.depth} color="#b8c1b6" active={active}/>
      <StorageWorkshop />
      <UtilitiesStorageInterior />
      <SolarArray />
      {/* PV gear east of the array — between panels and water tanks, south of battery bank */}
      <group position={[8.0, 0, 3.6]}>
        <mesh position={[0, .9, 0]} castShadow><boxGeometry args={[1.35, 1.8, .85]}/><meshStandardMaterial color="#d2d7cf" metalness={.18} roughness={.62}/></mesh>
        <mesh position={[0, .92, .44]}><boxGeometry args={[.72, 1.12, .035]}/><meshStandardMaterial color="#657d7b" metalness={.25}/></mesh>
        <mesh position={[.42, 1.48, .47]}><sphereGeometry args={[.055, 8, 6]}/><meshStandardMaterial color="#c6a85e" emissive="#8a6d2d" emissiveIntensity={.18}/></mesh>
        <Label>PV INVERTER / ISOLATOR · CONCEPT</Label>
      </group>
      <group position={[8.0, 0, 5.4]}>
        <mesh position={[0, .78, 0]} castShadow><boxGeometry args={[1.35, 1.55, .85]}/><meshStandardMaterial color="#b9c3bc" metalness={.16} roughness={.65}/></mesh>
        <mesh position={[0, .8, .44]}><boxGeometry args={[.72, .92, .035]}/><meshStandardMaterial color="#687e7a" metalness={.2}/></mesh>
        <Label>ELECTRICAL CONTROL CABINET · CONCEPT</Label>
      </group>
      <PipeRun points={[[5.1, .22, 4.5], [8.0, .22, 4.5], [8.0, .22, 3.6]]} color="#c18a48"/>
      <PipeRun points={[[8.0, .22, 3.6], [8.0, .22, 5.4]]} color="#c18a48"/>
      <group position={[5.1, .22, 4.5]}>
        <mesh position={[0, .22, 0]}><boxGeometry args={[.42, .44, .28]}/><meshStandardMaterial color="#d5d9ce" metalness={.18}/></mesh>
        <mesh position={[0, .52, .16]} rotation={[0, 0, -.55]}><boxGeometry args={[.08, .42, .08]}/><meshStandardMaterial color="#c18a48" metalness={.25}/></mesh>
        <Label>PV DC ISOLATOR · CONCEPT</Label>
      </group>
      <group position={[8, 0, -3]}>
        {[0, 1].map(i => (
          <group key={i} position={[i * 5, 0, 0]}>
            <mesh position={[0, 1.7, 0]} castShadow><cylinderGeometry args={[1.45, 1.45, 3.4, 24]}/><meshStandardMaterial color="#d5e0dc" metalness={.25} roughness={.32}/></mesh>
            <mesh position={[0, 3.42, 0]}><cylinderGeometry args={[1.45, 1.45, .12, 24]}/><meshStandardMaterial color="#7d9c9b"/></mesh>
            <mesh position={[0, 3.5, 0]}><sphereGeometry args={[.12, 8, 6]}/><meshStandardMaterial color="#547e7d"/></mesh>
          </group>
        ))}
      </group>
      <PipeRun points={[[8, .58, -3], [8, .58, -4.1], [13, .58, -4.1], [13, .58, -3]]} color="#5d8990"/>
      <PipeRun points={[[13, .58, -4.1], [13, .58, -6.0], [13.5, .58, -6.0]]} color="#5d8990"/>
      <group position={[13.5, .16, -6.0]}>
        <mesh position={[0, .32, 0]}><boxGeometry args={[2.2, .64, 1.25]}/><meshStandardMaterial color="#7d9186" metalness={.18}/></mesh>
        <mesh position={[0, .72, 0]}><cylinderGeometry args={[.42, .42, .18, 16]}/><meshStandardMaterial color="#596f67" metalness={.25}/></mesh>
        <Label>PUMP / FILTER SKID · CONCEPT</Label>
      </group>
      <WaterValve position={[13, .58, -4.1]} label="TANK HEADER VALVE"/>
      <BorewellAndTreatment/><BackupPowerSystem/>
      <AssetTarget id="water-storage" position={[10.5, 2, -3]} size={[11, 4, 5]} onSelect={onAssetSelect} active={selectedAsset === 'water-storage'}/>
      <Label active={active}>WATER · SOLAR · STORAGE</Label>
    </group>
  )
}
