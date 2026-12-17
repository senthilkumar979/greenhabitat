/** Canonical zone identifiers shared by geometry, UI, and operations. */
export type ZoneId =
  | 'campus'
  | 'villa'
  | 'pond'
  | 'poultry'
  | 'livestock'
  | 'cultivation'
  | 'utilities'
  | 'mobility'
  | 'buffer'

export type SiteAssetId =
  | 'campus'
  | 'cattle-shelter'
  | 'goat-shelter'
  | 'greenhouse'
  | 'pond-aerator'
  | 'water-storage'

export interface HerdScenario {
  cows: number
  goats: number
  hens: number
  fish: number
  pondAreaM2: number
}
