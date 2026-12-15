const EPS = 1e-7
const SIDE = 110.184
const CLEAR = 3
const CORE = { x: CLEAR, y: CLEAR, w: SIDE - CLEAR * 2, h: SIDE - CLEAR * 2 }

const zones = [
  { id: 'campus', x: 3, y: 3, w: 40, h: 40, area: 1600, module: [40, 40] },
  { id: 'cultivation', x: 3, y: 43, w: 70, h: 40, area: 2800, module: [70, 40] },
  { id: 'poultry', x: 18, y: 85.184, w: 50, h: 22, area: 1100, module: [50, 22] },
  { id: 'pond', x: 48, y: 3, w: 25, h: 40, area: 1000, module: [25, 40] },
  { id: 'utilities', x: 76, y: 3, w: 26, h: 25, area: 650, module: [25, 26] },
  { id: 'villa', x: 76, y: 28, w: 26, h: 25, area: 650, module: [26, 25] },
  { id: 'livestock', x: 76, y: 53, w: 30, h: 50, area: 1500, module: [30, 50] },
]

const roads = [
  { id: 'west-lane', x: 0, y: 3, w: 3, h: 107.184 },
  { id: 'service-spine', x: 73, y: 3, w: 3, h: 107.184 },
  { id: 'north-connector', x: 0, y: 107.184, w: 110.184, h: 3 },
  { id: 'south-gate', x: 0, y: 0, w: 3, h: 3 },
]

const parking = { x: 3, y: 91.4944, w: 15, h: 15.6896 }
const parkingStalls = Array.from({ length: 6 }, (_, index) => ({
  id: `stall-${index + 1}`,
  x: 3 + index * 2.5,
  y: 102.184,
  w: 2.5,
  h: 5,
}))
const parkingAisle = { x: 3, y: 96.184, w: 15, h: 6 }
const parkingLandscapeMargin = { x: 3, y: 91.4944, w: 15, h: 4.6896 }

function area(rect) {
  return rect.w * rect.h
}

function overlapArea(a, b) {
  const width = Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x))
  const height = Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y))
  return width * height
}

function sharedEdgeLength(a, b) {
  const verticalOverlap = Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y))
  const horizontalOverlap = Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x))
  if (Math.abs(a.x + a.w - b.x) < EPS || Math.abs(b.x + b.w - a.x) < EPS) return verticalOverlap
  if (Math.abs(a.y + a.h - b.y) < EPS || Math.abs(b.y + b.h - a.y) < EPS) return horizontalOverlap
  return 0
}

function inside(rect, bounds) {
  return rect.x >= bounds.x - EPS && rect.y >= bounds.y - EPS &&
    rect.x + rect.w <= bounds.x + bounds.w + EPS &&
    rect.y + rect.h <= bounds.y + bounds.h + EPS
}

function assert(condition, message) {
  if (!condition) throw new Error(message)
}

const siteArea = SIDE * SIDE
const coreArea = area(CORE)
const zoneArea = zones.reduce((sum, zone) => sum + area(zone), 0)
const parkingArea = area(parking)
const roadRawArea = roads.reduce((sum, road) => sum + area(road), 0)
const roadIntersections = []
for (let i = 0; i < roads.length; i += 1) {
  for (let j = i + 1; j < roads.length; j += 1) {
    const intersection = overlapArea(roads[i], roads[j])
    if (intersection > EPS) roadIntersections.push({ a: roads[i].id, b: roads[j].id, area: intersection })
  }
}
const roadOverlapArea = roadIntersections.reduce((sum, intersection) => sum + intersection.area, 0)
const roadArea = roadRawArea - roadOverlapArea
const serviceSpineArea = overlapArea(roads.find(road => road.id === 'service-spine'), CORE)
const perimeterBandArea = siteArea - coreArea
const perimeterRoadArea = roadArea - serviceSpineArea
const interiorGreen = coreArea - zoneArea - parkingArea - serviceSpineArea
const perimeterGreen = perimeterBandArea - perimeterRoadArea
const greenArea = interiorGreen + perimeterGreen
const mobilityArea = roadArea + parkingArea
const allocationError = Math.abs(zoneArea + mobilityArea + greenArea - siteArea)

for (const zone of zones) {
  assert(Math.abs(area(zone) - zone.area) < EPS, `Area mismatch for ${zone.id}`)
  const actualModule = [zone.w, zone.h].sort((a, b) => a - b)
  const expectedModule = [...zone.module].sort((a, b) => a - b)
  assert(actualModule[0] === expectedModule[0] && actualModule[1] === expectedModule[1], `Module dimension mismatch for ${zone.id}`)
  assert(inside(zone, CORE), `${zone.id} is outside the inner planning envelope`)
}
assert(inside(parking, CORE), 'Parking court is outside the inner planning envelope')
const siteBounds = { x: 0, y: 0, w: SIDE, h: SIDE }
for (const road of roads) {
  assert(inside(road, siteBounds), `Road ${road.id} is outside the site`)
  assert(Math.abs(road.w - 3) < EPS || Math.abs(road.h - 3) < EPS, `Road ${road.id} is not 3 m wide`)
  assert(overlapArea(road, parking) < EPS, `Road/parking overlap: ${road.id}`)
}

for (let i = 0; i < zones.length; i += 1) {
  for (let j = i + 1; j < zones.length; j += 1) {
    assert(overlapArea(zones[i], zones[j]) < EPS, `Zone overlap: ${zones[i].id} / ${zones[j].id}`)
  }
  for (const road of roads) {
    assert(overlapArea(zones[i], road) < EPS, `Zone/road overlap: ${zones[i].id} / ${road.id}`)
  }
  assert(overlapArea(zones[i], parking) < EPS, `Zone/parking overlap: ${zones[i].id}`)
}

const roadGraph = new Map(roads.map(road => [road.id, []]))
for (let i = 0; i < roads.length; i += 1) {
  for (let j = i + 1; j < roads.length; j += 1) {
    if (overlapArea(roads[i], roads[j]) > EPS || sharedEdgeLength(roads[i], roads[j]) > EPS) {
      roadGraph.get(roads[i].id).push(roads[j].id)
      roadGraph.get(roads[j].id).push(roads[i].id)
    }
  }
}
const visited = new Set()
const queue = [roads[0].id]
while (queue.length) {
  const id = queue.shift()
  if (visited.has(id)) continue
  visited.add(id)
  queue.push(...roadGraph.get(id))
}
assert(visited.size === roads.length, 'Road network is disconnected')

const frontage = Object.fromEntries(zones.map(zone => [
  zone.id,
  roads.reduce((sum, road) => sum + sharedEdgeLength(zone, road), 0),
]))
for (const [zoneId, length] of Object.entries(frontage)) {
  assert(length > EPS, `${zoneId} has no direct road frontage`)
}
const parkingFrontage = roads.reduce((sum, road) => sum + sharedEdgeLength(parking, road), 0)
assert(parkingFrontage > EPS, 'Parking court does not connect to the road network')
for (const stall of parkingStalls) {
  assert(inside(stall, parking), `${stall.id} is outside the parking court`)
  assert(Math.abs(area(stall) - 12.5) < EPS, `${stall.id} dimensions are invalid`)
  assert(overlapArea(stall, parkingAisle) < EPS, `${stall.id} overlaps the manoeuvring aisle`)
}
for (let i = 0; i < parkingStalls.length; i += 1) {
  for (let j = i + 1; j < parkingStalls.length; j += 1) {
    assert(overlapArea(parkingStalls[i], parkingStalls[j]) < EPS, 'Parking stalls overlap')
  }
}
assert(Math.abs(parkingStalls.reduce((sum, stall) => sum + area(stall), 0) + area(parkingAisle) + area(parkingLandscapeMargin) - parkingArea) < EPS, 'Parking court sub-areas do not reconcile')
assert(Math.abs(mobilityArea - 1200) < EPS, `Mobility allocation is ${mobilityArea}, expected 1,200 m²`)
assert(interiorGreen >= -EPS && perimeterGreen >= -EPS, 'Green allocation is negative')
assert(allocationError < EPS, `Site area reconciliation error: ${allocationError}`)
assert(Math.abs(roadOverlapArea - 18) < EPS, 'Expected exactly two 3 × 3 m road junction overlaps')

console.log(JSON.stringify({
  result: 'PASS',
  regulatoryAccess: 'NOT ASSESSED — 3 m concept routes; see docs/regulatory-access-review.md',
  siteArea,
  zoneArea,
  roadArea,
  parkingArea,
  mobilityArea,
  interiorGreen,
  perimeterGreen,
  greenArea,
  allocationError,
  roadComponents: 1,
  frontage,
  parkingFrontage,
  parkingStalls: parkingStalls.length,
  parkingAisleArea: area(parkingAisle),
  parkingLandscapeMarginArea: area(parkingLandscapeMargin),
}, null, 2))
