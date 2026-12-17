import {
  AirConditioner,
  CeilingFan,
  TubeLight,
  WallSocket,
} from "./BuildingElectrics";

const WOOD = "#8a7355";
const WOOD_DARK = "#6e5840";
const CUSHION = "#6a7a68";
const CUSHION_ALT = "#8a7060";
const STEEL = "#7a8580";
const WHITE = "#e8e4d8";
const TILE = "#d5cfc0";
const DOOR = "#806b50";

export function Carpet({
  width,
  depth,
  color = "#8b5a4a",
}: {
  width: number;
  depth: number;
  color?: string;
}) {
  return (
    <mesh position={[0, 0.02, 0]} receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[width, depth]} />
      <meshStandardMaterial color={color} roughness={0.95} />
    </mesh>
  );
}

export function Sofa() {
  return (
    <group>
      <mesh position={[0, 0.28, 0]} castShadow>
        <boxGeometry args={[2.4, 0.28, 0.85]} />
        <meshStandardMaterial color={CUSHION} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.62, -0.32]} castShadow>
        <boxGeometry args={[2.4, 0.55, 0.22]} />
        <meshStandardMaterial color={CUSHION_ALT} roughness={0.88} />
      </mesh>
      {([-1, 1] as const).map((s) => (
        <mesh key={s} position={[s * 1.1, 0.48, 0.05]} castShadow>
          <boxGeometry args={[0.22, 0.4, 0.8]} />
          <meshStandardMaterial color={CUSHION} roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
}

/** Wall-mounted TV with console table below — faces +Z locally. */
export function WallMountTv() {
  return (
    <group>
      <mesh position={[0, 0.32, 0.05]} castShadow>
        <boxGeometry args={[1.5, 0.55, 0.4]} />
        <meshStandardMaterial color={WOOD} roughness={0.85} />
      </mesh>
      <mesh position={[0, 1.45, 0.08]} castShadow>
        <boxGeometry args={[1.4, 0.82, 0.07]} />
        <meshStandardMaterial
          color="#1a1c1e"
          metalness={0.4}
          roughness={0.35}
        />
      </mesh>
      <mesh position={[0, 1.45, 0.12]}>
        <boxGeometry args={[1.26, 0.7, 0.02]} />
        <meshStandardMaterial
          color="#243040"
          emissive="#1a2838"
          emissiveIntensity={0.3}
        />
      </mesh>
      <mesh position={[0, 1.0, 0.02]}>
        <boxGeometry args={[0.35, 0.08, 0.06]} />
        <meshStandardMaterial color="#4a4a48" metalness={0.3} />
      </mesh>
    </group>
  );
}

export function CoffeeTable() {
  return (
    <group>
      <mesh position={[0, 0.38, 0]} castShadow>
        <boxGeometry args={[0.9, 0.06, 0.5]} />
        <meshStandardMaterial color={WOOD_DARK} roughness={0.8} />
      </mesh>
      {([-1, 1] as const).flatMap((sx) =>
        ([-1, 1] as const).map((sz) => (
          <mesh key={`${sx}${sz}`} position={[sx * 0.35, 0.18, sz * 0.18]}>
            <boxGeometry args={[0.05, 0.36, 0.05]} />
            <meshStandardMaterial color={WOOD} />
          </mesh>
        )),
      )}
    </group>
  );
}

/** Indian kitchen — counters, wall racks/shelves, fridge, mixer grinder. */
export function KitchenSet() {
  return (
    <group>
      <mesh position={[0, 0.42, 0]} castShadow>
        <boxGeometry args={[3.4, 0.84, 0.62]} />
        <meshStandardMaterial color={WHITE} roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.86, 0]} castShadow>
        <boxGeometry args={[3.5, 0.06, 0.68]} />
        <meshStandardMaterial color="#c8c4b8" roughness={0.55} />
      </mesh>
      {/* Open wall shelves / racks */}
      {[1.35, 1.7, 2.05].map((y: number) => (
        <mesh key={y} position={[-0.9, y, -0.05]} castShadow>
          <boxGeometry args={[1.5, 0.05, 0.32]} />
          <meshStandardMaterial color={WOOD} roughness={0.85} />
        </mesh>
      ))}
      {[-1.4, -0.9, -0.4].map((x, i) => (
        <mesh key={x} position={[x, 1.7, -0.05]}>
          <boxGeometry args={[0.18, 0.22, 0.18]} />
          <meshStandardMaterial
            color={["#c45a4a", "#5a7a6a", "#c4a050"][i]}
            roughness={0.8}
          />
        </mesh>
      ))}
      {/* Hanging rail + utensils */}
      <mesh position={[0.85, 1.85, 0.05]}>
        <boxGeometry args={[1.1, 0.04, 0.04]} />
        <meshStandardMaterial color={STEEL} metalness={0.45} />
      </mesh>
      {[-0.3, 0, 0.3].map((x) => (
        <mesh key={x} position={[0.85 + x, 1.65, 0.08]}>
          <boxGeometry args={[0.04, 0.35, 0.04]} />
          <meshStandardMaterial color={STEEL} metalness={0.5} />
        </mesh>
      ))}
      <mesh position={[0.2, 0.9, 0.05]}>
        <boxGeometry args={[0.5, 0.08, 0.38]} />
        <meshStandardMaterial
          color="#a8b0b8"
          metalness={0.45}
          roughness={0.35}
        />
      </mesh>
      <mesh position={[-0.85, 0.9, 0.05]}>
        <boxGeometry args={[0.55, 0.05, 0.4]} />
        <meshStandardMaterial color="#2a2c2e" metalness={0.3} />
      </mesh>
      {/* Mixer grinder */}
      <group position={[1.15, 0.92, 0.08]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.12, 0.14, 0.18, 10]} />
          <meshStandardMaterial color="#e8e4d0" roughness={0.55} />
        </mesh>
        <mesh position={[0, 0.22, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.28, 10]} />
          <meshStandardMaterial
            color="#d0d4d8"
            metalness={0.25}
            roughness={0.4}
          />
        </mesh>
        <mesh position={[0, 0.38, 0]}>
          <cylinderGeometry args={[0.11, 0.11, 0.05, 10]} />
          <meshStandardMaterial color="#4a4a48" metalness={0.35} />
        </mesh>
      </group>
      {/* Refrigerator */}
      <mesh position={[1.85, 0.95, 0.05]} castShadow>
        <boxGeometry args={[0.72, 1.9, 0.68]} />
        <meshStandardMaterial
          color="#d8dce0"
          metalness={0.15}
          roughness={0.45}
        />
      </mesh>
      <mesh position={[2.12, 1.05, 0.4]}>
        <boxGeometry args={[0.04, 0.4, 0.04]} />
        <meshStandardMaterial color={STEEL} metalness={0.5} />
      </mesh>
    </group>
  );
}

export function Bed() {
  return (
    <group>
      <mesh position={[0, 0.28, 0]} castShadow>
        <boxGeometry args={[1.9, 0.35, 1.7]} />
        <meshStandardMaterial color={WOOD_DARK} roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.52, 0]} castShadow>
        <boxGeometry args={[1.85, 0.2, 1.65]} />
        <meshStandardMaterial color="#d8cfc0" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.95, -0.75]} castShadow>
        <boxGeometry args={[1.9, 0.65, 0.12]} />
        <meshStandardMaterial color={WOOD} roughness={0.85} />
      </mesh>
    </group>
  );
}

export function Wardrobe() {
  return (
    <mesh position={[0, 1.1, 0]} castShadow>
      <boxGeometry args={[1.25, 2.2, 0.5]} />
      <meshStandardMaterial color={WOOD} roughness={0.85} />
    </mesh>
  );
}

export function BathroomSet() {
  return (
    <group>
      <mesh position={[0, 0.01, 0]} receiveShadow>
        <boxGeometry args={[2.2, 0.04, 2.0]} />
        <meshStandardMaterial color={TILE} roughness={0.7} />
      </mesh>
      <mesh position={[-0.6, 0.35, -0.4]} castShadow>
        <boxGeometry args={[0.38, 0.4, 0.5]} />
        <meshStandardMaterial color={WHITE} roughness={0.55} />
      </mesh>
      <mesh position={[0.55, 0.85, -0.55]} castShadow>
        <boxGeometry args={[0.65, 0.12, 0.42]} />
        <meshStandardMaterial color={WHITE} roughness={0.5} />
      </mesh>
      <mesh position={[0.55, 0.06, 0.45]} receiveShadow>
        <boxGeometry args={[0.85, 0.08, 0.85]} />
        <meshStandardMaterial color="#c5c8cc" roughness={0.6} />
      </mesh>
      <TubeLight position={[0, 2.5, 0.7]} length={0.85} rotationY={Math.PI} />
    </group>
  );
}

/** Open door leaf in a doorway — hinged at local x=0. */
export function InteriorDoor({ open = true }: { open?: boolean }) {
  return (
    <group rotation={[0, open ? Math.PI / 2 : 0, 0]}>
      <mesh position={[0.42, 1.05, 0]} castShadow>
        <boxGeometry args={[0.84, 2.1, 0.06]} />
        <meshStandardMaterial color={DOOR} roughness={0.78} />
      </mesh>
      <mesh position={[0.7, 1.05, 0.05]}>
        <boxGeometry args={[0.04, 0.14, 0.05]} />
        <meshStandardMaterial color="#c6a85e" metalness={0.45} />
      </mesh>
    </group>
  );
}

/**
 * Electrics flush on room walls. Group origin = room centre; width/depth = inner clear span.
 * Sockets sit on walls at switchboard height (~0.9 m), face into the room.
 */
export function RoomKit({
  width,
  depth,
  height = 2.9,
  ac = false,
}: {
  width: number;
  depth: number;
  height?: number;
  ac?: boolean;
}) {
  const wall = 0.06;
  const xL = -(width / 2) + wall;
  const xR = width / 2 - wall;
  const zB = -(depth / 2) + wall;
  const zF = depth / 2 - wall;
  const tubeLen = Math.min(1.35, depth * 0.42);
  const lightY = height - 0.28;
  const sockY = 0.9;
  return (
    <group>
      <TubeLight
        position={[xL, lightY, 0]}
        length={tubeLen}
        rotationY={Math.PI / 2}
      />
      <TubeLight
        position={[xR, lightY, 0]}
        length={tubeLen}
        rotationY={-Math.PI / 2}
      />
      <CeilingFan position={[0, height - 0.22, 0]} />
      {/* Left / right / back walls — plate normal into room */}
      <WallSocket position={[xL, sockY, depth * 0.2]} rotationY={Math.PI / 2} />
      <WallSocket
        position={[xR, sockY, -depth * 0.15]}
        rotationY={-Math.PI / 2}
      />
      <WallSocket position={[width * 0.18, sockY, zB]} rotationY={0} />
      <WallSocket position={[-width * 0.25, sockY, zF]} rotationY={Math.PI} />
      {ac && (
        <AirConditioner
          position={[0, height - 0.48, zB + 0.08]}
          width={Math.min(0.9, width * 0.26)}
        />
      )}
    </group>
  );
}
