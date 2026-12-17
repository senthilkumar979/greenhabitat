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
import SiteScene, { type SiteAssetId } from "./components/SiteScene";
import SitePlan2D from "./components/SitePlan2D";
import OperationsLedger from "./components/OperationsLedger";
import CropPlanningDashboard from "./components/CropPlanningDashboard";
import { metrics, zones, initialScenario, type ZoneId } from "./data";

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
const assetDetails: Record<
  SiteAssetId,
  {
    name: string;
    type: string;
    zone: ZoneId;
    description: string;
    scope: string;
  }
> = {
  campus: {
    name: "ODC campus + courtyard",
    type: "Learning & technology campus",
    zone: "campus",
    description:
      "Sixteen conceptual room modules arranged around a shared courtyard. Seven ODC modules contain 28 desk placeholders.",
    scope:
      "Room count and desk placeholders are visual planning aids, not an occupancy or code-compliance assessment.",
  },
  "cattle-shelter": {
    name: "Cattle shelter",
    type: "Open-sided livestock shelter",
    zone: "livestock",
    description:
      "Conceptual covered shelter associated with the initial three-cow scenario, with a trough and adjacent handling space.",
    scope:
      "Ventilation, floor falls, drainage, shade, dimensions and animal-welfare requirements require local design review.",
  },
  "goat-shelter": {
    name: "Goat shelter",
    type: "Open-sided livestock shelter",
    zone: "livestock",
    description:
      "Conceptual covered shelter associated with the initial fifteen-goat scenario, with a trough and raised platform placeholders.",
    scope:
      "Stocking density, separation, flooring, ventilation and welfare requirements are not validated.",
  },
  greenhouse: {
    name: "Greenhouse",
    type: "Protected cultivation",
    zone: "cultivation",
    description:
      "A small conceptual greenhouse placed within the cultivation zone.",
    scope:
      "Orientation, ventilation, crop selection, water supply and structural design are not validated.",
  },
  "pond-aerator": {
    name: "Pond aerator",
    type: "Aquaculture equipment placeholder",
    zone: "pond",
    description:
      "A visual aerator placeholder in the pond. It does not represent a selected or sized equipment model.",
    scope:
      "Aeration capacity, dissolved oxygen, power demand and fish stocking suitability need engineering and aquaculture review.",
  },
  "water-storage": {
    name: "Water storage tanks",
    type: "Water infrastructure placeholder",
    zone: "utilities",
    description:
      "Two conceptual vertical storage tanks shown in the utilities zone.",
    scope:
      "Tank volume, foundations, water quality, pipework and actual supply capacity are unspecified.",
  },
};
const colors: Record<ZoneId, string> = {
  campus: "#d8cdb5",
  villa: "#c5ad8a",
  pond: "#5babb2",
  poultry: "#c7a46d",
  livestock: "#9aaf83",
  cultivation: "#7e9f63",
  utilities: "#7895a0",
  mobility: "#b4a991",
  buffer: "#6f9567",
};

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
          <span className="version-tag">BATCH 26 · INTERACTIVE 3D ASSETS</span>
          <button
            className="icon-btn"
            onClick={() => setLegend((v) => !v)}
            title="Legend"
          >
            <CircleHelp size={17} />
          </button>
          <button
            className="icon-btn mobile-menu"
            onClick={() => setPanel((v) => !v)}
            title="Toggle details"
          >
            <Menu size={18} />
          </button>
        </div>
      </header>
      <section
        className={`workspace ${view === "walk" ? "walk-workspace" : ""}`}
      >
        <aside className="left-rail">
          <div className="rail-label">EXPLORE</div>
          <button
            className={`rail-button ${view === "plan" ? "active" : ""}`}
            onClick={() => setView("plan")}
          >
            <Compass size={18} />
            <span>2D plan</span>
          </button>
          <button
            className={`rail-button ${view === "drone" ? "active" : ""}`}
            onClick={() => setView("drone")}
          >
            <Layers3 size={18} />
            <span>3D view</span>
          </button>
          <button
            className={`rail-button ${view === "top" ? "active" : ""}`}
            onClick={() => setView("top")}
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
          >
            <Trees size={18} />
            <span>Walk mode</span>
          </button>
          <div className="rail-spacer" />
          <button className="rail-button" onClick={reset}>
            <RotateCcw size={17} />
            <span>Reset</span>
          </button>
          <div className="rail-bottom">
            <span className="rail-avatar">GH</span>
            <span>v0.3.0</span>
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
                {/* <div className="scene-hint">
                  {view === "walk" ? (
                    <>
                      <span>WASD</span> walk <b>·</b> <span>MOUSE</span> look{" "}
                      <b>·</b> <span>SHIFT</span> faster
                    </>
                  ) : (
                    <>
                      <span>DRAG</span> orbit <b>·</b> <span>SCROLL</span> zoom{" "}
                      <b>·</b> <span>CLICK</span> explore zones
                    </>
                  )}
                </div> */}
              </>
            )}
          </div>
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
          <OperationsLedger />
          <CropPlanningDashboard />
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
        {panel && (
          <aside className="detail-panel">
            <div className="panel-header">
              <div>
                <div className="eyebrow">SELECTED LOCATION</div>
                <h2>Site explorer</h2>
              </div>
              <button className="icon-btn" onClick={() => setPanel(false)}>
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
          GREENHABITAT <b>·</b> BATCH 26 INTERACTIVE 3D ASSETS
        </span>
        <span>
          3-ACRE REFERENCE CONCEPT <b>·</b> DINDIGUL, TAMIL NADU
        </span>
      </footer>
    </main>
  );
}
