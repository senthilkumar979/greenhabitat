import { SCENE } from '../../constants/sceneMaterials'
import { TubeLight, WallLight, WallSocket } from './BuildingElectrics'
import { Label } from './ScenePrimitives'

export function LivestockShelter({x,z,width,depth,kind}:{x:number;z:number;width:number;depth:number;kind:'cattle'|'goat'}) {
  const roofColor = kind === 'cattle' ? SCENE.roof : SCENE.roofMetal
  const troughLength = width * 0.72
  const isGoat = kind === 'goat'
  const lightCount = Math.max(2, Math.round(width / 5))
  return <group position={[x, 0, z]}>
    {[-1, 1].flatMap(side => [-1, 1].map(end =>
      <mesh key={side + '-' + end} position={[side * (width / 2 - 0.2), 1.55, end * (depth / 2 - 0.2)]}>
        <boxGeometry args={[0.18, 3.1, 0.18]} /><meshStandardMaterial color="#6b705f" />
      </mesh>))}
    {[-1, 1].map(side =>
      <mesh key={'front-mid-' + side} position={[side * (width / 4), 1.55, depth / 2 - 0.2]}>
        <boxGeometry args={[0.14, 3.1, 0.14]} /><meshStandardMaterial color="#777968" />
      </mesh>)}
    {[-1, 1].map(side =>
      <mesh key={'back-mid-' + side} position={[side * (width / 4), 1.55, -(depth / 2 - 0.2)]}>
        <boxGeometry args={[0.14, 3.1, 0.14]} /><meshStandardMaterial color="#777968" />
      </mesh>)}
    <mesh position={[0, 0.7, -depth / 2 + 0.1]}><boxGeometry args={[width - 0.3, 1.35, 0.16]} /><meshStandardMaterial color="#c3b89f" /></mesh>
    {[-1, 1].map(side =>
      <mesh key={'side-wall-' + side} position={[side * (width / 2 - 0.08), 0.7, isGoat ? -0.35 : 0]}>
        <boxGeometry args={[0.14, 1.35, isGoat ? depth - 1.4 : depth - 0.5]} /><meshStandardMaterial color="#b9ad91" />
      </mesh>)}
    {!isGoat && [-1, 1].map(side =>
      <mesh key={'rail-' + side} position={[side * (width / 2 - 0.1), 1.35, 0]}>
        <boxGeometry args={[0.1, 0.12, depth - 0.6]} /><meshStandardMaterial color="#77664d" />
      </mesh>)}
    {isGoat && [-1, 1].map(side =>
      <mesh key={'vent-' + side} position={[side * (width / 2 - 0.08), 1.85, -0.2]}>
        <boxGeometry args={[0.08, 0.7, depth - 1.8]} /><meshStandardMaterial color="#8a8070" />
      </mesh>)}
    <mesh position={[0, 3.15, 0]} rotation={[0, 0, 0.03]} castShadow>
      <boxGeometry args={[width + 1.0, 0.2, depth + 1.0]} /><meshStandardMaterial color={roofColor} roughness={0.82} />
    </mesh>
    <mesh position={[0, 3.0, 0]}><boxGeometry args={[width + 0.55, 0.12, depth + 0.55]} /><meshStandardMaterial color="#b9ad91" /></mesh>
    <mesh position={[0, 0.16, -0.2]}><boxGeometry args={[width - 1.2, 0.12, depth - 1.8]} /><meshStandardMaterial color={isGoat ? '#8f7a58' : '#9b8968'} roughness={1} /></mesh>
    {isGoat && [-1, 1].map(side =>
      <mesh key={'loft-' + side} position={[side * width * 0.28, 0.42, -depth * 0.28]}>
        <boxGeometry args={[width * 0.28, 0.14, depth * 0.28]} /><meshStandardMaterial color="#a89068" />
      </mesh>)}
    <mesh position={[0, 0.62, depth / 2 - 0.55]}><boxGeometry args={[troughLength, 0.42, 0.72]} /><meshStandardMaterial color="#8c9b8c" metalness={0.18} /></mesh>
    <mesh position={[0, 0.86, depth / 2 - 0.55]}><boxGeometry args={[troughLength - 0.15, 0.05, 0.58]} /><meshStandardMaterial color="#b4c9bd" metalness={0.25} /></mesh>
    {[-1, 1].map(side =>
      <mesh key={'hay-' + side} position={[side * (width / 2 - 1.1), 0.38, -(depth / 2 - 1.1)]}>
        <boxGeometry args={[0.9, 0.7, 0.75]} /><meshStandardMaterial color="#c0a36a" roughness={1} />
      </mesh>)}
    {/* Shed electrics — under-roof lights, back-wall sockets, entry bulkhead */}
    {Array.from({ length: lightCount }, (_, i) => (
      <TubeLight
        key={'shed-light-' + i}
        position={[
          -width * 0.32 + i * ((width * 0.64) / Math.max(1, lightCount - 1)),
          2.85,
          0,
        ]}
        length={Math.min(1.5, depth * 0.35)}
        rotationY={Math.PI / 2}
      />
    ))}
    {([-1, 1] as const).map(side => (
      <WallSocket
        key={'shed-sock-' + side}
        position={[side * (width / 2 - 0.2), 0.55, -depth / 2 + 0.25]}
        rotationY={0}
      />
    ))}
    <WallLight position={[0, 2.2, depth / 2 - 0.15]} rotationY={Math.PI} />
    {/* Open south entry — threshold apron for walk-in access from the service strip */}
    <mesh position={[0, 0.06, depth / 2 + 0.55]} receiveShadow>
      <boxGeometry args={[Math.min(width * 0.55, 6), 0.1, 1.1]} /><meshStandardMaterial color="#b9ad91" roughness={1} />
    </mesh>
    <Label>{kind === 'cattle' ? 'CATTLE SHED · COVERED' : 'GOAT SHED · COVERED'}</Label>
  </group>
}

export function LivestockPens() {
  const rail = (x: number, z: number, width: number, depth: number) =>
    <group position={[x, 0.55, z]}>
      {[-1, 1].map(side => <mesh key={side} position={[side * width / 2, 0, 0]}><boxGeometry args={[0.14, 1.1, depth]} /><meshStandardMaterial color="#77664d" /></mesh>)}
      {[-1, 1].map(end => <mesh key={end} position={[0, 0, end * depth / 2]}><boxGeometry args={[width, 1.1, 0.14]} /><meshStandardMaterial color="#77664d" /></mesh>)}
      {[-1, 1].map(level => <mesh key={'r-' + level} position={[0, level * 0.28, 0]}><boxGeometry args={[width, 0.09, 0.09]} /><meshStandardMaterial color="#9b8665" /></mesh>)}
    </group>
  return <group>
    {rail(-14, 8.2, 16, 7.5)}
    {rail(3, 8, 11.5, 7)}
    {[-14, 3].map((x, i) => <group key={'gate-' + i} position={[x, 0.72, i === 0 ? 11.85 : 11.5]}>
      <mesh position={[0, 0, 0.08]}><boxGeometry args={[i === 0 ? 2.6 : 2.0, 0.08, 0.09]} /><meshStandardMaterial color="#b49a72" /></mesh>
      <mesh position={[0, -0.3, 0.08]}><boxGeometry args={[i === 0 ? 2.6 : 2.0, 0.08, 0.09]} /><meshStandardMaterial color="#b49a72" /></mesh>
    </group>)}
    <Label>EXERCISE / HANDLING PENS · CONCEPT</Label>
  </group>
}

export function LivestockServiceYard() {
  return <group>
    <mesh position={[-14, 0.105, 2.4]} receiveShadow><boxGeometry args={[17, 0.16, 2.2]} /><meshStandardMaterial color="#aaa18a" roughness={1} /></mesh>
    <mesh position={[3, 0.105, 2.2]} receiveShadow><boxGeometry args={[12, 0.16, 2.2]} /><meshStandardMaterial color="#aaa18a" roughness={1} /></mesh>
    <group position={[-5, 0, 5.4]}>
      <mesh position={[0, 0.62, 0]}><cylinderGeometry args={[0.16, 0.2, 1.2, 10]} /><meshStandardMaterial color="#779a9b" metalness={0.2} /></mesh>
      <Label>WATER POINT · CONCEPT</Label>
    </group>
  </group>
}
