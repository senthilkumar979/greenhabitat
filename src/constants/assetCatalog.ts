import type { SiteAssetId, ZoneId } from '../domain/types'

export interface AssetDetail {
  name: string
  type: string
  zone: ZoneId
  description: string
  scope: string
}

export const ASSET_CATALOG: Record<SiteAssetId, AssetDetail> = {
  campus: {
    name: 'ODC campus + courtyard',
    type: 'Learning & technology campus',
    zone: 'campus',
    description:
      'Sixteen conceptual room modules arranged around a shared courtyard. Seven ODC modules contain 28 desk placeholders.',
    scope:
      'Room count and desk placeholders are visual planning aids, not an occupancy or code-compliance assessment.',
  },
  'cattle-shelter': {
    name: 'Cattle shelter',
    type: 'Covered livestock shelter with open yard front',
    zone: 'livestock',
    description:
      'Conceptual covered cattle shed for the ten South Indian zebu scenario, with a clear centre aisle, feed trough and linked exercise pen. Animals carry collar ID tags.',
    scope:
      'Ventilation, floor falls, drainage, shade, dimensions and animal-welfare requirements require local design review.',
  },
  'goat-shelter': {
    name: 'Goat shelter',
    type: 'Covered livestock shelter with open yard front',
    zone: 'livestock',
    description:
      'Conceptual covered goat shed with solid lower walls, raised sleeping boards, feed trough and a linked exercise pen for the fifteen-goat scenario. Animals carry collar ID tags.',
    scope:
      'Stocking density, separation, flooring, ventilation and welfare requirements are not validated.',
  },
  greenhouse: {
    name: 'Greenhouse',
    type: 'Protected cultivation',
    zone: 'cultivation',
    description:
      'Walk-in 10 × 6 m greenhouse with a front entrance, tomato raised beds and a drip header feeding laterals and emitters on each bed.',
    scope:
      'Orientation, ventilation, crop selection, emitter sizing, filtration and structural design are not validated.',
  },
  'pond-aerator': {
    name: 'Pond aerator',
    type: 'Aquaculture equipment placeholder',
    zone: 'pond',
    description:
      'A visual aerator placeholder in the pond. It does not represent a selected or sized equipment model.',
    scope:
      'Aeration capacity, dissolved oxygen, power demand and fish stocking suitability need engineering and aquaculture review.',
  },
  'water-storage': {
    name: 'Water storage tanks',
    type: 'Water infrastructure placeholder',
    zone: 'utilities',
    description: 'Two conceptual vertical storage tanks shown in the utilities zone.',
    scope:
      'Tank volume, foundations, water quality, pipework and actual supply capacity are unspecified.',
  },
}
