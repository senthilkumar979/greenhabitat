import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { SITE } from '../../data'
import type { ZoneId } from '../../domain/types'
import { getSceneZoneCenter } from '../../domain/site/site.geometry'

export function FirstPersonWalker({selected,tourJumpKey}:{selected:ZoneId;tourJumpKey:number}) {
  const { camera, scene } = useThree()
  const keys = useRef(new Set<string>())
  const velocity = useRef(new THREE.Vector3())
  const raycaster = useRef(new THREE.Raycaster())
  const forward = useRef(new THREE.Vector3())
  const right = useRef(new THREE.Vector3())
  const origin = useRef(new THREE.Vector3())
  const direction = useRef(new THREE.Vector3())

  useEffect(() => {
    const centre = getSceneZoneCenter(selected)
    const offsets:Record<ZoneId,{x:number;z:number;yaw:number}> = {
      campus:{x:0,z:18.0,yaw:0},
      villa:{x:0,z:8,yaw:0},
      pond:{x:0,z:12,yaw:0},
      poultry:{x:12,z:7,yaw:0},
      livestock:{x:-13,z:4,yaw:0},
      cultivation:{x:13,z:2,yaw:0},
      utilities:{x:-4,z:5,yaw:0},
      mobility:{x:0,z:0,yaw:Math.PI},
      buffer:{x:-8,z:0,yaw:Math.PI}
    }
    const offset=offsets[selected]
    camera.position.set(centre[0]+offset.x,1.65,centre[2]+offset.z)
    camera.rotation.order = 'YXZ'
    camera.up.set(0,1,0)
    camera.rotation.set(0,offset.yaw,0)
    const onKeyDown = (event: KeyboardEvent) => {
      if (['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight'].includes(event.code)) {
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
  }, [camera,selected,tourJumpKey])

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05)
    if (!document.pointerLockElement) {
      velocity.current.set(0, 0, 0)
      return
    }
    const pressed = keys.current
    const forwardInput = Number(pressed.has('KeyW') || pressed.has('ArrowUp')) - Number(pressed.has('KeyS') || pressed.has('ArrowDown'))
    const sideInput = Number(pressed.has('KeyD') || pressed.has('ArrowRight')) - Number(pressed.has('KeyA') || pressed.has('ArrowLeft'))
    camera.getWorldDirection(forward.current)
    forward.current.y = 0
    forward.current.normalize()
    right.current.crossVectors(forward.current, camera.up).normalize()
    direction.current.copy(forward.current).multiplyScalar(forwardInput).addScaledVector(right.current, sideInput)
    if (direction.current.lengthSq() > 1) direction.current.normalize()
    const speed = pressed.has('ShiftLeft') || pressed.has('ShiftRight') ? 5.2 : 2.8
    velocity.current.lerp(direction.current.clone().multiplyScalar(speed), Math.min(1, delta * 11))

    const canMove = (dx: number, dz: number) => {
      const nextX = camera.position.x + dx
      const nextZ = camera.position.z + dz
      const limit = SITE.sideM / 2 - 3.2
      if (Math.abs(nextX) > limit || Math.abs(nextZ) > limit) return false
      const distance = Math.hypot(dx, dz)
      if (distance < 0.0001) return true
      origin.current.set(camera.position.x, 0.9, camera.position.z)
      direction.current.set(dx / distance, 0, dz / distance)
      raycaster.current.set(origin.current, direction.current)
      raycaster.current.far = 0.72
      const hits = raycaster.current.intersectObjects(scene.children, true)
      return !hits.some(hit => {
        if (hit.distance > 0.72 || hit.point.y < 0.2 || hit.point.y > 1.65) return false
        const material = (hit.object as THREE.Mesh).material
        if (!material) return false
        const materials = Array.isArray(material) ? material : [material]
        return materials.some(item => !item.transparent || item.opacity > 0.08)
      })
    }
    const dx = velocity.current.x * delta
    const dz = velocity.current.z * delta
    if (canMove(dx, 0)) camera.position.x += dx
    if (canMove(0, dz)) camera.position.z += dz
    camera.position.y = 1.7
  })
  return null
}
