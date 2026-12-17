import { TubeLight, WallSocket } from './BuildingElectrics'

const WOOD = '#8a7355'
const STEEL = '#7a8580'

/**
 * Biosecurity vestibule before the hen house: dirty → clean transition.
 * Boot dips, handwash, PPE, visitor log, disinfectant.
 */
export function HygieneEntryInterior() {
  return (
    <group>
      <mesh position={[-1.0, 0.1, 0.85]} receiveShadow>
        <boxGeometry args={[0.75, 0.16, 0.55]} /><meshStandardMaterial color="#4a6a58" />
      </mesh>
      <mesh position={[-1.0, 0.18, 0.85]}>
        <boxGeometry args={[0.65, 0.06, 0.45]} /><meshStandardMaterial color="#3a8a70" transparent opacity={0.55} />
      </mesh>
      <mesh position={[1.0, 0.1, 0.85]} receiveShadow>
        <boxGeometry args={[0.75, 0.16, 0.55]} /><meshStandardMaterial color="#4a6a58" />
      </mesh>
      <mesh position={[1.0, 0.18, 0.85]}>
        <boxGeometry args={[0.65, 0.06, 0.45]} /><meshStandardMaterial color="#3a8a70" transparent opacity={0.55} />
      </mesh>

      <group position={[1.35, 0, -0.15]}>
        <mesh position={[0, 0.55, 0]} castShadow>
          <boxGeometry args={[0.55, 0.95, 0.42]} /><meshStandardMaterial color="#779a9b" metalness={0.15} />
        </mesh>
        <mesh position={[0, 1.08, 0.05]}>
          <cylinderGeometry args={[0.1, 0.1, 0.06, 10]} /><meshStandardMaterial color="#a8b0b8" metalness={0.3} />
        </mesh>
        <mesh position={[0.18, 1.15, 0.05]}>
          <boxGeometry args={[0.08, 0.14, 0.08]} /><meshStandardMaterial color="#e8e4d8" />
        </mesh>
        <mesh position={[-0.2, 1.35, -0.05]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.015, 0.015, 0.35, 6]} /><meshStandardMaterial color={STEEL} />
        </mesh>
      </group>

      <mesh position={[1.55, 1.35, 0.55]} castShadow>
        <boxGeometry args={[0.18, 0.28, 0.12]} /><meshStandardMaterial color="#d8dce0" />
      </mesh>

      <mesh position={[0, 1.55, -1.25]}>
        <boxGeometry args={[2.6, 0.05, 0.05]} /><meshStandardMaterial color={STEEL} metalness={0.3} />
      </mesh>
      {([-1.0, -0.35, 0.35, 1.0] as const).map(x => (
        <group key={x} position={[x, 0, -1.2]}>
          <mesh position={[0, 1.45, 0]}>
            <boxGeometry args={[0.04, 0.12, 0.08]} /><meshStandardMaterial color="#4a4a48" metalness={0.4} />
          </mesh>
          <mesh position={[0, 1.05, 0.05]} castShadow>
            <boxGeometry args={[0.38, 0.7, 0.1]} /><meshStandardMaterial color="#3a5a48" roughness={0.9} />
          </mesh>
        </group>
      ))}

      <mesh position={[-1.4, 0.2, -0.9]} castShadow>
        <boxGeometry args={[0.7, 0.35, 0.4]} /><meshStandardMaterial color={WOOD} roughness={0.85} />
      </mesh>
      {([-0.15, 0.15] as const).map(x => (
        <mesh key={x} position={[-1.4 + x, 0.42, -0.9]} castShadow>
          <boxGeometry args={[0.2, 0.22, 0.32]} /><meshStandardMaterial color="#2a2c2e" roughness={0.8} />
        </mesh>
      ))}

      <mesh position={[-1.35, 0.72, 0.1]} castShadow>
        <boxGeometry args={[0.7, 0.08, 0.45]} /><meshStandardMaterial color={WOOD} />
      </mesh>
      <mesh position={[-1.35, 0.36, 0.1]}>
        <boxGeometry args={[0.08, 0.68, 0.08]} /><meshStandardMaterial color={WOOD} />
      </mesh>
      <mesh position={[-1.35, 0.8, 0.1]} rotation={[-0.4, 0.2, 0]}>
        <boxGeometry args={[0.22, 0.02, 0.3]} /><meshStandardMaterial color="#e8e0d0" />
      </mesh>

      <group position={[0.2, 0, 0.2]}>
        <mesh position={[0, 0.55, 0]} castShadow>
          <cylinderGeometry args={[0.14, 0.16, 0.7, 10]} /><meshStandardMaterial color="#6a7570" metalness={0.25} />
        </mesh>
        <mesh position={[0.12, 0.85, 0]} rotation={[0, 0, 0.5]}>
          <cylinderGeometry args={[0.02, 0.02, 0.45, 6]} /><meshStandardMaterial color={STEEL} />
        </mesh>
      </group>

      <mesh position={[0.55, 0.35, -0.7]} castShadow>
        <cylinderGeometry args={[0.18, 0.16, 0.55, 10]} /><meshStandardMaterial color="#c45a2a" roughness={0.7} />
      </mesh>

      <TubeLight position={[0, 2.15, 0]} length={1.8} />
      <WallSocket position={[-1.9, 0.9, -0.3]} rotationY={Math.PI / 2} />
    </group>
  )
}
