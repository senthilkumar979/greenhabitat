import { TubeLight, WallSocket } from './BuildingElectrics'

const WOOD = '#8a7355'
const STEEL = '#7a8580'
const HANDLE = '#6e5840'

/** Farm utility store — tools, hardware, hose, fencing, workbench (aisle to +Z door clear). */
export function FarmUtilityStoreInterior() {
  return (
    <group>
      {/* Side shelving with parts / hardware boxes */}
      <group position={[-1.55, 0, -0.15]}>
        {([-1, 1] as const).map(s => (
          <mesh key={s} position={[s * 0.55, 1.0, 0]} castShadow>
            <boxGeometry args={[0.06, 2.0, 2.4]} /><meshStandardMaterial color={STEEL} metalness={0.2} />
          </mesh>
        ))}
        {[0.35, 0.9, 1.45, 1.95].map(y => (
          <mesh key={y} position={[0, y, 0]} receiveShadow>
            <boxGeometry args={[1.1, 0.05, 2.3]} /><meshStandardMaterial color={WOOD} roughness={0.9} />
          </mesh>
        ))}
        {Array.from({ length: 8 }, (_, i) => (
          <mesh key={i} position={[-0.3 + (i % 2) * 0.5, 0.5 + Math.floor(i / 2) * 0.55, -0.7 + (i % 3) * 0.5]} castShadow>
            <boxGeometry args={[0.32, 0.22, 0.28]} />
            <meshStandardMaterial color={i % 2 ? '#b8a070' : '#8a9a88'} roughness={0.85} />
          </mesh>
        ))}
      </group>

      {/* Tool wall — rake, shovel, fork, hoe */}
      <group position={[1.7, 0, -0.4]}>
        <mesh position={[0, 1.4, -0.85]}>
          <boxGeometry args={[0.8, 0.06, 0.06]} /><meshStandardMaterial color={STEEL} />
        </mesh>
        {([-0.25, 0, 0.25] as const).map((x, i) => (
          <group key={x} position={[x, 0, -0.7]} rotation={[0.15, 0, 0]}>
            <mesh position={[0, 1.0, 0]} castShadow>
              <cylinderGeometry args={[0.025, 0.03, 1.6, 6]} /><meshStandardMaterial color={HANDLE} />
            </mesh>
            <mesh position={[0, 0.15, 0.05]} rotation={[i === 1 ? 0.9 : 0.2, 0, 0]} castShadow>
              <boxGeometry args={[i === 0 ? 0.35 : 0.22, 0.04, i === 2 ? 0.28 : 0.18]} />
              <meshStandardMaterial color={STEEL} metalness={0.4} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Workbench along back wall */}
      <mesh position={[0.4, 0.78, -1.4]} castShadow>
        <boxGeometry args={[2.2, 0.1, 0.65]} /><meshStandardMaterial color={WOOD} roughness={0.85} />
      </mesh>
      {([-0.9, 0.9] as const).map(x => (
        <mesh key={x} position={[0.4 + x, 0.38, -1.4]}>
          <boxGeometry args={[0.1, 0.76, 0.55]} /><meshStandardMaterial color={STEEL} />
        </mesh>
      ))}
      <mesh position={[0.9, 0.9, -1.35]} castShadow>
        <boxGeometry args={[0.35, 0.12, 0.25]} /><meshStandardMaterial color="#5a5a58" metalness={0.35} />
      </mesh>
      <mesh position={[0.1, 0.88, -1.3]}>
        <cylinderGeometry args={[0.06, 0.08, 0.14, 8]} /><meshStandardMaterial color="#c45a2a" />
      </mesh>

      {/* Hose coil + rope reel */}
      <mesh position={[1.5, 0.45, 0.5]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[0.28, 0.06, 8, 16]} /><meshStandardMaterial color="#4a6a48" roughness={0.8} />
      </mesh>
      <mesh position={[1.5, 0.45, 0.95]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[0.22, 0.05, 8, 14]} /><meshStandardMaterial color="#8a7355" />
      </mesh>

      {/* Fence-wire rolls + posts */}
      {([-0.2, 0.25] as const).map((x, i) => (
        <mesh key={x} position={[x, 0.35, 0.7]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.22, 0.22, 0.35, 12]} />
          <meshStandardMaterial color={i ? '#8a9088' : '#6a7570'} metalness={0.3} />
        </mesh>
      ))}
      {([-0.5, -0.25, 0, 0.25] as const).map(x => (
        <mesh key={`p${x}`} position={[x - 0.6, 0.7, 1.0]} castShadow>
          <cylinderGeometry args={[0.04, 0.05, 1.3, 6]} /><meshStandardMaterial color={WOOD} />
        </mesh>
      ))}

      {/* Buckets + Jerry cans (fuel / oil) — clear of door */}
      <mesh position={[-0.6, 0.28, 1.0]} castShadow>
        <cylinderGeometry args={[0.16, 0.14, 0.4, 10]} /><meshStandardMaterial color="#c45a2a" roughness={0.7} />
      </mesh>
      <mesh position={[-0.2, 0.32, 1.15]} castShadow>
        <boxGeometry args={[0.28, 0.45, 0.2]} /><meshStandardMaterial color="#c4a050" roughness={0.75} />
      </mesh>
      <mesh position={[0.15, 0.32, 1.1]} castShadow>
        <boxGeometry args={[0.28, 0.45, 0.2]} /><meshStandardMaterial color="#5a7a6a" roughness={0.75} />
      </mesh>

      <TubeLight position={[0, 2.2, 0]} length={1.8} />
      <WallSocket position={[-2.05, 0.9, 0.4]} rotationY={Math.PI / 2} />
    </group>
  )
}
