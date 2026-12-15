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

const EPSILON = 0.01
const MIN_CONTACT_M = 1

/**
 * Batch 07's east-side spine is deliberately retained as a rejected baseline.
 * Coordinates use the south-west-origin interior system from site.geometry.
 * Future candidate networks should be added here only after a layout audit.
 */
export const CIRCULATION_CANDIDATE = {
  gate: {
    side: 'south' as const,
    centreXM: SITE_GEOMETRY.interiorSideM - 1.5,
    widthM: 3,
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

type Rect = { x:number; y:number; width:number; depth:number }

function intersectionArea(a: Rect, b: Rect): number {
  return Math.max(0, Math.min(a.x+a.width,b.x+b.width)-Math.max(a.x,b.x)) *
    Math.max(0, Math.min(a.y+a.depth,b.y+b.depth)-Math.max(a.y,b.y))
}

/** Length of a shared straight boundary; corner-only contact returns zero. */
function sharedBoundaryLength(a: Rect, b: Rect): number {
  const verticalOverlap = Math.max(0,
    Math.min(a.y+a.depth,b.y+b.depth)-Math.max(a.y,b.y))
  const horizontalOverlap = Math.max(0,
    Math.min(a.x+a.width,b.x+b.width)-Math.max(a.x,b.x))
  const verticalTouch = Math.abs(a.x+a.width-b.x) <= EPSILON ||
    Math.abs(b.x+b.width-a.x) <= EPSILON
  const horizontalTouch = Math.abs(a.y+a.depth-b.y) <= EPSILON ||
    Math.abs(b.y+b.depth-a.y) <= EPSILON
  return Math.max(verticalTouch ? verticalOverlap : 0,
    horizontalTouch ? horizontalOverlap : 0)
}

function rectanglesConnect(a: Rect, b: Rect, minimumContactM = MIN_CONTACT_M): boolean {
  return intersectionArea(a,b) > EPSILON ||
    sharedBoundaryLength(a,b) >= minimumContactM
}

/** Exact axis-aligned union area, including triple and higher-order overlaps. */
function rectanglesUnionArea(rectangles: Rect[]): number {
  if (!rectangles.length) return 0
  const xs = [...new Set(rectangles.flatMap(r => [r.x,r.x+r.width]))].sort((a,b)=>a-b)
  const ys = [...new Set(rectangles.flatMap(r => [r.y,r.y+r.depth]))].sort((a,b)=>a-b)
  let area = 0
  for (let xi=0; xi<xs.length-1; xi++) {
    for (let yi=0; yi<ys.length-1; yi++) {
      const x=(xs[xi]+xs[xi+1])/2
      const y=(ys[yi]+ys[yi+1])/2
      if (rectangles.some(r=>x>r.x && x<r.x+r.width &&
        y>r.y && y<r.y+r.depth)) {
        area += (xs[xi+1]-xs[xi])*(ys[yi+1]-ys[yi])
      }
    }
  }
  return area
}

function connectedRoadIds(roads: RoadRect[], gateApproach: Rect): Set<string> {
  const byId = new Map(roads.map(road=>[road.id,road]))
  const connected = new Set<string>()
  const queue = roads.filter(road=>rectanglesConnect(road,gateApproach)).map(road=>road.id)
  while (queue.length) {
    const id=queue.shift()!
    if (connected.has(id)) continue
    connected.add(id)
    const road=byId.get(id)!
    for (const other of roads) {
      if (!connected.has(other.id) && rectanglesConnect(road,other)) queue.push(other.id)
    }
  }
  return connected
}

export function auditCirculation() {
  const roads = CIRCULATION_CANDIDATE.roads
  const gate = CIRCULATION_CANDIDATE.gate
  const gateApproach: Rect = {
    x: gate.centreXM-gate.widthM/2,
    y: -SITE_GEOMETRY.clearanceM,
    width: gate.widthM,
    depth: SITE_GEOMETRY.clearanceM,
  }
  const connectedRoadIdsFromGate = connectedRoadIds(roads,gateApproach)
  const roadAreaM2 = rectanglesUnionArea(roads)
  const roadZoneConflicts = SITE_GEOMETRY.zones.flatMap(zone => roads
    .map(road => ({zoneId:zone.id,roadId:road.id,overlapM2:intersectionArea(zone,road)}))
    .filter(conflict => conflict.overlapM2 > EPSILON))
  const zoneAccess = SITE_GEOMETRY.zones.map(zone => {
    // A road must meet the zone boundary across its usable carriageway width;
    // road penetration is reported as a conflict, not counted as access.
    const touchingRoads = roads.filter(road =>
      intersectionArea(zone,road) <= EPSILON &&
      sharedBoundaryLength(zone,road) >= Math.min(road.widthM,SITE_GEOMETRY.roadWidthScreeningM))
    const connectedTouchingRoads = touchingRoads.filter(road =>
      connectedRoadIdsFromGate.has(road.id))
    const nearestGapM = Math.min(...roads.map(road => rectangleGap(zone, road)))
    return {
      zoneId: zone.id,
      nearestGapM,
      touchesCandidateRoad: touchingRoads.length>0,
      touchesGateConnectedRoad: connectedTouchingRoads.length>0,
      roadIds: connectedTouchingRoads.map(road=>road.id),
    }
  })
  return {
    roadAreaM2,
    mobilityBudgetM2: 1200,
    screeningWidthM: SITE_GEOMETRY.roadWidthScreeningM,
    candidateWidthM: roads.length ? Math.min(...roads.map(road=>road.widthM)) : 0,
    widthMeetsScreeningTarget: roads.length>0 &&
      roads.every(road => road.widthM >= SITE_GEOMETRY.roadWidthScreeningM),
    mobilityBudgetRemainingM2: 1200 - roadAreaM2,
    gateConnectedRoadCount: connectedRoadIdsFromGate.size,
    totalRoadCount: roads.length,
    roadZoneConflicts,
    zoneAccess,
    connectedZoneCount: zoneAccess.filter(item => item.touchesGateConnectedRoad).length,
    totalZoneCount: zoneAccess.length,
    completeZoneAccess: zoneAccess.every(item => item.touchesGateConnectedRoad) && roadZoneConflicts.length===0,
    noRoadZoneConflicts: roadZoneConflicts.length===0,
    status: 'candidate-only' as const,
  }
}
