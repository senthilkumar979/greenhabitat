import { useMemo, useState } from "react";
import {
  Activity, Building2, CircleHelp, Compass, Droplets, Fish, Flower2,
  Home, Layers3, Leaf, MapPin, Menu, PawPrint, RotateCcw, Sprout,
  Sun, Trees, Users, X, LayoutDashboard, ClipboardList, Wheat, IndianRupee,
} from "lucide-react";
import SiteScene from "./components/SiteScene";
import SitePlan2D from "./components/SitePlan2D";
import OperationsLedger from "./components/OperationsLedger";
import CropPlanningDashboard from "./components/CropPlanningDashboard";
import FarmFinanceDashboard from "./components/FarmFinanceDashboard";
import { ASSET_CATALOG } from "./constants/assetCatalog";
import { APP_BATCH_LABEL, APP_PHASE_LABEL, APP_VERSION } from "./constants/app";
import { ZONE_COLORS } from "./constants/zoneTheme";
import { metrics, zones, initialScenario, type ZoneId } from "./data";
import type { SiteAssetId } from "./domain/types";

type View = "drone" | "top" | "walk" | "plan";
type Page = "overview" | "site" | "operations" | "crops" | "dashboard";
const icons: Record<ZoneId, typeof Building2> = {
  campus: Building2, villa: Home, pond: Fish, poultry: Leaf,
  livestock: PawPrint, cultivation: Flower2, utilities: Sun,
  mobility: Compass, buffer: Sprout,
};
const zoneColors = ZONE_COLORS;
const navigation = [
  { id: "overview" as const, label: "Overview", icon: LayoutDashboard, group: "WORKSPACE" },
  { id: "site" as const, label: "Site explorer", icon: Compass, group: "SITE & CAMPUS" },
  { id: "operations" as const, label: "Farm operations", icon: ClipboardList, group: "FARM MANAGEMENT" },
  { id: "crops" as const, label: "Crop planning", icon: Wheat, group: "FARM MANAGEMENT" },
  { id: "dashboard" as const, label: "Finance & energy", icon: IndianRupee, group: "FARM MANAGEMENT" },
];

export default function App() {
  const [page, setPage] = useState<Page>("overview");
  const [selected, setSelected] = useState<ZoneId>("campus");
  const [selectedAsset, setSelectedAsset] = useState<SiteAssetId | null>(null);
  const [tourJumpKey, setTourJumpKey] = useState(0);
  const [tourNavigatorOpen, setTourNavigatorOpen] = useState(false);
  const [view, setView] = useState<View>("plan");
  const [panel, setPanel] = useState(true);
  const [legend, setLegend] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const asset = selectedAsset ? ASSET_CATALOG[selectedAsset] : null;
  const zone = useMemo(() => zones.find((z) => z.id === selected)!, [selected]);
  const Icon = icons[selected];
  const selectPage = (next: Page) => { setPage(next); setMobileNavOpen(false); };
  const reset = () => {
    setSelected("mobility"); setSelectedAsset(null); setTourJumpKey((v) => v + 1);
    setView("plan"); setPage("site");
  };
  const startWalk = () => {
    setSelected("mobility"); setSelectedAsset(null); setTourJumpKey((v) => v + 1);
    setTourNavigatorOpen(false); setView("walk");
  };

  const isWalk = page === "site" && view === "walk";

  return (
    <main className={`app-shell gh-app ${isWalk ? "walk-immersive" : ""}`}>
      <header className="topbar">
        <button className="gh-mobile-nav-toggle" onClick={() => setMobileNavOpen((v) => !v)} aria-label="Toggle navigation"><Menu size={19} /></button>
        <div className="brand">
          <div className="brand-mark"><Leaf size={19} /></div>
          <div><div className="brand-name">greenhabitat<span>.</span></div><div className="brand-sub">LIVING CAMPUS · DIGITAL TWIN</div></div>
        </div>
        <div className="topbar-center"><span className="live-dot" /> CONCEPT ENVIRONMENT <span className="top-divider" /> DINDIGUL, TAMIL NADU</div>
        <div className="topbar-actions"><span className="version-tag">{APP_PHASE_LABEL}</span><span className="gh-status-label">PLANNING MODEL</span></div>
      </header>

      <div className={`gh-layout ${mobileNavOpen ? "nav-open" : ""} ${isWalk ? "walk-immersive" : ""}`}>
        <aside className="gh-sidebar" aria-label="Main navigation">
          <div className="gh-nav-caption">NAVIGATION</div>
          {navigation.map((item, index) => {
            const NavIcon = item.icon;
            const showGroup = index === 0 || navigation[index - 1].group !== item.group;
            return <div key={item.id}>
              {showGroup && <div className="gh-nav-group">{item.group}</div>}
              <button className={`gh-nav-item ${page === item.id ? "active" : ""}`} onClick={() => selectPage(item.id)}>
                <NavIcon size={17} /><span>{item.label}</span>{page === item.id && <i />}
              </button>
            </div>;
          })}
          <div className="gh-sidebar-bottom">
            <div className="gh-sidebar-note"><span className="live-dot" /> Concept model</div>
            <div className="gh-version">v{APP_VERSION} · {APP_BATCH_LABEL}</div>
          </div>
        </aside>

        <div className="gh-content">
          {page === "overview" && <section className="gh-page">
            <div className="gh-page-heading">
              <div><div className="eyebrow">GREENHABITAT / WORKSPACE</div><h1>Farm overview</h1><p>A single view of the 3-acre integrated farm and learning campus concept.</p></div>
              <button className="outline-button" onClick={() => selectPage("site")}><Compass size={15} /> Explore site</button>
            </div>
            <div className="gh-overview-banner">
              <div><span className="gh-banner-kicker">PROJECT STATUS · CONCEPT PLANNING</span><h2>One connected campus. Multiple operating systems.</h2><p>Review the land plan, farm operations and cultivation assumptions before moving into detailed design.</p></div>
              <div className="gh-banner-mark"><Leaf size={34} /></div>
            </div>
            <div className="gh-section-head"><div><h2>Planning snapshot</h2><p>Current scenario values—not live operational readings.</p></div><span className="gh-section-tag">REFERENCE TARGETS</span></div>
            <div className="metrics-grid gh-kpi-grid">
              {metrics.map((m, i) => <div className="metric-card" key={m.label}><div className="metric-top"><span>{m.label}</span>{i === 0 ? <MapPin size={16}/> : i === 1 ? <Fish size={16}/> : i === 2 ? <PawPrint size={16}/> : <Users size={16}/>}</div><div className="metric-value">{m.value}</div><div className="metric-note">{m.note}</div></div>)}
            </div>
            <div className="gh-overview-grid">
              <div className="gh-panel">
                <div className="gh-section-head"><div><h2>Site zones</h2><p>Open a zone in the spatial explorer.</p></div><button className="gh-text-link" onClick={() => selectPage("site")}>View site <span>→</span></button></div>
                <div className="gh-zone-grid">{zones.map((z, i) => { const ZIcon = icons[z.id]; return <button className="gh-zone-card" key={z.id} onClick={() => { setSelected(z.id); setSelectedAsset(null); selectPage("site"); setView("plan"); }}><span className="gh-zone-icon" style={{background:`${zoneColors[z.id]}30`}}><ZIcon size={17}/></span><span className="gh-zone-info"><strong>{z.name}</strong><small>{z.area}</small></span><span className="gh-zone-index">{String(i+1).padStart(2,"0")}</span></button>; })}</div>
              </div>
              <div className="gh-panel gh-insight-panel">
                <div className="gh-section-head"><div><h2>Items requiring attention</h2><p>Known planning gaps to resolve.</p></div></div>
                <div className="gh-insight warning"><span className="gh-insight-mark">!</span><div><strong>Fodder supply gap</strong><p>The mapped fodder plot is far below the modelled annual dry-fodder requirement. Current screening estimate covers only about 2.5–5.5%.</p></div></div>
                <div className="gh-insight"><span className="gh-insight-mark"><Droplets size={15}/></span><div><strong>Water system validation</strong><p>Borewell yield, pond balance, storage and seasonal availability still need measured inputs.</p></div></div>
                <div className="gh-insight"><span className="gh-insight-mark"><Activity size={15}/></span><div><strong>Capacity assumptions</strong><p>Livestock, poultry and fish stocking targets are planning scenarios, not validated welfare or production capacities.</p></div></div>
              </div>
            </div>
            <div className="gh-disclaimer"><CircleHelp size={15}/><span>All figures are conceptual planning assumptions. They are not measured farm performance, engineering approvals or construction specifications.</span></div>
          </section>}

          {page === "site" && <section className={`workspace gh-site-workspace ${view === "walk" ? "walk-workspace" : ""} ${!panel || view === "walk" ? "panel-collapsed" : ""}`}>
            <aside className="left-rail" aria-label="View controls">
              <div className="rail-label">EXPLORE</div>
              <button className={`rail-button ${view === "plan" ? "active" : ""}`} onClick={() => setView("plan")} aria-pressed={view === "plan"}><Compass size={18}/><span>2D plan</span></button>
              <button className={`rail-button ${view === "drone" ? "active" : ""}`} onClick={() => setView("drone")} aria-pressed={view === "drone"}><Layers3 size={18}/><span>3D view</span></button>
              <button className={`rail-button ${view === "top" ? "active" : ""}`} onClick={() => setView("top")} aria-pressed={view === "top"}><Compass size={18}/><span>Top view</span></button>
              <button className={`rail-button ${view === "walk" ? "active" : ""}`} onClick={startWalk} aria-pressed={view === "walk"}><Trees size={18}/><span>Walk mode</span></button>
              <div className="rail-spacer"/><button className="rail-button" onClick={reset}><RotateCcw size={17}/><span>Reset</span></button>
            </aside>
            <section className="main-stage">
              {view !== "walk" && <div className="stage-heading"><div><div className="eyebrow">SITE & CAMPUS / SPATIAL OVERVIEW</div><h1>{view === "plan" ? "Dimensioned site plan" : "One campus. Many possibilities."}</h1><p>{view === "plan" ? "Explore the 3-acre reference layout, zones and circulation." : "Explore the conceptual 3D reference model for the integrated farm and learning campus."}</p></div><button className="outline-button" onClick={() => setPanel((v) => !v)}>{panel ? "Hide details" : "Show details"}</button></div>}
              <div className={`scene-card ${view === "walk" ? "walk-scene-card" : ""}`}>
                {view === "plan" ? <SitePlan2D/> : <SiteScene selected={selected} onSelect={(id) => {setSelected(id);setSelectedAsset(null);}} onAssetSelect={(id) => {setSelectedAsset(id);setSelected(ASSET_CATALOG[id].zone);}} selectedAsset={selectedAsset} view={view} tourJumpKey={tourJumpKey}/>}
                {view === "walk" && <>
                  <div className="walk-chrome">
                    <button type="button" className="walk-exit" onClick={() => setView("drone")}><X size={15}/> Exit walk</button>
                    <button type="button" className="tour-navigator-toggle" onClick={() => setTourNavigatorOpen((v) => !v)}>{tourNavigatorOpen ? "Close tour stops" : "Tour stops"}</button>
                  </div>
                  {tourNavigatorOpen && <div className="tour-navigator"><div className="tour-nav-heading"><strong>WALK FROM THE MAIN ENTRANCE</strong><span>{zone.name}</span></div><button className="tour-courtyard" onClick={() => {setSelected("mobility");setSelectedAsset(null);setTourJumpKey((v)=>v+1);setTourNavigatorOpen(false);}}>Return to main entrance</button><div className="tour-room-section"><div className="tour-room-title">OPTIONAL AREA SHORTCUTS <span>9 ZONES</span></div><div className="tour-nav-zones">{zones.map((z) => <button key={z.id} className={selected === z.id ? "active" : ""} onClick={() => {setSelected(z.id);setSelectedAsset(null);setTourJumpKey((v)=>v+1);}}>{z.name}</button>)}</div></div></div>}
                </>}
                {view !== "plan" && view !== "walk" && <><div className="scene-toolbar"><div className="view-pill"><span className="view-dot"/>{view === "drone" ? "DRONE PERSPECTIVE" : "MASTERPLAN TOP VIEW"}</div><div className="scene-tools"><button onClick={() => setLegend((v)=>!v)}><Layers3 size={15}/> Zones</button><button onClick={reset}><RotateCcw size={15}/></button></div></div>{legend && <div className="legend-popover"><div className="legend-title">SITE ZONES <button onClick={() => setLegend(false)}><X size={14}/></button></div>{zones.map((z)=><button key={z.id} onClick={()=>{setSelected(z.id);setLegend(false);}}><i style={{background:zoneColors[z.id]}}/>{z.name}</button>)}</div>}<div className="scene-hint"><span>DRAG</span> orbit <b>·</b> <span>SCROLL</span> zoom <b>·</b> <span>CLICK</span> explore zones</div></>}
              </div>
              {view === "plan" && <div className="metrics-grid">{metrics.map((m)=><div className="metric-card" key={m.label}><div className="metric-top"><span>{m.label}</span><MapPin size={16}/></div><div className="metric-value">{m.value}</div><div className="metric-note">{m.note}</div></div>)}</div>}
              {view !== "walk" && <div className="bottom-note"><span><Activity size={14}/> CONCEPT MODEL</span><span>Road access and buffer geometry remain under feasibility review; this plan is not construction-ready.</span></div>}
            </section>
            {panel && view !== "walk" && <aside className="detail-panel" aria-label="Site explorer"><div className="sr-only" role="status" aria-live="polite">Selected zone: {zone.name}{asset ? `. Selected asset: ${asset.name}` : ""}</div><div className="panel-header"><div><div className="eyebrow">SELECTED LOCATION</div><h2>Site explorer</h2></div><button className="icon-btn" onClick={() => setPanel(false)} aria-label="Close site explorer"><X size={17}/></button></div>
              {asset && <div className="selected-card"><div className="selected-meta"><div className="selected-type">SELECTED 3D ASSET · {asset.type}</div><h3>{asset.name}</h3><span className="area-chip">{zones.find((z)=>z.id===asset.zone)?.name}</span></div><p>{asset.description}</p><div className="zone-dimensions">{asset.scope}</div><button className="outline-button" onClick={()=>setSelectedAsset(null)}>Clear asset selection</button></div>}
              <div className="selected-card"><div className="selected-visual" style={{background:`linear-gradient(135deg, ${zoneColors[selected]}33, ${zoneColors[selected]}88)`}}><Icon size={28}/><span className="selected-index">0{zones.findIndex((z)=>z.id===selected)+1}</span></div><div className="selected-meta"><div className="selected-type">{zone.subtitle}</div><h3>{zone.name}</h3><span className="area-chip">{zone.area}</span></div><p>{zone.detail}</p><div className="zone-dimensions">{zone.dimensions}</div></div>
              <div className="panel-section"><div className="section-title">SITE ZONES <span>{zones.length} AREAS</span></div><div className="zone-list">{zones.map((z,i)=>{const ZIcon=icons[z.id];return <button key={z.id} className={`zone-row ${selected===z.id?"chosen":""}`} onClick={()=>setSelected(z.id)}><span className="zone-icon" style={{background:`${zoneColors[z.id]}30`,color:"#425d4a"}}><ZIcon size={16}/></span><span className="zone-copy"><strong>{z.name}</strong><small>{z.subtitle}</small></span><span className="zone-number">{String(i+1).padStart(2,"0")}</span></button>;})}</div></div>
              <div className="panel-section assumptions"><div className="section-title">INITIAL FARM SCENARIO <span>PLANNING TARGETS</span></div><div className="assumption-row"><PawPrint size={15}/><span>{initialScenario.cows} cows</span><span>{initialScenario.goats} goats</span><span>{initialScenario.hens} hens</span></div><div className="assumption-row"><Fish size={15}/><span>{initialScenario.fish} fish</span><span className="muted">{initialScenario.pondAreaM2.toLocaleString()} m² pond</span></div></div>
              <div className="panel-footer"><Droplets size={15}/><span>Planning model only. No live water, feed, energy, production or financial simulation is connected.</span></div>
            </aside>}
          </section>}

          {page === "operations" && <section className="gh-page"><div className="gh-page-heading"><div><div className="eyebrow">FARM MANAGEMENT / DAILY RECORDS</div><h1>Farm operations</h1><p>Record and review conceptual farm activities. Entries remain local to this running app session.</p></div><span className="gh-page-chip">MANUAL RECORDS</span></div><OperationsLedger/></section>}
          {page === "crops" && <section className="gh-page"><div className="gh-page-heading"><div><div className="eyebrow">FARM MANAGEMENT / CULTIVATION</div><h1>Crop planning</h1><p>Mapped growing areas, seasonal planning, rotation and fodder screening.</p></div><span className="gh-page-chip">PLANNING MODEL</span></div><CropPlanningDashboard/></section>}
          {page === "dashboard" && <section className="gh-page"><div className="gh-page-heading"><div><div className="eyebrow">FARM MANAGEMENT / ANALYTICS</div><h1>Finance & energy</h1><p>Dummy revenue, operating costs and solar readings sized to the GreenHabitat concept — not live meters.</p></div><span className="gh-page-chip">DEMO DATA</span></div><FarmFinanceDashboard/></section>}
        </div>
      </div>
      <footer className="app-footer"><span>GREENHABITAT <b>·</b> {APP_BATCH_LABEL}</span><span>3-ACRE REFERENCE CONCEPT <b>·</b> DINDIGUL, TAMIL NADU</span></footer>
    </main>
  );
}
