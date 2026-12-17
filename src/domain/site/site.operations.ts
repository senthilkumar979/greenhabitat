import { getZoneRect } from './site.geometry'

export type LocalRect = {
  id: string
  zoneId: 'livestock' | 'poultry' | 'cultivation'
  x: number
  y: number
  width: number
  depth: number
  label: string
  kind: 'facility' | 'paddock' | 'crop' | 'buffer'
  color: string
}

/**
 * Batch 13 operational subzone concept.
 * Coordinates are local to the parent zone's south-west corner.
 * The 2 m buffer width is a configurable software assumption, NOT a legal,
 * veterinary, biosecurity or engineering setback.
 */
export const OPERATIONAL_BUFFER_WIDTH_M = 2

const livestock = [
  { id:'cattle-shelter', zoneId:'livestock', x:2, y:3, width:18, depth:10, label:'Cattle shelter', kind:'facility', color:'#8eaa78' },
  { id:'goat-shelter', zoneId:'livestock', x:26, y:4, width:12, depth:8, label:'Goat shelter', kind:'facility', color:'#b6c69d' },
  { id:'handling-yard', zoneId:'livestock', x:4, y:17, width:12, depth:6, label:'Handling yard', kind:'facility', color:'#c3b28e' },
  { id:'quarantine-pen', zoneId:'livestock', x:22, y:17, width:10, depth:6, label:'Quarantine pen', kind:'facility', color:'#d5a77e' },
  { id:'manure-pad', zoneId:'livestock', x:36, y:17, width:10, depth:6, label:'Manure pad', kind:'facility', color:'#8b7760' },
] satisfies LocalRect[]

const poultry = [
  { id:'hen-house', zoneId:'poultry', x:4, y:3, width:12, depth:7, label:'Hen house', kind:'facility', color:'#c6a675' },
  { id:'paddock-a', zoneId:'poultry', x:4, y:14, width:18, depth:8, label:'Paddock A', kind:'paddock', color:'#a9bd82' },
  { id:'paddock-b', zoneId:'poultry', x:26, y:14, width:18, depth:8, label:'Paddock B', kind:'paddock', color:'#91aa70' },
] satisfies LocalRect[]

const cultivation = [
  { id:'fodder-plot', zoneId:'cultivation', x:2, y:2, width:20, depth:10, label:'Fodder crops', kind:'crop', color:'#91ad6c' },
  { id:'vegetable-plot', zoneId:'cultivation', x:25, y:2, width:22, depth:10, label:'Vegetables', kind:'crop', color:'#b0bd79' },
  // The existing 10 × 6 m greenhouse occupies this footprint. Split the former
  // tree-crop strip around it so crop area is not double-counted.
  { id:'tree-crop-west', zoneId:'cultivation', x:2, y:15, width:30.796, depth:8, label:'Tree crops · west', kind:'crop', color:'#6f9567' },
  { id:'tree-crop-east', zoneId:'cultivation', x:42.796, y:15, width:4.204, depth:8, label:'Tree crops · east', kind:'crop', color:'#6f9567' },
  { id:'tree-crop-south', zoneId:'cultivation', x:32.796, y:20.392, width:10, depth:2.608, label:'Tree crops · south', kind:'crop', color:'#6f9567' },
  { id:'greenhouse-pad', zoneId:'cultivation', x:32.796, y:14.392, width:10, depth:6, label:'Greenhouse · 10 × 6 m', kind:'facility', color:'#8eb7a2' },
] satisfies LocalRect[]

function ring(id: string, zoneId: LocalRect['zoneId'], core: LocalRect, color: string): LocalRect[] {
  const b = OPERATIONAL_BUFFER_WIDTH_M
  return [
    { id:id+'-south', zoneId, x:core.x-b, y:core.y-b, width:core.width+2*b, depth:b, label:id+' buffer', kind:'buffer', color },
    { id:id+'-north', zoneId, x:core.x-b, y:core.y+core.depth, width:core.width+2*b, depth:b, label:id+' buffer', kind:'buffer', color },
    { id:id+'-west', zoneId, x:core.x-b, y:core.y, width:b, depth:core.depth, label:id+' buffer', kind:'buffer', color },
    { id:id+'-east', zoneId, x:core.x+core.width, y:core.y, width:b, depth:core.depth, label:id+' buffer', kind:'buffer', color },
  ]
}

export const OPERATIONAL_SUBZONES: LocalRect[] = [
  ...livestock,
  ...poultry,
  ...cultivation,
]

export const OPERATIONAL_BUFFERS: LocalRect[] = [
  ...ring('cattle-shelter', 'livestock', livestock[0], '#d6a64c'),
  ...ring('hen-house', 'poultry', poultry[0], '#d6a64c'),
]

export function getOperationalSubzones(zoneId: LocalRect['zoneId']) {
  return OPERATIONAL_SUBZONES.filter(item => item.zoneId === zoneId)
}

export function getOperationalBuffers(zoneId: LocalRect['zoneId']) {
  return OPERATIONAL_BUFFERS.filter(item => item.zoneId === zoneId)
}

export function auditOperationalLayout() {
  const entries = [...OPERATIONAL_SUBZONES, ...OPERATIONAL_BUFFERS]
  const outOfBounds = entries.filter(item => {
    const parent = getZoneRect(item.zoneId)
    return item.x < 0 || item.y < 0 ||
      item.x + item.width > parent.width ||
      item.y + item.depth > parent.depth
  }).map(item => item.id)

  const overlapPairs = OPERATIONAL_SUBZONES.flatMap((a, i) =>
    OPERATIONAL_SUBZONES.slice(i + 1)
      .filter(b => a.zoneId === b.zoneId &&
        Math.min(a.x+a.width,b.x+b.width) > Math.max(a.x,b.x) &&
        Math.min(a.y+a.depth,b.y+b.depth) > Math.max(a.y,b.y))
      .map(b => [a.id,b.id] as const))

  const bufferAreaM2 = OPERATIONAL_BUFFERS.reduce((sum, item) => sum + item.width*item.depth, 0)
  const affectedZoneAreaM2 = ['livestock','poultry'].reduce((sum, id) => {
    const zone = getZoneRect(id as 'livestock'|'poultry')
    return sum + zone.width*zone.depth
  }, 0)

  return {
    bufferWidthM: OPERATIONAL_BUFFER_WIDTH_M,
    bufferAreaM2,
    affectedZoneAreaM2,
    netAreaAfterBuffersM2: affectedZoneAreaM2-bufferAreaM2,
    outOfBounds,
    overlapPairs,
    boundsPass: outOfBounds.length === 0,
    subzonesDoNotOverlap: overlapPairs.length === 0,
  }
}
