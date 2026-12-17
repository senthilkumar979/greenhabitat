import { CropHandlingShed } from '../FarmArchitecture'
import { GreenhouseWorkstation } from '../Phase3FarmOperations'
import { IrrigationManifold } from '../Phase4Infrastructure'
import { getSceneZoneCenter, getZoneRect } from '../../domain/site/site.geometry'
import type { SiteAssetId } from './types'
import { Greenhouse } from './Greenhouse'
import { AssetTarget, Label, Pad } from './ScenePrimitives'
import { OperationalTiles } from './MobilityPaths'
import {
  CultivationPaths,
  FodderPlot,
  TreeCropBelts,
  VegetablePlot,
} from './CultivationCrops'

interface CultivationZoneProps {
  active: boolean
  onAssetSelect: (id: SiteAssetId) => void
  selectedAsset: SiteAssetId | null
}

export function CultivationZone({ active, onAssetSelect, selectedAsset }: CultivationZoneProps) {
  const cultivation = getZoneRect('cultivation')
  return (
    <group position={getSceneZoneCenter('cultivation')}>
      <Pad x={0} z={0} w={cultivation.width} d={cultivation.depth} color="#8fa872" active={active} />
      <OperationalTiles zoneId="cultivation" />
      <CultivationPaths />
      <FodderPlot />
      <VegetablePlot />
      <TreeCropBelts />
      <Greenhouse position={[13, 0.18, -4.8]} />
      <AssetTarget
        id="greenhouse"
        position={[13, 2, -4.8]}
        size={[10, 4.5, 6]}
        onSelect={onAssetSelect}
        active={selectedAsset === 'greenhouse'}
      />
      <CropHandlingShed />
      <GreenhouseWorkstation />
      <IrrigationManifold />
      <Label active={active}>FODDER + CULTIVATION · 1,249 m²</Label>
    </group>
  )
}
