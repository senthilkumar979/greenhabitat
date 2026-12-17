import { SCENE } from '../../constants/sceneMaterials'
import { TubeLight, WallSocket } from './BuildingElectrics'
import { DripHeader, GrowBed, HangingMushroomBags } from './GreenhouseCrops'
import { Label } from './ScenePrimitives'

const FRAME = SCENE.steel

function Glass({ args, position, rotation }: {
  args: [number, number, number]
  position: [number, number, number]
  rotation?: [number, number, number]
}) {
  return (
    <mesh position={position} rotation={rotation} castShadow>
      <boxGeometry args={args} />
      <meshStandardMaterial
        color="#b8d4c8"
        transparent
        opacity={0.22}
        roughness={0.18}
        metalness={0.08}
        depthWrite={false}
      />
    </mesh>
  )
}

/**
 * Walkable hollow greenhouse — door on +Z, raised beds, drip irrigation.
 */
export function Greenhouse({ position }: { position: [number, number, number] }) {
  const width = 10
  const depth = 6
  const h = 2.35
  const rise = 1.35
  const doorW = 1.35
  const slope = Math.hypot(width / 2, rise)
  const angle = Math.atan2(rise, width / 2)
  const front = depth / 2

  return (
    <group position={position}>
      <mesh position={[0, 0.05, 0]} receiveShadow>
        <boxGeometry args={[width + 0.3, 0.1, depth + 0.3]} />
        <meshStandardMaterial color="#8a9a7e" roughness={1} />
      </mesh>
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <boxGeometry args={[width - 0.3, 0.06, depth - 0.3]} />
        <meshStandardMaterial color="#7a8a6e" roughness={1} />
      </mesh>

      {([-1, 1] as const).map(s => (
        <group key={s}>
          <mesh position={[s * (width / 2 - 0.06), h / 2, 0]} castShadow>
            <boxGeometry args={[0.12, h, depth]} /><meshStandardMaterial color={FRAME} roughness={0.65} />
          </mesh>
          <Glass args={[0.04, h - 0.3, depth - 0.4]} position={[s * (width / 2 - 0.14), h / 2, 0]} />
        </group>
      ))}
      <mesh position={[0, h / 2, -front + 0.06]} castShadow>
        <boxGeometry args={[width, h, 0.12]} /><meshStandardMaterial color={FRAME} roughness={0.65} />
      </mesh>
      <Glass args={[width - 0.4, h - 0.3, 0.04]} position={[0, h / 2, -front + 0.14]} />

      {([-1, 1] as const).map(s => (
        <mesh key={s} position={[s * (doorW / 2 + (width - doorW) / 4), h / 2, front - 0.06]} castShadow>
          <boxGeometry args={[(width - doorW) / 2, h, 0.12]} /><meshStandardMaterial color={FRAME} roughness={0.65} />
        </mesh>
      ))}
      <mesh position={[0, h - 0.18, front - 0.06]}>
        <boxGeometry args={[doorW + 0.2, 0.36, 0.14]} /><meshStandardMaterial color={FRAME} roughness={0.65} />
      </mesh>
      <group position={[doorW / 2 - 0.05, 0, front - 0.06]} rotation={[0, -0.95, 0]}>
        <mesh position={[0.55, 1.05, 0]} castShadow>
          <boxGeometry args={[1.1, 2.1, 0.06]} /><meshStandardMaterial color="#55705f" roughness={0.7} />
        </mesh>
        <mesh position={[0.95, 1.05, 0.04]}>
          <boxGeometry args={[0.04, 0.14, 0.04]} /><meshStandardMaterial color="#c6a85e" metalness={0.4} />
        </mesh>
      </group>
      <mesh position={[0, 0.06, front + 0.7]} receiveShadow>
        <boxGeometry args={[2.4, 0.1, 1.2]} /><meshStandardMaterial color="#a9ad9a" roughness={1} />
      </mesh>

      <mesh position={[-width / 4, h + rise / 2, 0]} rotation={[0, 0, angle]}>
        <boxGeometry args={[slope, 0.1, depth + 0.15]} /><meshStandardMaterial color={FRAME} roughness={0.6} />
      </mesh>
      <mesh position={[width / 4, h + rise / 2, 0]} rotation={[0, 0, -angle]}>
        <boxGeometry args={[slope, 0.1, depth + 0.15]} /><meshStandardMaterial color={FRAME} roughness={0.6} />
      </mesh>
      <Glass args={[slope - 0.15, 0.04, depth - 0.2]} position={[-width / 4, h + rise / 2 + 0.06, 0]} rotation={[0, 0, angle]} />
      <Glass args={[slope - 0.15, 0.04, depth - 0.2]} position={[width / 4, h + rise / 2 + 0.06, 0]} rotation={[0, 0, -angle]} />
      <mesh position={[0, h + rise + 0.08, 0]}>
        <boxGeometry args={[0.16, 0.14, depth + 0.25]} /><meshStandardMaterial color={FRAME} />
      </mesh>

      <DripHeader width={width} frontZ={front} />
      <GrowBed x={-3.2} depth={depth} kind="tomato" />
      <GrowBed x={-1.05} depth={depth} kind="leafy" />
      <GrowBed x={1.05} depth={depth} kind="chili" />
      <GrowBed x={3.2} depth={depth} kind="tomato" />
      <HangingMushroomBags height={h - 0.15} />

      {([-1.4, 0.2, 1.6] as const).map((z, i) => (
        <TubeLight key={i} position={[0, h - 0.2, z]} length={2.2} />
      ))}
      <WallSocket position={[-(width / 2 - 0.18), 0.9, 0.8]} rotationY={Math.PI / 2} />
      <WallSocket position={[width / 2 - 0.18, 0.9, -1]} rotationY={-Math.PI / 2} />

      <group position={[0, 3.2, 0]}>
        <Label>GREENHOUSE · CROPS + MUSHROOM BAGS</Label>
      </group>
    </group>
  )
}
