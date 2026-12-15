import { SITE_GEOMETRY, rectangleGap } from './site.geometry'

export type RoadRect = {
  id: string
  x: number
  y: number
  width: number
  depth: number
  widthM: number
  status: 'candidate' | 'approved'
}

/**
 * Batch 06's east-side spine, retained as a diagnostic candidate only.
 * Coordinates use the same south-west-origin interior system as site.geometry.
 */
export const CIRCULATION_CANDIDATE = {
  gate: {
    side: 'south' as const,
    centreXM: SITE_GEOMETRY.interiorSideM - 1.5,
  },
  roads: [
    {
      id: 'east-spine',
      x: SITE_GEOMETRY.interiorSideM - 3,
      y: 0,
      width: 3,
      depth: SITE_GEOMETRY.interiorSideM,
      widthM: 3,
      status: 'candidate',
    },
  ] satisfies RoadRect[],
}

export function auditCirculation() {
  const roads = CIRCULATION_CANDIDATE.roads
  const roadAreaM2 = roads.reduce((sum, road) => sum + road.width * road.depth, 0)
  const zoneAccess = SITE_GEOMETRY.zones.map(zone => {
    const nearestGapM = Math.min(...roads.map(road => rectangleGap(zone, road)))
    return { zoneId: zone.id, nearestGapM, touchesCandidateRoad: nearestGapM <= 0.01 }
  })
  return {
    roadAreaM2,
    mobilityBudgetM2: 1200,
    screeningWidthM: SITE_GEOMETRY.roadWidthScreeningM,
    candidateWidthM: roads.length === 1 ? roads[0].widthM : Math.min(...roads.map(road => road.widthM)),
    widthMeetsScreeningTarget: roads.every(road => road.widthM >= SITE_GEOMETRY.roadWidthScreeningM),
    mobilityBudgetRemainingM2: 1200 - roadAreaM2,
    zoneAccess,
    connectedZoneCount: zoneAccess.filter(item => item.touchesCandidateRoad).length,
    totalZoneCount: zoneAccess.length,
    completeZoneAccess: zoneAccess.every(item => item.touchesCandidateRoad),
    status: 'candidate-only' as const,
  }
}
