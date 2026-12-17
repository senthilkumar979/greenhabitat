import { PondEquipmentShelter } from '../FarmArchitecture'
import { PondMonitoring } from '../Phase4Infrastructure'
import { getSceneZoneCenter, getZoneRect } from '../../domain/site/site.geometry'
import { Label, Pad } from './ScenePrimitives'
import { PondAerator, PondFish, PondInfrastructure } from './PondLife'
import { PondLilyPads, PondShore, PondWater } from './PondSurface'

export function Pond({ active }: { active: boolean }) {
  const zone = getZoneRect('pond')
  const bankColor = active ? '#b9a77f' : '#a99168'
  return (
    <group position={getSceneZoneCenter('pond')}>
      <Pad x={0} z={0} w={zone.width} d={zone.depth} color="#9b8a69" active={active} />
      <PondShore bankColor={bankColor} />
      <PondWater />
      <PondLilyPads />
      <PondFish />
      <PondAerator x={zone.width / 2 - 5} />
      <PondInfrastructure zoneW={zone.width} />
      <PondEquipmentShelter />
      <PondMonitoring />
      <Label active={active}>800 m² POND · 400 FISH TARGET · CONCEPT</Label>
    </group>
  )
}
