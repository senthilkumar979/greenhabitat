import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group, Mesh } from 'three'
import { Label } from './ScenePrimitives'
import { POND_WATER_D } from './PondSurface'

export function PondFish() {
  const paths = useMemo(() => [
    { r: 9, speed: 0.18, y: 0.46, zOff: -2.2, phase: 0 },
    { r: 7.5, speed: -0.22, y: 0.45, zOff: 1.8, phase: 1.2 },
    { r: 11, speed: 0.14, y: 0.47, zOff: 0.4, phase: 2.4 },
    { r: 6, speed: 0.28, y: 0.44, zOff: -0.8, phase: 0.6 },
    { r: 8.2, speed: -0.16, y: 0.46, zOff: 2.6, phase: 3.1 },
    { r: 10, speed: 0.2, y: 0.45, zOff: -3.2, phase: 1.8 },
  ], [])
  const fishRefs = useRef<(Group | null)[]>([])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    paths.forEach((p, i) => {
      const g = fishRefs.current[i]
      if (!g) return
      const a = t * p.speed + p.phase
      g.position.set(
        Math.cos(a) * p.r * 0.55,
        p.y,
        Math.sin(a) * (POND_WATER_D / 2 - 1.2) * 0.7 + p.zOff * 0.35,
      )
      g.rotation.y = -a + (p.speed > 0 ? Math.PI / 2 : -Math.PI / 2)
    })
  })
  return (
    <group>
      {paths.map((_, i) => (
        <group key={'fish-' + i} ref={el => { fishRefs.current[i] = el }}>
          <mesh castShadow scale={[1.1, 0.45, 0.55]}>
            <sphereGeometry args={[0.38, 10, 8]} />
            <meshStandardMaterial color="#9aa09a" roughness={0.55} />
          </mesh>
          <mesh position={[-0.42, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <coneGeometry args={[0.16, 0.28, 4]} />
            <meshStandardMaterial color="#7e8480" />
          </mesh>
          <mesh position={[0.28, 0.12, 0]} rotation={[0, 0, 0.4]} scale={[0.5, 0.7, 0.15]}>
            <sphereGeometry args={[0.2, 6, 5]} />
            <meshStandardMaterial color="#b0b5b0" transparent opacity={0.7} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

export function PondAerator({ x }: { x: number }) {
  const blades = useRef<Group>(null)
  const spray = useRef<Mesh[]>([])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (blades.current) blades.current.rotation.y = t * 2.4
    spray.current.forEach((mesh, i) => {
      if (!mesh) return
      const phase = (t * 0.9 + i * 0.33) % 1
      mesh.scale.setScalar(0.6 + phase * 1.8)
      ;(mesh.material as { opacity: number }).opacity = Math.max(0, 0.4 * (1 - phase))
    })
  })
  return (
    <group position={[x, 0.58, 0]}>
      <mesh>
        <cylinderGeometry args={[0.85, 1.05, 0.2, 20]} />
        <meshStandardMaterial color="#d5d9c8" metalness={0.28} roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.28, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 0.55, 10]} />
        <meshStandardMaterial color="#526f68" metalness={0.45} />
      </mesh>
      <group ref={blades} position={[0, 0.28, 0]}>
        {[0, 1, 2, 3].map(i => (
          <mesh key={i} rotation={[0, (i * Math.PI) / 2, 0]}>
            <boxGeometry args={[1.25, 0.07, 0.16]} />
            <meshStandardMaterial color="#718d7c" metalness={0.2} />
          </mesh>
        ))}
      </group>
      {[0, 1, 2].map(i => (
        <mesh
          key={'spray-' + i}
          ref={el => { if (el) spray.current[i] = el }}
          position={[0, 0.02, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[0.9, 1.15, 32]} />
          <meshStandardMaterial color="#b6d2c7" transparent opacity={0.35} depthWrite={false} />
        </mesh>
      ))}
      <mesh position={[0, 0.7, 0]}>
        <sphereGeometry args={[0.35, 10, 8]} />
        <meshStandardMaterial color="#dceeea" transparent opacity={0.25} depthWrite={false} />
      </mesh>
    </group>
  )
}

export function PondInfrastructure({ zoneW }: { zoneW: number }) {
  return (
    <group>
      <group position={[-10, 0.58, -7.2]}>
        <mesh castShadow>
          <boxGeometry args={[5, 0.22, 2.1]} />
          <meshStandardMaterial color="#927653" roughness={0.82} />
        </mesh>
        {[-2.15, 2.15].map(x => (
          <mesh key={x} position={[x, -0.36, 0]}>
            <boxGeometry args={[0.16, 0.72, 0.16]} />
            <meshStandardMaterial color="#6e6551" />
          </mesh>
        ))}
        <mesh position={[0, 0.18, 0]}>
          <boxGeometry args={[1.8, 0.08, 0.9]} />
          <meshStandardMaterial color="#b9a77f" />
        </mesh>
        <Label>FISH FEEDING PLATFORM · CONCEPT</Label>
      </group>
      <group position={[-10, 0.16, -9]}>
        <mesh>
          <boxGeometry args={[2.2, 0.12, 2]} />
          <meshStandardMaterial color="#b6a98d" roughness={1} />
        </mesh>
        <Label>SERVICE ACCESS</Label>
      </group>
      <group position={[-zoneW / 2 + 1.9, 0.62, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.22, 0.22, 2.4, 12]} />
          <meshStandardMaterial color="#718b8a" metalness={0.35} />
        </mesh>
        <mesh position={[0.85, -0.18, 0]}>
          <boxGeometry args={[0.7, 0.45, 0.8]} />
          <meshStandardMaterial color="#a6b5a8" />
        </mesh>
        <Label>WATER INLET · PLACEHOLDER</Label>
      </group>
      <group position={[zoneW / 2 - 2, 0.62, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.2, 0.2, 2.1, 12]} />
          <meshStandardMaterial color="#718b8a" metalness={0.35} />
        </mesh>
        <mesh position={[-0.85, -0.2, 0]}>
          <boxGeometry args={[0.65, 0.42, 0.75]} />
          <meshStandardMaterial color="#a6b5a8" />
        </mesh>
        <Label>OUTLET / OVERFLOW · PLACEHOLDER</Label>
      </group>
      <group position={[10, 0.55, -7.2]}>
        <mesh position={[0, 0.42, 0]}>
          <boxGeometry args={[5.2, 0.22, 2.1]} />
          <meshStandardMaterial color="#7f8e83" />
        </mesh>
        {[-1.45, 0, 1.45].map((x, i) => (
          <group key={x} position={[x, 1, 0]}>
            <mesh>
              <cylinderGeometry args={[0.48, 0.48, 0.95, 16]} />
              <meshStandardMaterial color={i === 1 ? '#779b9a' : '#b1b9a7'} metalness={0.18} />
            </mesh>
            <mesh position={[0, 0.52, 0]}>
              <cylinderGeometry args={[0.5, 0.5, 0.08, 16]} />
              <meshStandardMaterial color="#65766e" />
            </mesh>
          </group>
        ))}
        <mesh position={[0, 0.78, 1.05]}>
          <boxGeometry args={[1.1, 0.48, 0.18]} />
          <meshStandardMaterial color="#526f68" />
        </mesh>
        <Label>FILTRATION / CIRCULATION · CONCEPT</Label>
      </group>
    </group>
  )
}
