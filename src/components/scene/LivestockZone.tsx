import { Suspense } from 'react'
import { LivestockStoreBuildings } from '../FarmArchitecture'
import { CompostBays, FeedDistribution, LoadingRamp } from '../Phase3FarmOperations'
import { LivestockDrainage } from '../Phase4Infrastructure'
import { LivestockWaterSanitation, WasteSegregation } from '../Phase5SafetyReadiness'
import { getSceneZoneCenter, getZoneRect } from '../../domain/site/site.geometry'
import type { SiteAssetId } from './types'
import { IndianCow } from './IndianCow'
import { IndianGoat } from './IndianGoat'
import { LivestockPens, LivestockServiceYard, LivestockShelter } from './LivestockStructures'
import { AssetTarget, Label, Pad } from './ScenePrimitives'
import { OperationalTiles } from './MobilityPaths'

const GOATS_IN_SHED: Array<[number, number, number]> = [
  [1.6, 0, -4.8], [3.0, 0, -4.8], [4.4, 0, -4.8],
  [1.6, 0, -3.4], [3.0, 0, -3.4], [4.4, 0, -3.4],
  [2.2, 0, -2.2], [3.8, 0, -2.2],
]

const GOATS_IN_PEN: Array<[number, number, number]> = [
  [0.2, 0, 6.2], [2.6, 0, 6.2], [5.0, 0, 6.2], [7.0, 0, 6.2],
  [0.8, 0, 8.6], [3.5, 0, 8.6], [6.4, 0, 8.6],
]

/** Cattle shed aisle — clear of posts, walls, rear hay, front trough. */
const COWS_IN_SHED: Array<[number, number, number]> = [
  [-18.4, 0, -6.2], [-14.0, 0, -6.2], [-9.6, 0, -6.2],
  [-18.4, 0, -3.4], [-14.0, 0, -3.4], [-9.6, 0, -3.4],
]

/** Cattle pen — inset from rails/gate; clear of loading ramp to the west. */
const COWS_IN_PEN: Array<[number, number, number]> = [
  [-18.2, 0, 6.4], [-14.0, 0, 6.4], [-9.8, 0, 6.4],
  [-14.0, 0, 9.0],
]

interface LivestockZoneProps {
  active: boolean
  onAssetSelect: (id: SiteAssetId) => void
  selectedAsset: SiteAssetId | null
}

export function LivestockZone({ active, onAssetSelect, selectedAsset }: LivestockZoneProps) {
  const livestock = getZoneRect('livestock')
  const goats = [...GOATS_IN_SHED, ...GOATS_IN_PEN]
  const cows = [...COWS_IN_SHED, ...COWS_IN_PEN]
  return (
    <group position={getSceneZoneCenter('livestock')}>
      <Pad x={0} z={0} w={livestock.width} d={livestock.depth} color="#b5bd9d" active={active} />
      <LivestockShelter x={-14} z={-3.2} width={17} depth={11} kind="cattle" />
      <AssetTarget id="cattle-shelter" position={[-14, 2, -3.2]} size={[17, 4, 11]} onSelect={onAssetSelect} active={selectedAsset === 'cattle-shelter'} />
      <LivestockShelter x={3} z={-3.2} width={11} depth={9} kind="goat" />
      <AssetTarget id="goat-shelter" position={[3, 2, -3.2]} size={[11, 4, 9]} onSelect={onAssetSelect} active={selectedAsset === 'goat-shelter'} />
      <mesh position={[3, 0.12, 8]} receiveShadow><boxGeometry args={[11, 0.16, 6.4]} /><meshStandardMaterial color="#a5b78b" roughness={1} /></mesh>
      <mesh position={[-14, 0.12, 8.2]} receiveShadow><boxGeometry args={[15.5, 0.16, 7]} /><meshStandardMaterial color="#a5b78b" roughness={1} /></mesh>
      <LivestockPens /><LivestockServiceYard /><LivestockStoreBuildings /><LoadingRamp /><CompostBays /><FeedDistribution /><LivestockDrainage /><LivestockWaterSanitation /><WasteSegregation />
      <Suspense fallback={null}>
        {cows.map((pos, i) =>
          <IndianCow
            key={'cow-' + i}
            position={pos}
            rotation={i < COWS_IN_SHED.length ? 0 : Math.PI}
            tag={`C${String(i + 1).padStart(2, '0')}`}
            variant={i}
          />)}
        {goats.map((pos, i) =>
          <IndianGoat
            key={'goat-' + i}
            position={pos}
            rotation={i < GOATS_IN_SHED.length ? 0 : Math.PI}
            tag={`G${String(i + 1).padStart(2, '0')}`}
            variant={i}
          />)}
      </Suspense>
      <OperationalTiles zoneId="livestock" />
      <Label active={active}>10 COWS + 15 GOATS · SHED + PEN</Label>
    </group>
  )
}
