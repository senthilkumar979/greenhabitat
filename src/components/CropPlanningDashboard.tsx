import { APP_PHASE_LABEL } from '../constants/app'
import { auditCropPlan } from '../domain/farm/crop-planning'

const fmt = (value: number, digits = 1) => value.toLocaleString('en-IN', {
  minimumFractionDigits: digits,
  maximumFractionDigits: digits,
})
const range = (value: {min:number;max:number}, suffix = '') =>
  `${fmt(value.min)}–${fmt(value.max)}${suffix}`

export default function CropPlanningDashboard() {
  const plan = auditCropPlan()
  const coverage = plan.baselineFodderCoverage
  return <section className="crop-planning">
    <div className="crop-planning-head">
      <div>
        <div className="eyebrow">{APP_PHASE_LABEL} · CROP PLANNING</div>
        <h2>Crop planning & cultivation</h2>
        <p>Hardcoded planning model based on the existing cultivation subzones. No live agronomy, weather or inventory data is connected.</p>
      </div>
      <span className="crop-planning-tag">PLANNING BASELINE</span>
    </div>

    <div className="crop-planning-stats">
      <div><strong>{fmt(plan.cultivationAreaM2,0)} m²</strong><span>Total cultivation zone</span></div>
      <div><strong>{fmt(plan.allocatedCropAreaM2,0)} m²</strong><span>Allocated crop plots</span></div>
      <div><strong>{fmt(plan.unallocatedAreaM2,0)} m²</strong><span>Unallocated / access area</span></div>
      <div><strong>{fmt(plan.fodderAreaM2,0)} m²</strong><span>Actual fodder plot</span></div>
    </div>

    <div className="crop-planning-section-title">BATCH 76 · CROP PLOT REGISTER</div>
    <div className="crop-plot-grid">
      {plan.plots.map(plot => <article className="crop-plot-card" key={plot.id}>
        <div className="crop-plot-card-top"><strong>{plot.name}</strong><span>{fmt(plot.areaM2,0)} m²</span></div>
        <div className="crop-plot-system">{plot.cropSystem}</div>
        <p>{plot.planningNote}</p>
        <span className="crop-status">{plot.status}</span>
      </article>)}
    </div>

    <div className="crop-planning-columns">
      <div className="crop-planning-block">
        <div className="crop-planning-section-title">BATCH 77 · SEASONAL WINDOWS</div>
        {plan.calendar.map(item => <div className="crop-calendar-row" key={item.window}>
          <strong>{item.window}</strong><div><b>{item.season}</b><p>{item.focus}</p></div>
        </div>)}
        <p className="crop-planning-foot">Indicative planning windows for Dindigul only. They are not sowing recommendations; confirm rainfall, irrigation availability and crop suitability locally.</p>
      </div>
      <div className="crop-planning-block">
        <div className="crop-planning-section-title">BATCH 78 · ROTATION & SOIL STEWARDSHIP</div>
        {plan.rotation.map(item => <div className="crop-rotation-row" key={item.plot}>
          <strong>{item.plot}</strong><b>{item.sequence}</b><p>{item.purpose}</p>
        </div>)}
      </div>
    </div>

    <div className="crop-planning-section-title">BATCH 79 · FODDER SUPPLY VS HERD DEMAND</div>
    <div className="crop-capacity">
      <div><span>Annual dry-fodder demand</span><strong>{range(plan.annualDryFodderDemandTonnes,' t')}</strong></div>
      <div><span>Gross fodder dry matter (screening)</span><strong>{range(plan.annualGrossFodderSupplyTonnes,' t/year')}</strong></div>
      <div><span>Baseline plot coverage</span><strong>{range({min:coverage.min*100,max:coverage.max*100},'%')}</strong></div>
      <div><span>Required fodder area (screening)</span><strong>{range({min:plan.requiredFodderAreaHa.min*10000,max:plan.requiredFodderAreaHa.max*10000},' m²')}</strong></div>
    </div>
    <div className="crop-planning-warning">
      <strong>Important capacity correction:</strong> the herd feed calculation now uses the mapped 200 m² fodder plot, not the entire 1,249 m² cultivation zone. On the existing assumptions, this plot supplies only a small fraction of annual dry-fodder demand. The estimate excludes grazing, purchased feed, harvest/storage losses and ration balancing. Do not treat it as a complete animal diet or procurement quantity.
    </div>

    <div className="crop-planning-section-title">BATCH 80 · HARVEST & POST-HARVEST CONTROL</div>
    <div className="crop-harvest">
      <div className="crop-harvest-empty"><strong>{plan.harvestRecordCount} measured harvest records</strong><span>No harvest weights are assumed or fabricated. Record measured yields before using them in the financial model.</span></div>
      <ol>{plan.harvestWorkflow.map(step => <li key={step}>{step}</li>)}</ol>
    </div>
    <div className="crop-planning-foot">Yield figures are screening ranges from the existing project assumptions, not guaranteed Dindigul field results. Crop varieties, soil tests, water quality, irrigation capacity, pest pressure and local agronomist advice must be confirmed before planting.</div>
  </section>
}
