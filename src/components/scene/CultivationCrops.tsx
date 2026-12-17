import { getZoneRect } from '../../domain/site/site.geometry'
import { getOperationalSubzones } from '../../domain/site/site.operations'

function plotCenter(id: string): { x: number; z: number; w: number; d: number } {
  const parent = getZoneRect('cultivation')
  const item = getOperationalSubzones('cultivation').find(p => p.id === id)!
  return {
    x: item.x + item.width / 2 - parent.width / 2,
    z: parent.depth / 2 - (item.y + item.depth / 2),
    w: item.width,
    d: item.depth,
  }
}

/** Static fodder maize — tall stalk, blade leaves, cob + husk, tassel. */
function MaizePlant({ yaw = 0, scale = 1 }: { yaw?: number; scale?: number }) {
  return (
    <group rotation={[0, yaw, 0]} scale={scale}>
      <mesh position={[0, 0.75, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.05, 1.5, 6]} />
        <meshStandardMaterial color="#7a9a48" roughness={0.92} />
      </mesh>
      {[
        { y: 0.28, side: 1, pitch: 0.65, len: 0.52 },
        { y: 0.48, side: -1, pitch: 0.55, len: 0.55 },
        { y: 0.68, side: 1, pitch: 0.45, len: 0.5 },
        { y: 0.88, side: -1, pitch: 0.35, len: 0.48 },
        { y: 1.05, side: 1, pitch: 0.28, len: 0.42 },
        { y: 1.2, side: -1, pitch: 0.2, len: 0.36 },
        { y: 1.32, side: 1, pitch: 0.12, len: 0.28 },
      ].map((leaf, i) => (
        <group key={i} position={[0, leaf.y, 0]} rotation={[0, i * 0.15, leaf.side * -leaf.pitch]}>
          <mesh position={[leaf.side * leaf.len * 0.45, 0, 0]} castShadow>
            <boxGeometry args={[leaf.len, 0.028, 0.07]} />
            <meshStandardMaterial color={i % 2 ? '#6f9440' : '#5a7c34'} roughness={0.95} />
          </mesh>
        </group>
      ))}
      <group position={[0.09, 0.78, 0.05]} rotation={[0.15, 0.35, 0.55]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.048, 0.055, 0.26, 8]} />
          <meshStandardMaterial color="#d8b44e" roughness={0.65} />
        </mesh>
        <mesh position={[0, 0.15, 0]}>
          <coneGeometry args={[0.042, 0.09, 6]} />
          <meshStandardMaterial color="#7a9a48" roughness={0.85} />
        </mesh>
        {[-1, 0, 1].map(h => (
          <mesh key={h} position={[h * 0.025, 0.2, 0]} rotation={[0.35, 0, h * 0.3]}>
            <boxGeometry args={[0.012, 0.14, 0.018]} />
            <meshStandardMaterial color="#6a8a40" roughness={0.9} />
          </mesh>
        ))}
      </group>
      <mesh position={[0, 1.55, 0]}>
        <cylinderGeometry args={[0.012, 0.022, 0.18, 5]} />
        <meshStandardMaterial color="#8a7a42" roughness={0.8} />
      </mesh>
      {[-0.8, -0.4, 0, 0.4, 0.8].map((a, i) => (
        <mesh key={i} position={[Math.sin(a) * 0.07, 1.68, Math.cos(a) * 0.05]} rotation={[0.5, a, 0.15]}>
          <boxGeometry args={[0.01, 0.16, 0.01]} />
          <meshStandardMaterial color="#c4b06a" roughness={0.75} />
        </mesh>
      ))}
    </group>
  )
}

export function FodderPlot() {
  const { x, z, w, d } = plotCenter('fodder-plot')
  const rows = 9
  const cols = 16
  const marginX = 0.9
  const marginZ = 0.85
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 0.12, 0]} receiveShadow>
        <boxGeometry args={[w - 0.4, 0.16, d - 0.4]} />
        <meshStandardMaterial color="#6b5a3c" roughness={1} />
      </mesh>
      <mesh position={[0, 0.21, 0]} receiveShadow>
        <boxGeometry args={[w - 0.8, 0.04, d - 0.8]} />
        <meshStandardMaterial color="#4a3d28" roughness={1} />
      </mesh>
      {Array.from({ length: rows - 1 }, (_, i) => (
        <mesh
          key={'furrow-' + i}
          position={[0, 0.2, -d / 2 + marginZ + (i + 0.5) * ((d - 2 * marginZ) / (rows - 1))]}
          receiveShadow
        >
          <boxGeometry args={[w - 1.2, 0.025, 0.14]} />
          <meshStandardMaterial color="#5c4a32" roughness={1} />
        </mesh>
      ))}
      {Array.from({ length: rows }, (_, r) => {
        const stagger = r % 2 === 1 ? ((w - 2 * marginX) / (cols - 1)) * 0.5 : 0
        const rowCols = r % 2 === 1 ? cols - 1 : cols
        return Array.from({ length: rowCols }, (_, c) => (
          <group
            key={`m-${r}-${c}`}
            position={[
              -w / 2 + marginX + stagger + c * ((w - 2 * marginX) / (cols - 1)),
              0.22,
              -d / 2 + marginZ + r * ((d - 2 * marginZ) / (rows - 1)),
            ]}
          >
            <MaizePlant yaw={(c * 0.7 + r * 0.4) % 6.28} scale={0.92 + ((c + r) % 3) * 0.05} />
          </group>
        ))
      })}
    </group>
  )
}

/**
 * Indian table tomato (desi / hybrid bush) — staked, medium red fruit,
 * typical of Tamil Nadu kitchen gardens.
 */
function IndianTomato({ variant = 0 }: { variant?: number }) {
  const ripe = variant % 3 === 0 ? '#d94a2a' : variant % 3 === 1 ? '#e85a28' : '#c43a22'
  return (
    <group>
      {/* Bamboo stake */}
      <mesh position={[0, 0.5, -0.04]} castShadow>
        <cylinderGeometry args={[0.016, 0.02, 1.0, 6]} />
        <meshStandardMaterial color="#9a7a48" roughness={0.92} />
      </mesh>
      <mesh position={[0, 0.78, -0.04]} rotation={[0, 0.2, Math.PI / 2]}>
        <cylinderGeometry args={[0.01, 0.01, 0.28, 5]} />
        <meshStandardMaterial color="#8a6a40" roughness={0.9} />
      </mesh>
      {/* Leafy bush */}
      <mesh position={[0, 0.28, 0.02]} scale={[1.1, 0.75, 1]} castShadow>
        <sphereGeometry args={[0.14, 10, 8]} />
        <meshStandardMaterial color="#3f7a38" roughness={0.88} />
      </mesh>
      {[-1, 1].map(s => (
        <mesh key={s} position={[s * 0.1, 0.42, 0.04]} scale={[0.8, 0.7, 0.8]} castShadow>
          <sphereGeometry args={[0.11, 8, 7]} />
          <meshStandardMaterial color={s > 0 ? '#4a8a40' : '#356e32'} roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[0, 0.58, 0.02]} scale={[0.85, 0.65, 0.85]} castShadow>
        <sphereGeometry args={[0.1, 8, 7]} />
        <meshStandardMaterial color="#458840" roughness={0.88} />
      </mesh>
      {/* Tomatoes — round, medium size */}
      {[
        [0.1, 0.32, 0.1], [-0.09, 0.38, 0.08], [0.08, 0.48, -0.02],
        [-0.06, 0.55, 0.06], [0.05, 0.62, 0.04], [-0.1, 0.45, -0.04],
      ].map(([fx, fy, fz], i) => (
        <group key={i} position={[fx, fy, fz]}>
          <mesh castShadow>
            <sphereGeometry args={[0.04 + (i % 2) * 0.008, 8, 7]} />
            <meshStandardMaterial color={i < 2 ? '#6a9a3a' : ripe} roughness={0.55} />
          </mesh>
          {/* Tiny green calyx */}
          <mesh position={[0, 0.035, 0]}>
            <coneGeometry args={[0.02, 0.025, 5]} />
            <meshStandardMaterial color="#3d6e30" roughness={0.85} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

/**
 * Indian brinjal (kathirikai) — bushy plant with elongated purple fruit
 * and green calyx, common South Indian variety.
 */
function IndianBrinjal({ variant = 0 }: { variant?: number }) {
  // Mix of long purple and a few rounder / lighter types
  const long = variant % 3 !== 2
  const skin = variant % 3 === 1 ? '#5a2a6e' : variant % 3 === 2 ? '#3d1a4a' : '#4a2460'
  return (
    <group>
      <mesh position={[0, 0.22, 0]} scale={[1.15, 0.9, 1.1]} castShadow>
        <sphereGeometry args={[0.16, 10, 8]} />
        <meshStandardMaterial color="#3a6e34" roughness={0.88} />
      </mesh>
      {[-1, 1].map(s => (
        <mesh key={s} position={[s * 0.12, 0.28, 0.05]} scale={[0.75, 0.65, 0.75]} castShadow>
          <sphereGeometry args={[0.11, 8, 7]} />
          <meshStandardMaterial color={s > 0 ? '#4a7e3c' : '#2f5e2c'} roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[0, 0.36, -0.02]} scale={[0.7, 0.55, 0.7]}>
        <sphereGeometry args={[0.1, 8, 6]} />
        <meshStandardMaterial color="#45863a" roughness={0.88} />
      </mesh>
      {/* Elongated hanging brinjals */}
      {[
        [0.1, 0.18, 0.1], [-0.1, 0.2, 0.08], [0.06, 0.26, -0.06],
        [-0.05, 0.3, 0.05], [0.12, 0.24, 0.02],
      ].map(([fx, fy, fz], i) => (
        <group key={i} position={[fx, fy, fz]} rotation={[0.35 + (i % 2) * 0.15, i * 0.5, (i % 2 ? 1 : -1) * 0.2]}>
          {/* Green calyx / crown */}
          <mesh position={[0, 0.06, 0]}>
            <coneGeometry args={[0.035, 0.05, 6]} />
            <meshStandardMaterial color="#4a7a38" roughness={0.85} />
          </mesh>
          {long ? (
            <mesh position={[0, -0.02, 0]} castShadow>
              <cylinderGeometry args={[0.028, 0.022, 0.16, 8]} />
              <meshStandardMaterial color={skin} roughness={0.45} metalness={0.05} />
            </mesh>
          ) : (
            <mesh position={[0, 0, 0]} scale={[1, 1.15, 1]} castShadow>
              <sphereGeometry args={[0.05, 8, 7]} />
              <meshStandardMaterial color={skin} roughness={0.45} metalness={0.05} />
            </mesh>
          )}
          {long && (
            <mesh position={[0, -0.11, 0]}>
              <sphereGeometry args={[0.022, 6, 5]} />
              <meshStandardMaterial color={skin} roughness={0.45} />
            </mesh>
          )}
        </group>
      ))}
    </group>
  )
}

function RaisedBed({
  width,
  depth,
  soil = '#554832',
}: {
  width: number
  depth: number
  soil?: string
}) {
  return (
    <group>
      <mesh receiveShadow>
        <boxGeometry args={[width, 0.22, depth]} />
        <meshStandardMaterial color="#8a7450" roughness={1} />
      </mesh>
      <mesh position={[0, 0.13, 0]}>
        <boxGeometry args={[width - 0.28, 0.05, depth - 0.28]} />
        <meshStandardMaterial color={soil} roughness={1} />
      </mesh>
      {/* Timber plank edges */}
      {[-1, 1].map(side => (
        <mesh key={'long-' + side} position={[0, 0.16, side * (depth / 2 - 0.04)]}>
          <boxGeometry args={[width, 0.28, 0.08]} />
          <meshStandardMaterial color="#6e5840" roughness={0.95} />
        </mesh>
      ))}
      {[-1, 1].map(side => (
        <mesh key={'end-' + side} position={[side * (width / 2 - 0.04), 0.16, 0]}>
          <boxGeometry args={[0.08, 0.28, depth]} />
          <meshStandardMaterial color="#7a6548" roughness={0.95} />
        </mesh>
      ))}
      {/* Drip line */}
      <mesh position={[0, 0.18, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.018, 0.018, width - 0.5, 6]} />
        <meshStandardMaterial color="#4d8290" metalness={0.12} roughness={0.55} />
      </mesh>
    </group>
  )
}

export function VegetablePlot() {
  const { x, z, w } = plotCenter('vegetable-plot')
  const bedW = w - 1.5
  // Two tomato beds + two brinjal beds — typical South Indian kitchen-garden mix
  const beds = [
    { z: -3.15, kind: 'tomato' as const },
    { z: -1.05, kind: 'brinjal' as const },
    { z: 1.05, kind: 'tomato' as const },
    { z: 3.15, kind: 'brinjal' as const },
  ]
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <boxGeometry args={[w - 0.4, 0.1, 10.2]} />
        <meshStandardMaterial color="#9a8868" roughness={1} />
      </mesh>
      {beds.map((bed, bi) => (
        <group key={bi} position={[0, 0.14, bed.z]}>
          <RaisedBed width={bedW} depth={1.65} soil={bi % 2 ? '#4a3d28' : '#554832'} />
          {Array.from({ length: 14 }, (_, i) => {
            const px = -bedW / 2 + 0.85 + i * ((bedW - 1.7) / 13)
            if (bed.kind === 'tomato')
              return (
                <group key={i} position={[px, 0.16, (i % 2) * 0.2 - 0.1]}>
                  <IndianTomato variant={i + bi} />
                </group>
              )
            return (
              <group key={i} position={[px, 0.16, (i % 2) * 0.22 - 0.11]}>
                <IndianBrinjal variant={i + bi} />
              </group>
            )
          })}
        </group>
      ))}
      {[-2.1, 0, 2.1].map(pz => (
        <mesh key={pz} position={[0, 0.11, pz]} receiveShadow>
          <boxGeometry args={[bedW - 0.2, 0.04, 0.55]} />
          <meshStandardMaterial color="#b5a17b" roughness={1} />
        </mesh>
      ))}
    </group>
  )
}

/** Purpose-built orchard tree — trunk, branches, layered canopy, fruit, basin. */
function OrchardTree({
  position,
  scale = 1,
  fruit = '#c45a3a',
  canopy = '#3d7a48',
}: {
  position: [number, number, number]
  scale?: number
  fruit?: string
  canopy?: string
}) {
  return (
    <group position={position} scale={scale}>
      {/* Soil basin */}
      <mesh position={[0, 0.04, 0]} receiveShadow>
        <cylinderGeometry args={[0.55, 0.62, 0.08, 12]} />
        <meshStandardMaterial color="#6b5a3c" roughness={1} />
      </mesh>
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.42, 0.48, 0.04, 12]} />
        <meshStandardMaterial color="#4a3d28" roughness={1} />
      </mesh>
      {/* Trunk + fork */}
      <mesh position={[0, 0.85, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.16, 1.7, 8]} />
        <meshStandardMaterial color="#6a4e36" roughness={0.95} />
      </mesh>
      <mesh position={[0.28, 1.55, 0.05]} rotation={[0, 0, 0.55]} castShadow>
        <cylinderGeometry args={[0.05, 0.08, 0.7, 6]} />
        <meshStandardMaterial color="#7a5e42" roughness={0.95} />
      </mesh>
      <mesh position={[-0.25, 1.5, -0.08]} rotation={[0.1, 0, -0.5]} castShadow>
        <cylinderGeometry args={[0.045, 0.07, 0.65, 6]} />
        <meshStandardMaterial color="#7a5e42" roughness={0.95} />
      </mesh>
      {/* Layered canopy */}
      <mesh position={[0, 2.15, 0]} castShadow>
        <sphereGeometry args={[0.85, 12, 10]} />
        <meshStandardMaterial color={canopy} roughness={0.9} />
      </mesh>
      <mesh position={[0.55, 2.0, 0.2]} castShadow>
        <sphereGeometry args={[0.55, 10, 8]} />
        <meshStandardMaterial color="#4a8a52" roughness={0.9} />
      </mesh>
      <mesh position={[-0.5, 2.05, -0.15]} castShadow>
        <sphereGeometry args={[0.5, 10, 8]} />
        <meshStandardMaterial color="#356e40" roughness={0.9} />
      </mesh>
      <mesh position={[0.15, 2.55, -0.25]} castShadow>
        <sphereGeometry args={[0.48, 10, 8]} />
        <meshStandardMaterial color="#4f8f55" roughness={0.88} />
      </mesh>
      <mesh position={[-0.2, 2.5, 0.3]} castShadow>
        <sphereGeometry args={[0.42, 9, 7]} />
        <meshStandardMaterial color="#3a7545" roughness={0.9} />
      </mesh>
      {/* Fruit clusters */}
      {[
        [0.5, 1.95, 0.35], [-0.55, 2.05, 0.1], [0.25, 2.35, -0.4],
        [-0.3, 2.2, 0.45], [0.6, 2.2, -0.1], [-0.15, 2.45, -0.2],
        [0.35, 1.85, -0.25], [-0.45, 1.9, -0.3], [0.1, 2.6, 0.15],
      ].map(([fx, fy, fz], i) => (
        <mesh key={i} position={[fx, fy, fz]} castShadow>
          <sphereGeometry args={[0.08 + (i % 3) * 0.012, 8, 6]} />
          <meshStandardMaterial color={i % 3 === 0 ? '#e8b84a' : fruit} roughness={0.55} />
        </mesh>
      ))}
    </group>
  )
}

export function TreeCropBelts() {
  const west = plotCenter('tree-crop-west')
  const east = plotCenter('tree-crop-east')
  const south = plotCenter('tree-crop-south')
  const westCols = 11
  const westRows = 3
  return (
    <group>
      <group position={[west.x, 0, west.z]}>
        <mesh position={[0, 0.07, 0]} receiveShadow>
          <boxGeometry args={[west.w - 0.3, 0.1, west.d - 0.3]} />
          <meshStandardMaterial color="#6f8655" roughness={1} />
        </mesh>
        <mesh position={[0, 0.11, 0]} receiveShadow>
          <boxGeometry args={[west.w - 0.9, 0.03, west.d - 0.9]} />
          <meshStandardMaterial color="#5a7344" roughness={1} />
        </mesh>
        {Array.from({ length: westRows }, (_, r) =>
          Array.from({ length: westCols - (r % 2) }, (_, c) => {
            const stagger = r % 2 ? ((west.w - 3.2) / (westCols - 1)) * 0.5 : 0
            return (
              <OrchardTree
                key={`tw-${r}-${c}`}
                position={[
                  -west.w / 2 + 1.6 + stagger + c * ((west.w - 3.2) / (westCols - 1)),
                  0.08,
                  -west.d / 2 + 1.5 + r * ((west.d - 3) / (westRows - 1)),
                ]}
                scale={0.36 + ((c + r) % 4) * 0.035}
                fruit={r % 2 ? '#c45a3a' : '#e8a838'}
                canopy={c % 2 ? '#3d7a48' : '#356e40'}
              />
            )
          }),
        )}
      </group>
      <group position={[east.x, 0, east.z]}>
        <mesh position={[0, 0.07, 0]} receiveShadow>
          <boxGeometry args={[east.w - 0.15, 0.1, east.d - 0.3]} />
          <meshStandardMaterial color="#6a8250" roughness={1} />
        </mesh>
        {[-2.4, -0.8, 0.8, 2.4].map((pz, i) => (
          <OrchardTree key={'te-' + i} position={[0, 0.08, pz]} scale={0.34 + (i % 2) * 0.04} fruit="#c45a3a" canopy="#3a7545" />
        ))}
      </group>
      <group position={[south.x, 0, south.z]}>
        <mesh position={[0, 0.07, 0]} receiveShadow>
          <boxGeometry args={[south.w - 0.2, 0.1, south.d - 0.15]} />
          <meshStandardMaterial color="#738858" roughness={1} />
        </mesh>
        {[-4, -2.4, -0.8, 0.8, 2.4, 4].map((px, i) => (
          <OrchardTree key={'ts-' + i} position={[px, 0.05, 0]} scale={0.3 + (i % 3) * 0.025} fruit="#e8a838" canopy="#4a8a52" />
        ))}
      </group>
    </group>
  )
}

export function CultivationPaths() {
  const fodder = plotCenter('fodder-plot')
  const veg = plotCenter('vegetable-plot')
  const midX = (fodder.x + fodder.w / 2 + veg.x - veg.w / 2) / 2
  return (
    <group>
      <mesh position={[midX, 0.09, fodder.z]} receiveShadow>
        <boxGeometry args={[2.4, 0.06, fodder.d + 1]} />
        <meshStandardMaterial color="#b8a682" roughness={1} />
      </mesh>
      <mesh position={[-4, 0.09, 1.5]} receiveShadow>
        <boxGeometry args={[28, 0.05, 1.4]} />
        <meshStandardMaterial color="#c0ad88" roughness={1} />
      </mesh>
    </group>
  )
}
