import { Html } from '@react-three/drei'
import { WallLight } from './scene/BuildingElectrics'
import { FarmUtilityStoreInterior } from './scene/FarmUtilityStoreInterior'
import { CropHandlingInterior, EggCollectionInterior } from './scene/OutbuildingInteriors'

type OutbuildingProps = {
  position: [number, number, number]
  width: number
  depth: number
  height?: number
  wall?: string
  roof?: string
  label: string
  doorWidth?: number
}

/** Hollow walkable outbuilding with a real front door opening (+Z). */
function GableOutbuilding({
  position, width, depth, height = 2.7, wall = '#c8bea7', roof = '#52695b', label, doorWidth = 1.35,
}: OutbuildingProps) {
  const rise = Math.min(1.05, width * 0.16)
  const half = width / 2
  const angle = Math.atan2(rise, half)
  const slope = Math.hypot(half, rise)
  const front = depth / 2
  const pierW = (width - doorWidth) / 2

  return (
    <group position={position}>
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <boxGeometry args={[width + 0.18, 0.16, depth + 0.18]} />
        <meshStandardMaterial color="#aaa18a" roughness={1} />
      </mesh>
      {([-1, 1] as const).map(s => (
        <mesh key={s} position={[s * (half - 0.08), height / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.16, height, depth]} /><meshStandardMaterial color={wall} roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[0, height / 2, -front + 0.08]} castShadow receiveShadow>
        <boxGeometry args={[width, height, 0.16]} /><meshStandardMaterial color={wall} roughness={0.9} />
      </mesh>
      {([-1, 1] as const).map(s => (
        <mesh key={`fp${s}`} position={[s * (doorWidth / 2 + pierW / 2), height / 2, front - 0.08]} castShadow receiveShadow>
          <boxGeometry args={[pierW, height, 0.16]} /><meshStandardMaterial color={wall} roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[0, height - 0.16, front - 0.08]} castShadow>
        <boxGeometry args={[doorWidth + 0.25, 0.32, 0.18]} /><meshStandardMaterial color={wall} roughness={0.88} />
      </mesh>
      {/* Door leaf swung open so the opening stays walkable */}
      <group position={[doorWidth / 2 - 0.04, 0, front - 0.08]} rotation={[0, -1.05, 0]}>
        <mesh position={[doorWidth / 2 - 0.05, 1.02, 0]} castShadow>
          <boxGeometry args={[doorWidth - 0.08, 2.04, 0.07]} /><meshStandardMaterial color="#6e5942" roughness={0.82} />
        </mesh>
        <mesh position={[doorWidth - 0.22, 1.02, 0.04]}>
          <boxGeometry args={[0.04, 0.14, 0.04]} /><meshStandardMaterial color="#c6a85e" metalness={0.4} />
        </mesh>
      </group>
      <mesh position={[0, 0.06, front + 0.65]} receiveShadow>
        <boxGeometry args={[doorWidth + 1.2, 0.1, 1.1]} /><meshStandardMaterial color="#b9ad91" roughness={1} />
      </mesh>
      <mesh position={[-width / 4, height + rise / 2, 0]} rotation={[0, 0, angle]} castShadow>
        <boxGeometry args={[slope, 0.16, depth + 0.35]} /><meshStandardMaterial color={roof} roughness={0.82} />
      </mesh>
      <mesh position={[width / 4, height + rise / 2, 0]} rotation={[0, 0, -angle]} castShadow>
        <boxGeometry args={[slope, 0.16, depth + 0.35]} /><meshStandardMaterial color={roof} roughness={0.82} />
      </mesh>
      <mesh position={[0, height + rise + 0.08, 0]}>
        <boxGeometry args={[0.14, 0.16, depth + 0.45]} /><meshStandardMaterial color="#35483e" />
      </mesh>
      <WallLight position={[0, height * 0.82, front + 0.16]} />
      {([-1, 1] as const).map(s => (
        <group key={`w${s}`}>
          <mesh position={[s * width * 0.31, height * 0.58, front + 0.02]}>
            <boxGeometry args={[Math.min(0.78, width * 0.18), 0.58, 0.06]} />
            <meshStandardMaterial color="#9fc2bd" metalness={0.12} roughness={0.28} />
          </mesh>
        </group>
      ))}
      <Html center position={[0, height + rise + 1.0, 0]} distanceFactor={28} style={{ pointerEvents: 'none', whiteSpace: 'nowrap' }}>
        <div className="scene-label">{label}</div>
      </Html>
    </group>
  )
}

export function LivestockStoreBuildings() {
  return (
    <group>
      <GableOutbuilding position={[-22, 0, -8]} width={5.2} depth={4.2} label="FEED / TOOL STORE" wall="#b89b70" roof="#52695b" />
      <group position={[11, 0, -8]}>
        <GableOutbuilding
          position={[0, 0, 0]} width={4.6} depth={3.8}
          label="FARM UTILITY STORE" wall="#c2b9a7" roof="#657a6b"
        />
        <FarmUtilityStoreInterior />
      </group>
    </group>
  )
}

export function PoultryServiceAnnex() {
  return (
    <group position={[20.1, 0, -0.2]}>
      <GableOutbuilding
        position={[0, 0, 0]} width={5.8} depth={4.2} height={2.55}
        label="EGG COLLECTION / HYGIENE · CONCEPT" wall="#d0bd96" roof="#6c725d" doorWidth={1.2}
      />
      <EggCollectionInterior />
    </group>
  )
}

export function PondEquipmentShelter() {
  return (
    <GableOutbuilding
      position={[0, 0, 8.8]} width={6.2} depth={2.2} height={2.45}
      label="POND EQUIPMENT ROOM · CONCEPT" wall="#b8c5bb" roof="#526f68" doorWidth={1.25}
    />
  )
}

export function CropHandlingShed() {
  return (
    <group position={[20.8, 0, 2.2]}>
      <GableOutbuilding
        position={[0, 0, 0]} width={6.0} depth={4.2} height={2.55}
        label="POTTING / CROP HANDLING · CONCEPT" wall="#c6b99b" roof="#667a65" doorWidth={1.3}
      />
      <CropHandlingInterior />
    </group>
  )
}
