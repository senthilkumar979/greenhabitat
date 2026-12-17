import type { SiteAssetId, ZoneId } from '../../domain/types'

export type { SiteAssetId }

export interface SiteSceneProps {
  selected: ZoneId
  onSelect: (id: ZoneId) => void
  view: 'drone' | 'top' | 'walk'
  onAssetSelect: (id: SiteAssetId) => void
  selectedAsset: SiteAssetId | null
  tourJumpKey: number
}

export interface SceneRect {
  x: number
  y: number
  width: number
  depth: number
}
