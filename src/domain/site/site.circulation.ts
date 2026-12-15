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

export type MobilityRect = {
  id: string
  x: number
  y: number
  width: number
  depth: number
  kind: 'parking' | 'turning'
}

const EPSILON = 0.01
const MIN_ACCESS_CONTACT_M = SITE_GEOMETRY.roadWidthScreeningM
const roadX = (SITE_GEOMETRY.interiorSideM - SITE_GEOMETRY.roadWidthScreeningM) / 2
const roadEndY = 86.184

/**
 * Batch 08 candidate: a 5 m south-entry road, an entrance parking pocket,
 * and a turning head at the road terminus. This is a feasibility candidate,
 * not a surveyed or vehicle-swept-path-validated design.
 */
export const CIRCULATION_CANDIDATE = {
  gate: {
    side: 'south' as const,
    centreXM: SITE_GEOMETRY.interiorSideM / 2,
    widthM: SITE_GEOMETRY.roadWidthScreeningM,
  },
  roads: [
    {
      id: 'main-access-road',
      x: roadX,
      y: 0,
      width: SITE_GEOMETRY.roadWidthScreeningM,
      depth: roadEndY,
      widthM: SITE_GEOMETRY.roadWidthScreeningM,
      status: 'candidate',
    },
  ] satisfies RoadRect[],
  parking: [
    {
      id: 'entrance-parking',
      x: roadX - 20,
      y: 0,
      width: 20,
      depth: 18,
      kind: 'parking',
    },
  ] satisfies MobilityRect[],
  turningAreas: [
    {
      id: 'north-turning-head',
      x: roadX,
      y: roadEndY,
      width: 18,
      depth: 18,
      kind: 'turning',
    },
  ] satisfies MobilityRect[],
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

function rectanglesConnect(a: Rect, b: Rect, minimumContactM = MIN_ACCESS_CONTACT_M): boolean {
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

function connectedIds(rectangles: Rect[], gateApproach: Rect): Set<string> {
  const byId = new Map(rectangles.map(rect=>[('id' in rect ? rect.id : ''),rect]))
  const connected = new Set<string>()
  const queue = rectangles
    .filter(rect=>rectanglesConnect(rect,gateApproach))
    .map(rect=>('id' in rect ? rect.id : ''))
  while (queue.length) {
    const id=queue.shift()!
    if (!id || connected.has(id)) continue
    connected.add(id)
    const rect=byId.get(id)!
    for (const other of rectangles) {
      const otherId='id' in other ? other.id : ''
      if (otherId && !connected.has(otherId) && rectanglesConnect(rect,other)) queue.push(otherId)
    }
  }
  return connected
}

export function auditCirculation() {
  const roads = CIRCULATION_CANDIDATE.roads
  const parking = CIRCULATION_CANDIDATE.parking
  const turningAreas = CIRCULATION_CANDIDATE.turningAreas
  const allMobility = [...roads,...parking,...turningAreas]
  const gate = CIRCULATION_CANDIDATE.gate
  const gateApproach: Rect = {
    x: gate.centreXM-gate.widthM/2,
    y: -SITE_GEOMETRY.clearanceM,
    width: gate.widthM,
    depth: SITE_GEOMETRY.clearanceM,
  }
  const connectedRoadIdsFromGate = connectedIds(roads,gateApproach)
  const connectedMobilityIdsFromGate = connectedIds(allMobility,gateApproach)
  const roadAreaM2 = rectanglesUnionArea(roads)
  const parkingAreaM2 = rectanglesUnionArea(parking)
  const turningAreaM2 = rectanglesUnionArea(turningAreas)
  const mobilityAreaM2 = rectanglesUnionArea(allMobility)
  const roadZoneConflicts = SITE_GEOMETRY.zones.flatMap(zone => roads
    .map(road => ({zoneId:zone.id,roadId:road.id,overlapM2:intersectionArea(zone,road)}))
    .filter(conflict => conflict.overlapM2 > EPSILON))
  const mobilityZoneConflicts = SITE_GEOMETRY.zones.flatMap(zone => allMobility
    .map(rect => ({zoneId:zone.id,mobilityId:rect.id,overlapM2:intersectionArea(zone,rect)}))
    .filter(conflict => conflict.overlapM2 > EPSILON))
  const zoneAccess = SITE_GEOMETRY.zones.map(zone => {
    const touchingRoads = roads.filter(road =>
      intersectionArea(zone,road) <= EPSILON &&
      sharedBoundaryLength(zone,road) >= Math.min(road.widthM,MIN_ACCESS_CONTACT_M))
    const connectedTouchingRoads = touchingRoads.filter(road =>
      connectedRoadIdsFromGate.has(road.id))
    const nearestGapM = Math.min(...roads.map(road => rectangleGap(zone, road)))
    const frontageM = Math.max(0,...connectedTouchingRoads.map(road=>sharedBoundaryLength(zone,road)))
    return {
      zoneId: zone.id,
      nearestGapM,
      frontageM,
      touchesGateConnectedRoad: connectedTouchingRoads.length>0,
      roadIds: connectedTouchingRoads.map(road=>road.id),
    }
  })
  const allMobilityInsideEnvelope = allMobility.every(rect =>
    rect.x >= 0 && rect.y >= 0 &&
    rect.x+rect.width <= SITE_GEOMETRY.interiorSideM &&
    rect.y+rect.depth <= SITE_GEOMETRY.interiorSideM)
  const mobilityConnectedToGate = connectedMobilityIdsFromGate.size === allMobility.length
  const parkingConnectedToRoad = parking.every(rect=>connectedMobilityIdsFromGate.has(rect.id))
  const turningConnectedToRoad = turningAreas.every(rect=>connectedMobilityIdsFromGate.has(rect.id))

  return {
    roadAreaM2,
    parkingAreaM2,
    turningAreaM2,
    mobilityAreaM2,
    mobilityBudgetM2: 1200,
    mobilityBudgetRemainingM2: 1200 - mobilityAreaM2,
    screeningWidthM: SITE_GEOMETRY.roadWidthScreeningM,
    candidateWidthM: roads.length ? Math.min(...roads.map(road=>road.widthM)) : 0,
    widthMeetsScreeningTarget: roads.length>0 &&
      roads.every(road => road.widthM >= SITE_GEOMETRY.roadWidthScreeningM),
    gateConnectedRoadCount: connectedRoadIdsFromGate.size,
    totalRoadCount: roads.length,
    connectedMobilityCount: connectedMobilityIdsFromGate.size,
    totalMobilityCount: allMobility.length,
    mobilityConnectedToGate,
    parkingConnectedToRoad,
    turningConnectedToRoad,
    allMobilityInsideEnvelope,
    roadZoneConflicts,
    mobilityZoneConflicts,
    zoneAccess,
    connectedZoneCount: zoneAccess.filter(item => item.touchesGateConnectedRoad).length,
    totalZoneCount: zoneAccess.length,
    minimumZoneFrontageM: Math.min(...zoneAccess.map(item=>item.frontageM)),
    completeZoneAccess: zoneAccess.every(item => item.touchesGateConnectedRoad) &&
      roadZoneConflicts.length===0 && mobilityZoneConflicts.length===0,
    noRoadZoneConflicts: roadZoneConflicts.length===0,
    noMobilityZoneConflicts: mobilityZoneConflicts.length===0,
    withinMobilityBudget: mobilityAreaM2 <= 1200,
    status: 'candidate-only' as const,
  }
}
