import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group } from 'three'

interface AnimalIdleOptions {
  /** Base yaw already applied to the animal. */
  baseYaw: number
  /** Unique phase so animals don't move in sync. */
  phase?: number
  /** 0–1 scale for how strong the motion is. */
  intensity?: number
  /** How often grazing/pecking bursts happen. */
  eatSpeed?: number
  /** Extra pitch while eating (cows/goats graze lower than hens). */
  eatPitch?: number
}

/** Subtle sway + occasional head-down eating/pecking. Keeps feet planted. */
export function useAnimalIdle({
  baseYaw,
  phase = 0,
  intensity = 1,
  eatSpeed = 0.2,
  eatPitch = 0.1,
}: AnimalIdleOptions) {
  const ref = useRef<Group>(null)

  useFrame(({ clock }) => {
    const g = ref.current
    if (!g) return
    const t = clock.elapsedTime
    const cycle = (t * eatSpeed + phase) % 11
    const isEating = cycle < 3.4
    const sway = Math.sin(t * 0.5 + phase) * 0.018 * intensity
    const bob = Math.sin(t * (isEating ? 2.6 : 0.65) + phase) * (isEating ? 0.01 : 0.003) * intensity
    const pitch = isEating
      ? eatPitch * intensity + Math.sin(t * 3.1 + phase) * eatPitch * 0.45 * intensity
      : Math.sin(t * 0.32 + phase) * 0.012 * intensity
    g.rotation.x = pitch
    g.rotation.y = baseYaw + sway
    g.position.y = bob
  })

  return ref
}
