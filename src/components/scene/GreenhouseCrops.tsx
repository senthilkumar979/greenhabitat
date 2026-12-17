const PIPE = '#5d8990'
const SOIL = '#3f3426'
const BED = '#6e5840'
const BAG = '#e8e0d0'
const LEAF = ['#5a8a48', '#6e9a58', '#4a7a40', '#7da75f']

function TomatoPlant({ color }: { color: string }) {
  return (
    <group>
      <mesh position={[0, 0.28, 0]}>
        <cylinderGeometry args={[0.025, 0.035, 0.55, 5]} /><meshStandardMaterial color="#3f6a40" />
      </mesh>
      {([-1, 1] as const).map(s => (
        <mesh key={s} position={[s * 0.1, 0.4, 0]} rotation={[0, 0, s * -0.45]} scale={[1, 0.45, 0.7]}>
          <sphereGeometry args={[0.1, 6, 5]} /><meshStandardMaterial color={color} roughness={0.85} />
        </mesh>
      ))}
      <mesh position={[0, 0.52, 0.03]}>
        <sphereGeometry args={[0.05, 6, 5]} /><meshStandardMaterial color="#c45a3a" roughness={0.65} />
      </mesh>
    </group>
  )
}

function LeafyCrop({ color }: { color: string }) {
  return (
    <group>
      <mesh position={[0, 0.12, 0]}>
        <sphereGeometry args={[0.1, 7, 5]} /><meshStandardMaterial color={color} roughness={0.9} />
      </mesh>
      {([-1, 1] as const).map(s => (
        <mesh key={s} position={[s * 0.08, 0.14, 0.04]} scale={[0.7, 0.5, 0.8]}>
          <sphereGeometry args={[0.09, 6, 5]} /><meshStandardMaterial color={color} roughness={0.9} />
        </mesh>
      ))}
    </group>
  )
}

function ChiliPlant() {
  return (
    <group>
      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.02, 0.028, 0.42, 5]} /><meshStandardMaterial color="#3a6a38" />
      </mesh>
      <mesh position={[0, 0.38, 0]} scale={[1, 0.55, 1]}>
        <sphereGeometry args={[0.11, 6, 5]} /><meshStandardMaterial color="#5a8a48" roughness={0.85} />
      </mesh>
      <mesh position={[0.05, 0.28, 0.06]} rotation={[0.4, 0, 0.3]}>
        <cylinderGeometry args={[0.018, 0.012, 0.12, 5]} /><meshStandardMaterial color="#d44828" roughness={0.6} />
      </mesh>
    </group>
  )
}

function DripLateral({ length, emitters }: { length: number; emitters: number }) {
  const start = -(length / 2) + 0.15
  const step = (length - 0.3) / Math.max(1, emitters - 1)
  return (
    <group>
      <mesh position={[0, 0.34, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.018, 0.018, length, 8]} />
        <meshStandardMaterial color={PIPE} metalness={0.2} roughness={0.45} />
      </mesh>
      {Array.from({ length: emitters }, (_, i) => (
        <mesh key={i} position={[0.1, 0.28, start + i * step]}>
          <sphereGeometry args={[0.022, 6, 5]} />
          <meshStandardMaterial color="#9ec8c8" emissive="#6a9a9a" emissiveIntensity={0.25} />
        </mesh>
      ))}
    </group>
  )
}

type CropKind = 'tomato' | 'leafy' | 'chili'

export function GrowBed({ x, depth, kind = 'tomato' }: { x: number; depth: number; kind?: CropKind }) {
  const bedLen = depth - 1.0
  const along = 9
  return (
    <group position={[x, 0.12, -0.1]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.05, 0.28, bedLen]} /><meshStandardMaterial color={BED} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.16, 0]} receiveShadow>
        <boxGeometry args={[0.88, 0.06, bedLen - 0.12]} /><meshStandardMaterial color={SOIL} roughness={1} />
      </mesh>
      <DripLateral length={bedLen - 0.2} emitters={along} />
      {Array.from({ length: along }, (_, i) =>
        ([-0.28, 0, 0.28] as const).map((px, r) => (
          <group key={`${i}-${r}`} position={[px, 0.2, -bedLen / 2 + 0.28 + i * ((bedLen - 0.56) / (along - 1))]}>
            {kind === 'tomato' && <TomatoPlant color={i % 2 ? '#6e9a58' : '#7da75f'} />}
            {kind === 'leafy' && <LeafyCrop color={LEAF[(i + r) % LEAF.length]} />}
            {kind === 'chili' && <ChiliPlant />}
          </group>
        )),
      )}
    </group>
  )
}

export function DripHeader({ width, frontZ }: { width: number; frontZ: number }) {
  return (
    <group>
      <mesh position={[0, 0.28, frontZ - 0.9]} castShadow>
        <boxGeometry args={[0.55, 0.45, 0.4]} /><meshStandardMaterial color="#6c8378" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.55, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.035, 0.035, width - 1.2, 8]} />
        <meshStandardMaterial color={PIPE} metalness={0.25} roughness={0.4} />
      </mesh>
      {([-3.2, -1.05, 1.05, 3.2] as const).map(x => (
        <mesh key={x} position={[x, 0.42, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 0.28, 6]} /><meshStandardMaterial color="#779a9b" metalness={0.2} />
        </mesh>
      ))}
    </group>
  )
}

/** Hanging mushroom spawn bags from overhead rails. */
export function HangingMushroomBags({ height = 2.15 }: { height?: number }) {
  const along = [-1.8, -0.9, 0, 0.9, 1.8]
  return (
    <group>
      {([-2, 2] as const).map(x => (
        <group key={x}>
          <mesh position={[x, height + 0.12, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 4.6, 8]} />
            <meshStandardMaterial color="#5a6a60" metalness={0.25} roughness={0.5} />
          </mesh>
          {along.map((z, i) => (
            <group key={z} position={[x, height, z]}>
              <mesh position={[0, -0.2, 0]}>
                <cylinderGeometry args={[0.008, 0.008, 0.4, 5]} /><meshStandardMaterial color="#4a4a48" />
              </mesh>
              <mesh position={[0, -0.55, 0]} castShadow>
                <cylinderGeometry args={[0.12, 0.14, 0.45, 10]} />
                <meshStandardMaterial color={i % 2 ? BAG : '#ddd4c4'} roughness={0.85} />
              </mesh>
              <mesh position={[0, -0.78, 0]}>
                <cylinderGeometry args={[0.11, 0.1, 0.08, 10]} /><meshStandardMaterial color="#5a4030" roughness={0.95} />
              </mesh>
              <mesh position={[0.04, -0.82, 0.05]} castShadow>
                <sphereGeometry args={[0.035, 6, 5]} /><meshStandardMaterial color="#d8cfc0" roughness={0.8} />
              </mesh>
            </group>
          ))}
        </group>
      ))}
    </group>
  )
}
