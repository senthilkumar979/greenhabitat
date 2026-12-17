import { Activity, IndianRupee, Sun, TrendingDown, TrendingUp, Zap } from 'lucide-react'
import {
  DASHBOARD_META, MONTHLY_TREND, OPS_COST_LINES, OPS_COST_TOTAL, PNL_SUMMARY,
  REVENUE_STREAMS, REVENUE_TOTAL, SOLAR_HOURLY_KW, SOLAR_SNAPSHOT, SOLAR_WEEK,
} from '../data/farmDashboardDemo'

const inr = (n: number) =>
  n.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })
const k = (n: number) => `₹${(n / 1000).toLocaleString('en-IN', { maximumFractionDigits: 0 })}k`
const pct = (n: number) => `${n.toFixed(1)}%`
const maxTrend = Math.max(...MONTHLY_TREND.map(m => Math.max(m.revenue, m.ops)))
const maxWeek = Math.max(...SOLAR_WEEK.map(d => Math.max(d.gen, d.load)))
const maxHour = Math.max(...SOLAR_HOURLY_KW)

export default function FarmFinanceDashboard() {
  const s = SOLAR_SNAPSHOT
  const revDelta = ((PNL_SUMMARY.revenue - PNL_SUMMARY.priorMonthRevenue) / PNL_SUMMARY.priorMonthRevenue) * 100
  const opsDelta = ((PNL_SUMMARY.opsCost - PNL_SUMMARY.priorMonthOps) / PNL_SUMMARY.priorMonthOps) * 100

  return <section className="farm-dash">
    <div className="farm-dash-head">
      <div>
        <div className="eyebrow">FARM MANAGEMENT · DEMO ANALYTICS</div>
        <h2>Revenue, costs & solar</h2>
        <p>Illustrative {DASHBOARD_META.periodLabel} figures sized to the 3-acre herd, cultivation and 24 kWp PV concept. {DASHBOARD_META.note}</p>
      </div>
      <span className="farm-dash-tag">AS OF {DASHBOARD_META.asOf}</span>
    </div>

    <div className="farm-dash-kpis">
      <article><div className="farm-dash-kpi-top"><span>Gross revenue</span><IndianRupee size={15}/></div><strong>{inr(REVENUE_TOTAL)}</strong><small className={revDelta >= 0 ? 'up' : 'down'}>{revDelta >= 0 ? <TrendingUp size={12}/> : <TrendingDown size={12}/>}{pct(Math.abs(revDelta))} vs Nov</small></article>
      <article><div className="farm-dash-kpi-top"><span>Operating cost</span><Activity size={15}/></div><strong>{inr(OPS_COST_TOTAL)}</strong><small className={opsDelta <= 0 ? 'up' : 'down'}>{opsDelta >= 0 ? <TrendingUp size={12}/> : <TrendingDown size={12}/>}{pct(Math.abs(opsDelta))} vs Nov</small></article>
      <article><div className="farm-dash-kpi-top"><span>Net contribution</span><TrendingUp size={15}/></div><strong>{inr(PNL_SUMMARY.grossMargin)}</strong><small>{pct(PNL_SUMMARY.marginPct)} margin</small></article>
      <article><div className="farm-dash-kpi-top"><span>PV today</span><Sun size={15}/></div><strong>{s.generationTodayKwh.toFixed(1)} kWh</strong><small>{s.capacityKwp} kWp · SOC {s.batterySocPct}%</small></article>
    </div>

    <div className="farm-dash-grid">
      <div className="farm-dash-block">
        <div className="farm-dash-section-title">REVENUE BY STREAM · {DASHBOARD_META.periodLabel.toUpperCase()}</div>
        <div className="farm-dash-bars">
          {REVENUE_STREAMS.map(r => <div className="farm-dash-bar-row" key={r.id}>
            <div className="farm-dash-bar-meta"><strong>{r.label}</strong><span>{r.detail}</span></div>
            <div className="farm-dash-bar-track"><i style={{ width: `${r.share * 100}%` }} /></div>
            <b>{k(r.amount)}</b>
          </div>)}
        </div>
      </div>
      <div className="farm-dash-block">
        <div className="farm-dash-section-title">OPERATING COST BREAKDOWN</div>
        <div className="farm-dash-cost-list">
          {OPS_COST_LINES.map(c => <div key={c.id}><div><strong>{c.label}</strong><span>{c.detail}</span></div><b>{inr(c.amount)}</b></div>)}
        </div>
        <div className="farm-dash-cost-total"><span>Total ops</span><strong>{inr(OPS_COST_TOTAL)}</strong></div>
      </div>
    </div>

    <div className="farm-dash-section-title">SIX-MONTH TREND · REVENUE VS OPS</div>
    <div className="farm-dash-trend">
      {MONTHLY_TREND.map(m => <div key={m.month} className="farm-dash-trend-col">
        <div className="farm-dash-trend-bars">
          <span className="rev" style={{ height: `${(m.revenue / maxTrend) * 100}%` }} title={inr(m.revenue)} />
          <span className="ops" style={{ height: `${(m.ops / maxTrend) * 100}%` }} title={inr(m.ops)} />
        </div>
        <strong>{m.month}</strong>
      </div>)}
      <div className="farm-dash-legend"><i className="rev"/> Revenue <i className="ops"/> Ops cost</div>
    </div>

    <div className="farm-dash-section-title">SOLAR & ENERGY · LIVE-STYLE READINGS</div>
    <div className="farm-dash-solar-kpis">
      <div><Zap size={14}/><strong>{s.selfConsumedKwh} kWh</strong><span>Self-consumed today</span></div>
      <div><strong>{s.gridImportKwh} kWh</strong><span>Grid import</span></div>
      <div><strong>{s.gridExportKwh} kWh</strong><span>Grid export</span></div>
      <div><strong>{s.batteryDischargeKwh} kWh</strong><span>Battery delivery</span></div>
      <div><strong>{s.mtdGenerationKwh.toLocaleString('en-IN')} kWh</strong><span>MTD generation</span></div>
      <div><strong>{inr(s.mtdGridBillSavedInr)}</strong><span>Est. bill avoided MTD</span></div>
    </div>

    <div className="farm-dash-grid farm-dash-grid-solar">
      <div className="farm-dash-block">
        <div className="farm-dash-section-title">LAST 7 DAYS · GENERATION VS LOAD</div>
        <div className="farm-dash-week">
          {SOLAR_WEEK.map(d => <div key={d.day}>
            <div className="farm-dash-week-bars">
              <span className="gen" style={{ height: `${(d.gen / maxWeek) * 100}%` }} />
              <span className="load" style={{ height: `${(d.load / maxWeek) * 100}%` }} />
            </div>
            <strong>{d.day}</strong>
            <small>{d.gen.toFixed(0)}</small>
          </div>)}
        </div>
        <div className="farm-dash-legend"><i className="gen"/> PV gen (kWh) <i className="load"/> Site load</div>
      </div>
      <div className="farm-dash-block">
        <div className="farm-dash-section-title">TODAY · AC OUTPUT PROFILE (kW)</div>
        <div className="farm-dash-hourly">
          {SOLAR_HOURLY_KW.map((kw, h) => <span key={h} style={{ height: `${(kw / maxHour) * 100}%` }} title={`${h}:00 · ${kw} kW`} />)}
        </div>
        <div className="farm-dash-hourly-axis"><span>00</span><span>06</span><span>12</span><span>18</span><span>23</span></div>
        <div className="farm-dash-solar-meta">
          <span>Irradiance {s.irradianceWm2} W/m²</span>
          <span>Inverter {s.inverterEfficiencyPct}%</span>
          <span>PR {s.performanceRatio}</span>
          <span>CO₂ avoided MTD {s.co2AvoidedMonthKg} kg</span>
        </div>
      </div>
    </div>

    <div className="farm-dash-foot">Tariffs assumed at ₹{s.tariffImport}/kWh import and ₹{s.tariffExport}/kWh export credit. Battery {s.batteryKwh} kWh usable · inverter {s.inverterKw} kW. Replace with metered data before any investment decision.</div>
  </section>
}
