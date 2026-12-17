import { DoubleSide } from 'three'
import { useAnimalIdle } from './useAnimalIdle'

/** Desi hen coat mix — warm browns / rust, no cartoon orange blob. */
const COATS = [
  { body: '#a86a38', wing: '#8a5328', breast: '#c48952', tail: '#6e4222' },
  { body: '#8f5730', wing: '#734422', breast: '#b07848', tail: '#5c361c' },
  { body: '#b87840', wing: '#946030', breast: '#d09a5e', tail: '#7a4a26' },
  { body: '#9a6234', wing: '#7c4a24', breast: '#be8450', tail: '#65401e' },
] as const

interface IndianHenProps {
  position: [number, number, number]
  rotation?: number
  variant?: number
}

function HenEye({ side }: { side: -1 | 1 }) {
  // Flat discs on the cheek — same idea as the cow eyes, not floating spheres.
  return (
    <group position={[side * 0.115, 0.02, 0.06]} rotation={[0, side * 0.55, 0]}>
      <mesh>
        <circleGeometry args={[0.038, 16]} />
        <meshStandardMaterial color="#f2e6d0" roughness={0.35} side={DoubleSide} />
      </mesh>
      <mesh position={[0, 0, 0.002]}>
        <circleGeometry args={[0.028, 14]} />
        <meshStandardMaterial color="#c9893a" roughness={0.4} side={DoubleSide} />
      </mesh>
      <mesh position={[0, 0, 0.004]}>
        <circleGeometry args={[0.016, 12]} />
        <meshStandardMaterial color="#1a140e" roughness={0.3} side={DoubleSide} />
      </mesh>
      <mesh position={[0.006, 0.006, 0.0055]}>
        <circleGeometry args={[0.005, 8]} />
        <meshStandardMaterial color="#f7f0e4" roughness={0.2} side={DoubleSide} />
      </mesh>
    </group>
  )
}

function HenHead() {
  return (
    <group position={[0, 0.78, 0.48]}>
      {/* Skull */}
      <mesh castShadow scale={[0.92, 1, 1.05]}>
        <sphereGeometry args={[0.155, 14, 12]} />
        <meshStandardMaterial color="#c48a54" roughness={0.78} />
      </mesh>
      {/* Cheek fill so the eye sits in a face, not on a bare ball */}
      {[-1, 1].map(side => (
        <mesh key={'cheek-' + side} position={[side * 0.08, -0.02, 0.04]} scale={[0.55, 0.7, 0.65]} castShadow>
          <sphereGeometry args={[0.1, 10, 8]} />
          <meshStandardMaterial color="#b87a48" roughness={0.8} />
        </mesh>
      ))}
      <HenEye side={-1} />
      <HenEye side={1} />
      {/* Upper + lower beak */}
      <mesh position={[0, -0.01, 0.175]} rotation={[0.15, 0, 0]} castShadow>
        <coneGeometry args={[0.045, 0.14, 7]} />
        <meshStandardMaterial color="#e0b14a" roughness={0.55} />
      </mesh>
      <mesh position={[0, -0.035, 0.155]} rotation={[0.55, 0, 0]} scale={[0.85, 0.55, 0.9]}>
        <coneGeometry args={[0.038, 0.1, 6]} />
        <meshStandardMaterial color="#d4a040" roughness={0.6} />
      </mesh>
      {/* Comb — three soft lobes */}
      <mesh position={[0, 0.155, 0.02]} scale={[0.55, 1, 0.7]} castShadow>
        <sphereGeometry args={[0.07, 10, 8]} />
        <meshStandardMaterial color="#c03630" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.17, -0.04]} scale={[0.45, 0.85, 0.55]} castShadow>
        <sphereGeometry args={[0.06, 9, 7]} />
        <meshStandardMaterial color="#b02e2a" roughness={0.72} />
      </mesh>
      <mesh position={[0, 0.14, 0.07]} scale={[0.4, 0.7, 0.5]} castShadow>
        <sphereGeometry args={[0.055, 9, 7]} />
        <meshStandardMaterial color="#cc4038" roughness={0.68} />
      </mesh>
      {/* Wattles */}
      {[-1, 1].map(side => (
        <mesh key={'wattle-' + side} position={[side * 0.035, -0.1, 0.1]} scale={[0.45, 1, 0.55]} castShadow>
          <sphereGeometry args={[0.05, 8, 7]} />
          <meshStandardMaterial color="#b8322c" roughness={0.75} />
        </mesh>
      ))}
    </group>
  )
}

export function IndianHen({ position, rotation = 0, variant = 0 }: IndianHenProps) {
  const coat = COATS[variant % COATS.length]
  const phase = variant * 1.3 + position[0] * 0.2 + position[2] * 0.15
  const idle = useAnimalIdle({
    baseYaw: rotation,
    phase,
    intensity: 0.9,
    eatPitch: 0.16,
    eatSpeed: 0.34,
  })

  return (
    <group position={position} scale={0.52}>
      <group ref={idle}>
        {/* Body — slightly elongated egg shape */}
        <mesh position={[0, 0.48, 0]} scale={[0.95, 0.82, 1.15]} castShadow>
          <sphereGeometry args={[0.38, 16, 14]} />
          <meshStandardMaterial color={coat.body} roughness={0.88} />
        </mesh>
        {/* Breast */}
        <mesh position={[0, 0.4, 0.22]} scale={[0.75, 0.7, 0.7]} castShadow>
          <sphereGeometry args={[0.28, 12, 10]} />
          <meshStandardMaterial color={coat.breast} roughness={0.86} />
        </mesh>
        {/* Neck */}
        <mesh position={[0, 0.62, 0.32]} rotation={[0.35, 0, 0]} castShadow>
          <cylinderGeometry args={[0.08, 0.12, 0.28, 10]} />
          <meshStandardMaterial color={coat.breast} roughness={0.84} />
        </mesh>
        <HenHead />
        {/* Wings */}
        {([-1, 1] as const).map(side => (
          <group key={'wing-' + side} position={[side * 0.28, 0.5, -0.02]} rotation={[0.1, side * 0.15, side * 0.55]}>
            <mesh scale={[0.35, 0.85, 1.1]} castShadow>
              <sphereGeometry args={[0.28, 12, 10]} />
              <meshStandardMaterial color={coat.wing} roughness={0.9} />
            </mesh>
            <mesh position={[0, -0.05, -0.12]} scale={[0.25, 0.55, 0.7]}>
              <sphereGeometry args={[0.22, 10, 8]} />
              <meshStandardMaterial color={coat.tail} roughness={0.88} />
            </mesh>
          </group>
        ))}
        {/* Tail fan */}
        {[-1, 0, 1].map(i => (
          <mesh
            key={'tail-' + i}
            position={[i * 0.08, 0.62 + Math.abs(i) * 0.04, -0.38]}
            rotation={[0.55 + Math.abs(i) * 0.08, i * 0.22, i * 0.12]}
            castShadow
          >
            <coneGeometry args={[0.07, 0.42, 6]} />
            <meshStandardMaterial color={i === 0 ? coat.tail : coat.wing} roughness={0.86} />
          </mesh>
        ))}
        {[-0.5, 0.5].map(i => (
          <mesh
            key={'tail-outer-' + i}
            position={[i * 0.14, 0.55, -0.34]}
            rotation={[0.4, i * 0.35, i * 0.2]}
            castShadow
          >
            <coneGeometry args={[0.055, 0.32, 5]} />
            <meshStandardMaterial color={coat.body} roughness={0.88} />
          </mesh>
        ))}
        {/* Legs + three toes */}
        {([-1, 1] as const).map(side => (
          <group key={'leg-' + side} position={[side * 0.1, 0.22, 0.04]}>
            <mesh position={[0, -0.02, 0]} castShadow>
              <cylinderGeometry args={[0.028, 0.034, 0.26, 7]} />
              <meshStandardMaterial color="#d4a04a" roughness={0.7} />
            </mesh>
            <mesh position={[0, -0.14, 0.02]}>
              <sphereGeometry args={[0.035, 8, 6]} />
              <meshStandardMaterial color="#c8923e" roughness={0.72} />
            </mesh>
            {[0, -0.7, 0.7].map((a, ti) => (
              <mesh key={'toe-' + ti} position={[Math.sin(a) * 0.04, -0.155, 0.06 + Math.cos(a) * 0.02]} rotation={[0.15, a, 0]}>
                <boxGeometry args={[0.025, 0.02, 0.1]} />
                <meshStandardMaterial color="#d4a04a" roughness={0.7} />
              </mesh>
            ))}
            {/* Rear spur toe */}
            <mesh position={[0, -0.15, -0.04]} rotation={[-0.2, 0, 0]}>
              <boxGeometry args={[0.02, 0.016, 0.06]} />
              <meshStandardMaterial color="#c8923e" roughness={0.72} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  )
}
