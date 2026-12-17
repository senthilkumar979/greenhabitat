import { Html } from '@react-three/drei'
import { WallLight } from './BuildingElectrics'

const WALL = '#e6d7b8'
const TRIM = '#5e6f58'
const BRICK = '#a56a48'
const ROOF = '#8a9590'
const DARK = '#5a6560'
const PAD = '#b5b3a8'

/** Tamil Nadu farm godown — plaster, brick plinth, corrugated roof, roller bay. */
export function StorageWorkshop() {
  const w = 10
  const d = 8
  const h = 3.15
  const rise = 0.85
  const doorW = 2.8
  const slope = Math.hypot(w / 2, rise)
  const angle = Math.atan2(rise, w / 2)
  const front = d / 2
  const pierW = (w - doorW) / 2

  return (
    <group position={[-4, 0, -2]}>
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <boxGeometry args={[w + 0.5, 0.16, d + 0.5]} />
        <meshStandardMaterial color={PAD} roughness={0.95} />
      </mesh>

      {([-1, 1] as const).map(s => (
        <mesh key={'ps' + s} position={[s * (w / 2 - 0.1), 0.28, 0]} castShadow>
          <boxGeometry args={[0.22, 0.4, d]} /><meshStandardMaterial color={BRICK} roughness={0.92} />
        </mesh>
      ))}
      <mesh position={[0, 0.28, -d / 2 + 0.1]} castShadow>
        <boxGeometry args={[w, 0.4, 0.22]} /><meshStandardMaterial color={BRICK} roughness={0.92} />
      </mesh>
      {([-1, 1] as const).map(s => (
        <mesh key={'pf' + s} position={[s * (doorW / 2 + pierW / 2), 0.28, front - 0.1]} castShadow>
          <boxGeometry args={[pierW, 0.4, 0.22]} /><meshStandardMaterial color={BRICK} roughness={0.92} />
        </mesh>
      ))}

      {([-1, 1] as const).map(s => (
        <mesh key={'ws' + s} position={[s * (w / 2 - 0.1), h / 2 + 0.1, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.2, h - 0.2, d - 0.08]} /><meshStandardMaterial color={WALL} roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[0, h / 2 + 0.1, -d / 2 + 0.1]} castShadow receiveShadow>
        <boxGeometry args={[w - 0.08, h - 0.2, 0.2]} /><meshStandardMaterial color={WALL} roughness={0.9} />
      </mesh>
      {([-1, 1] as const).map(s => (
        <mesh key={'fp' + s} position={[s * (doorW / 2 + pierW / 2), h / 2 + 0.1, front - 0.1]} castShadow receiveShadow>
          <boxGeometry args={[pierW, h - 0.2, 0.22]} /><meshStandardMaterial color={WALL} roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[0, h - 0.12, front - 0.1]} castShadow>
        <boxGeometry args={[doorW + 0.35, 0.28, 0.28]} /><meshStandardMaterial color={TRIM} roughness={0.75} />
      </mesh>

      {([-1, 1] as const).map(s => (
        <mesh key={'j' + s} position={[s * (doorW / 2 + 0.06), 1.35, front + 0.02]}>
          <boxGeometry args={[0.12, 2.55, 0.1]} /><meshStandardMaterial color={TRIM} roughness={0.7} />
        </mesh>
      ))}
      <mesh position={[0, 2.72, front + 0.02]}>
        <boxGeometry args={[doorW + 0.24, 0.12, 0.1]} /><meshStandardMaterial color={TRIM} roughness={0.7} />
      </mesh>
      <mesh position={[0, 2.95, front + 0.12]} castShadow rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.12, 0.12, doorW + 0.2, 12]} />
        <meshStandardMaterial color={DARK} metalness={0.45} roughness={0.4} />
      </mesh>
      <mesh position={[0, 2.55, front + 0.14]} rotation={[0.15, 0, 0]}>
        <boxGeometry args={[doorW - 0.1, 0.55, 0.04]} />
        <meshStandardMaterial color="#6a7570" metalness={0.35} roughness={0.45} />
      </mesh>

      {([-1, 1] as const).flatMap(s => [-1.6, 1.6].map(z => (
        <group key={`w${s}${z}`} position={[s * (w / 2 - 0.02), 2.15, z]}>
          <mesh><boxGeometry args={[0.08, 0.7, 1.15]} /><meshStandardMaterial color="#9ebfb8" metalness={0.15} roughness={0.25} /></mesh>
          <mesh position={[s * 0.05, 0, 0]}><boxGeometry args={[0.06, 0.78, 1.25]} /><meshStandardMaterial color={TRIM} roughness={0.7} /></mesh>
        </group>
      )))}

      {([-1, 1] as const).flatMap(sx => ([-1, 1] as const).map(sz => (
        <mesh key={`c${sx}${sz}`} position={[sx * (w / 2 - 0.18), h / 2, sz * (d / 2 - 0.18)]} castShadow>
          <boxGeometry args={[0.36, h, 0.36]} /><meshStandardMaterial color="#d9c9a8" roughness={0.88} />
        </mesh>
      )))}

      <mesh position={[-w / 4, h + rise / 2 + 0.05, 0]} rotation={[0, 0, angle]} castShadow>
        <boxGeometry args={[slope + 0.15, 0.08, d + 0.9]} /><meshStandardMaterial color={ROOF} metalness={0.35} roughness={0.45} />
      </mesh>
      <mesh position={[w / 4, h + rise / 2 + 0.05, 0]} rotation={[0, 0, -angle]} castShadow>
        <boxGeometry args={[slope + 0.15, 0.08, d + 0.9]} /><meshStandardMaterial color={ROOF} metalness={0.35} roughness={0.45} />
      </mesh>
      {([-1, 1] as const).flatMap(s => Array.from({ length: 5 }, (_, i) => {
        const x = s * ((i + 0.6) * (w / 2 / 5.5))
        return (
          <mesh key={`r${s}${i}`} position={[x, h + rise * (1 - Math.abs(x) / (w / 2)) + 0.1, 0]}>
            <boxGeometry args={[0.04, 0.05, d + 0.95]} /><meshStandardMaterial color={DARK} metalness={0.4} roughness={0.4} />
          </mesh>
        )
      }))}
      <mesh position={[0, h + rise + 0.1, 0]}>
        <boxGeometry args={[0.2, 0.12, d + 1]} /><meshStandardMaterial color={DARK} metalness={0.4} roughness={0.4} />
      </mesh>
      {([-1, 1] as const).map(e => (
        <mesh key={'e' + e} position={[0, h + rise + 0.06, e * (d / 2 + 0.4)]}>
          <boxGeometry args={[w + 0.6, 0.1, 0.16]} /><meshStandardMaterial color={DARK} metalness={0.35} roughness={0.45} />
        </mesh>
      ))}
      <mesh position={[0, h + rise * 0.35, front - 0.02]}>
        <boxGeometry args={[w - 0.4, rise * 0.7, 0.12]} /><meshStandardMaterial color={WALL} roughness={0.9} />
      </mesh>
      <mesh position={[0, h + rise * 0.35, -front + 0.02]}>
        <boxGeometry args={[w - 0.4, rise * 0.7, 0.12]} /><meshStandardMaterial color={WALL} roughness={0.9} />
      </mesh>

      <mesh position={[0, 0.1, front + 1.1]} receiveShadow>
        <boxGeometry args={[6.2, 0.14, 2]} /><meshStandardMaterial color={PAD} roughness={1} />
      </mesh>
      <mesh position={[0, 2.88, front + 0.55]} castShadow>
        <boxGeometry args={[3.8, 0.1, 1.15]} /><meshStandardMaterial color={DARK} metalness={0.3} roughness={0.5} />
      </mesh>
      <WallLight position={[0, 2.55, front + 0.2]} />
      <group position={[0, 3.55, front + 0.15]}>
        <mesh><boxGeometry args={[2.4, 0.42, 0.08]} /><meshStandardMaterial color={TRIM} roughness={0.7} /></mesh>
        <mesh position={[0, 0, 0.05]}><boxGeometry args={[2.2, 0.28, 0.02]} /><meshStandardMaterial color="#e8dfc8" roughness={0.85} /></mesh>
      </group>
      <Html center position={[0, 4.55, 0]} distanceFactor={30} style={{ pointerEvents: 'none', whiteSpace: 'nowrap' }}>
        <div className="scene-label">FARM GODOWN · WORKSHOP</div>
      </Html>
    </group>
  )
}
