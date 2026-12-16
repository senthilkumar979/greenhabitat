import { getZoneRect } from '../site/site.geometry'
import { getOperationalSubzones } from '../site/site.operations'
import { auditFarmCapacity } from './capacity'

export type CropPlotId = 'fodder-plot' | 'vegetable-plot' | 'tree-crop-strip' | 'greenhouse-pad'
export type CropPlot = {
  id: CropPlotId
  name: string
  cropSystem: string
  areaM2: number
  status: string
  planningNote: string
}

/**
 * Phase 6 uses the existing operational subzone geometry as the source of
 * truth. Crop areas are not enlarged to make the farm capacity model look
 * better; unused cultivation area remains explicitly unallocated.
 */
export function auditCropPlan() {
  const cultivation = getZoneRect('cultivation')
  const subzones = getOperationalSubzones('cultivation')
  const cropSubzones = subzones.filter(item => item.kind === 'crop')
  const areaFor = (id: CropPlotId) => {
    if (id === 'tree-crop-strip') {
      return cropSubzones
        .filter(item => item.id.startsWith('tree-crop-'))
        .reduce((sum, item) => sum + item.width * item.depth, 0)
    }
    const plot = subzones.find(item => item.id === id)
    return plot ? plot.width * plot.depth : 0
  }
  const plots: CropPlot[] = [
    {
      id: 'fodder-plot',
      name: 'Fodder field',
      cropSystem: 'Fodder maize · seasonal field crop',
      areaM2: areaFor('fodder-plot'),
      status: 'Planned',
      planningNote: 'Two harvests per year is a screening scenario, not a local yield guarantee.',
    },
    {
      id: 'vegetable-plot',
      name: 'Vegetable beds',
      cropSystem: 'Mixed seasonal vegetables',
      areaM2: areaFor('vegetable-plot'),
      status: 'Planned',
      planningNote: 'Choose crop families and sowing dates from soil, water and local market conditions.',
    },
    {
      id: 'tree-crop-strip',
      name: 'Tree-crop strip',
      cropSystem: 'Perennial fruit / agroforestry',
      areaM2: areaFor('tree-crop-strip'),
      status: 'Planned',
      planningNote: 'The original strip is split around the greenhouse footprint; species, spacing and canopy size remain to be selected.',
    },
    {
      id: 'greenhouse-pad',
      name: 'Greenhouse',
      cropSystem: 'Protected cultivation · existing 10 × 6 m structure',
      areaM2: areaFor('greenhouse-pad'),
      status: 'Conceptual',
      planningNote: 'Crop choice, ventilation, irrigation and structural design still require validation.',
    },
  ]
  const allocatedCropAreaM2 = plots.reduce((sum, plot) => sum + plot.areaM2, 0)
  const capacity = auditFarmCapacity()
  const unallocatedAreaM2 = cultivation.width * cultivation.depth - allocatedCropAreaM2

  return {
    cultivationAreaM2: cultivation.width * cultivation.depth,
    plots,
    allocatedCropAreaM2,
    unallocatedAreaM2,
    fodderAreaM2: capacity.fodderAreaM2,
    fodderAreaHa: capacity.fodderAreaHa,
    greenhouseAreaM2: areaFor('greenhouse-pad'),
    annualDryFodderDemandTonnes: capacity.annualDryFodderDemandTonnes,
    annualGrossFodderSupplyTonnes: capacity.baselineGrossDryMatterSupplyTonnes,
    baselineFodderCoverage: capacity.baselineCoverage,
    requiredFodderAreaHa: capacity.requiredCultivationAreaHa,
    harvestsPerYear: capacity.baselineHarvestsPerYear,
    harvestRecordCount: 0,
    calendar: [
      { window: 'Jun–Sep', season: 'South-west monsoon window', focus: 'Review rainfall onset, prepare beds, establish suitable fodder and vegetable crops.' },
      { window: 'Oct–Jan', season: 'North-east / post-monsoon window', focus: 'Plan follow-on sowings, harvest records and soil-cover maintenance.' },
      { window: 'Feb–May', season: 'Hot / dry window', focus: 'Prioritise water budgeting, mulch, protected cultivation and tree establishment care.' },
    ],
    rotation: [
      { plot: 'Fodder field', sequence: 'Fodder cereal → legume cover / break crop → fodder cereal', purpose: 'Avoid continuous cereal-only cropping; confirm species and sequence locally.' },
      { plot: 'Vegetable beds', sequence: 'Rotate crop families between beds', purpose: 'Avoid repeating the same botanical family in the same bed.' },
      { plot: 'Tree-crop strip', sequence: 'Perennial trees + managed ground cover', purpose: 'Maintain soil cover and keep irrigation access clear.' },
    ],
    harvestWorkflow: [
      'Record plot, crop, variety and sowing date.',
      'Record irrigation, fertiliser / compost and crop-protection inputs.',
      'Record harvest date, gross weight and rejected / damaged weight.',
      'Record usable yield, storage loss and destination (feed, sale or household use).',
    ],
  }
}
