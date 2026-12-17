import { DEFAULT_HERD_SCENARIO } from './domain/farm/scenario'
import type { ZoneId } from './domain/types'

export type { ZoneId, SiteAssetId, HerdScenario } from './domain/types'
export { DEFAULT_HERD_SCENARIO as initialScenario } from './domain/farm/scenario'

export interface Zone {
  id: ZoneId
  name: string
  subtitle: string
  area: string
  dimensions: string
  detail: string
}

export const SITE = { acres: 3, areaM2: 12140.6, sideM: 110.184 }

export const zones: Zone[] = [
  {
    id: 'campus',
    name: 'Circular ODC & MentorBridge',
    subtitle: 'Learning + technology hub',
    area: '1,600 m² allocation',
    dimensions: '40 × 40 m zone · 36 m building diameter',
    detail:
      'Single-storey circular campus with an open central courtyard, two training classrooms, 25–30 ODC workstations, conference rooms, reception, kitchen and shared facilities.',
  },
  {
    id: 'villa',
    name: 'Private family villa',
    subtitle: 'Residential zone · west side',
    area: '540 m² allocation',
    dimensions: '30 × 18 m zone',
    detail:
      'Compact single-storey family residence with a kids play area on the residual strip west of the villa plot (swings, slide, sandpit, see-saw). Direct access to the shared main road; a private gate and fuller privacy screening from farm operations still need to be designed.',
  },
  {
    id: 'pond',
    name: 'Aquaculture pond',
    subtitle: 'Integrated fish-farming system',
    area: '800 m²',
    dimensions: '40 × 20 m pond · 400 initial fish',
    detail:
      'The pond envelope is reduced to 800 m². The 400-fish initial stocking assumption must be reassessed against species, depth, aeration, filtration, water exchange and water-quality targets before operation.',
  },
  {
    id: 'poultry',
    name: 'Poultry + paddocks',
    subtitle: 'Small poultry system',
    area: '893 m² land allocation',
    dimensions: '49.592 × 18 m zone · 50 hens',
    detail:
      'Concept subzones now identify the hen house, two rotation paddocks and a provisional internal house buffer. The buffer width is a software assumption only; flock density, rotation duration, shade, predator control, drainage and applicable welfare/biosecurity rules remain unvalidated.',
  },
  {
    id: 'livestock',
    name: 'Dairy & goat habitat',
    subtitle: 'Small-scale livestock',
    area: '1,240 m²',
    dimensions: '49.592 × 25 m zone · 10 cows + 15 goats',
    detail:
      'Covered cattle and goat sheds with linked exercise pens, handling yard, quarantine pen and manure pad. Ten South Indian zebu cattle and fifteen black Indian goats use shed and pen pads with collar ID tags. Stocking capacity, shelter sizing, isolation protocol, drainage and local welfare rules remain unvalidated.',
  },
  {
    id: 'cultivation',
    name: 'Fodder & cultivation',
    subtitle: 'Productive growing zone',
    area: '1,249 m²',
    dimensions: '49.592 × 25.184 m zone',
    detail:
      "Concept subzones now separate fodder, vegetable and tree-crop areas. Crop calendar, rotation, irrigation demand, tree spacing, seasonal yield and the herd's balanced ration must be validated; these illustrative areas do not establish production capacity.",
  },
  {
    id: 'utilities',
    name: 'Utilities & storage',
    subtitle: 'Energy + water infrastructure',
    area: '540 m²',
    dimensions: '30 × 18 m zone',
    detail:
      'Concept area for water storage and treatment, solar inverter and batteries, backup generator, tools and farm maintenance supplies. Electrical, fire and service clearances are not designed.',
  },
  {
    id: 'mobility',
    name: 'Arrival, roads & parking',
    subtitle: 'Shared circulation candidate',
    area: '1,114.9 m² candidate footprint',
    dimensions: '5 m road · 20 × 18 m parking · 18 × 18 m turning head',
    detail:
      'Candidate mobility footprint is 1,114.92 m², leaving 85.08 m² within the 1,200 m² allocation. Visitor and farm-service traffic currently share the same road. Parking stall count, accessible bays, tractor/fire-vehicle swept paths and statutory road requirements are not validated.',
  },
  {
    id: 'buffer',
    name: 'Landscape & expansion reserve',
    subtitle: 'Unallocated land · not polygonised',
    area: '2,878 m² interior residual',
    dimensions: 'Distributed residual area plus provisional perimeter band',
    detail:
      'Approximately 2,878 m² remains inside the clearance envelope after the zone and mobility footprints. This is an aggregate residual, not a single verified green polygon. The provisional 3 m perimeter band is approximately 1,286 m².',
  },
]

export const metrics = [
  { label: 'Land envelope', value: '3.0 acres', note: '12,140.6 m² · square reference' },
  { label: 'Fish scenario', value: String(DEFAULT_HERD_SCENARIO.fish), note: '800 m² pond · density review required' },
  {
    label: 'Livestock',
    value: String(DEFAULT_HERD_SCENARIO.cows + DEFAULT_HERD_SCENARIO.goats + DEFAULT_HERD_SCENARIO.hens),
    note: `${DEFAULT_HERD_SCENARIO.cows} cows · ${DEFAULT_HERD_SCENARIO.goats} goats · ${DEFAULT_HERD_SCENARIO.hens} hens`,
  },
  { label: 'Campus team', value: '25–30', note: 'ODC workstations' },
]
