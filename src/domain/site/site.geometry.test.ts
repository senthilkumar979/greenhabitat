import { describe, expect, it } from 'vitest'
import {
  auditSiteGeometry,
  auditZoneAdjacencies,
  getSceneZoneCenter,
  getZoneAtScenePoint,
  rectangleIntersectionArea,
} from './site.geometry'

describe('site.geometry', () => {
  it('reports no zone overlaps for the Batch 08 candidate', () => {
    const audit = auditSiteGeometry()
    expect(audit.zonesDoNotOverlap).toBe(true)
    expect(audit.overlaps).toEqual([])
    expect(audit.allZonesInsideEnvelope).toBe(true)
    expect(audit.outOfBounds).toEqual([])
    expect(audit.placedAreaM2).toBeCloseTo(6861.381, 2)
  })

  it('lists shared zone boundaries with positive lengths', () => {
    const adjacencies = auditZoneAdjacencies()
    expect(adjacencies.length).toBeGreaterThan(0)
    for (const item of adjacencies) {
      expect(item.sharedBoundaryM).toBeGreaterThan(0)
    }
    expect(adjacencies.some(item => item.zoneA === 'campus' && item.zoneB === 'pond')).toBe(true)
  })

  it('resolves the zone under a scene-space point', () => {
    const campus = getSceneZoneCenter('campus')
    expect(getZoneAtScenePoint(campus[0], campus[2])).toBe('campus')
    const pond = getSceneZoneCenter('pond')
    expect(getZoneAtScenePoint(pond[0], pond[2])).toBe('pond')
  })

  it('computes rectangle intersection area', () => {
    expect(rectangleIntersectionArea(
      { id: 'a', x: 0, y: 0, width: 10, depth: 10, label: 'a' },
      { id: 'b', x: 5, y: 5, width: 10, depth: 10, label: 'b' },
    )).toBe(25)
    expect(rectangleIntersectionArea(
      { id: 'a', x: 0, y: 0, width: 10, depth: 10, label: 'a' },
      { id: 'b', x: 20, y: 20, width: 10, depth: 10, label: 'b' },
    )).toBe(0)
  })
})
