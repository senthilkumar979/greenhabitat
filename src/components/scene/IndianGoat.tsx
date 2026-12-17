import { Html, useGLTF } from '@react-three/drei'
import { useMemo } from 'react'
import * as THREE from 'three'
import { useAnimalIdle } from './useAnimalIdle'

const GOAT_URL = '/models/goat.glb'
/** Mesh is ~1.74 m tall, centred on origin (feet at y ≈ −0.87). */
const MESH_FOOT_Y = 0.87
const GOAT_SCALE = 0.72

interface IndianGoatProps {
  position: [number, number, number]
  rotation?: number
  tag: string
  variant?: number
}

function prepareGoat(source: THREE.Object3D) {
  const root = source.clone(true)
  root.traverse(obj => {
    const mesh = obj as THREE.Mesh
    if (!mesh.isMesh) return
    mesh.castShadow = true
    mesh.receiveShadow = true
    mesh.frustumCulled = false
    // Solid coat — baked maps were leaving the body invisible in this scene.
    mesh.material = new THREE.MeshStandardMaterial({
      color: '#2a2420',
      roughness: 0.82,
      metalness: 0.02,
    })
  })
  return root
}

export function IndianGoat({ position, rotation = 0, tag, variant = 0 }: IndianGoatProps) {
  const { scene } = useGLTF(GOAT_URL)
  const goat = useMemo(() => prepareGoat(scene), [scene])
  const yaw = ((variant % 5) - 2) * 0.05
  const [x, y, z] = position
  const idle = useAnimalIdle({
    baseYaw: rotation + yaw,
    phase: variant * 2.1 + 0.4,
    intensity: 1,
    eatPitch: 0.11,
    eatSpeed: 0.24,
  })

  return (
    <group position={[x, y + MESH_FOOT_Y * GOAT_SCALE, z]} scale={GOAT_SCALE}>
      <group ref={idle}>
        <primitive object={goat} />
        <group position={[0.12, 0.35, 0.55]} rotation={[0.05, 0.35, 0.1]}>
          <mesh>
            <torusGeometry args={[0.09, 0.016, 8, 16]} />
            <meshStandardMaterial color="#5c3a24" roughness={0.7} />
          </mesh>
          <mesh position={[0.09, -0.02, 0.02]}>
            <boxGeometry args={[0.11, 0.15, 0.032]} />
            <meshStandardMaterial color="#efc04a" metalness={0.2} roughness={0.4} />
          </mesh>
          <Html center position={[0.09, -0.02, 0.04]} distanceFactor={12} style={{ pointerEvents: 'none' }}>
            <div className="goat-tag">{tag}</div>
          </Html>
        </group>
      </group>
    </group>
  )
}

useGLTF.preload(GOAT_URL)
