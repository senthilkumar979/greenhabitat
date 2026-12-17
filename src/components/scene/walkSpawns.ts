import type { ZoneId } from '../../domain/types'
import { getSceneZoneCenter } from '../../domain/site/site.geometry'

export const WALK_EYE_HEIGHT = 1.7

export interface WalkSpawn {
  /** Offset from zone centre in scene X/Z. */
  x: number
  z: number
  /** If set, yaw faces this world direction; otherwise faces zone centre. */
  yaw?: number
}

/**
 * Curated clear pads for tour teleports — courtyard entry, service fronts,
 * and road-adjacent approaches rather than envelope centres.
 */
export const WALK_SPAWNS: Record<ZoneId, WalkSpawn> = {
  campus: { x: 0, z: 18.0 },
  villa: { x: 0, z: 8.2, yaw: 0 },
  pond: { x: 0, z: 11.5 },
  poultry: { x: 5, z: 8.5 },
  livestock: { x: -13, z: 5.5 },
  cultivation: { x: 0, z: 10.5 },
  /** In front of workshop door, facing −Z into the barn. */
  utilities: { x: -4, z: 6.4, yaw: 0 },
  mobility: { x: 0, z: 42, yaw: 0 },
  buffer: { x: -40, z: 0, yaw: Math.PI / 2 },
}

export function getWalkSpawnPose(zoneId: ZoneId): {
  position: [number, number, number]
  yaw: number
} {
  const centre = getSceneZoneCenter(zoneId === 'mobility' || zoneId === 'buffer' ? 'campus' : zoneId)
  const spawn = WALK_SPAWNS[zoneId]

  if (zoneId === 'mobility') {
    // South main entrance: look north (−Z) into the site along the access road.
    const position: [number, number, number] = [0, WALK_EYE_HEIGHT, 50.092]
    return { position, yaw: 0 }
  }

  if (zoneId === 'buffer') {
    const position: [number, number, number] = [-44, WALK_EYE_HEIGHT, 0]
    return { position, yaw: Math.PI / 2 }
  }

  const position: [number, number, number] = [
    centre[0] + spawn.x,
    WALK_EYE_HEIGHT,
    centre[2] + spawn.z,
  ]

  const yaw = spawn.yaw ?? Math.atan2(centre[0] - position[0], centre[2] - position[2])
  return { position, yaw }
}
