import type { ZoneId } from '../types'

/**
 * Batch 08 candidate geometry. Coordinates are metres from the south-west
 * corner of the provisional 3 m clearance envelope. X increases east; Y north.
 * All dimensions remain conceptual until a boundary survey is available.
 */
export const SITE_GEOMETRY = {
  sideM: 110.184,
  clearanceM: 3,
  interiorSideM: 104.184,
  roadWidthScreeningM: 5,
  zones: [
    { id: 'campus', x: 54.592, y: 0, width: 40, depth: 40, label: 'Circular campus' },
    { id: 'pond', x: 54.592, y: 40, width: 40, depth: 20, label: 'Fish pond' },
    { id: 'utilities', x: 54.592, y: 60, width: 30, depth: 18, label: 'Utilities & storage' },
    { id: 'livestock', x: 0, y: 18, width: 49.592, depth: 25, label: 'Dairy & goats' },
    { id: 'poultry', x: 0, y: 43, width: 49.592, depth: 18, label: 'Poultry system' },
    { id: 'villa', x: 19.592, y: 61, width: 30, depth: 18, label: 'Private villa' },
    { id: 'cultivation', x: 0, y: 79, width: 49.592, depth: 25.184, label: 'Fodder & cultivation' },
  ] satisfies Array<{id: ZoneId; x:number; y:number; width:number; depth:number; label:string}>,
} as const

export type SiteRect = (typeof SITE_GEOMETRY.zones)[number]

export function getZoneRect(id: ZoneId) {
  return SITE_GEOMETRY.zones.find(zone => zone.id === id)!
}

/** Convert the canonical local rectangle centre to centred Three.js X/Z. */
export function getSceneRectCenter(rect: {x:number;y:number;width:number;depth:number}): [number, number, number] {
  const half = SITE_GEOMETRY.sideM / 2
  return [
    SITE_GEOMETRY.clearanceM + rect.x + rect.width / 2 - half,
    0,
    half - (SITE_GEOMETRY.clearanceM + rect.y + rect.depth / 2),
  ]
}

export function getSceneZoneCenter(id: ZoneId): [number, number, number] {
  const zone = getZoneRect(id)
  return getSceneRectCenter({x:zone.x,y:zone.y,width:zone.width,depth:zone.depth})
}

/** Convert centred Three.js X/Z back to SW-origin interior metres (X east, Y north). */
export function scenePointToLocal(sceneX: number, sceneZ: number): { x: number; y: number } {
  const half = SITE_GEOMETRY.sideM / 2
  return {
    x: sceneX + half - SITE_GEOMETRY.clearanceM,
    y: half - sceneZ - SITE_GEOMETRY.clearanceM,
  }
}

function pointInRect(
  point: { x: number; y: number },
  rect: { x: number; y: number; width: number; depth: number },
): boolean {
  return point.x >= rect.x && point.x <= rect.x + rect.width
    && point.y >= rect.y && point.y <= rect.y + rect.depth
}

/** Resolve which programme zone contains a scene-space point, or the nearest zone. */
export function getZoneAtScenePoint(sceneX: number, sceneZ: number): ZoneId {
  const local = scenePointToLocal(sceneX, sceneZ)
  const containing = SITE_GEOMETRY.zones.find(zone => pointInRect(local, zone))
  if (containing) return containing.id

  let nearest: ZoneId = SITE_GEOMETRY.zones[0].id
  let best = Number.POSITIVE_INFINITY
  for (const zone of SITE_GEOMETRY.zones) {
    const cx = zone.x + zone.width / 2
    const cy = zone.y + zone.depth / 2
    const distance = Math.hypot(local.x - cx, local.y - cy)
    if (distance < best) {
      best = distance
      nearest = zone.id
    }
  }
  return nearest
}

export function rectangleGap(
  a: {x:number;y:number;width:number;depth:number},
  b: {x:number;y:number;width:number;depth:number},
): number {
  const dx = Math.max(0, a.x-(b.x+b.width), b.x-(a.x+a.width))
  const dy = Math.max(0, a.y-(b.y+b.depth), b.y-(a.y+a.depth))
  return Math.hypot(dx,dy)
}

export function rectangleIntersectionArea(a: SiteRect, b: SiteRect): number {
  return Math.max(0, Math.min(a.x+a.width,b.x+b.width)-Math.max(a.x,b.x)) *
    Math.max(0, Math.min(a.y+a.depth,b.y+b.depth)-Math.max(a.y,b.y))
}

export function auditZoneAdjacencies() {
  const { zones } = SITE_GEOMETRY
  return zones.flatMap((a, index) => zones.slice(index + 1).flatMap(b => {
    const verticalOverlap = Math.max(0,
      Math.min(a.y + a.depth, b.y + b.depth) - Math.max(a.y, b.y))
    const horizontalOverlap = Math.max(0,
      Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x))
    const verticalTouch = Math.abs(a.x + a.width - b.x) <= 1e-6 ||
      Math.abs(b.x + b.width - a.x) <= 1e-6
    const horizontalTouch = Math.abs(a.y + a.depth - b.y) <= 1e-6 ||
      Math.abs(b.y + b.depth - a.y) <= 1e-6
    const sharedBoundaryM = Math.max(
      verticalTouch ? verticalOverlap : 0,
      horizontalTouch ? horizontalOverlap : 0,
    )
    return sharedBoundaryM > 1e-6
      ? [{ zoneA: a.id, zoneB: b.id, sharedBoundaryM }]
      : []
  }))
}

export function auditSiteGeometry() {
  const { zones, interiorSideM } = SITE_GEOMETRY
  const overlaps = zones.flatMap((a, i) => zones.slice(i+1)
    .filter(b => rectangleIntersectionArea(a,b) > 1e-6)
    .map(b => ({ a:a.id, b:b.id, areaM2:rectangleIntersectionArea(a,b) })))
  const outOfBounds = zones.filter(z => z.x < 0 || z.y < 0 ||
    z.x+z.width > interiorSideM || z.y+z.depth > interiorSideM).map(z => z.id)
  const placedAreaM2 = zones.reduce((sum,z) => sum+z.width*z.depth,0)
  return {
    overlaps,
    outOfBounds,
    placedAreaM2,
    interiorAreaM2: interiorSideM*interiorSideM,
    residualInteriorM2: interiorSideM*interiorSideM-placedAreaM2,
    allZonesInsideEnvelope: outOfBounds.length===0,
    zonesDoNotOverlap: overlaps.length===0,
  }
}
