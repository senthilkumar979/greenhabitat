import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group } from 'three'

/**
 * Indian-style 5A/15A wall socket — plate stands vertical in XY, face toward +Z (into the room).
 * Pass rotationY so +Z points into the room (away from the wall).
 */
export function WallSocket({
  position,
  rotationY = 0,
}: {
  position: [number, number, number]
  rotationY?: number
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Backing flush to wall (−Z), face into room (+Z) */}
      <mesh position={[0, 0, 0.012]}>
        <boxGeometry args={[0.14, 0.2, 0.028]} />
        <meshStandardMaterial color="#e8e4d8" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.02, 0.03]}>
        <boxGeometry args={[0.08, 0.08, 0.01]} />
        <meshStandardMaterial color="#d0ccc0" roughness={0.65} />
      </mesh>
      {/* Round pin holes as shallow recesses in the plate face (not floor cylinders) */}
      {([-0.02, 0.02] as const).map((x, i) => (
        <mesh key={i} position={[x, 0.03, 0.036]}>
          <boxGeometry args={[0.014, 0.014, 0.006]} />
          <meshStandardMaterial color="#3a3a38" metalness={0.35} roughness={0.45} />
        </mesh>
      ))}
      <mesh position={[0, -0.015, 0.036]}>
        <boxGeometry args={[0.018, 0.018, 0.006]} />
        <meshStandardMaterial color="#3a3a38" metalness={0.35} roughness={0.45} />
      </mesh>
      <mesh position={[0, -0.065, 0.03]}>
        <boxGeometry args={[0.045, 0.028, 0.01]} />
        <meshStandardMaterial color="#c45a2a" roughness={0.6} />
      </mesh>
    </group>
  )
}

/**
 * Indian-style fluorescent / LED tube — horizontal batten fitting.
 * Local X is the tube length; mount flush on a wall near the ceiling.
 */
export function TubeLight({
  position,
  length = 1.4,
  rotationY = 0,
}: {
  position: [number, number, number]
  length?: number
  rotationY?: number
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Wall plate / batten */}
      <mesh position={[0, 0, -0.02]}>
        <boxGeometry args={[length + 0.16, 0.08, 0.04]} />
        <meshStandardMaterial color="#6a7570" metalness={0.3} roughness={0.5} />
      </mesh>
      {/* Tube lies along X (cylinder default is Y — rotate onto X) */}
      <mesh position={[0, 0, 0.03]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.032, 0.032, length, 12]} />
        <meshStandardMaterial
          color="#f5f0d8"
          emissive="#e8dca0"
          emissiveIntensity={0.4}
          roughness={0.35}
        />
      </mesh>
      {([-1, 1] as const).map(side => (
        <mesh key={side} position={[side * (length / 2 + 0.02), 0, 0.02]}>
          <boxGeometry args={[0.05, 0.07, 0.08]} />
          <meshStandardMaterial color="#5a6560" metalness={0.25} />
        </mesh>
      ))}
    </group>
  )
}

/** Split AC indoor unit — high wall mount, typical Indian homes / offices. */
export function AirConditioner({
  position,
  rotationY = 0,
  width = 0.95,
}: {
  position: [number, number, number]
  rotationY?: number
  width?: number
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh castShadow>
        <boxGeometry args={[width, 0.32, 0.24]} />
        <meshStandardMaterial color="#e8e6e0" roughness={0.55} metalness={0.08} />
      </mesh>
      {/* Front grille / louvers */}
      <mesh position={[0, -0.04, 0.125]}>
        <boxGeometry args={[width * 0.88, 0.12, 0.02]} />
        <meshStandardMaterial color="#c8c6c0" roughness={0.65} />
      </mesh>
      {[-0.04, 0, 0.04].map((y, i) => (
        <mesh key={i} position={[0, y - 0.04, 0.138]}>
          <boxGeometry args={[width * 0.82, 0.012, 0.01]} />
          <meshStandardMaterial color="#9a9890" roughness={0.7} />
        </mesh>
      ))}
      {/* Display / power LED */}
      <mesh position={[width * 0.32, 0.1, 0.125]}>
        <boxGeometry args={[0.06, 0.025, 0.01]} />
        <meshStandardMaterial color="#2a2a28" roughness={0.4} />
      </mesh>
      <mesh position={[width * 0.32, 0.1, 0.132]}>
        <sphereGeometry args={[0.012, 8, 6]} />
        <meshStandardMaterial color="#4ade80" emissive="#22c55e" emissiveIntensity={0.6} />
      </mesh>
      {/* Side vents */}
      {([-1, 1] as const).map(side => (
        <mesh key={side} position={[side * (width / 2 - 0.02), 0, 0.02]}>
          <boxGeometry args={[0.02, 0.22, 0.16]} />
          <meshStandardMaterial color="#d0cec8" roughness={0.6} />
        </mesh>
      ))}
    </group>
  )
}

/** Ceiling fan — slow spin. */
export function CeilingFan({
  position,
  spinning = true,
}: {
  position: [number, number, number]
  spinning?: boolean
}) {
  const blades = useRef<Group>(null)
  useFrame((_, delta) => {
    if (!spinning || !blades.current) return
    blades.current.rotation.y += delta * 2.2
  })
  return (
    <group position={position}>
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.2, 8]} />
        <meshStandardMaterial color="#6a7570" metalness={0.35} roughness={0.45} />
      </mesh>
      <mesh position={[0, -0.02, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.08, 12]} />
        <meshStandardMaterial color="#8a9088" metalness={0.3} roughness={0.4} />
      </mesh>
      <group ref={blades} position={[0, -0.06, 0]}>
        {[0, 1, 2].map(i => (
          <group key={i} rotation={[0, (i * Math.PI * 2) / 3, 0]}>
            {/* Offset so each blade runs hub → tip (not through-centre = fake 6 blades) */}
            <mesh position={[0.42, 0, 0]} rotation={[0.06, 0, 0]} castShadow>
              <boxGeometry args={[0.78, 0.022, 0.13]} />
              <meshStandardMaterial color="#5a5040" roughness={0.85} />
            </mesh>
          </group>
        ))}
        <mesh>
          <sphereGeometry args={[0.07, 10, 8]} />
          <meshStandardMaterial color="#4a4540" metalness={0.25} roughness={0.5} />
        </mesh>
      </group>
    </group>
  )
}

/** Bulkhead / porch light for exterior walls. */
export function WallLight({
  position,
  rotationY = 0,
}: {
  position: [number, number, number]
  rotationY?: number
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh>
        <boxGeometry args={[0.14, 0.1, 0.08]} />
        <meshStandardMaterial color="#5a6560" metalness={0.3} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0, 0.06]}>
        <boxGeometry args={[0.1, 0.08, 0.06]} />
        <meshStandardMaterial
          color="#f0e8c8"
          emissive="#d4c080"
          emissiveIntensity={0.4}
          roughness={0.35}
        />
      </mesh>
    </group>
  )
}

interface RoomElectricsProps {
  /** Interior clear width (X). */
  width: number
  /** Interior clear depth (Z). */
  depth: number
  /** Ceiling height for fittings. */
  height?: number
  lights?: number
  fans?: number
  /** Wall sockets per long side. */
  socketsPerSide?: number
  includeFans?: boolean
  includeSockets?: boolean
  /** Wall-mounted split AC units (villa / campus rooms). */
  airConditioners?: number
}

/**
 * Places wall tube lights, ceiling fans, sockets (and optional ACs).
 * Origin is room centre; floor at y=0.
 * Tubes sit high on the long walls — Indian batten style, horizontal.
 */
export function RoomElectrics({
  width,
  depth,
  height = 2.85,
  lights = 2,
  fans = 1,
  socketsPerSide = 2,
  includeFans = true,
  includeSockets = true,
  airConditioners = 0,
}: RoomElectricsProps) {
  const lightY = height - 0.35
  const fanY = height - 0.22
  const socketY = 0.42
  const wallInset = 0.12
  const tubeLen = Math.min(1.5, depth * 0.38)
  const lightsPerWall = Math.max(1, Math.ceil(lights / 2))

  return (
    <group>
      {/* Horizontal tubes on both long walls, near ceiling */}
      {([-1, 1] as const).flatMap(side =>
        Array.from({ length: lightsPerWall }, (_, i) => {
          const z =
            lightsPerWall === 1
              ? 0
              : -depth * 0.28 + i * ((depth * 0.56) / Math.max(1, lightsPerWall - 1))
          return (
            <TubeLight
              key={`light-${side}-${i}`}
              position={[side * (width / 2 - wallInset), lightY, z]}
              length={tubeLen}
              rotationY={side > 0 ? -Math.PI / 2 : Math.PI / 2}
            />
          )
        }),
      )}
      {includeFans &&
        Array.from({ length: fans }, (_, i) => {
          const z = fans === 1 ? 0 : -depth * 0.2 + i * ((depth * 0.4) / Math.max(1, fans - 1))
          return <CeilingFan key={'fan-' + i} position={[0, fanY, z]} />
        })}
      {includeSockets &&
        ([-1, 1] as const).flatMap(side =>
          Array.from({ length: socketsPerSide }, (_, i) => {
            const z =
              socketsPerSide === 1
                ? 0
                : -depth * 0.3 + i * ((depth * 0.6) / Math.max(1, socketsPerSide - 1))
            return (
              <WallSocket
                key={`sock-${side}-${i}`}
                position={[side * (width / 2 - wallInset), socketY, z]}
                rotationY={side > 0 ? -Math.PI / 2 : Math.PI / 2}
              />
            )
          }),
        )}
      {includeSockets && (
        <WallSocket
          position={[0, socketY, -(depth / 2 - wallInset)]}
          rotationY={0}
        />
      )}
      {/* Split ACs high on the back wall */}
      {airConditioners > 0 &&
        Array.from({ length: airConditioners }, (_, i) => {
          const x =
            airConditioners === 1
              ? 0
              : -width * 0.28 + i * ((width * 0.56) / Math.max(1, airConditioners - 1))
          return (
            <AirConditioner
              key={'ac-' + i}
              position={[x, height - 0.55, -(depth / 2 - 0.2)]}
              rotationY={0}
              width={Math.min(1.05, width * 0.22)}
            />
          )
        })}
    </group>
  )
}
