import { TubeLight, WallSocket } from './BuildingElectrics'

const WOOD = '#8a7355'
const STEEL = '#7a8580'
const WHITE = '#e8e4d8'

/** Potting / wash-pack fit-out for the crop-handling shed (kept clear of the +Z door). */
export function CropHandlingInterior() {
  return (
    <group>
      <mesh position={[-1.7, 0.78, -0.2]} castShadow>
        <boxGeometry args={[1.6, 0.12, 2.8]} /><meshStandardMaterial color={WOOD} roughness={0.85} />
      </mesh>
      {([-1, 1] as const).map(s => (
        <mesh key={s} position={[-1.7 + s * 0.65, 0.38, -0.2]}>
          <boxGeometry args={[0.1, 0.76, 2.6]} /><meshStandardMaterial color={STEEL} />
        </mesh>
      ))}
      {Array.from({ length: 6 }, (_, i) => (
        <group key={i} position={[-1.7 + (i % 2) * 0.45 - 0.2, 0.95, -1.1 + Math.floor(i / 2) * 0.85]}>
          <mesh>
            <boxGeometry args={[0.35, 0.12, 0.28]} /><meshStandardMaterial color="#8c7454" />
          </mesh>
          <mesh position={[0, 0.18, 0]}>
            <cylinderGeometry args={[0.05, 0.07, 0.28, 7]} /><meshStandardMaterial color="#47784a" />
          </mesh>
        </group>
      ))}
      <mesh position={[1.5, 0.75, -1.4]} castShadow>
        <boxGeometry args={[2.0, 0.1, 0.7]} /><meshStandardMaterial color="#8c9b8c" metalness={0.1} />
      </mesh>
      <mesh position={[1.5, 0.35, -1.4]}>
        <boxGeometry args={[1.9, 0.7, 0.55]} /><meshStandardMaterial color="#657a6b" />
      </mesh>
      <mesh position={[0.8, 0.9, -1.35]}>
        <cylinderGeometry args={[0.12, 0.12, 0.08, 10]} /><meshStandardMaterial color="#a8b0b8" metalness={0.35} />
      </mesh>
      {([0.6, 1.2] as const).map((x, i) => (
        <mesh key={x} position={[x, 0.22, 0.6]} castShadow>
          <boxGeometry args={[0.45, 0.35, 0.35]} /><meshStandardMaterial color={i ? '#c4a574' : '#a89068'} roughness={0.9} />
        </mesh>
      ))}
      <TubeLight position={[0, 2.25, 0]} length={2.2} />
      <WallSocket position={[-2.7, 0.9, 0]} rotationY={Math.PI / 2} />
    </group>
  )
}

/** Egg collection / hygiene annex — trays, crates, wash, small cooler. */
export function EggCollectionInterior() {
  return (
    <group>
      <mesh position={[-1.4, 0.78, -0.3]} castShadow>
        <boxGeometry args={[2.0, 0.1, 1.4]} /><meshStandardMaterial color={WHITE} roughness={0.7} />
      </mesh>
      {([-1, 1] as const).flatMap(sx => ([-1, 1] as const).map(sz => (
        <mesh key={`${sx}${sz}`} position={[-1.4 + sx * 0.85, 0.38, -0.3 + sz * 0.55]}>
          <boxGeometry args={[0.08, 0.76, 0.08]} /><meshStandardMaterial color={STEEL} />
        </mesh>
      )))}
      {Array.from({ length: 4 }, (_, i) => (
        <mesh key={i} position={[-1.9 + (i % 2) * 0.7, 0.88, -0.7 + Math.floor(i / 2) * 0.55]}>
          <boxGeometry args={[0.55, 0.06, 0.4]} /><meshStandardMaterial color="#d8cfc0" roughness={0.85} />
        </mesh>
      ))}
      {Array.from({ length: 12 }, (_, i) => (
        <mesh key={`e${i}`} position={[-2.05 + (i % 4) * 0.12, 0.94, -0.8 + Math.floor(i / 4) * 0.12]}>
          <sphereGeometry args={[0.035, 6, 5]} /><meshStandardMaterial color="#f0e8d4" roughness={0.7} />
        </mesh>
      ))}
      {([0.9, 1.45] as const).map((x, i) => (
        <group key={x} position={[x, 0, -0.8]}>
          {[0, 1, 2].map(tier => (
            <mesh key={tier} position={[0, 0.18 + tier * 0.28, 0]} castShadow>
              <boxGeometry args={[0.42, 0.26, 0.32]} />
              <meshStandardMaterial color={i ? '#c4a050' : '#b89060'} roughness={0.88} />
            </mesh>
          ))}
        </group>
      ))}
      <mesh position={[1.6, 0.42, 1.0]} castShadow>
        <boxGeometry args={[0.55, 0.75, 0.45]} /><meshStandardMaterial color="#779a9b" metalness={0.15} />
      </mesh>
      <mesh position={[-1.6, 0.12, 1.15]} receiveShadow>
        <boxGeometry args={[0.7, 0.18, 0.5]} /><meshStandardMaterial color="#5a7a6a" />
      </mesh>
      <mesh position={[1.7, 0.85, -1.2]} castShadow>
        <boxGeometry args={[0.7, 1.6, 0.65]} /><meshStandardMaterial color="#d8dce0" metalness={0.12} roughness={0.45} />
      </mesh>
      <TubeLight position={[0, 2.25, 0]} length={2.0} />
      <WallSocket position={[-2.6, 0.9, 0.4]} rotationY={Math.PI / 2} />
    </group>
  )
}

export { HygieneEntryInterior } from './HygieneEntryInterior'
