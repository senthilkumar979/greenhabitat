import type { ZoneId } from '../../data'

/**
 * Canonical site geometry. Coordinates are metres from the south-west
 * corner of the provisional 3 m clearance envelope (not the property line).
 * X increases east; Y increases north. 2D and 3D views must consume this file.
 */
export const SITE_GEOMETRY = {
  sideM: 110.184,
  clearanceM: 3,
  interiorSideM: 104.184,
  roadWidthScreeningM: 5,
  zones: [
    { id: 'cultivation', x: 0, y: 0, width: 70, depth: 40, label: 'Fodder & cultivation' },
    { id: 'campus', x: 0, y: 40, width: 40, depth: 40, label: 'Circular campus' },
    { id: 'livestock', x: 70, y: 0, width: 30, depth: 50, label: 'Dairy & goats' },
    { id: 'poultry', x: 0, y: 80, width: 50, depth: 22, label: 'Poultry system' },
    { id: 'pond', x: 40, y: 40, width: 25, depth: 40, label: 'Fish pond' },
    { id: 'villa', x: 65, y: 50, width: 26, depth: 25, label: 'Private villa' },
    { id: 'utilities', x: 65, y: 75, width: 25, depth: 26, label: 'Utilities' },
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
