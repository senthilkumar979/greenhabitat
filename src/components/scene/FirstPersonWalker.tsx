import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { SITE } from '../../data'
import type { ZoneId } from '../../domain/types'
import { getZoneAtScenePoint } from '../../domain/site/site.geometry'
import { getNearestWalkPlace } from './walkPlaces'
import { WALK_EYE_HEIGHT, getWalkSpawnPose } from './walkSpawns'

export interface WalkFrameState {
  headingRad: number
  zoneId: ZoneId
  /** Exact building / spot name when within a place radius; otherwise null. */
  placeName: string | null
  locked: boolean
  moving: boolean
}

interface FirstPersonWalkerProps {
  selected: ZoneId
  tourJumpKey: number
  teleportReady: boolean
  onStateChange?: (state: WalkFrameState) => void
}

const MOVE_CODES = [
  'KeyW', 'KeyA', 'KeyS', 'KeyD',
  'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
  'ShiftLeft', 'ShiftRight',
  'KeyQ', 'KeyE',
] as const

const COLLISION_DIST = 0.78
const SIDE_RAY_ANGLE = 0.28

export function FirstPersonWalker({
  selected,
  tourJumpKey,
  teleportReady,
  onStateChange,
}: FirstPersonWalkerProps) {
  const { camera, scene } = useThree()
  const keys = useRef(new Set<string>())
  const velocity = useRef(new THREE.Vector3())
  const raycaster = useRef(new THREE.Raycaster())
  const forward = useRef(new THREE.Vector3())
  const right = useRef(new THREE.Vector3())
  const origin = useRef(new THREE.Vector3())
  const rayDir = useRef(new THREE.Vector3())
  const bobPhase = useRef(0)
  const lastReport = useRef({
    zoneId: selected as ZoneId,
    placeName: null as string | null,
    locked: false,
    heading: 0,
    moving: false,
  })
  const reportAccum = useRef(0)
  const sideDir = useRef(new THREE.Vector3())

  useEffect(() => {
    if (!teleportReady) return
    const pose = getWalkSpawnPose(selected)
    camera.position.set(...pose.position)
    camera.rotation.order = 'YXZ'
    camera.up.set(0, 1, 0)
    camera.rotation.set(0, pose.yaw, 0)
    velocity.current.set(0, 0, 0)
    bobPhase.current = 0
    // selected is read when a tour jump arms teleportReady; do not re-snap on mesh selection alone.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- tourJumpKey/teleportReady gate the snap
  }, [camera, teleportReady, tourJumpKey])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((MOVE_CODES as readonly string[]).includes(event.code)) {
        event.preventDefault()
        keys.current.add(event.code)
      }
    }
    const onKeyUp = (event: KeyboardEvent) => keys.current.delete(event.code)
    const clearKeys = () => keys.current.clear()
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('blur', clearKeys)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', clearKeys)
    }
  }, [])

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05)
    const locked = Boolean(document.pointerLockElement)
    const pressed = keys.current

    const yawInput = Number(pressed.has('KeyE')) - Number(pressed.has('KeyQ'))
    if (yawInput !== 0) camera.rotation.y -= yawInput * 1.6 * delta

    camera.getWorldDirection(forward.current)
    forward.current.y = 0
    if (forward.current.lengthSq() > 0) forward.current.normalize()
    right.current.crossVectors(forward.current, camera.up).normalize()

    const forwardInput = Number(pressed.has('KeyW') || pressed.has('ArrowUp'))
      - Number(pressed.has('KeyS') || pressed.has('ArrowDown'))
    const sideInput = Number(pressed.has('KeyD') || pressed.has('ArrowRight'))
      - Number(pressed.has('KeyA') || pressed.has('ArrowLeft'))
    sideDir.current
      .copy(forward.current)
      .multiplyScalar(forwardInput)
      .addScaledVector(right.current, sideInput)
    if (sideDir.current.lengthSq() > 1) sideDir.current.normalize()

    const speed = pressed.has('ShiftLeft') || pressed.has('ShiftRight') ? 5.2 : 2.8
    velocity.current.lerp(sideDir.current.clone().multiplyScalar(speed), Math.min(1, delta * 11))

    const isBlocking = (dx: number, dz: number) => {
      const nextX = camera.position.x + dx
      const nextZ = camera.position.z + dz
      const limit = SITE.sideM / 2 - 3.2
      if (Math.abs(nextX) > limit || Math.abs(nextZ) > limit) return true
      const distance = Math.hypot(dx, dz)
      if (distance < 0.0001) return false

      const moveX = dx / distance
      const moveZ = dz / distance
      const heights = [0.55, 1.15]
      const angles = [-SIDE_RAY_ANGLE, 0, SIDE_RAY_ANGLE]

      for (const height of heights) {
        for (const angle of angles) {
          const cos = Math.cos(angle)
          const sin = Math.sin(angle)
          const dirX = moveX * cos - moveZ * sin
          const dirZ = moveX * sin + moveZ * cos
          origin.current.set(camera.position.x, height, camera.position.z)
          rayDir.current.set(dirX, 0, dirZ)
          raycaster.current.set(origin.current, rayDir.current)
          raycaster.current.far = COLLISION_DIST
          const hits = raycaster.current.intersectObjects(scene.children, true)
          const blocked = hits.some(hit => {
            if (hit.distance > COLLISION_DIST || hit.point.y < 0.15 || hit.point.y > 1.85) return false
            const material = (hit.object as THREE.Mesh).material
            if (!material) return false
            const materials = Array.isArray(material) ? material : [material]
            return materials.some(item => !item.transparent || item.opacity > 0.08)
          })
          if (blocked) return true
        }
      }
      return false
    }

    const dx = velocity.current.x * delta
    const dz = velocity.current.z * delta
    if (!isBlocking(dx, dz)) {
      camera.position.x += dx
      camera.position.z += dz
    } else {
      if (!isBlocking(dx, 0)) camera.position.x += dx
      else velocity.current.x = 0
      if (!isBlocking(0, dz)) camera.position.z += dz
      else velocity.current.z = 0
    }

    const horizontalSpeed = Math.hypot(velocity.current.x, velocity.current.z)
    const moving = horizontalSpeed > 0.15
    if (moving) bobPhase.current += delta * 9
    const bob = moving ? Math.sin(bobPhase.current) * 0.028 : 0
    camera.position.y = WALK_EYE_HEIGHT + bob

    const headingRad = Math.atan2(forward.current.x, forward.current.z)
    const zoneId = getZoneAtScenePoint(camera.position.x, camera.position.z)
    const place = getNearestWalkPlace(camera.position.x, camera.position.z)
    const placeName = place?.name ?? null
    reportAccum.current += delta
    const prev = lastReport.current
    const changed = prev.zoneId !== zoneId
      || prev.placeName !== placeName
      || prev.locked !== locked
      || prev.moving !== moving
      || Math.abs(prev.heading - headingRad) > 0.04
    if (onStateChange && (changed || reportAccum.current > 0.2)) {
      reportAccum.current = 0
      lastReport.current = { zoneId, placeName, locked, heading: headingRad, moving }
      onStateChange({ headingRad, zoneId, placeName, locked, moving })
    }
  })

  return null
}
