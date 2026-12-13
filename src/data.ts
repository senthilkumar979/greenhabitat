export type ZoneId = 'campus' | 'villa' | 'pond' | 'poultry' | 'livestock' | 'cultivation' | 'utilities' | 'mobility' | 'buffer'
export type Zone = { id: ZoneId; name: string; subtitle: string; area: string; detail: string; position: [number, number, number] }
export const zones: Zone[] = [
  { id:'campus', name:'Circular ODC & MentorBridge', subtitle:'Learning + technology hub', area:'1,600 m² zone', detail:'A single-storey circular campus with a central open courtyard, two training classrooms, a 25–30 seat ODC, conference rooms and shared amenities.', position:[-13,0,-20.5] },
  { id:'villa', name:'Private family villa', subtitle:'Quiet residential garden', area:'650 m² zone', detail:'A separate single-storey family residence with a private garden, its own access and a buffer from farm operations.', position:[35,0,-35] },
  { id:'pond', name:'Aquaculture pond', subtitle:'Year-round fish habitat concept', area:'1,800 m²', detail:'A 30 × 60 m concept pond for an initial 500-fish scenario. Water balance and pond engineering remain provisional.', position:[-32,0,29] },
  { id:'poultry', name:'Elevated poultry + paddocks', subtitle:'Integrated pond-edge system', area:'1,100 m² zone', detail:'An elevated poultry shelter over part of the pond edge, a protected access ramp, enclosed central walkway and multiple rotational grazing paddocks.', position:[-5,0,35] },
  { id:'livestock', name:'Dairy & goat habitat', subtitle:'Small-scale livestock', area:'1,500 m² zone', detail:'Separate cow and goat shelters, handling space, feed storage, quarantine and manure management. Initial scenario: 3 cows and 15 goats.', position:[35,0,20] },
  { id:'cultivation', name:'Fodder & cultivation', subtitle:'Productive growing zone', area:'2,800 m²', detail:'A flexible cultivation area for fodder, fruit trees and seasonal vegetables. Crop mix and irrigation are editable planning assumptions.', position:[29,0,-10] },
  { id:'utilities', name:'Utilities & storage', subtitle:'Energy + water infrastructure', area:'650 m² zone', detail:'Concept area for solar and battery systems, pumps, water treatment, equipment storage, compost and service infrastructure.', position:[-40,0,-25] },
  { id:'mobility', name:'Arrival, roads & parking', subtitle:'Visitor and service circulation', area:'1,200 m² zone', detail:'A legible arrival sequence with separate visitor, family, farm-service and emergency circulation routes.', position:[0,0,-48] },
  { id:'buffer', name:'Green buffer & expansion', subtitle:'Setbacks + future flexibility', area:'840 m² zone', detail:'Provisional land reserved for planted buffers, separation, drainage margins and future expansion. Final shape and statutory setbacks depend on the surveyed plot and local approvals.', position:[0,0,49] },
]
export const metrics = [
  { label:'Land envelope', value:'3.0 acres', note:'12,140.6 m²' },
  { label:'Fish scenario', value:'500', note:'Initial planning count' },
  { label:'Livestock', value:'68', note:'3 cows · 15 goats · 50 hens' },
  { label:'Campus team', value:'25–30', note:'ODC workstations' },
]
