import { Html, useGLTF } from '@react-three/drei'
import { useMemo } from 'react'
import * as THREE from 'three'
import { useAnimalIdle } from './useAnimalIdle'

const COW_URL = '/models/cow.glb'
/** Zebu mesh ~1.60 m tall, centred on origin (feet at y ≈ −0.81). */
const MESH_FOOT_Y = 0.806
const COW_SCALE = 0.9

/** South Indian herd mix: brown, sandal, and black coats (no white). */
const COAT_COLOURS = ['#6b4226', '#c4a574', '#1a1715', '#8a5a32', '#d2b48c', '#2a2420'] as const
const HORN = '#e6d7b4'
const HORN_TIP = '#d2c19a'

interface IndianCowProps {
  position: [number, number, number]
  rotation?: number
  tag: string
  variant?: number
}

/** Cast from outside onto the cheek so the eye sits on the skull, not the ear. */
function attachEyes(root: THREE.Object3D) {
  root.updateMatrixWorld(true)
  for (const side of [-1, 1] as const) {
    const origin = new THREE.Vector3(side * 0.3, 0.47, 0.72)
    const dir = new THREE.Vector3(-side, 0, 0)
    const hit = new THREE.Raycaster(origin, dir, 0, 0.4).intersectObject(root, true)[0]

    const pos = hit
      ? root.worldToLocal(hit.point.clone())
      : new THREE.Vector3(side * 0.113, 0.47, 0.72)
    let normal = hit?.face
      ? hit.face.normal.clone().transformDirection(hit.object.matrixWorld).normalize()
      : new THREE.Vector3(side, 0, 0.2).normalize()
    if (Math.sign(normal.x) !== side) normal = normal.negate()
    pos.addScaledVector(normal, 0.005)

    const eye = new THREE.Group()
    eye.position.copy(pos)
    eye.lookAt(pos.clone().add(normal))

    const sclera = new THREE.Mesh(
      new THREE.CircleGeometry(0.012, 14),
      new THREE.MeshStandardMaterial({ color: '#f0e8dc', roughness: 0.35, side: THREE.DoubleSide }),
    )
    const pupil = new THREE.Mesh(
      new THREE.CircleGeometry(0.0065, 12),
      new THREE.MeshStandardMaterial({ color: '#14100c', side: THREE.DoubleSide }),
    )
    pupil.position.z = 0.0015
    eye.add(sclera, pupil)
    root.add(eye)
  }
}

function prepareCow(source: THREE.Object3D, coat: string) {
  const root = source.clone(true)
  root.traverse(obj => {
    const mesh = obj as THREE.Mesh
    if (!mesh.isMesh) return
    mesh.castShadow = true
    mesh.receiveShadow = true
    mesh.frustumCulled = false
    mesh.material = new THREE.MeshStandardMaterial({
      color: coat,
      roughness: 0.84,
      metalness: 0.02,
    })
  })
  attachEyes(root)
  return root
}

function CowHorns() {
  return (
    <group>
      {[-1, 1].map(side => (
        <group key={`horn-${side}`} position={[side * 0.11, 0.62, 0.5]} rotation={[0.2, side * 0.08, side * 0.7]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.016, 0.04, 0.22, 8]} />
            <meshStandardMaterial color={HORN} roughness={0.55} />
          </mesh>
          <mesh position={[0, 0.13, -0.025]} rotation={[-0.5, 0, side * 0.12]} castShadow>
            <cylinderGeometry args={[0.006, 0.016, 0.16, 7]} />
            <meshStandardMaterial color={HORN_TIP} roughness={0.5} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

export function IndianCow({ position, rotation = 0, tag, variant = 0 }: IndianCowProps) {
  const { scene } = useGLTF(COW_URL)
  const coat = COAT_COLOURS[variant % COAT_COLOURS.length]
  const cow = useMemo(() => prepareCow(scene, coat), [scene, coat])
  const yaw = ((variant % 5) - 2) * 0.04
  const [x, y, z] = position
  const idle = useAnimalIdle({
    baseYaw: rotation + yaw,
    phase: variant * 1.7,
    intensity: 0.85,
    eatPitch: 0.09,
  })

  return (
    <group position={[x, y + MESH_FOOT_Y * COW_SCALE, z]} scale={COW_SCALE}>
      <group ref={idle}>
        <primitive object={cow} />
        <CowHorns />
        <group position={[0.16, 0.42, 0.62]} rotation={[0.05, 0.3, 0.08]}>
          <mesh>
            <torusGeometry args={[0.11, 0.018, 8, 16]} />
            <meshStandardMaterial color="#5c3a24" roughness={0.7} />
          </mesh>
          <mesh position={[0.11, -0.02, 0.02]}>
            <boxGeometry args={[0.13, 0.17, 0.035]} />
            <meshStandardMaterial color="#efc04a" metalness={0.2} roughness={0.4} />
          </mesh>
          <Html center position={[0.11, -0.02, 0.045]} distanceFactor={12} style={{ pointerEvents: 'none' }}>
            <div className="goat-tag">{tag}</div>
          </Html>
        </group>
      </group>
    </group>
  )
}

useGLTF.preload(COW_URL)
