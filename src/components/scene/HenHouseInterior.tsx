import { IndianHen } from './IndianHen'

const WOOD = '#8a6c4c'
const WOOD_LIGHT = '#b69a70'
const STEEL = '#7a8580'
const LITTER = '#c4b080'
const FEED = '#c6a45f'

/** Purposeful layer-house fit-out inside the 10.8 × 7.8 m hen barn. */
export function HenHouseInterior() {
  return (
    <group>
      {/* Deep litter bedding */}
      <mesh position={[0, 0.1, 0]} receiveShadow>
        <boxGeometry args={[9.6, 0.08, 6.6]} /><meshStandardMaterial color={LITTER} roughness={1} />
      </mesh>

      {/* Roost bank — three rails + droppings board under */}
      <group position={[0, 0, -1.8]}>
        <mesh position={[0, 0.55, 0]} receiveShadow>
          <boxGeometry args={[8.4, 0.06, 1.4]} /><meshStandardMaterial color="#6e5840" roughness={0.9} />
        </mesh>
        {([-0.35, 0, 0.35] as const).map((z, i) => (
          <mesh key={i} position={[0, 0.95 + i * 0.28, z]} castShadow>
            <cylinderGeometry args={[0.045, 0.045, 8.2, 8]} />
            <meshStandardMaterial color={WOOD} roughness={0.85} />
          </mesh>
        ))}
        {([-4, 4] as const).map(x => (
          <mesh key={x} position={[x, 0.85, 0]}>
            <boxGeometry args={[0.1, 1.0, 1.2]} /><meshStandardMaterial color={WOOD} />
          </mesh>
        ))}
      </group>

      {/* Nest-box bank along the south wall — roll-away style openings */}
      {([-3.2, -1.05, 1.05, 3.2] as const).map((x, i) => (
        <group key={x} position={[x, 0.55, 2.55]}>
          <mesh castShadow>
            <boxGeometry args={[1.7, 0.95, 0.9]} /><meshStandardMaterial color={WOOD} roughness={0.88} />
          </mesh>
          <mesh position={[0, 0.5, 0.02]}>
            <boxGeometry args={[1.75, 0.08, 0.95]} /><meshStandardMaterial color={WOOD_LIGHT} />
          </mesh>
          {([-0.4, 0.4] as const).map(ox => (
            <mesh key={ox} position={[ox, 0.05, 0.42]}>
              <boxGeometry args={[0.55, 0.45, 0.06]} /><meshStandardMaterial color="#5a4030" />
            </mesh>
          ))}
          <mesh position={[0, 0.12, 0.15]}>
            <boxGeometry args={[1.4, 0.08, 0.5]} /><meshStandardMaterial color="#d8cfc0" roughness={1} />
          </mesh>
          {i % 2 === 0 && (
            <mesh position={[-0.25, 0.22, 0.2]}>
              <sphereGeometry args={[0.04, 6, 5]} /><meshStandardMaterial color="#f0e8d4" roughness={0.7} />
            </mesh>
          )}
        </group>
      ))}

      {/* Hanging tube feeders */}
      {([-3.2, -1.05, 1.05, 3.2] as const).map(x => (
        <group key={`f${x}`} position={[x, 0, 0.35]}>
          <mesh position={[0, 2.2, 0]}>
            <cylinderGeometry args={[0.015, 0.015, 1.2, 6]} /><meshStandardMaterial color={STEEL} metalness={0.3} />
          </mesh>
          <mesh position={[0, 1.45, 0]} castShadow>
            <cylinderGeometry args={[0.22, 0.28, 0.55, 12]} /><meshStandardMaterial color={FEED} roughness={0.75} />
          </mesh>
          <mesh position={[0, 1.1, 0]}>
            <cylinderGeometry args={[0.4, 0.4, 0.1, 12]} /><meshStandardMaterial color="#a77f46" />
          </mesh>
        </group>
      ))}

      {/* Nipple drinker line along the north aisle */}
      <mesh position={[0, 0.85, -2.85]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.025, 0.025, 8.0, 8]} />
        <meshStandardMaterial color="#5d8990" metalness={0.25} />
      </mesh>
      {Array.from({ length: 9 }, (_, i) => (
        <mesh key={i} position={[-3.6 + i * 0.9, 0.7, -2.85]}>
          <cylinderGeometry args={[0.02, 0.02, 0.28, 6]} /><meshStandardMaterial color="#779a9b" metalness={0.2} />
        </mesh>
      ))}

      {/* Feed-bag store + tools by the west wall (not blocking the south door) */}
      <group position={[-4.2, 0, 1.2]}>
        {[0, 1, 2].map(i => (
          <mesh key={i} position={[0, 0.35 + i * 0.42, i * 0.05]} castShadow rotation={[0, 0.15 * i, 0]}>
            <boxGeometry args={[0.45, 0.55, 0.3]} /><meshStandardMaterial color={i % 2 ? '#8a7a50' : '#a89060'} roughness={0.9} />
          </mesh>
        ))}
        <mesh position={[0.7, 0.55, 0.3]} castShadow>
          <boxGeometry args={[0.08, 1.0, 0.08]} /><meshStandardMaterial color={WOOD} />
        </mesh>
        <mesh position={[0.7, 0.15, 0.55]} rotation={[0.4, 0, 0]}>
          <boxGeometry args={[0.35, 0.06, 0.2]} /><meshStandardMaterial color={STEEL} metalness={0.3} />
        </mesh>
      </group>

      {/* Egg collection baskets near nests */}
      <mesh position={[4.2, 0.28, 1.6]} castShadow>
        <cylinderGeometry args={[0.22, 0.18, 0.35, 10]} /><meshStandardMaterial color="#c4a574" roughness={0.85} />
      </mesh>
      <mesh position={[4.2, 0.42, 1.6]}>
        <sphereGeometry args={[0.05, 6, 5]} /><meshStandardMaterial color="#f0e8d4" />
      </mesh>

      {/* Brooder / chick corner — heat lamp cue */}
      <group position={[4.0, 0, -2.4]}>
        <mesh position={[0, 0.08, 0]} receiveShadow>
          <boxGeometry args={[1.6, 0.1, 1.4]} /><meshStandardMaterial color="#9a8860" roughness={1} />
        </mesh>
        <mesh position={[0, 1.35, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.8, 6]} /><meshStandardMaterial color={STEEL} />
        </mesh>
        <mesh position={[0, 0.95, 0]}>
          <cylinderGeometry args={[0.28, 0.32, 0.12, 12]} />
          <meshStandardMaterial color="#c45a2a" emissive="#a04020" emissiveIntensity={0.35} />
        </mesh>
      </group>

      {/* A few birds inside on litter / near roosts */}
      {[
        [-2.2, 0.14, 0.8], [0.5, 0.14, 1.1], [2.8, 0.14, 0.4],
        [-1.5, 0.14, -0.6], [1.8, 0.14, -0.9], [-3.5, 0.14, 0.2],
        [0, 0.14, 1.8], [3.5, 0.14, 1.5],
      ].map(([x, y, z], i) => (
        <IndianHen key={i} position={[x, y, z]} rotation={(i % 5) * 0.4} variant={i + 3} />
      ))}
    </group>
  )
}
