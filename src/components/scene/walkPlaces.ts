import { getSceneZoneCenter } from '../../domain/site/site.geometry'
import type { ZoneId } from '../../domain/types'

export interface WalkPlace {
  id: string
  name: string
  zoneId: ZoneId
  /** Scene XZ centre of the place. */
  x: number
  z: number
  /** Match radius in metres — closer places win when overlapping. */
  radius: number
}

function at(zoneId: ZoneId, localX: number, localZ: number, name: string, radius: number, id?: string): WalkPlace {
  const [cx, , cz] = getSceneZoneCenter(zoneId)
  return {
    id: id ?? name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    name,
    zoneId,
    x: cx + localX,
    z: cz + localZ,
    radius,
  }
}

/**
 * Named buildings / spots for walk HUD “You are near”.
 * Local offsets match the scene groups under each zone centre.
 */
export const WALK_PLACES: WalkPlace[] = [
  // Campus
  at('campus', 0, 16.8, 'Campus entrance', 6),
  at('campus', 0, 0, 'ODC campus courtyard', 12),

  // Pond
  at('pond', 0, 0, 'Aquaculture pond', 10),
  at('pond', 0, 8.8, 'Pond equipment room', 5),
  at('pond', 15, 0, 'Pond aerator', 4),

  // Utilities
  at('utilities', -4, -2, 'Workshop / godown', 7),
  at('utilities', 10.5, -3, 'Water storage tanks', 6),
  at('utilities', 8, 4.5, 'Solar inverter / controls', 5),
  at('utilities', 5, 3, 'Solar array', 6),

  // Livestock
  at('livestock', -14, -3.2, 'Cattle shelter', 8),
  at('livestock', 3, -3.2, 'Goat shelter', 7),
  at('livestock', -22, -8, 'Feed / tool store', 5),
  at('livestock', 11, -8, 'Farm utility store', 5),
  at('livestock', -22.5, 8.5, 'Livestock loading ramp', 5),
  at('livestock', 17, 7.2, 'Composting bays', 6),

  // Poultry
  at('poultry', 12, 0, 'Hen house', 7),
  at('poultry', 20.1, -0.2, 'Egg collection / hygiene', 5),
  at('poultry', 12, 7.4, 'Poultry hygiene entry', 5),
  at('poultry', -8, 0, 'Poultry paddocks', 10),

  // Villa
  at('villa', 0, 0, 'Private family villa', 8),
  at('villa', -(15 + 7.2), 0, 'Kids play area', 8),

  // Cultivation
  at('cultivation', 13, -4.8, 'Greenhouse', 7),
  at('cultivation', 20.8, 2.2, 'Potting / crop handling', 5),
  at('cultivation', -12, 4, 'Fodder plots', 8),
  at('cultivation', 0, 6, 'Vegetable plots', 7),
  at('cultivation', -18, -6, 'Tree-crop belts', 7),

  // Shared circulation — scene centres from CIRCULATION_CANDIDATE
  { id: 'main-road', name: 'Main access road', zoneId: 'mobility', x: 0, z: 9.09, radius: 5 },
  { id: 'parking', name: 'Entrance parking', zoneId: 'mobility', x: -12.5, z: 43.09, radius: 9 },
  { id: 'turning', name: 'Turning head', zoneId: 'mobility', x: 6.5, z: -43.09, radius: 9 },
]

/** Nearest named place within its radius, or null if none. */
export function getNearestWalkPlace(sceneX: number, sceneZ: number): WalkPlace | null {
  let best: WalkPlace | null = null
  let bestDist = Number.POSITIVE_INFINITY
  for (const place of WALK_PLACES) {
    const dist = Math.hypot(sceneX - place.x, sceneZ - place.z)
    if (dist > place.radius) continue
    // Prefer tighter matches when radii overlap.
    const score = dist / place.radius
    const bestScore = best ? bestDist / best.radius : Number.POSITIVE_INFINITY
    if (score < bestScore || (score === bestScore && dist < bestDist)) {
      best = place
      bestDist = dist
    }
  }
  return best
}
