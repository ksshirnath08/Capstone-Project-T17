import React, { useState } from "react";
import {
  MapPin,
  Search,
  Filter,
  Navigation,
  X,
  AlertTriangle,
  CheckCircle,
  Clock
} from "lucide-react";

import Navbar from "../../components/Navbar";
import "./PotholeMap.css";

const inspectorPotholes = [
  {
    id: "PH-201",
    location: "Kothrud Main Road",
    area: "Kothrud, Pune",
    category: "Pothole",
    severity: "High",
    status: "Pending",
    confidence: "91%",
    coordinates: "18.5074, 73.8077",
    position: { top: "28%", left: "32%" }
  },
  {
    id: "PH-202",
    location: "Baner Pashan Link Road",
    area: "Baner, Pune",
    category: "Pothole",
    severity: "Medium",
    status: "In Progress",
    confidence: "84%",
    coordinates: "18.5590, 73.7868",
    position: { top: "46%", left: "60%" }
  },
  {
    id: "PH-203",
    location: "Wakad Highway Service Road",
    area: "Wakad, Pune",
    category: "Crack",
    severity: "Low",
    status: "Resolved",
    confidence: "78%",
    coordinates: "18.5975, 73.7630",
    position: { top: "70%", left: "40%" }
  },
  {
    id: "PH-204",
    location: "Hinjewadi Phase 1 Road",
    area: "Hinjewadi, Pune",
    category: "Pothole",
    severity: "High",
    status: "Pending",
    confidence: "89%",
    coordinates: "18.5913, 73.7389",
    position: { top: "24%", left: "76%" }
  },
  {
    id: "PH-205",
    location: "FC Road",
    area: "Shivajinagar, Pune",
    category: "Crack",
    severity: "Medium",
    status: "In Progress",
    confidence: "81%",
    coordinates: "18.5196, 73.8410",
    position: { top: "68%", left: "74%" }
  }
];

function PotholeMap() {
  const [searchTerm, setSearchTerm] = useState("");
  const [severityFilter, setSeverityFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [zoom, setZoom] = useState(1);
  const [selectedId, setSelectedId] = useState(inspectorPotholes[0].id);

  const filtered = inspectorPotholes.filter((item) => {
    const query = searchTerm.toLowerCase();
    const matchSearch =
      item.id.toLowerCase().includes(query) ||
      item.location.toLowerCase().includes(query) ||
      item.area.toLowerCase().includes(query);
    const matchSeverity =
      severityFilter === "All" || item.severity === severityFilter;
    const matchStatus =
      statusFilter === "All" || item.status === statusFilter;
    return matchSearch && matchSeverity && matchStatus;
  });

  const selected =
    filtered.find((p) => p.id === selectedId) || filtered[0] || null;

  const highCount = inspectorPotholes.filter((p) => p.severity === "High").length;
  const pendingCount = inspectorPotholes.filter((p) => p.status === "Pending").length;
  const resolvedCount = inspectorPotholes.filter((p) => p.status === "Resolved").length;

  return (
    <div className="insp-map-page">
      <Navbar />

      <main className="insp-map-container">
        <div className="insp-map-heading">
          <div>
            <h1>Pothole Map</h1>
            <p>Explore detected road defect locations from your inspections.</p>
          </div>
          <span className="insp-map-pill">
            <span className="insp-live-dot" />
            {filtered.length} Mapped Locations
          </span>
        </div>

        {/* SUMMARY */}
        <section className="insp-map-stats">
          <div className="insp-map-stat">
            <MapPin size={22} />
            <div>
              <h3>{inspectorPotholes.length}</h3>
              <span>Total Locations</span>
            </div>
          </div>
          <div className="insp-map-stat warn">
            <AlertTriangle size={22} />
            <div>
              <h3>{highCount}</h3>
              <span>High Severity</span>
            </div>
          </div>
          <div className="insp-map-stat pending">
            <Clock size={22} />
            <div>
              <h3>{pendingCount}</h3>
              <span>Pending Review</span>
            </div>
          </div>
          <div className="insp-map-stat done">
            <CheckCircle size={22} />
            <div>
              <h3>{resolvedCount}</h3>
              <span>Resolved</span>
            </div>
          </div>
        </section>

        {/* MAP + SIDE LIST */}
        <section className="insp-map-layout">
          <div className="insp-map-card">
            <div className="insp-map-canvas">
              <div
                className="insp-map-zoom-layer"
                style={{ transform: `scale(${zoom})` }}
              >
                <div className="insp-map-grid" />
                <div className="insp-map-water" />
                <div className="insp-map-park park-a" />
                <div className="insp-map-park park-b" />

                <div className="insp-map-road h road-h1" />
                <div className="insp-map-road h road-h2" />
                <div className="insp-map-road h road-h3" />
                <div className="insp-map-road v road-v1" />
                <div className="insp-map-road v road-v2" />
                <div className="insp-map-road v road-v3" />

                <span className="insp-area-tag tag-1">Kothrud</span>
                <span className="insp-area-tag tag-2">Baner</span>
                <span className="insp-area-tag tag-3">Wakad</span>
                <span className="insp-area-tag tag-4">Hinjewadi</span>
                <span className="insp-area-tag tag-5">Shivajinagar</span>

                {filtered.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`insp-map-pin pin-${item.severity.toLowerCase()} ${
                      selected?.id === item.id ? "selected" : ""
                    }`}
                    style={item.position}
                    title={`${item.id} — ${item.location}`}
                    aria-label={`${item.id} ${item.location}`}
                    onClick={() => setSelectedId(item.id)}
                  >
                    <MapPin size={20} />
                  </button>
                ))}
              </div>

              <div className="insp-map-compass">
                <span>N</span>
                <Navigation size={16} />
              </div>

              <div className="insp-map-zoom">
                <button
                  type="button"
                  aria-label="Zoom in"
                  onClick={() =>
                    setZoom((z) => Math.min(1.5, Number((z + 0.15).toFixed(2))))
                  }
                >
                  +
                </button>
                <button
                  type="button"
                  aria-label="Zoom out"
                  onClick={() =>
                    setZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))
                  }
                >
                  −
                </button>
              </div>
            </div>

            <div className="insp-map-legend">
              <span>
                <i className="dot-high" /> High Severity
              </span>
              <span>
                <i className="dot-medium" /> Medium Severity
              </span>
              <span>
                <i className="dot-low" /> Low Severity
              </span>
            </div>

            {selected && (
              <div className="insp-selected-banner">
                <div>
                  <strong>
                    {selected.id} — {selected.location}
                  </strong>
                  <span>
                    {selected.area} • {selected.coordinates} • Confidence{" "}
                    {selected.confidence}
                  </span>
                </div>
                <span
                  className={`insp-map-sev ${selected.severity.toLowerCase()}`}
                >
                  {selected.severity}
                </span>
              </div>
            )}
          </div>

          <aside className="insp-map-list-card">
            <div className="insp-list-head">
              <h3>Detected Locations</h3>
              <span>{filtered.length}</span>
            </div>

            <div className="insp-list-search">
              <Search size={16} />
              <input
                type="text"
                placeholder="Search ID, road or area..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <div className="insp-list-filters">
              <Filter size={15} />
              <select
                value={severityFilter}
                onChange={(e) => setSeverityFilter(e.target.value)}
              >
                <option value="All">All Severity</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>

            <div className="insp-location-items">
              {filtered.length > 0 ? (
                filtered.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`insp-loc-item ${
                      selected?.id === item.id ? "active" : ""
                    }`}
                    onClick={() => setSelectedId(item.id)}
                  >
                    <div className="insp-loc-item-top">
                      <strong>{item.location}</strong>
                      <span>{item.id}</span>
                    </div>
                    <p>{item.area}</p>
                    <div className="insp-loc-item-bottom">
                      <span
                        className={`insp-map-sev ${item.severity.toLowerCase()}`}
                      >
                        {item.severity}
                      </span>
                      <span className="insp-loc-status">{item.status}</span>
                    </div>
                  </button>
                ))
              ) : (
                <div className="insp-loc-empty">
                  No matching locations found.
                </div>
              )}
            </div>
          </aside>
        </section>
      </main>

      <footer className="insp-footer">
        <p>
          © 2027 <strong>PotholeGuard AI</strong> | AI-Based Road Inspection &amp; Pothole Mapping System | All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}

export default PotholeMap;
