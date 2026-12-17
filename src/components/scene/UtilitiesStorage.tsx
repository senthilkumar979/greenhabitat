import { RoomElectrics } from './BuildingElectrics'
import { Label } from './ScenePrimitives'

const WOOD = '#8a7355'
const WOOD_DARK = '#6e5840'
const STEEL = '#7a8580'
const CRATE = '#c4a574'
const CRATE_ALT = '#a89068'
const BOX = '#b8a070'
const DRUM = '#5a7a6a'

function ShelfUnit({ width = 2.4, height = 2.2, depth = 0.55 }: { width?: number; height?: number; depth?: number }) {
  const levels = [0.35, 0.9, 1.45, 2.0]
  return (
    <group>
      {([-1, 1] as const).map(side => (
        <mesh key={'up-' + side} position={[side * (width / 2 - 0.04), height / 2, 0]} castShadow>
          <boxGeometry args={[0.06, height, depth]} />
          <meshStandardMaterial color={STEEL} metalness={0.25} roughness={0.55} />
        </mesh>
      ))}
      {levels.map((y, i) => (
        <group key={i}>
          <mesh position={[0, y, 0]} receiveShadow>
            <boxGeometry args={[width - 0.08, 0.05, depth - 0.04]} />
            <meshStandardMaterial color={WOOD} roughness={0.9} />
          </mesh>
          {/* Boxes on each shelf */}
          {Array.from({ length: 3 }, (_, b) => (
            <mesh
              key={b}
              position={[-width / 2 + 0.45 + b * ((width - 0.7) / 2), y + 0.16 + (b % 2) * 0.05, 0.02]}
              castShadow
            >
              <boxGeometry args={[0.38 + (b % 2) * 0.08, 0.28 + (b % 3) * 0.06, 0.32]} />
              <meshStandardMaterial color={b % 2 ? CRATE : BOX} roughness={0.88} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}

function CrateStack({ count = 3, color = CRATE }: { count?: number; color?: string }) {
  return (
    <group>
      {Array.from({ length: count }, (_, i) => (
        <mesh key={i} position={[0, 0.18 + i * 0.36, 0]} castShadow>
          <boxGeometry args={[0.55 - i * 0.02, 0.34, 0.45 - i * 0.02]} />
          <meshStandardMaterial color={i % 2 ? color : CRATE_ALT} roughness={0.9} />
        </mesh>
      ))}
    </group>
  )
}

function PalletRack() {
  return (
    <group>
      {/* Uprights */}
      {([-1, 1] as const).flatMap(sx =>
        ([-1, 1] as const).map(sz => (
          <mesh key={`${sx}-${sz}`} position={[sx * 1.35, 1.2, sz * 0.35]} castShadow>
            <boxGeometry args={[0.07, 2.4, 0.07]} />
            <meshStandardMaterial color="#c45a2a" metalness={0.2} roughness={0.5} />
          </mesh>
        )),
      )}
      {/* Beams + deck boards */}
      {[0.4, 1.15, 1.9].map(y => (
        <group key={y}>
          {([-1, 1] as const).map(sz => (
            <mesh key={sz} position={[0, y, sz * 0.35]}>
              <boxGeometry args={[2.7, 0.08, 0.06]} />
              <meshStandardMaterial color="#c45a2a" metalness={0.2} roughness={0.5} />
            </mesh>
          ))}
          <mesh position={[0, y + 0.05, 0]} receiveShadow>
            <boxGeometry args={[2.6, 0.04, 0.7]} />
            <meshStandardMaterial color={WOOD_DARK} roughness={0.95} />
          </mesh>
          {[-0.7, 0, 0.7].map((x, i) => (
            <mesh key={i} position={[x, y + 0.22, 0]} castShadow>
              <boxGeometry args={[0.7, 0.35, 0.5]} />
              <meshStandardMaterial color={i === 1 ? '#8a9a7a' : BOX} roughness={0.85} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}

function Workbench() {
  return (
    <group>
      <mesh position={[0, 0.72, 0]} castShadow>
        <boxGeometry args={[2.2, 0.1, 0.7]} />
        <meshStandardMaterial color={WOOD_DARK} roughness={0.85} />
      </mesh>
      {([-1, 1] as const).flatMap(sx =>
        ([-1, 1] as const).map(sz => (
          <mesh key={`${sx}-${sz}`} position={[sx * 0.95, 0.36, sz * 0.28]}>
            <boxGeometry args={[0.08, 0.72, 0.08]} />
            <meshStandardMaterial color={WOOD} roughness={0.9} />
          </mesh>
        )),
      )}
      {/* Vice / tools on top */}
      <mesh position={[0.7, 0.82, 0.1]}>
        <boxGeometry args={[0.35, 0.12, 0.22]} />
        <meshStandardMaterial color="#6a7570" metalness={0.35} roughness={0.4} />
      </mesh>
      <mesh position={[-0.5, 0.8, 0]} castShadow>
        <boxGeometry args={[0.4, 0.08, 0.25]} />
        <meshStandardMaterial color="#a09070" roughness={0.9} />
      </mesh>
      {/* Under-bench shelf */}
      <mesh position={[0, 0.28, 0]}>
        <boxGeometry args={[2.0, 0.04, 0.55]} />
        <meshStandardMaterial color={WOOD} roughness={0.9} />
      </mesh>
      <mesh position={[-0.4, 0.4, 0]} castShadow>
        <boxGeometry args={[0.45, 0.22, 0.35]} />
        <meshStandardMaterial color={CRATE} roughness={0.88} />
      </mesh>
    </group>
  )
}

function Drum({ color = DRUM }: { color?: string }) {
  return (
    <group>
      <mesh position={[0, 0.45, 0]} castShadow>
        <cylinderGeometry args={[0.28, 0.3, 0.9, 12]} />
        <meshStandardMaterial color={color} metalness={0.2} roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.92, 0]}>
        <cylinderGeometry args={[0.28, 0.28, 0.04, 12]} />
        <meshStandardMaterial color="#4a5a52" metalness={0.3} roughness={0.45} />
      </mesh>
    </group>
  )
}

/** Plywood tool board with hooks — not a solar panel. */
function Pegboard() {
  return (
    <group>
      <mesh castShadow>
        <boxGeometry args={[1.8, 1.15, 0.05]} />
        <meshStandardMaterial color="#c4a574" roughness={0.92} />
      </mesh>
      {/* Frame */}
      <mesh position={[0, 0, 0.02]}>
        <boxGeometry args={[1.88, 1.22, 0.03]} />
        <meshStandardMaterial color="#8a7355" roughness={0.88} />
      </mesh>
      <mesh position={[0, 0, 0.035]}>
        <boxGeometry args={[1.72, 1.05, 0.02]} />
        <meshStandardMaterial color="#d2b48a" roughness={0.9} />
      </mesh>
      {/* Peg holes */}
      {Array.from({ length: 4 }, (_, r) =>
        Array.from({ length: 6 }, (_, c) => (
          <mesh key={`${r}-${c}`} position={[-0.75 + c * 0.3, 0.35 - r * 0.26, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.018, 0.018, 0.02, 8]} />
            <meshStandardMaterial color="#6e5840" roughness={0.85} />
          </mesh>
        )),
      )}
      {/* Metal hooks + hanging tools */}
      {[-0.45, 0.15, 0.6].map((x, i) => (
        <group key={'hook-' + i} position={[x, 0.28, 0.06]}>
          <mesh>
            <boxGeometry args={[0.04, 0.04, 0.08]} />
            <meshStandardMaterial color="#8a9088" metalness={0.5} roughness={0.35} />
          </mesh>
          <mesh position={[0, -0.06, 0.04]} rotation={[0.4, 0, 0]}>
            <boxGeometry args={[0.03, 0.12, 0.03]} />
            <meshStandardMaterial color="#8a9088" metalness={0.5} roughness={0.35} />
          </mesh>
        </group>
      ))}
      <mesh position={[-0.45, -0.05, 0.12]} rotation={[0, 0, 0.25]}>
        <boxGeometry args={[0.07, 0.5, 0.04]} />
        <meshStandardMaterial color="#5a6060" metalness={0.45} roughness={0.4} />
      </mesh>
      <mesh position={[0.15, -0.08, 0.12]} rotation={[0, 0, -0.15]}>
        <boxGeometry args={[0.05, 0.55, 0.04]} />
        <meshStandardMaterial color="#8a6a40" roughness={0.8} />
      </mesh>
      <mesh position={[0.6, 0.0, 0.12]} rotation={[0, 0, 0.1]}>
        <boxGeometry args={[0.12, 0.35, 0.05]} />
        <meshStandardMaterial color="#6a7570" metalness={0.35} roughness={0.45} />
      </mesh>
    </group>
  )
}

/** Interior fittings for the utilities workshop barn (10 × 8 m shell at −4, −2). */
export function UtilitiesStorageInterior() {
  return (
    <group position={[-4, 0, -2]}>
      <RoomElectrics width={9.4} depth={7.4} height={2.9} lights={4} fans={2} socketsPerSide={3} />
      {/* Side shelves — keep a clear centre aisle from the front door (+Z) */}
      <group position={[-4.35, 0, -1.1]} rotation={[0, Math.PI / 2, 0]}>
        <ShelfUnit width={3.2} height={2.15} depth={0.5} />
      </group>
      <group position={[4.35, 0, -1.1]} rotation={[0, -Math.PI / 2, 0]}>
        <ShelfUnit width={3.2} height={2.15} depth={0.5} />
      </group>
      <group position={[-4.35, 0, 1.55]} rotation={[0, Math.PI / 2, 0]}>
        <ShelfUnit width={2.0} height={1.85} depth={0.48} />
      </group>
      <group position={[4.35, 0, 1.55]} rotation={[0, -Math.PI / 2, 0]}>
        <ShelfUnit width={2.0} height={1.85} depth={0.48} />
      </group>

      {/* Back wall pallet rack */}
      <group position={[0, 0, -3.35]}>
        <PalletRack />
      </group>

      {/* Workbench on the left; plywood tool board fixed to the side wall */}
      <group position={[-3.0, 0, 1.85]}>
        <Workbench />
      </group>
      <group position={[-4.55, 1.65, 1.5]} rotation={[0, Math.PI / 2, 0]}>
        <Pegboard />
      </group>

      {/* Floor crates & drums — clear of centre aisle */}
      <group position={[3.0, 0, 2.0]}>
        <CrateStack count={3} />
      </group>
      <group position={[3.55, 0, 1.35]}>
        <CrateStack count={2} color={BOX} />
      </group>
      <group position={[-3.55, 0, 2.55]}>
        <CrateStack count={2} />
      </group>
      <group position={[3.35, 0, -1.9]}>
        <Drum />
      </group>
      <group position={[3.95, 0, -1.9]}>
        <Drum color="#6a5a48" />
      </group>
      <group position={[-3.7, 0, -2.5]}>
        <Drum color="#4a6a7a" />
      </group>

      {/* Loose floor boxes near back */}
      {[-1.35, 1.35].map((x, i) => (
        <mesh key={i} position={[x, 0.2, -2.55]} castShadow>
          <boxGeometry args={[0.5, 0.4, 0.4]} />
          <meshStandardMaterial color={i ? CRATE_ALT : '#8a9a7a'} roughness={0.88} />
        </mesh>
      ))}

      <Label>TOOLS · SPARES · FARM STORES</Label>
    </group>
  )
}
