import { Html } from '@react-three/drei'
import { Label } from './ScenePrimitives'
import {
  BathroomSet, Bed, Carpet, CoffeeTable, InteriorDoor, KitchenSet,
  RoomKit, Sofa, WallMountTv, Wardrobe,
} from './VillaFurniture'
import { VillaShell } from './VillaShell'

/** Private villa — living (TV west), kitchen, two bedrooms + bath. */
export function Villa({ active }: { active: boolean }) {
  return (
    <group>
      <VillaShell />

      <group position={[1.33, 0, 1.85]}><InteriorDoor /></group>
      {/* Bedroom doors — hinged on west jamb, closed across the opening */}
      <group position={[-1.85, 0, 0.17]}><InteriorDoor open={false} /></group>
      <group position={[0.2, 0, 0.17]}><InteriorDoor open={false} /></group>

      {/*
        Living centred so RoomKit hits real walls (west villa wall / kitchen partition).
        TV on west (+X into room); sofa faces west (−X) toward the TV.
      */}
      <group position={[-2.5, 0, 2.75]}>
        <Carpet width={3.4} depth={3.2} color="#7a4a3e" />
        <group position={[-3.8, 0, 0]} rotation={[0, Math.PI / 2, 0]}><WallMountTv /></group>
        <group position={[0.2, 0, 0]} rotation={[0, -Math.PI / 2, 0]}><Sofa /></group>
        <group position={[-1.6, 0, 0]}><CoffeeTable /></group>
        <RoomKit width={7.8} depth={5.3} ac />
        <Html center position={[0, 2.55, 1.9]} distanceFactor={26} style={{ pointerEvents: 'none', whiteSpace: 'nowrap' }}>
          <div className="scene-label">LIVING</div>
        </Html>
      </group>

      <group position={[3.9, 0, 2.75]}>
        <group position={[0.15, 0, -1.35]} rotation={[0, Math.PI, 0]}><KitchenSet /></group>
        <RoomKit width={5.0} depth={5.3} />
        <Html center position={[0, 2.55, 1.7]} distanceFactor={26} style={{ pointerEvents: 'none', whiteSpace: 'nowrap' }}>
          <div className="scene-label">KITCHEN</div>
        </Html>
      </group>

      <group position={[-3.2, 0, -2.65]}>
        <Carpet width={2.4} depth={2.0} color="#5a6a58" />
        <group position={[0, 0, -1.2]}><Bed /></group>
        <group position={[-2.2, 0, 0.4]} rotation={[0, Math.PI / 2, 0]}><Wardrobe /></group>
        <RoomKit width={6.4} depth={5.5} ac />
        <Html center position={[0, 2.55, 0]} distanceFactor={24} style={{ pointerEvents: 'none', whiteSpace: 'nowrap' }}>
          <div className="scene-label">BEDROOM 1</div>
        </Html>
      </group>

      <group position={[2.7, 0, -2.65]}>
        <Carpet width={2.2} depth={1.9} color="#6a5a4a" />
        <group position={[-0.4, 0, -1.1]}><Bed /></group>
        <group position={[-1.8, 0, 0.5]} rotation={[0, Math.PI / 2, 0]}><Wardrobe /></group>
        <RoomKit width={5.4} depth={5.5} ac />
        <Html center position={[0, 2.55, 0.3]} distanceFactor={24} style={{ pointerEvents: 'none', whiteSpace: 'nowrap' }}>
          <div className="scene-label">BEDROOM 2</div>
        </Html>
      </group>

      <group position={[4.9, 0, -3.8]}>
        <BathroomSet />
        <Html center position={[0, 2.35, 0]} distanceFactor={20} style={{ pointerEvents: 'none', whiteSpace: 'nowrap' }}>
          <div className="scene-label">BATH</div>
        </Html>
      </group>

      <Label active={active}>PRIVATE FAMILY VILLA</Label>
    </group>
  )
}
