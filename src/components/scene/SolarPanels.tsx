/** Ground-mount solar array — framed modules with a visible cell grid. */

const FRAME = '#c5ccd4'
const CELL = '#1a2f4a'
const GLASS = '#152238'
const BUS = '#a8b0b8'
const STEEL = '#6a7578'

function PvModule({ width = 1.65, height = 0.98 }: { width?: number; height?: number }) {
  const cols = 6
  const rows = 10
  const inset = 0.04
  const gap = 0.012
  const cellW = (width - inset * 2 - gap * (cols - 1)) / cols
  const cellH = (height - inset * 2 - gap * (rows - 1)) / rows

  return (
    <group>
      {/* Glass / back sheet */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[width, 0.03, height]} />
        <meshStandardMaterial color={GLASS} metalness={0.55} roughness={0.22} />
      </mesh>
      {/* Aluminum frame rim */}
      {([-1, 1] as const).map(side => (
        <mesh key={'fw-' + side} position={[0, 0.02, side * (height / 2 - 0.015)]}>
          <boxGeometry args={[width + 0.02, 0.045, 0.03]} />
          <meshStandardMaterial color={FRAME} metalness={0.65} roughness={0.35} />
        </mesh>
      ))}
      {([-1, 1] as const).map(side => (
        <mesh key={'fs-' + side} position={[side * (width / 2 - 0.015), 0.02, 0]}>
          <boxGeometry args={[0.03, 0.045, height]} />
          <meshStandardMaterial color={FRAME} metalness={0.65} roughness={0.35} />
        </mesh>
      ))}
      {/* PV cells */}
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => (
          <mesh
            key={`cell-${r}-${c}`}
            position={[
              -width / 2 + inset + cellW / 2 + c * (cellW + gap),
              0.018,
              -height / 2 + inset + cellH / 2 + r * (cellH + gap),
            ]}
          >
            <boxGeometry args={[cellW, 0.008, cellH]} />
            <meshStandardMaterial color={CELL} metalness={0.45} roughness={0.28} />
          </mesh>
        )),
      )}
      {/* Horizontal busbars across each cell row */}
      {Array.from({ length: rows }, (_, r) =>
        [0.28, 0.72].map((t, bi) => (
          <mesh
            key={`bus-${r}-${bi}`}
            position={[
              0,
              0.024,
              -height / 2 + inset + cellH / 2 + r * (cellH + gap) + (t - 0.5) * cellH * 0.55,
            ]}
          >
            <boxGeometry args={[width - inset * 2, 0.004, 0.006]} />
            <meshStandardMaterial color={BUS} metalness={0.7} roughness={0.3} />
          </mesh>
        )),
      )}
    </group>
  )
}

function PvRack({ position }: { position: [number, number, number] }) {
  const tilt = -0.45 // ~26°
  const moduleW = 1.65
  const moduleH = 0.98
  const gap = 0.06

  return (
    <group position={position}>
      {/* Concrete footings */}
      {([-1, 1] as const).map(side => (
        <mesh key={'foot-' + side} position={[side * 1.35, 0.08, 0.15]} receiveShadow>
          <boxGeometry args={[0.35, 0.16, 0.55]} />
          <meshStandardMaterial color="#9aa098" roughness={1} />
        </mesh>
      ))}
      {/* Rear uprights */}
      {([-1, 1] as const).map(side => (
        <mesh key={'leg-r-' + side} position={[side * 1.35, 0.55, 0.55]} castShadow>
          <boxGeometry args={[0.08, 1.1, 0.08]} />
          <meshStandardMaterial color={STEEL} metalness={0.4} roughness={0.45} />
        </mesh>
      ))}
      {/* Front uprights (shorter) */}
      {([-1, 1] as const).map(side => (
        <mesh key={'leg-f-' + side} position={[side * 1.35, 0.32, -0.55]} castShadow>
          <boxGeometry args={[0.08, 0.64, 0.08]} />
          <meshStandardMaterial color={STEEL} metalness={0.4} roughness={0.45} />
        </mesh>
      ))}
      {/* Tilted rail plane */}
      <group position={[0, 0.85, 0]} rotation={[tilt, 0, 0]}>
        {([-1, 1] as const).map(side => (
          <mesh key={'rail-' + side} position={[0, -0.04, side * 0.55]}>
            <boxGeometry args={[3.5, 0.06, 0.08]} />
            <meshStandardMaterial color={STEEL} metalness={0.45} roughness={0.4} />
          </mesh>
        ))}
        <mesh position={[0, -0.04, 0]}>
          <boxGeometry args={[0.06, 0.05, 1.2]} />
          <meshStandardMaterial color={STEEL} metalness={0.4} roughness={0.45} />
        </mesh>
        {/* 2 × 2 modules */}
        {([-0.5, 0.5] as const).flatMap((row, ri) =>
          ([-0.5, 0.5] as const).map((col, ci) => (
            <group
              key={`mod-${ri}-${ci}`}
              position={[
                col * (moduleW + gap),
                0.02,
                row * (moduleH + gap),
              ]}
            >
              <PvModule width={moduleW} height={moduleH} />
            </group>
          )),
        )}
      </group>
    </group>
  )
}

/**
 * Ground-mount 2×2 in the SE utilities yard (local +X / +Z).
 * Kept clear of: main road (world X≤2.5 → local X ≳ −12.7), godown, door path,
 * borewell, tanks, battery/generator, treatment skid.
 */
export function SolarArray() {
  const originX = 1.5
  const originZ = 4.5
  const gapX = 3.6
  const gapZ = 3.2
  return (
    <group>
      {Array.from({ length: 4 }, (_, i) => (
        <PvRack
          key={'pv-rack-' + i}
          position={[originX + (i % 2) * gapX, 0, originZ + Math.floor(i / 2) * gapZ]}
        />
      ))}
    </group>
  )
}
