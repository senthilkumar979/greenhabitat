import { Label, Tree } from './ScenePrimitives'

const FRAME = '#6a7570'
const ACCENT = '#c45a3a'
const WOOD = '#8a7355'
const SAND = '#d4c4a0'

function SwingSet() {
  return (
    <group position={[-3.2, 0, 0.4]}>
      {([-1.6, 1.6] as const).map(x => (
        <group key={x}>
          <mesh position={[x, 1.35, -0.55]} rotation={[0.22, 0, 0]} castShadow>
            <cylinderGeometry args={[0.05, 0.06, 2.8, 8]} /><meshStandardMaterial color={FRAME} metalness={0.35} />
          </mesh>
          <mesh position={[x, 1.35, 0.55]} rotation={[-0.22, 0, 0]} castShadow>
            <cylinderGeometry args={[0.05, 0.06, 2.8, 8]} /><meshStandardMaterial color={FRAME} metalness={0.35} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 2.55, 0]} castShadow>
        <boxGeometry args={[3.4, 0.1, 0.1]} /><meshStandardMaterial color={FRAME} metalness={0.4} />
      </mesh>
      {([-0.7, 0.7] as const).map(x => (
        <group key={x} position={[x, 0, 0]}>
          {([-0.18, 0.18] as const).map(s => (
            <mesh key={s} position={[s, 1.55, 0]}>
              <cylinderGeometry args={[0.012, 0.012, 2.0, 6]} /><meshStandardMaterial color="#3a3a38" />
            </mesh>
          ))}
          <mesh position={[0, 0.52, 0]} castShadow>
            <boxGeometry args={[0.42, 0.06, 0.22]} /><meshStandardMaterial color={WOOD} roughness={0.85} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function Slide() {
  return (
    <group position={[3.4, 0, -1.2]} rotation={[0, -0.35, 0]}>
      {([-0.45, 0.45] as const).map(x => (
        <mesh key={x} position={[x, 1.1, -0.9]} castShadow>
          <boxGeometry args={[0.08, 2.2, 0.08]} /><meshStandardMaterial color={FRAME} metalness={0.3} />
        </mesh>
      ))}
      <mesh position={[0, 2.05, -0.9]} castShadow>
        <boxGeometry args={[1.0, 0.08, 0.7]} /><meshStandardMaterial color={ACCENT} roughness={0.55} />
      </mesh>
      <mesh position={[0, 1.15, 0.35]} rotation={[0.55, 0, 0]} castShadow>
        <boxGeometry args={[0.85, 0.06, 2.4]} /><meshStandardMaterial color="#e8a050" roughness={0.45} />
      </mesh>
      {([-0.42, 0.42] as const).map(x => (
        <mesh key={x} position={[x, 1.28, 0.35]} rotation={[0.55, 0, 0]}>
          <boxGeometry args={[0.06, 0.22, 2.4]} /><meshStandardMaterial color={ACCENT} roughness={0.5} />
        </mesh>
      ))}
      <mesh position={[0, 0.08, 1.55]} receiveShadow>
        <boxGeometry args={[1.2, 0.1, 0.9]} /><meshStandardMaterial color={SAND} roughness={1} />
      </mesh>
    </group>
  )
}

function LowFence({ width, depth }: { width: number; depth: number }) {
  const postsX = Array.from({ length: 7 }, (_, i) => -width / 2 + (i * width) / 6)
  const postsZ = Array.from({ length: 5 }, (_, i) => -depth / 2 + (i * depth) / 4)
  return (
    <group>
      {postsX.flatMap(x => ([-1, 1] as const).map(s => (
        <mesh key={`x${x}${s}`} position={[x, 0.45, s * (depth / 2)]}>
          <cylinderGeometry args={[0.04, 0.05, 0.9, 6]} /><meshStandardMaterial color={WOOD} />
        </mesh>
      )))}
      {postsZ.flatMap(z => ([-1, 1] as const).map(s => (
        <mesh key={`z${z}${s}`} position={[s * (width / 2), 0.45, z]}>
          <cylinderGeometry args={[0.04, 0.05, 0.9, 6]} /><meshStandardMaterial color={WOOD} />
        </mesh>
      )))}
      {([-1, 1] as const).map(s => (
        <mesh key={`rz${s}`} position={[0, 0.7, s * (depth / 2)]}>
          <boxGeometry args={[width, 0.06, 0.05]} /><meshStandardMaterial color={WOOD} />
        </mesh>
      ))}
      <mesh position={[-(width / 2), 0.7, 0]}>
        <boxGeometry args={[0.05, 0.06, depth]} /><meshStandardMaterial color={WOOD} />
      </mesh>
      {/* East gate toward villa */}
      <mesh position={[width / 2, 0.7, -depth * 0.28]}>
        <boxGeometry args={[0.05, 0.06, depth * 0.38]} /><meshStandardMaterial color={WOOD} />
      </mesh>
      <mesh position={[width / 2, 0.7, depth * 0.32]}>
        <boxGeometry args={[0.05, 0.06, depth * 0.28]} /><meshStandardMaterial color={WOOD} />
      </mesh>
    </group>
  )
}

/** Family kids play yard west of the villa — swing, slide, sandpit, see-saw. */
export function KidsPlayArea({ active = false }: { active?: boolean }) {
  const w = 12
  const d = 14
  return (
    <group>
      <mesh position={[0, 0.03, 0]} receiveShadow>
        <boxGeometry args={[w, 0.06, d]} /><meshStandardMaterial color="#6a8a5a" roughness={1} />
      </mesh>
      <mesh position={[0, 0.05, 0]} receiveShadow>
        <boxGeometry args={[w - 0.6, 0.04, d - 0.6]} /><meshStandardMaterial color="#7a9a68" roughness={1} />
      </mesh>
      <LowFence width={w - 0.4} depth={d - 0.4} />
      <SwingSet />
      <Slide />
      <group position={[0.4, 0, 3.2]}>
        <mesh position={[0, 0.06, 0]} receiveShadow>
          <cylinderGeometry args={[1.55, 1.65, 0.12, 20]} /><meshStandardMaterial color={WOOD} roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.1, 0]} receiveShadow>
          <cylinderGeometry args={[1.4, 1.4, 0.1, 20]} /><meshStandardMaterial color={SAND} roughness={1} />
        </mesh>
      </group>
      <group position={[-1.2, 0, -3.0]} rotation={[0, 0.4, 0]}>
        <mesh position={[0, 0.35, 0]} castShadow>
          <boxGeometry args={[0.35, 0.7, 0.35]} /><meshStandardMaterial color={FRAME} metalness={0.3} />
        </mesh>
        <mesh position={[0, 0.78, 0]} rotation={[0, 0, 0.12]} castShadow>
          <boxGeometry args={[2.6, 0.08, 0.28]} /><meshStandardMaterial color={WOOD} roughness={0.85} />
        </mesh>
      </group>
      <mesh position={[4.2, 0.28, 4.0]} castShadow>
        <boxGeometry args={[1.2, 0.08, 0.4]} /><meshStandardMaterial color={WOOD} roughness={0.85} />
      </mesh>
      <Tree position={[-4.6, 0, -5.2]} scale={0.85} />
      <Tree position={[4.8, 0, -5.4]} scale={0.7} />
      <group position={[0, 2.4, 0]}><Label active={active}>KIDS PLAY AREA</Label></group>
    </group>
  )
}
