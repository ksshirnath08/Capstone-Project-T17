import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  MapPin,
  Download,
  Upload,
  Eye,
  X,
  AlertTriangle,
  CheckCircle,
  ScanSearch,
  Clock
} from "lucide-react";

import Navbar from "../../components/Navbar";
import road1 from "../../assets/road1.webp";
import road2 from "../../assets/road2.jpg";
import road3 from "../../assets/road3.avif";
import road4 from "../../assets/road4.jpg";
import "./DetectionResults.css";

const defaultInspection = {
  id: "INS-204",
  location: "Kothrud Main Road, Pune",
  date: "24 Dec 2026",
  videoName: "kothrud-main-road-24dec.mp4"
};

const sampleDetections = [
  {
    id: "DEF-101",
    category: "Pothole",
    severity: "High",
    confidence: "91%",
    timestamp: "00:14",
    coordinates: "18.5074, 73.8077",
    status: "Pending",
    image: road1,
    notes: "Wide surface depression near the left lane curb."
  },
  {
    id: "DEF-102",
    category: "Pothole",
    severity: "Medium",
    confidence: "84%",
    timestamp: "00:32",
    coordinates: "18.5082, 73.8091",
    status: "Assigned",
    image: road2,
    notes: "Moderate pothole cluster detected across consecutive frames."
  },
  {
    id: "DEF-103",
    category: "Crack",
    severity: "Low",
    confidence: "78%",
    timestamp: "00:49",
    coordinates: "18.5090, 73.8104",
    status: "In Progress",
    image: road4,
    notes: "Longitudinal asphalt crack along outer shoulder."
  },
  {
    id: "DEF-104",
    category: "Pothole",
    severity: "High",
    confidence: "89%",
    timestamp: "01:08",
    coordinates: "18.5101, 73.8122",
    status: "Pending",
    image: road3,
    notes: "Deep water-filled pothole requiring priority inspection."
  }
];

function DetectionResults() {
  const location = useLocation();
  const inspection = location.state?.inspection || defaultInspection;
  const fromUpload = Boolean(location.state?.fromUpload);

  const [categoryFilter, setCategoryFilter] = useState("All");
  const [severityFilter, setSeverityFilter] = useState("All");
  const [selectedDefect, setSelectedDefect] = useState(null);

  const filteredDetections = sampleDetections.filter((item) => {
    const matchCategory =
      categoryFilter === "All" || item.category === categoryFilter;
    const matchSeverity =
      severityFilter === "All" || item.severity === severityFilter;
    return matchCategory && matchSeverity;
  });

  const highCount = sampleDetections.filter(
    (d) => d.severity === "High"
  ).length;
  const potholeCount = sampleDetections.filter(
    (d) => d.category === "Pothole"
  ).length;

  const exportCSV = () => {
    const headers = [
      "Defect ID",
      "Inspection ID",
      "Category",
      "Severity",
      "Confidence",
      "Timestamp",
      "Coordinates",
      "Status"
    ];

    const rows = filteredDetections.map((d) => [
      d.id,
      inspection.id,
      d.category,
      d.severity,
      d.confidence,
      d.timestamp,
      d.coordinates,
      d.status
    ]);

    const csv = [
      headers.join(","),
      ...rows.map((row) =>
        row.map((val) => `"${String(val).replace(/"/g, '""')}"`).join(",")
      )
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `PotholeGuard-${inspection.id}-Detections.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="insp-results-page">
      <Navbar />

      <main className="insp-results-container">
        {fromUpload && (
          <div className="insp-upload-success">
            <CheckCircle size={18} />
            <span>
              Inspection <strong>{inspection.id}</strong> submitted for preview.
              Showing sample detection output until backend YOLO inference is
              connected.
            </span>
          </div>
        )}

        <div className="insp-results-header">
          <div>
            <h1>Detection Results</h1>
            <p>
              <strong>{inspection.id}</strong> • {inspection.location} •{" "}
              {inspection.date}
            </p>
            <span className="insp-video-source">
              Source video: {inspection.videoName}
            </span>
          </div>

          <div className="insp-results-actions">
            <button
              type="button"
              className="insp-res-btn secondary"
              onClick={exportCSV}
            >
              <Download size={16} />
              Export CSV
            </button>
            <Link to="/inspector/map" className="insp-res-btn secondary">
              <MapPin size={16} />
              View on Map
            </Link>
            <Link to="/inspector/upload-video" className="insp-res-btn primary">
              <Upload size={16} />
              New Upload
            </Link>
          </div>
        </div>

        {/* SUMMARY STRIP */}
        <section className="insp-results-summary">
          <div className="insp-res-stat">
            <ScanSearch size={22} />
            <div>
              <h3>{sampleDetections.length}</h3>
              <span>Total Detections</span>
            </div>
          </div>
          <div className="insp-res-stat">
            <AlertTriangle size={22} />
            <div>
              <h3>{highCount}</h3>
              <span>High Severity</span>
            </div>
          </div>
          <div className="insp-res-stat">
            <MapPin size={22} />
            <div>
              <h3>{potholeCount}</h3>
              <span>Potholes</span>
            </div>
          </div>
          <div className="insp-res-stat">
            <Clock size={22} />
            <div>
              <h3>1,240</h3>
              <span>Frames Scanned (Sample)</span>
            </div>
          </div>
        </section>

        {/* FILTERS */}
        <section className="insp-results-filters">
          <div className="insp-filter-group">
            <span>Category:</span>
            {["All", "Pothole", "Crack"].map((cat) => (
              <button
                key={cat}
                type="button"
                className={
                  categoryFilter === cat
                    ? "insp-filter-pill active"
                    : "insp-filter-pill"
                }
                onClick={() => setCategoryFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="insp-filter-group">
            <span>Severity:</span>
            {["All", "High", "Medium", "Low"].map((sev) => (
              <button
                key={sev}
                type="button"
                className={
                  severityFilter === sev
                    ? "insp-filter-pill active"
                    : "insp-filter-pill"
                }
                onClick={() => setSeverityFilter(sev)}
              >
                {sev}
              </button>
            ))}
          </div>
        </section>

        {/* DETECTION CARDS */}
        {filteredDetections.length > 0 ? (
          <section className="insp-defect-grid">
            {filteredDetections.map((defect) => (
              <article className="insp-defect-card" key={defect.id}>
                <div className="insp-defect-img-wrap">
                  <img src={defect.image} alt={`${defect.category} ${defect.id}`} />
                  <span
                    className={`insp-sev-badge ${defect.severity.toLowerCase()}`}
                  >
                    {defect.severity}
                  </span>
                  <span className="insp-time-badge">{defect.timestamp}</span>
                </div>

                <div className="insp-defect-body">
                  <div className="insp-defect-top">
                    <h3>{defect.category}</h3>
                    <span className="insp-defect-id">{defect.id}</span>
                  </div>

                  <p className="insp-defect-coord">
                    <MapPin size={14} />
                    {defect.coordinates}
                  </p>

                  <div className="insp-defect-meta">
                    <span>Confidence: {defect.confidence}</span>
                    <span className="insp-defect-status">{defect.status}</span>
                  </div>

                  <button
                    type="button"
                    className="insp-defect-btn"
                    onClick={() => setSelectedDefect(defect)}
                  >
                    <Eye size={16} />
                    View Details
                  </button>
                </div>
              </article>
            ))}
          </section>
        ) : (
          <div className="insp-no-results">
            <ScanSearch size={34} />
            <h3>No matching detections</h3>
            <p>Try adjusting the category or severity filter.</p>
          </div>
        )}
      </main>

      {/* DETAILS MODAL */}
      {selectedDefect && (
        <div
          className="insp-modal-overlay"
          onClick={() => setSelectedDefect(null)}
        >
          <div
            className="insp-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="defect-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="insp-modal-header">
              <div>
                <h3 id="defect-modal-title">
                  {selectedDefect.category} — {selectedDefect.id}
                </h3>
                <p>{inspection.location}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDefect(null)}
                aria-label="Close defect details"
              >
                <X size={20} />
              </button>
            </div>

            <img
              src={selectedDefect.image}
              alt={`${selectedDefect.category} detail`}
              className="insp-modal-image"
            />

            <div className="insp-modal-rows">
              <div>
                <span>Severity</span>
                <strong>{selectedDefect.severity}</strong>
              </div>
              <div>
                <span>Confidence</span>
                <strong>{selectedDefect.confidence}</strong>
              </div>
              <div>
                <span>Timestamp</span>
                <strong>{selectedDefect.timestamp}</strong>
              </div>
              <div>
                <span>Coordinates</span>
                <strong>{selectedDefect.coordinates}</strong>
              </div>
              <div>
                <span>Repair Status</span>
                <strong>{selectedDefect.status}</strong>
              </div>
            </div>

            <p className="insp-modal-notes">{selectedDefect.notes}</p>

            <button
              type="button"
              className="insp-modal-close-btn"
              onClick={() => setSelectedDefect(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      <footer className="insp-footer">
        <p>
          © 2027 <strong>PotholeGuard AI</strong> | AI-Based Road Inspection &amp; Pothole Mapping System | All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}

export default DetectionResults;
