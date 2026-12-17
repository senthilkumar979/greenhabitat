import { useMemo, useState } from "react";
import {
  Activity,
  Building2,
  CircleHelp,
  Compass,
  Droplets,
  Fish,
  Flower2,
  Home,
  Layers3,
  Leaf,
  MapPin,
  Maximize2,
  Menu,
  PawPrint,
  RotateCcw,
  Sun,
  Trees,
  Users,
  X,
  Sprout,
} from "lucide-react";
import SiteScene from "./components/SiteScene";
import SitePlan2D from "./components/SitePlan2D";
import OperationsLedger from "./components/OperationsLedger";
import CropPlanningDashboard from "./components/CropPlanningDashboard";
import { ASSET_CATALOG } from "./constants/assetCatalog";
import { APP_BATCH_LABEL, APP_PHASE_LABEL, APP_VERSION } from "./constants/app";
import { ZONE_COLORS } from "./constants/zoneTheme";
import { metrics, zones, initialScenario, type ZoneId } from "./data";
import type { SiteAssetId } from "./domain/types";

type View = "drone" | "top" | "walk" | "plan";
const icons: Record<ZoneId, typeof Building2> = {
  campus: Building2,
  villa: Home,
  pond: Fish,
  poultry: Leaf,
  livestock: PawPrint,
  cultivation: Flower2,
  utilities: Sun,
  mobility: Compass,
  buffer: Sprout,
};
const assetDetails = ASSET_CATALOG;
const colors = ZONE_COLORS;

export default function App() {
  const [selected, setSelected] = useState<ZoneId>("campus");
  const [selectedAsset, setSelectedAsset] = useState<SiteAssetId | null>(null);
  const [tourJumpKey, setTourJumpKey] = useState(0);
  const [tourNavigatorOpen, setTourNavigatorOpen] = useState(false);
  const asset = selectedAsset ? assetDetails[selectedAsset] : null;
  const selectAsset = (id: SiteAssetId) => {
    setSelectedAsset(id);
    setSelected(assetDetails[id].zone);
    setTourJumpKey((v) => v + 1);
  };
  const [view, setView] = useState<View>("plan");
  const [panel, setPanel] = useState(true);
  const [legend, setLegend] = useState(false);
  const zone = useMemo(() => zones.find((z) => z.id === selected)!, [selected]);
  const Icon = icons[selected];
  const reset = () => {
    setSelected("campus");
    setSelectedAsset(null);
    setTourJumpKey((v) => v + 1);
    setView("plan");
  };

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">
            <Leaf size={19} />
          </div>
          <div>
            <div className="brand-name">
              greenhabitat<span>.</span>
            </div>
            <div className="brand-sub">LIVING CAMPUS · DIGITAL TWIN</div>
          </div>
        </div>
        <div className="topbar-center">
          <span className="live-dot" /> CONCEPT ENVIRONMENT{" "}
          <span className="top-divider" /> DINDIGUL, TAMIL NADU
        </div>
        <div className="topbar-actions">
          <span className="version-tag">{APP_PHASE_LABEL}</span>
          <button
            className="icon-btn"
            onClick={() => setLegend((v) => !v)}
            title="Legend"
            aria-label="Toggle zone legend"
            aria-pressed={legend}
          >
            <CircleHelp size={17} />
          </button>
          <button
            className="icon-btn mobile-menu"
            onClick={() => setPanel((v) => !v)}
            title="Toggle details"
            aria-label="Toggle site explorer panel"
            aria-pressed={panel}
          >
            <Menu size={18} />
          </button>
        </div>
      </header>
      <section
        className={`workspace ${view === "walk" ? "walk-workspace" : ""} ${!panel || view === "walk" ? "panel-collapsed" : ""}`}
      >
        <aside className="left-rail" aria-label="View controls">
          <div className="rail-label">EXPLORE</div>
          <button
            className={`rail-button ${view === "plan" ? "active" : ""}`}
            onClick={() => setView("plan")}
            aria-pressed={view === "plan"}
            aria-label="2D plan view"
          >
            <Compass size={18} />
            <span>2D plan</span>
          </button>
          <button
            className={`rail-button ${view === "drone" ? "active" : ""}`}
            onClick={() => setView("drone")}
            aria-pressed={view === "drone"}
            aria-label="3D drone view"
          >
            <Layers3 size={18} />
            <span>3D view</span>
          </button>
          <button
            className={`rail-button ${view === "top" ? "active" : ""}`}
            onClick={() => setView("top")}
            aria-pressed={view === "top"}
            aria-label="Top orthographic view"
          >
            <Compass size={18} />
            <span>Top view</span>
          </button>
          <button
            className={`rail-button ${view === "walk" ? "active" : ""}`}
            onClick={() => {
              setSelected("campus");
              setSelectedAsset(null);
              setTourJumpKey((v) => v + 1);
              setTourNavigatorOpen(false);
              setView("walk");
            }}
            aria-pressed={view === "walk"}
            aria-label="First-person walk mode"
          >
            <Trees size={18} />
            <span>Walk mode</span>
          </button>
          <div className="rail-spacer" />
          <button className="rail-button" onClick={reset} aria-label="Reset view and selection">
            <RotateCcw size={17} />
            <span>Reset</span>
          </button>
          <div className="rail-bottom">
            <span className="rail-avatar">GH</span>
            <span>v{APP_VERSION}</span>
          </div>
        </aside>
        <section className="main-stage">
          <div className="stage-heading">
            <div>
              <div className="eyebrow">MASTERPLAN / SPATIAL OVERVIEW</div>
              <h1>
                {view === "plan"
                  ? "Dimensioned site plan"
                  : view === "walk"
                    ? "Walk through GreenHabitat."
                    : "One campus. Many possibilities."}
              </h1>
              <p>
                {view === "plan"
                  ? "Revised 2D/3D layout with a connected 5 m access road, parking reserve and turning head; vehicle suitability remains unverified."
                  : view === "walk"
                    ? "Enter the scene, look around with your mouse and walk through the conceptual farm at human height."
                    : "Explore the conceptual 3D reference model for the integrated farm, learning and technology campus."}
              </p>
            </div>
            <button
              className="outline-button"
              onClick={() => setPanel((v) => !v)}
            >
              <Maximize2 size={15} />
              {panel ? "Hide details" : "Show details"}
            </button>
          </div>
          <div
            className={`scene-card ${view === "walk" ? "walk-scene-card" : ""}`}
          >
            {view === "plan" ? (
              <SitePlan2D />
            ) : (
              <SiteScene
                selected={selected}
                onSelect={(id) => {
                  setSelected(id);
                  setSelectedAsset(null);
                  setTourJumpKey((v) => v + 1);
                }}
                onAssetSelect={selectAsset}
                selectedAsset={selectedAsset}
                view={view}
                tourJumpKey={tourJumpKey}
              />
            )}
            {view === "walk" && (
              <div>
                <button
                  className="tour-navigator-toggle"
                  onClick={() => setTourNavigatorOpen((v) => !v)}
                >
                  {tourNavigatorOpen ? "Close tour stops" : "Tour stops"}
                </button>
                {tourNavigatorOpen && (
                  <div className="tour-navigator">
                    <div className="tour-nav-heading">
                      <strong>WALK FROM THE MAIN ENTRANCE</strong>
                      <span>{zone.name}</span>
                    </div>
                    <button
                      className="tour-courtyard"
                      onClick={() => {
                        setSelected("campus");
                        setSelectedAsset(null);
                        setTourJumpKey((v) => v + 1);
                        setTourNavigatorOpen(false);
                      }}
                    >
                      Return to main entrance
                    </button>
                    <div className="tour-room-section">
                      <div className="tour-room-title">
                        OPTIONAL AREA SHORTCUTS <span>9 ZONES</span>
                      </div>
                      <div className="tour-nav-zones">
                        {zones.map((z) => (
                          <button
                            key={z.id}
                            className={selected === z.id ? "active" : ""}
                            onClick={() => {
                              setSelected(z.id);
                              setSelectedAsset(null);
                              setTourJumpKey((v) => v + 1);
                            }}
                          >
                            {z.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
            {view !== "plan" && view !== "walk" && (
              <>
                <div className="scene-toolbar">
                  <div className="view-pill">
                    <span className="view-dot" />
                    {view === "drone"
                      ? "DRONE PERSPECTIVE"
                      : view === "top"
                        ? "MASTERPLAN TOP VIEW"
                        : "FIRST-PERSON WALK"}
                  </div>
                  <div className="scene-tools">
                    <button onClick={() => setLegend((v) => !v)}>
                      <Layers3 size={15} /> Zones
                    </button>
                    <button onClick={reset}>
                      <RotateCcw size={15} />
                    </button>
                  </div>
                </div>
                {legend && (
                  <div className="legend-popover">
                    <div className="legend-title">
                      SITE ZONES{" "}
                      <button onClick={() => setLegend(false)}>
                        <X size={14} />
                      </button>
                    </div>
                    {zones.map((z) => (
                      <button
                        key={z.id}
                        onClick={() => {
                          setSelected(z.id);
                          setLegend(false);
                        }}
                      >
                        <i style={{ background: colors[z.id] }} />
                        {z.name}
                      </button>
                    ))}
                  </div>
                )}
                <div className="scene-hint" role="note">
                  <span>DRAG</span> orbit <b>·</b> <span>SCROLL</span> zoom{" "}
                  <b>·</b> <span>CLICK</span> explore zones
                </div>
              </>
            )}
          </div>
          {view === "plan" && (
            <div className="metrics-grid">
              {metrics.map((m, i) => (
                <div className="metric-card" key={m.label}>
                  <div className="metric-top">
                    <span>{m.label}</span>
                    {i === 0 ? (
                      <MapPin size={16} />
                    ) : i === 1 ? (
                      <Fish size={16} />
                    ) : i === 2 ? (
                      <PawPrint size={16} />
                    ) : (
                      <Users size={16} />
                    )}
                  </div>
                  <div className="metric-value">{m.value}</div>
                  <div className="metric-note">{m.note}</div>
                </div>
              ))}
            </div>
          )}
          {view === "plan" && (
            <>
              <OperationsLedger />
              <CropPlanningDashboard />
            </>
          )}
          <div className="bottom-note">
            <span>
              <Activity size={14} /> CONCEPT MODEL
            </span>
            <span>
              Road access and buffer geometry remain under feasibility review;
              this plan is not construction-ready.
            </span>
          </div>
        </section>
        {panel && view !== "walk" && (
          <aside className="detail-panel" aria-label="Site explorer">
            <div className="sr-only" role="status" aria-live="polite">
              Selected zone: {zone.name}
              {asset ? `. Selected asset: ${asset.name}` : ""}
            </div>
            <div className="panel-header">
              <div>
                <div className="eyebrow">SELECTED LOCATION</div>
                <h2>Site explorer</h2>
              </div>
              <button className="icon-btn" onClick={() => setPanel(false)} aria-label="Close site explorer">
                <X size={17} />
              </button>
            </div>
            {asset && (
              <div
                className="selected-card"
                style={{
                  marginBottom: 16,
                  border: "1px solid #d6b96d",
                  background: "#fffdf7",
                }}
              >
                <div className="selected-meta">
                  <div className="selected-type">
                    SELECTED 3D ASSET · {asset.type}
                  </div>
                  <h3>{asset.name}</h3>
                  <span className="area-chip">
                    {zones.find((z) => z.id === asset.zone)?.name}
                  </span>
                </div>
                <p>{asset.description}</p>
                <div className="zone-dimensions">{asset.scope}</div>
                <button
                  className="outline-button"
                  style={{ marginTop: 12 }}
                  onClick={() => setSelectedAsset(null)}
                >
                  Clear asset selection
                </button>
              </div>
            )}
            <div className="selected-card">
              <div
                className="selected-visual"
                style={{
                  background: `linear-gradient(135deg, ${colors[selected]}33, ${colors[selected]}88)`,
                }}
              >
                <Icon size={28} />
                <span className="selected-index">
                  0{zones.findIndex((z) => z.id === selected) + 1}
                </span>
              </div>
              <div className="selected-meta">
                <div className="selected-type">{zone.subtitle}</div>
                <h3>{zone.name}</h3>
                <span className="area-chip">{zone.area}</span>
              </div>
              <p>{zone.detail}</p>
              <div className="zone-dimensions">{zone.dimensions}</div>
            </div>
            <div className="panel-section">
              <div className="section-title">
                SITE ZONES <span>{zones.length} AREAS</span>
              </div>
              <div className="zone-list">
                {zones.map((z, i) => {
                  const ZIcon = icons[z.id];
                  return (
                    <button
                      key={z.id}
                      className={`zone-row ${selected === z.id ? "chosen" : ""}`}
                      onClick={() => setSelected(z.id)}
                    >
                      <span
                        className="zone-icon"
                        style={{
                          background: `${colors[z.id]}30`,
                          color: "#425d4a",
                        }}
                      >
                        <ZIcon size={16} />
                      </span>
                      <span className="zone-copy">
                        <strong>{z.name}</strong>
                        <small>{z.subtitle}</small>
                      </span>
                      <span className="zone-number">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="panel-section assumptions">
              <div className="section-title">
                INITIAL FARM SCENARIO <span>PLANNING TARGETS</span>
              </div>
              <div className="assumption-row">
                <PawPrint size={15} />
                <span>{initialScenario.cows} cows</span>
                <span>{initialScenario.goats} goats</span>
                <span>{initialScenario.hens} hens</span>
              </div>
              <div className="assumption-row">
                <Fish size={15} />
                <span>{initialScenario.fish} fish</span>
                <span className="muted">
                  {initialScenario.pondAreaM2.toLocaleString()} m² pond
                </span>
              </div>
            </div>
            <div className="panel-footer">
              <Droplets size={15} />
              <span>
                Planning model only. No live water, feed, energy, production or
                financial simulation is connected.
              </span>
            </div>
          </aside>
        )}
      </section>
      <footer className="app-footer">
        <span>
          GREENHABITAT <b>·</b> {APP_BATCH_LABEL}
        </span>
        <span>
          3-ACRE REFERENCE CONCEPT <b>·</b> DINDIGUL, TAMIL NADU
        </span>
      </footer>
    </main>
  );
}
