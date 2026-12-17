import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Mesh } from 'three'
import { getZoneRect } from '../../domain/site/site.geometry'

export const POND_WATER_W = 34
export const POND_WATER_D = 14

export function PondWater() {
  const ripples = useRef<Mesh[]>([])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    ripples.current.forEach((mesh, i) => {
      if (!mesh) return
      const phase = (t * 0.35 + i * 0.33) % 1
      mesh.scale.setScalar(0.8 + phase * 5.5)
      ;(mesh.material as { opacity: number }).opacity = Math.max(0, 0.28 * (1 - phase))
    })
  })
  return (
    <group>
      <mesh position={[0, 0.28, 0]} receiveShadow>
        <boxGeometry args={[POND_WATER_W + 0.6, 0.36, POND_WATER_D + 0.6]} />
        <meshStandardMaterial color="#1a4a58" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.42, 0]}>
        <boxGeometry args={[POND_WATER_W, 0.14, POND_WATER_D]} />
        <meshStandardMaterial color="#1f6a7e" roughness={0.22} metalness={0.18} />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[POND_WATER_W - 0.4, 0.04, POND_WATER_D - 0.4]} />
        <meshStandardMaterial color="#3a9aaa" transparent opacity={0.55} roughness={0.08} metalness={0.25} />
      </mesh>
      <mesh position={[0, 0.52, 0]}>
        <boxGeometry args={[POND_WATER_W - 0.8, 0.02, POND_WATER_D - 0.8]} />
        <meshStandardMaterial color="#7ec8c4" transparent opacity={0.22} roughness={0.05} metalness={0.35} />
      </mesh>
      <mesh position={[0, 0.505, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[4.8, 40]} />
        <meshStandardMaterial color="#0f3d4a" transparent opacity={0.35} roughness={0.4} />
      </mesh>
      {[-1, 1].map(side => (
        <mesh key={'foam-z-' + side} position={[0, 0.532, side * (POND_WATER_D / 2 - 0.08)]}>
          <boxGeometry args={[POND_WATER_W - 0.6, 0.01, 0.18]} />
          <meshStandardMaterial color="#d5ebe6" transparent opacity={0.2} roughness={0.4} />
        </mesh>
      ))}
      {[-1, 1].map(side => (
        <mesh key={'foam-x-' + side} position={[side * (POND_WATER_W / 2 - 0.08), 0.532, 0]}>
          <boxGeometry args={[0.18, 0.01, POND_WATER_D - 0.6]} />
          <meshStandardMaterial color="#d5ebe6" transparent opacity={0.2} roughness={0.4} />
        </mesh>
      ))}
      {[0, 1, 2].map(i => (
        <mesh
          key={'ripple-' + i}
          ref={el => { if (el) ripples.current[i] = el }}
          position={[0, 0.535 + i * 0.002, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[0.95, 1.05, 48]} />
          <meshStandardMaterial color="#c8ebe6" transparent opacity={0.2} roughness={0.15} depthWrite={false} />
        </mesh>
      ))}
    </group>
  )
}

export function PondShore({ bankColor }: { bankColor: string }) {
  const zone = getZoneRect('pond')
  const reedXs = [-15, -11, -7, -3.5, 0, 3.5, 7, 11, 15]
  const stoneXs = Array.from({ length: 17 }, (_, i) => -16 + i * 2)
  const stoneZs = Array.from({ length: 7 }, (_, i) => -6 + i * 2)
  return (
    <group>
      <mesh position={[0, 0.18, 0]} receiveShadow>
        <boxGeometry args={[zone.width - 1, 0.28, zone.depth - 1]} />
        <meshStandardMaterial color={bankColor} roughness={1} />
      </mesh>
      <mesh position={[0, 0.34, 0]} receiveShadow>
        <boxGeometry args={[zone.width - 3.2, 0.2, zone.depth - 3.2]} />
        <meshStandardMaterial color="#b9a47b" roughness={1} />
      </mesh>
      <mesh position={[0, 0.36, zone.depth / 2 - 0.85]} receiveShadow>
        <boxGeometry args={[zone.width - 2, 0.08, 1.4]} />
        <meshStandardMaterial color="#6d8a55" roughness={1} />
      </mesh>
      <mesh position={[0, 0.36, -zone.depth / 2 + 0.85]} receiveShadow>
        <boxGeometry args={[zone.width - 2, 0.08, 1.4]} />
        <meshStandardMaterial color="#62834c" roughness={1} />
      </mesh>
      {[-1, 1].map(side => (
        <mesh key={'side-grass-' + side} position={[side * (zone.width / 2 - 0.85), 0.36, 0]} receiveShadow>
          <boxGeometry args={[1.4, 0.08, zone.depth - 3]} />
          <meshStandardMaterial color={side > 0 ? '#6a8752' : '#5f7e48'} roughness={1} />
        </mesh>
      ))}
      {[-1, 1].flatMap(side => stoneXs.map((x, i) => (
        <mesh key={'stone-z-' + side + '-' + i} position={[x, 0.5, side * (POND_WATER_D / 2 + 0.35)]} castShadow>
          <dodecahedronGeometry args={[0.14 + (i % 3) * 0.03, 0]} />
          <meshStandardMaterial color={i % 2 ? '#8f876f' : '#a59a7d'} roughness={1} />
        </mesh>
      )))}
      {[-1, 1].flatMap(side => stoneZs.map((z, i) => (
        <mesh key={'stone-x-' + side + '-' + i} position={[side * (POND_WATER_W / 2 + 0.35), 0.5, z]} castShadow>
          <dodecahedronGeometry args={[0.13 + (i % 2) * 0.04, 0]} />
          <meshStandardMaterial color={i % 2 ? '#968c74' : '#7d7562'} roughness={1} />
        </mesh>
      )))}
      {[-1, 1].flatMap(side => reedXs.map((x, i) => (
        <group key={'reed-' + side + '-' + i} position={[x + (i % 2) * 0.15, 0.48, side * 8.05]}>
          {[0, 1, 2].map(j => (
            <group key={j} position={[(j - 1) * 0.14, 0, (j % 2) * 0.1]}>
              <mesh position={[0, 0.42, 0]} rotation={[0, 0, (j - 1) * 0.1]}>
                <cylinderGeometry args={[0.02, 0.035, 0.85, 5]} />
                <meshStandardMaterial color="#5a7344" />
              </mesh>
              <mesh position={[0.02, 0.78, 0]} rotation={[0, 0, -0.4 + j * 0.15]}>
                <coneGeometry args={[0.05, 0.38, 5]} />
                <meshStandardMaterial color="#7c9657" />
              </mesh>
            </group>
          ))}
        </group>
      )))}
    </group>
  )
}

export function PondLilyPads() {
  const pads = useMemo(() => [
    [-8, -3.5], [-5.5, 2.8], [4, -4], [7.5, 3.2], [-2, 4.2], [11, -1.5], [-12, 1.2], [2.5, -2.2],
  ] as [number, number][], [])
  return (
    <group>
      {pads.map(([x, z], i) => (
        <group key={'pad-' + i} position={[x, 0.54, z]} rotation={[0, i * 0.7, 0]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.45 + (i % 3) * 0.08, 12]} />
            <meshStandardMaterial color={i % 2 ? '#4d7a45' : '#5a8a50'} roughness={0.85} />
          </mesh>
          <mesh position={[0.12, 0.02, 0.08]} rotation={[-Math.PI / 2, 0, 0.4]}>
            <circleGeometry args={[0.12, 8]} />
            <meshStandardMaterial color="#c9a84a" roughness={0.7} />
          </mesh>
        </group>
      ))}
      {Array.from({ length: 28 }, (_, i) => {
        const a = i * 1.7
        return (
          <mesh
            key={'duck-' + i}
            position={[Math.cos(a) * (6 + (i % 5)), 0.545, Math.sin(a * 1.3) * (3.5 + (i % 3) * 0.4)]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <circleGeometry args={[0.08, 5]} />
            <meshStandardMaterial color="#6a9b4e" roughness={1} />
          </mesh>
        )
      })}
    </group>
  )
}
