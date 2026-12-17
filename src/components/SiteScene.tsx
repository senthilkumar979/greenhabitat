import { OrbitControls, PerspectiveCamera, PointerLockControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { useEffect, useState } from 'react'
import { SITE, zones } from '../data'
import type { ZoneId } from '../domain/types'
import { FirstPersonWalker, type WalkFrameState } from './scene/FirstPersonWalker'
import { Site } from './scene/Site'
import type { SiteAssetId, SiteSceneProps } from './scene/types'

export type { SiteAssetId }

const ZONE_LABEL = Object.fromEntries(zones.map(zone => [zone.id, zone.name])) as Record<ZoneId, string>

export default function SiteScene({ selected, onSelect, view, onAssetSelect, selectedAsset, tourJumpKey }: SiteSceneProps) {
  const camera = view === 'top' ? [0, 145, .01] : view === 'walk' ? [0, 1.7, 50.092] : [88, 83, -104]
  const target: [number, number, number] = [0, 0, 0]

  const [pointerLocked, setPointerLocked] = useState(false)
  const [everLocked, setEverLocked] = useState(false)
  const [walkState, setWalkState] = useState<WalkFrameState>({
    headingRad: Math.PI,
    zoneId: selected,
    placeName: null,
    locked: false,
    moving: false,
  })
  const [fadeOpaque, setFadeOpaque] = useState(false)
  const [teleportReady, setTeleportReady] = useState(view !== 'walk')

  useEffect(() => {
    if (view !== 'walk') {
      setPointerLocked(false)
      setEverLocked(false)
      setFadeOpaque(false)
      setTeleportReady(true)
      return
    }
    const onLockChange = () => {
      const locked = Boolean(document.pointerLockElement)
      setPointerLocked(locked)
      if (locked) setEverLocked(true)
    }
    document.addEventListener('pointerlockchange', onLockChange)
    return () => document.removeEventListener('pointerlockchange', onLockChange)
  }, [view])

  // Teleport only on walk enter / tour jumps — not when zone selection changes from walking or mesh picks.
  useEffect(() => {
    if (view !== 'walk') return
    setFadeOpaque(true)
    setTeleportReady(false)
    const teleportTimer = window.setTimeout(() => setTeleportReady(true), 160)
    const fadeTimer = window.setTimeout(() => setFadeOpaque(false), 320)
    return () => {
      window.clearTimeout(teleportTimer)
      window.clearTimeout(fadeTimer)
    }
  }, [view, tourJumpKey])

  const zoneLabel = ZONE_LABEL[walkState.zoneId] ?? walkState.zoneId
  const nearLabel = walkState.placeName ?? zoneLabel
  // Site north is scene −Z. Needle 0° = up = north when facing −Z (heading π).
  const needleDeg = ((walkState.headingRad - Math.PI) * 180) / Math.PI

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
          ? (
            <>
              <FirstPersonWalker
                selected={selected}
                tourJumpKey={tourJumpKey}
                teleportReady={teleportReady}
                onStateChange={setWalkState}
              />
              <PointerLockControls makeDefault/>
            </>
          )
          : <OrbitControls makeDefault enableDamping dampingFactor={.08} minDistance={20} maxDistance={205} maxPolarAngle={Math.PI / 2.04} target={target}/>}
      </Canvas>

      {view !== 'walk' && <div className="scene-compass"><span>N</span><div className="compass-arrow"/></div>}

      {view === 'walk' && (
        <>
          <div className="walk-orient" aria-live="polite">
            <div className="walk-compass" aria-hidden>
              <span className="walk-compass-n">N</span>
              <div className="walk-compass-needle" style={{ transform: `rotate(${needleDeg}deg)` }}/>
            </div>
            <div className="walk-zone-chip">
              <strong>YOU ARE NEAR</strong>
              <span>{nearLabel}</span>
              {walkState.placeName && walkState.placeName !== zoneLabel && (
                <em className="walk-zone-chip-zone">{zoneLabel}</em>
              )}
            </div>
          </div>

          <div className={`walk-hud ${everLocked && pointerLocked ? 'walk-hud-compact' : ''}`} role="status">
            <strong>FIRST-PERSON WALKTHROUGH</strong>
            {!(everLocked && pointerLocked) ? (
              <>
                <span>Click the scene to look around · Esc to release</span>
                <span>W A S D walk · Q / E turn · Shift faster</span>
              </>
            ) : (
              <span>Q / E turn · Esc releases mouse</span>
            )}
          </div>

          {!pointerLocked && (
            <div className="walk-lock-cta" aria-hidden>
              <strong>Click to look around</strong>
              <span>W A S D to walk · Q / E to turn without locking</span>
            </div>
          )}

          <div className={`walk-fade ${fadeOpaque ? 'opaque' : ''}`} aria-hidden/>
        </>
      )}

      {view !== 'walk' && (
        <div className="scene-scale">Reference envelope · {SITE.sideM.toFixed(3)} × {SITE.sideM.toFixed(3)} m · 1 scene unit = 1 m</div>
      )}
    </div>
  )
}
