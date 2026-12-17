import { SCENE } from '../../constants/sceneMaterials'
import { WallLight } from './BuildingElectrics'

const WALL = SCENE.villaWall
const TRIM = SCENE.trim
const ROOF = SCENE.roof
const FLOOR = SCENE.stone
const GLASS = SCENE.glass

export function VillaWindow({ width = 1.1, height = 0.85 }: { width?: number; height?: number }) {
  return (
    <group>
      <mesh>
        <boxGeometry args={[width, height, 0.06]} />
        <meshStandardMaterial color={GLASS} metalness={0.12} roughness={0.22} transparent opacity={0.5} />
      </mesh>
      <mesh position={[0, 0, 0.04]}>
        <boxGeometry args={[width + 0.12, height + 0.12, 0.05]} /><meshStandardMaterial color={TRIM} roughness={0.7} />
      </mesh>
      <mesh position={[0, 0, 0.05]}>
        <boxGeometry args={[0.04, height, 0.04]} /><meshStandardMaterial color={TRIM} roughness={0.7} />
      </mesh>
    </group>
  )
}

/** Outer shell, roof, windows and room partitions for the 13 × 11 villa. */
export function VillaShell() {
  const w = 13
  const d = 11
  const h = 3.05
  const rise = 1.05
  const doorW = 1.5
  const slope = Math.hypot(w / 2, rise)
  const angle = Math.atan2(rise, w / 2)
  const front = d / 2

  return (
    <group>
      <mesh position={[0, 0.06, 0]} receiveShadow>
        <boxGeometry args={[w, 0.14, d]} /><meshStandardMaterial color={FLOOR} roughness={0.92} />
      </mesh>
      {([-1, 1] as const).map(s => (
        <mesh key={'s' + s} position={[s * (w / 2 - 0.1), h / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.2, h, d]} /><meshStandardMaterial color={WALL} roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[0, h / 2, -d / 2 + 0.1]} castShadow receiveShadow>
        <boxGeometry args={[w, h, 0.2]} /><meshStandardMaterial color={WALL} roughness={0.9} />
      </mesh>
      {([-1, 1] as const).map(s => (
        <mesh key={'f' + s} position={[s * (doorW / 2 + (w - doorW) / 4), h / 2, front - 0.1]} castShadow receiveShadow>
          <boxGeometry args={[(w - doorW) / 2, h, 0.22]} /><meshStandardMaterial color={WALL} roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[0, h - 0.12, front - 0.1]} castShadow>
        <boxGeometry args={[doorW + 0.3, 0.28, 0.26]} /><meshStandardMaterial color={TRIM} roughness={0.75} />
      </mesh>
      {/* Main entrance — leaf swung open, clear walk-in from the approach path */}
      <group position={[doorW / 2 - 0.05, 0, front - 0.1]} rotation={[0, -1.05, 0]}>
        <mesh position={[0.68, 1.05, 0]} castShadow>
          <boxGeometry args={[1.36, 2.1, 0.07]} /><meshStandardMaterial color={SCENE.door} roughness={0.78} />
        </mesh>
        <mesh position={[1.15, 1.05, 0.04]}>
          <boxGeometry args={[0.04, 0.14, 0.05]} /><meshStandardMaterial color={SCENE.tealSoft} metalness={0.45} />
        </mesh>
      </group>
      <mesh position={[0, 0.06, front + 0.7]} receiveShadow>
        <boxGeometry args={[2.6, 0.1, 1.2]} /><meshStandardMaterial color="#b9ad91" roughness={1} />
      </mesh>
      <mesh position={[-w / 4, h + rise / 2, 0]} rotation={[0, 0, angle]} castShadow>
        <boxGeometry args={[slope + 0.1, 0.14, d + 0.7]} /><meshStandardMaterial color={ROOF} roughness={0.8} />
      </mesh>
      <mesh position={[w / 4, h + rise / 2, 0]} rotation={[0, 0, -angle]} castShadow>
        <boxGeometry args={[slope + 0.1, 0.14, d + 0.7]} /><meshStandardMaterial color={ROOF} roughness={0.8} />
      </mesh>

      <group position={[w / 2 - 0.02, 1.75, 2.6]} rotation={[0, Math.PI / 2, 0]}>
        <VillaWindow width={2.4} height={1.45} />
      </group>
      <group position={[-(w / 2 - 0.02), 1.7, 2.4]} rotation={[0, -Math.PI / 2, 0]}><VillaWindow /></group>
      <group position={[-(w / 2 - 0.02), 1.7, -2.6]} rotation={[0, -Math.PI / 2, 0]}><VillaWindow /></group>
      <group position={[w / 2 - 0.02, 1.7, -2.6]} rotation={[0, Math.PI / 2, 0]}><VillaWindow /></group>
      <group position={[-3.2, 1.7, -d / 2 + 0.02]}><VillaWindow width={1.15} /></group>
      <group position={[3.2, 1.7, -d / 2 + 0.02]}><VillaWindow width={1.15} /></group>
      <WallLight position={[0, 2.55, front + 0.16]} />

      <mesh position={[1.4, h / 2, 4.0]} castShadow receiveShadow>
        <boxGeometry args={[0.14, h, 2.6]} /><meshStandardMaterial color={WALL} roughness={0.9} />
      </mesh>
      <mesh position={[1.4, h / 2, 0.85]} castShadow receiveShadow>
        <boxGeometry args={[0.14, h, 1.4]} /><meshStandardMaterial color={WALL} roughness={0.9} />
      </mesh>
      <mesh position={[1.4, h - 0.15, 2.35]}>
        <boxGeometry args={[0.14, 0.35, 1.1]} /><meshStandardMaterial color={WALL} roughness={0.9} />
      </mesh>
      {/* Corridor wall (z≈0.1): solid spans + two ~0.9 m door openings — no open pier gap */}
      <mesh position={[-4.125, h / 2, 0.1]} castShadow receiveShadow>
        <boxGeometry args={[4.55, h, 0.14]} /><meshStandardMaterial color={WALL} roughness={0.9} />
      </mesh>
      <mesh position={[-0.375, h / 2, 0.1]} castShadow receiveShadow>
        <boxGeometry args={[1.15, h, 0.14]} /><meshStandardMaterial color={WALL} roughness={0.9} />
      </mesh>
      <mesh position={[3.75, h / 2, 0.1]} castShadow receiveShadow>
        <boxGeometry args={[5.3, h, 0.14]} /><meshStandardMaterial color={WALL} roughness={0.9} />
      </mesh>
      <mesh position={[-1.4, h - 0.15, 0.1]}>
        <boxGeometry args={[0.9, 0.35, 0.14]} /><meshStandardMaterial color={WALL} roughness={0.9} />
      </mesh>
      <mesh position={[0.65, h - 0.15, 0.1]}>
        <boxGeometry args={[0.9, 0.35, 0.14]} /><meshStandardMaterial color={WALL} roughness={0.9} />
      </mesh>
      <mesh position={[0, h / 2, -2.7]} castShadow receiveShadow>
        <boxGeometry args={[0.14, h, 5.0]} /><meshStandardMaterial color={WALL} roughness={0.9} />
      </mesh>
      <mesh position={[3.5, h / 2, -3.7]} castShadow receiveShadow>
        <boxGeometry args={[0.12, h, 2.4]} /><meshStandardMaterial color={WALL} roughness={0.9} />
      </mesh>
      <mesh position={[4.85, h / 2, -2.55]} castShadow receiveShadow>
        <boxGeometry args={[2.4, h, 0.12]} /><meshStandardMaterial color={WALL} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.08, front + 1.0]} receiveShadow>
        <boxGeometry args={[4.5, 0.12, 1.8]} /><meshStandardMaterial color="#b9ad91" roughness={1} />
      </mesh>
    </group>
  )
}
