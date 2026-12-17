import { OrbitControls, PerspectiveCamera, PointerLockControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { SITE } from '../data'
import { FirstPersonWalker } from './scene/FirstPersonWalker'
import { Site } from './scene/Site'
import type { SiteAssetId, SiteSceneProps } from './scene/types'

export type { SiteAssetId }

export default function SiteScene({ selected, onSelect, view, onAssetSelect, selectedAsset, tourJumpKey }: SiteSceneProps) {
  const camera = view === 'top' ? [0, 145, .01] : view === 'walk' ? [22.5, 1.65, 50.092] : [88, 83, -104]
  const target: [number, number, number] = [0, 0, 0]
  return (
    <div className={`scene-wrap ${view === 'walk' ? 'walk-mode' : ''}`}>
      <Canvas shadows dpr={[1, 1.6]} gl={{ antialias: true }}>
        <PerspectiveCamera makeDefault position={camera as [number, number, number]} fov={view === 'walk' ? 75 : 42} near={.1} far={500}/>
        <color attach="background" args={['#dbe5d7']}/>
        <fog attach="fog" args={['#dbe5d7', 140, 240]}/>
        <ambientLight intensity={1.0}/>
        <hemisphereLight args={['#eff8ee', '#7b8d68', 1.1]}/>
        <directionalLight position={[-38, 92, -52]} intensity={2.15} castShadow shadow-mapSize={[2048, 2048]}/>
        <Site selected={selected} onSelect={onSelect} onAssetSelect={onAssetSelect} selectedAsset={selectedAsset}/>
        {view === 'walk'
          ? <><FirstPersonWalker selected={selected} tourJumpKey={tourJumpKey}/><PointerLockControls makeDefault/></>
          : <OrbitControls makeDefault enableDamping dampingFactor={.08} minDistance={20} maxDistance={205} maxPolarAngle={Math.PI / 2.04} target={target}/>}
      </Canvas>
      {view !== 'walk' && <div className="scene-compass"><span>N</span><div className="compass-arrow"/></div>}
      {view === 'walk' && (
        <div className="walk-hud" role="status">
          <strong>FIRST-PERSON WALKTHROUGH</strong>
          <span>Click the scene to capture the mouse · Esc to release</span>
          <span>W A S D / Arrow keys to walk · Shift to move faster · Mouse to look</span>
        </div>
      )}
      {view !== 'walk' && (
        <div className="scene-scale">Reference envelope · {SITE.sideM.toFixed(3)} × {SITE.sideM.toFixed(3)} m · 1 scene unit = 1 m</div>
      )}
    </div>
  )
}
