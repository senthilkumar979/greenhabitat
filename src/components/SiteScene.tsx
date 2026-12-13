import { Html, OrbitControls, PerspectiveCamera } from "@react-three/drei";
import type { ThreeEvent } from "@react-three/fiber";
import { Canvas } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";
import type { ZoneId } from "../data";

type Props = {
  selected: ZoneId;
  onSelect: (id: ZoneId) => void;
  view: "drone" | "top" | "walk";
};

function Tree({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.05, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.2, 2.1, 7]} />
        <meshStandardMaterial color="#76533a" />
      </mesh>
      <mesh position={[0, 2.45, 0]} castShadow>
        <sphereGeometry args={[1.15, 10, 8]} />
        <meshStandardMaterial color="#39784a" roughness={1} />
      </mesh>
      <mesh position={[0.55, 2.25, 0.18]} castShadow>
        <sphereGeometry args={[0.7, 9, 7]} />
        <meshStandardMaterial color="#4b8c55" roughness={1} />
      </mesh>
    </group>
  );
}
function Label({
  children,
  active = false,
}: {
  children: string;
  active?: boolean;
}) {
  return (
    <Html
      center
      distanceFactor={27}
      style={{ pointerEvents: "none", whiteSpace: "nowrap" }}
    >
      <div className={`scene-label ${active ? "scene-label-active" : ""}`}>
        {children}
      </div>
    </Html>
  );
}
function Selectable({
  id,
  onSelect,
  children,
}: {
  id: ZoneId;
  onSelect: (id: ZoneId) => void;
  children: ReactNode;
}) {
  return (
    <group
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        onSelect(id);
      }}
    >
      {children}
    </group>
  );
}
function Campus({
  active,
  onSelect,
}: {
  active: boolean;
  onSelect: () => void;
}) {
  const wallMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#e4dfd0", roughness: 0.72 }),
    [],
  );
  return (
    <group
      position={[-13, 0, -20.5]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      <mesh position={[0, 0.18, 0]} receiveShadow>
        <cylinderGeometry args={[19.2, 19.2, 0.36, 72]} />
        <meshStandardMaterial color="#b9ae98" />
      </mesh>
      <mesh position={[0, 0.42, 0]}>
        <cylinderGeometry args={[18, 18, 0.48, 72, 1, true]} />
        <primitive object={wallMat} attach="material" />
      </mesh>
      <mesh position={[0, 1.15, 0]}>
        <cylinderGeometry args={[18, 18, 1.6, 72, 1, true]} />
        <meshStandardMaterial
          color="#d9d3c4"
          roughness={0.75}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, 1.98, 0]}>
        <cylinderGeometry args={[18.5, 18.5, 0.18, 72, 1, true]} />
        <meshStandardMaterial color="#c5bda9" />
      </mesh>
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[9.1, 9.1, 0.22, 48]} />
        <meshStandardMaterial color="#7c9d75" />
      </mesh>
      <mesh position={[0, 0.28, 0]}>
        <cylinderGeometry args={[4.2, 4.2, 0.14, 40]} />
        <meshStandardMaterial color="#6e9a9c" />
      </mesh>
      {Array.from({ length: 18 }, (_, i) => {
        const a = (i / 18) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * 13.2, 1.3, Math.sin(a) * 13.2]}
            rotation={[0, -a, 0]}
            castShadow
          >
            <boxGeometry args={[5.2, 1.7, 5.1]} />
            <meshStandardMaterial
              color={i % 3 === 0 ? "#b9c9b6" : "#c8c2b2"}
              roughness={0.8}
            />
          </mesh>
        );
      })}
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * 13.2, 2.25, Math.sin(a) * 13.2]}
            rotation={[0, -a, 0]}
          >
            <boxGeometry args={[5.35, 0.18, 5.25]} />
            <meshStandardMaterial color="#657a70" />
          </mesh>
        );
      })}
      <mesh position={[0, 0.65, 0]}>
        <torusGeometry args={[18.4, 0.16, 8, 90]} />
        <meshStandardMaterial color="#718b7b" />
      </mesh>
      <Label active={active}>ODC + MENTORBRIDGE</Label>
    </group>
  );
}
function Pond({ active, onSelect }: { active: boolean; onSelect: () => void }) {
  return (
    <group
      position={[-32, 0, 29]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      <mesh position={[0, 0.05, 0]} receiveShadow>
        <boxGeometry args={[32, 0.4, 62]} />
        <meshStandardMaterial color="#9b8a69" />
      </mesh>
      <mesh position={[0, 0.29, 0]}>
        <boxGeometry args={[30, 0.16, 60]} />
        <meshStandardMaterial
          color="#3d8d9a"
          metalness={0.15}
          roughness={0.22}
        />
      </mesh>
      <mesh position={[0, 0.39, 0]}>
        <boxGeometry args={[29.5, 0.04, 59.5]} />
        <meshStandardMaterial color="#65b1b2" transparent opacity={0.45} />
      </mesh>
      {Array.from({ length: 8 }, (_, i) => (
        <mesh
          key={i}
          position={[-12 + (i % 4) * 8, 0.45, -20 + Math.floor(i / 4) * 34]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <circleGeometry args={[1.15, 20]} />
          <meshStandardMaterial color="#4e8265" />
        </mesh>
      ))}
      <Label active={active}>AQUACULTURE · 1,800 m²</Label>
    </group>
  );
}
function Barn({
  position,
  color = "#b5a58b",
  width = 12,
  depth = 8,
}: {
  position: [number, number, number];
  color?: string;
  width?: number;
  depth?: number;
}) {
  return (
    <group position={position}>
      <mesh position={[0, 1.7, 0]} castShadow>
        <boxGeometry args={[width, 3.4, depth]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0, 3.75, 0]} rotation={[0, 0, 0]} castShadow>
        <coneGeometry
          args={[Math.sqrt(width * width + depth * depth) / 1.8, 1.5, 4]}
        />
        <meshStandardMaterial color="#536b5b" />
      </mesh>
      <mesh position={[0, 1.35, depth / 2 + 0.03]}>
        <boxGeometry args={[width * 0.48, 2.6, 0.08]} />
        <meshStandardMaterial color="#4b5c51" />
      </mesh>
    </group>
  );
}
function Site({
  selected,
  onSelect,
}: {
  selected: ZoneId;
  onSelect: (id: ZoneId) => void;
}) {
  const trees = useMemo(
    () =>
      Array.from({ length: 48 }, (_, i) => {
        const a = i * 2.399;
        const r = 42 + (i % 5) * 2;
        return [Math.cos(a) * r, 0, Math.sin(a) * r] as [
          number,
          number,
          number,
        ];
      }),
    [],
  );
  const paddocks = [
    [-8, 0, 15],
    [2, 0, 15],
    [-8, 0, 35],
    [2, 0, 35],
  ] as [number, number, number][];
  return (
    <>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.22, 0]}
        receiveShadow
      >
        <planeGeometry args={[110.2, 110.2]} />
        <meshStandardMaterial color="#78936b" roughness={1} />
      </mesh>
      <mesh position={[0, -0.12, 0]}>
        <boxGeometry args={[110.2, 0.25, 110.2]} />
        <meshStandardMaterial color="#b3a17d" />
      </mesh>
      <mesh position={[0, 0.02, 0]}>
        <boxGeometry args={[106.2, 0.12, 106.2]} />
        <meshStandardMaterial color="#8fa27a" />
      </mesh>
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[1, 0.08, 106.2]} />
        <meshStandardMaterial color="#c1b89f" />
      </mesh>
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[106.2, 0.08, 1]} />
        <meshStandardMaterial color="#c1b89f" />
      </mesh>
      {trees.map((p, i) => (
        <Tree key={i} position={p} scale={0.65 + (i % 4) * 0.12} />
      ))}
      <Selectable id="campus" onSelect={onSelect}>
        <Campus
          active={selected === "campus"}
          onSelect={() => onSelect("campus")}
        />
      </Selectable>
      <Selectable id="pond" onSelect={onSelect}>
        <Pond active={selected === "pond"} onSelect={() => onSelect("pond")} />
      </Selectable>
      <Selectable id="villa" onSelect={onSelect}>
        <group position={[35, 0, -35]}>
          <mesh position={[0, 0.18, 0]}>
            <boxGeometry args={[22, 0.35, 18]} />
            <meshStandardMaterial color="#b6a58c" />
          </mesh>
          <Barn position={[0, 0, 0]} color="#e0d8c8" width={13} depth={11} />
          <mesh position={[0, 3.1, 0]}>
            <boxGeometry args={[14, 0.2, 12]} />
            <meshStandardMaterial color="#5f786c" />
          </mesh>
          <Label active={selected === "villa"}>PRIVATE FAMILY VILLA</Label>
        </group>
      </Selectable>
      <Selectable id="poultry" onSelect={onSelect}>
        <group>
          <Barn position={[-19, 1.8, 25]} color="#c8b99a" width={10} depth={7} />
          {[-23, -15].flatMap((x) => [21.5, 28.5].map((z) => (
            <mesh key={String(x) + "-" + String(z)} position={[x, 0.9, z]}>
              <cylinderGeometry args={[0.16, 0.2, 1.8, 8]} />
              <meshStandardMaterial color="#6e7567" />
            </mesh>
          )))}
          <mesh position={[-10, 1.0, 25]} rotation={[0, 0, -0.13]}>
            <boxGeometry args={[16.5, 0.18, 2.2]} />
            <meshStandardMaterial color="#a18c6b" />
          </mesh>
          <mesh position={[-3, 0.18, 25]}>
            <boxGeometry args={[1.2, 0.22, 24]} />
            <meshStandardMaterial color="#c2b79c" />
          </mesh>
          {paddocks.map((p, i) => (
            <mesh key={i} position={p}>
              <boxGeometry args={[8, 0.16, 10]} />
              <meshStandardMaterial color={i % 2 ? "#9db17d" : "#b4bd86"} />
            </mesh>
          ))}
          {paddocks.map((p, i) => (
            <mesh key={`f${i}`} position={[p[0], 0.85, p[2]]}>
              <boxGeometry args={[8, 1.5, 10]} />
              <meshStandardMaterial
                color="#e1e2d0"
                wireframe
                transparent
                opacity={0.25}
              />
            </mesh>
          ))}
          <mesh position={[-5, 4.6, 25]}>
            <boxGeometry args={[11, 0.16, 8]} />
            <meshStandardMaterial color="#5d7065" />
          </mesh>
          <Label active={selected === "poultry"}>
            ELEVATED POULTRY + ROTATION PADDOCKS
          </Label>
        </group>
      </Selectable>
      <Selectable id="livestock" onSelect={onSelect}>
        <group position={[35, 0, 20]}>
          <Barn position={[-6, 0, 0]} width={13} depth={10} />
          <Barn position={[8, 0, 3]} width={10} depth={8} color="#c4b391" />
          {Array.from({ length: 8 }, (_, i) => (
            <mesh
              key={i}
              position={[-12 + (i % 4) * 8, 0.35, 12 + Math.floor(i / 4) * 6]}
            >
              <boxGeometry args={[6, 0.2, 4]} />
              <meshStandardMaterial color="#9eae7a" />
            </mesh>
          ))}
          <Label active={selected === "livestock"}>DAIRY + GOAT HABITAT</Label>
        </group>
      </Selectable>
      <Selectable id="cultivation" onSelect={onSelect}>
        <group position={[29, 0, -10]}>
          {Array.from({ length: 7 }, (_, i) => (
            <mesh key={i} position={[0, 0.1, (i - 3) * 4]}>
              <boxGeometry args={[25, 0.15, 2.1]} />
              <meshStandardMaterial color={i % 2 ? "#789b5c" : "#a7ad6e"} />
            </mesh>
          ))}
          {Array.from({ length: 35 }, (_, i) => (
            <Tree
              key={i}
              position={[
                -11 + (i % 7) * 3.6,
                0.15,
                -11 + Math.floor(i / 7) * 3.4,
              ]}
              scale={0.35}
            />
          ))}
          <Label active={selected === "cultivation"}>
            FODDER + CULTIVATION
          </Label>
        </group>
      </Selectable>
      <Selectable id="utilities" onSelect={onSelect}>
        <group position={[-40, 0, -25]}>
          <Barn position={[0, 0, 0]} width={12} depth={8} color="#b7b8a5" />
          {Array.from({ length: 4 }, (_, i) => (
            <mesh
              key={i}
              position={[-8 + i * 5, 1.5, -8]}
              rotation={[-0.25, 0, 0]}
            >
              <boxGeometry args={[4, 0.12, 3]} />
              <meshStandardMaterial color="#385b70" metalness={0.4} />
            </mesh>
          ))}
          <Label active={selected === "utilities"}>UTILITIES + SOLAR</Label>
        </group>
      </Selectable>
      <Selectable id="mobility" onSelect={onSelect}>
        <group position={[0, 0, -48]}>
          <mesh position={[0, 0.12, 0]}>
            <boxGeometry args={[46, 0.2, 8]} />
            <meshStandardMaterial color="#b9b29f" />
          </mesh>
          {[-14, -7, 0, 7, 14].map((x) => (
            <mesh key={x} position={[x, 0.35, 0]}>
              <boxGeometry args={[5, 0.35, 4]} />
              <meshStandardMaterial color="#d0c8b7" />
            </mesh>
          ))}
          <Label active={selected === "mobility"}>ARRIVAL + PARKING</Label>
        </group>
      </Selectable>
      <Selectable id="buffer" onSelect={onSelect}>
        <group position={[0, 0, 49]}>
          <mesh position={[0, 0.08, 0]}>
            <boxGeometry args={[36, 0.12, 8]} />
            <meshStandardMaterial color="#78966a" />
          </mesh>
          {Array.from({ length: 7 }, (_, i) => (
            <Tree key={i} position={[-16 + i * 5.3, 0.1, 0]} scale={0.55} />
          ))}
          <Label active={selected === "buffer"}>GREEN BUFFER + EXPANSION</Label>
        </group>
      </Selectable>
      <mesh position={[0, 0.05, -55]}>
        <boxGeometry args={[110.2, 0.2, 1]} />
        <meshStandardMaterial color="#5c6e57" />
      </mesh>
    </>
  );
}
export default function SiteScene({ selected, onSelect, view }: Props) {
  const controls = useRef<any>(null);
  useEffect(() => {
    const handleZoom = (event: Event) => {
      const direction = (event as CustomEvent<number>).detail;
      if (!controls.current) return;
      if (direction > 0) controls.current.dollyIn(1.18);
      else controls.current.dollyOut(1.18);
      controls.current.update();
    };
    window.addEventListener("gh-zoom", handleZoom);
    return () => window.removeEventListener("gh-zoom", handleZoom);
  }, []);
  const camera =
    view === "top"
      ? [0, 112, 0]
      : view === "walk"
        ? [72, 16, 80]
        : [82, 88, 102];
  return (
    <div className="scene-wrap">
      <Canvas key={view} shadows dpr={[1, 1.7]} gl={{ antialias: true }}>
        <PerspectiveCamera
          makeDefault
          position={camera as [number, number, number]}
          fov={42}
          near={0.1}
          far={500}
        />
        <color attach="background" args={["#dbe5d7"]} />
        <fog attach="fog" args={["#dbe5d7", 125, 230]} />
        <ambientLight intensity={1.35} />
        <hemisphereLight args={["#eff8ee", "#7b8d68", 1.25]} />
        <directionalLight
          position={[45, 85, 25]}
          intensity={2.2}
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-camera-left={-80}
          shadow-camera-right={80}
          shadow-camera-top={80}
          shadow-camera-bottom={-80}
        />
        <Site selected={selected} onSelect={onSelect} />
        <OrbitControls
          ref={controls}
          makeDefault
          enableDamping
          dampingFactor={0.08}
          minDistance={22}
          maxDistance={190}
          maxPolarAngle={Math.PI / 2.05}
          target={[0, 0, 0]}
        />
      </Canvas>
      <div className="scene-compass">
        <span>N</span>
        <div className="compass-arrow" />
      </div>
      <div className="scene-scale">
        Equivalent-area reference envelope · 110.2 × 110.2 m
      </div>
    </div>
  );
}
