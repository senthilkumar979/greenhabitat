import * as THREE from 'three'
import { SITE } from '../../data'
import type { SiteAssetId, ZoneId } from '../../domain/types'
import { CIRCULATION_CANDIDATE } from '../../domain/site/site.circulation'
import { getSceneZoneCenter, getZoneRect } from '../../domain/site/site.geometry'
import { EmergencySafety, PerimeterSecurity, SiteLighting } from '../Phase5SafetyReadiness'
import { AssetTarget, Label, Pad, PerimeterLandscape, SceneZone } from './ScenePrimitives'
import { Campus } from './CampusZone'
import { CultivationZone } from './CultivationZone'
import { LivestockZone } from './LivestockZone'
import { InternalAccessPaths, MobilityTile } from './MobilityPaths'
import { Pond } from './PondZone'
import { Poultry } from './PoultryZone'
import { UtilitiesZone } from './UtilitiesZone'
import { KidsPlayArea } from './KidsPlayArea'
import { Villa } from './Villa'
import { WaterDistributionRoutes } from './WaterInfrastructure'

interface SiteProps {
  selected: ZoneId
  onSelect: (id: ZoneId) => void
  onAssetSelect: (id: SiteAssetId) => void
  selectedAsset: SiteAssetId | null
}

export function Site({ selected, onSelect, onAssetSelect, selectedAsset }: SiteProps) {
  const campusActive = selected === 'campus'
  const pondActive = selected === 'pond'
  const poultryActive = selected === 'poultry'
  const villaActive = selected === 'villa'
  const livestockActive = selected === 'livestock'
  const cultivationActive = selected === 'cultivation'
  const utilitiesActive = selected === 'utilities'
  const road = CIRCULATION_CANDIDATE.roads[0]
  const parking = CIRCULATION_CANDIDATE.parking[0]
  const turning = CIRCULATION_CANDIDATE.turningAreas[0]
  const villa = getZoneRect('villa')

  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -.22, 0]} receiveShadow>
        <planeGeometry args={[SITE.sideM, SITE.sideM]}/><meshStandardMaterial color="#8ba078"/>
      </mesh>
      <mesh position={[0, -.12, 0]}>
        <boxGeometry args={[SITE.sideM, .25, SITE.sideM]}/><meshStandardMaterial color="#b6a27c"/>
      </mesh>
      <mesh position={[0, .02, 0]}>
        <boxGeometry args={[SITE.sideM - 1, .12, SITE.sideM - 1]}/><meshStandardMaterial color="#91a77e"/>
      </mesh>
      <lineSegments position={[0, .12, 0]}>
        <edgesGeometry args={[new THREE.BoxGeometry(SITE.sideM, .1, SITE.sideM)]}/><lineBasicMaterial color="#e4e6d3"/>
      </lineSegments>
      <PerimeterLandscape/>
      <PerimeterSecurity/><EmergencySafety/><SiteLighting/>
      <InternalAccessPaths/>
      <WaterDistributionRoutes/>

      <SceneZone id="campus" active={campusActive} onSelect={onSelect}>
        <Campus active={campusActive}/>
        <AssetTarget id="campus" position={[0, 2, 0]} size={[37, 4, 37]} onSelect={onAssetSelect} active={selectedAsset === 'campus'}/>
      </SceneZone>
      <SceneZone id="pond" active={pondActive} onSelect={onSelect}>
        <Pond active={pondActive}/>
        <AssetTarget id="pond-aerator" position={[getZoneRect('pond').width / 2 - 5, 1, 0]} size={[3, 2, 3]} onSelect={onAssetSelect} active={selectedAsset === 'pond-aerator'}/>
      </SceneZone>
      <SceneZone id="poultry" active={poultryActive} onSelect={onSelect}><Poultry active={poultryActive}/></SceneZone>

      <SceneZone id="villa" active={villaActive} onSelect={onSelect}>
        <group position={getSceneZoneCenter('villa')}>
          <Pad x={0} z={0} w={villa.width} d={villa.depth} color="#d7c6a9" active={villaActive}/>
          <Villa active={villaActive} />
          {/* Residual strip west of the villa plot — family play yard */}
          <group position={[-(villa.width / 2 + 7.2), 0, 0]}>
            <KidsPlayArea active={villaActive} />
          </group>
        </group>
      </SceneZone>

      <SceneZone id="livestock" active={livestockActive} onSelect={onSelect}>
        <LivestockZone active={livestockActive} onAssetSelect={onAssetSelect} selectedAsset={selectedAsset}/>
      </SceneZone>
      <SceneZone id="cultivation" active={cultivationActive} onSelect={onSelect}>
        <CultivationZone active={cultivationActive} onAssetSelect={onAssetSelect} selectedAsset={selectedAsset}/>
      </SceneZone>
      <SceneZone id="utilities" active={utilitiesActive} onSelect={onSelect}>
        <UtilitiesZone active={utilitiesActive} onAssetSelect={onAssetSelect} selectedAsset={selectedAsset}/>
      </SceneZone>

      <SceneZone id="mobility" active={selected === 'mobility'} onSelect={onSelect}>
        <MobilityTile rect={road} color="#17191c" label="5 m MAIN ACCESS ROAD"/>
        <MobilityTile rect={parking} color="#9ba5a2" label="PARKING · 20 × 18 m"/>
        <MobilityTile rect={turning} color="#367d91" label="TURNING HEAD · 18 × 18 m"/>
      </SceneZone>
      <SceneZone id="buffer" active={selected === 'buffer'} onSelect={onSelect}>
        <group position={[-44, .1, 42]}><Label>LANDSCAPE + EXPANSION RESERVE · NOT YET POLYGONISED</Label></group>
      </SceneZone>
    </>
  )
}
