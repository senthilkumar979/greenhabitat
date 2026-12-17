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
    type: 'Open-sided livestock shelter',
    zone: 'livestock',
    description:
      'Conceptual covered shelter associated with the initial three-cow scenario, with a trough and adjacent handling space.',
    scope:
      'Ventilation, floor falls, drainage, shade, dimensions and animal-welfare requirements require local design review.',
  },
  'goat-shelter': {
    name: 'Goat shelter',
    type: 'Open-sided livestock shelter',
    zone: 'livestock',
    description:
      'Conceptual covered shelter associated with the initial fifteen-goat scenario, with a trough and raised platform placeholders.',
    scope:
      'Stocking density, separation, flooring, ventilation and welfare requirements are not validated.',
  },
  greenhouse: {
    name: 'Greenhouse',
    type: 'Protected cultivation',
    zone: 'cultivation',
    description: 'A small conceptual greenhouse placed within the cultivation zone.',
    scope:
      'Orientation, ventilation, crop selection, water supply and structural design are not validated.',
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
