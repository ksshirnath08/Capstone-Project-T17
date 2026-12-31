import React from "react";
import { Link } from "react-router-dom";
import {
  Upload,
  ScanSearch,
  MapPin,
  History,
  AlertTriangle,
  CheckCircle,
  Clock,
  Video,
  ArrowRight,
  HardHat
} from "lucide-react";

import Navbar from "../../components/Navbar";
import "./InspectorDashboard.css";

function InspectorDashboard() {
  const stats = [
    {
      label: "Total Uploads",
      value: "42",
      note: "Road videos submitted",
      icon: Video,
      tone: "emerald"
    },
    {
      label: "Potholes Detected",
      value: "184",
      note: "Across recent inspections",
      icon: AlertTriangle,
      tone: "orange"
    },
    {
      label: "In Progress",
      value: "5",
      note: "Awaiting field review",
      icon: Clock,
      tone: "blue"
    },
    {
      label: "Completed Reviews",
      value: "37",
      note: "Verified & mapped",
      icon: CheckCircle,
      tone: "teal"
    }
  ];

  const quickActions = [
    {
      title: "Upload Road Video",
      description: "Submit a recorded road video and GPS track for AI analysis.",
      to: "/inspector/upload-video",
      icon: Upload
    },
    {
      title: "Detection Results",
      description: "Review detected potholes, cracks, severity levels and confidence.",
      to: "/inspector/detection-results",
      icon: ScanSearch
    },
    {
      title: "Explore Pothole Map",
      description: "View mapped defects and approximate GPS coordinates.",
      to: "/inspector/map",
      icon: MapPin
    },
    {
      title: "Inspection History",
      description: "Browse, search and export your past inspection submissions.",
      to: "/inspector/history",
      icon: History
    }
  ];

  const recentInspections = [
    {
      id: "INS-204",
      road: "Kothrud Main Road",
      date: "24 Dec 2026",
      defects: 11,
      status: "Completed"
    },
    {
      id: "INS-203",
      road: "Baner Pashan Link Road",
      date: "22 Dec 2026",
      defects: 7,
      status: "In Progress"
    },
    {
      id: "INS-202",
      road: "Wakad Highway Service Road",
      date: "20 Dec 2026",
      defects: 14,
      status: "Completed"
    },
    {
      id: "INS-201",
      road: "FC Road, Shivajinagar",
      date: "18 Dec 2026",
      defects: 5,
      status: "Pending"
    }
  ];

  return (
    <div className="insp-page">
      <Navbar />

      <main className="insp-container">
        {/* WELCOME BANNER */}
        <section className="insp-hero">
          <div className="insp-hero-text">
            <span className="insp-hero-badge">
              <HardHat size={15} />
              Field Inspection Workspace
            </span>
            <h1>Welcome Back, Inspector!</h1>
            <p>
              Upload road inspection videos, track AI pothole detections, and
              review mapped road defects from one clean workspace.
            </p>
            <div className="insp-hero-actions">
              <Link to="/inspector/upload-video" className="insp-btn-primary">
                <Upload size={18} />
                Upload Road Video
              </Link>
              <Link to="/inspector/map" className="insp-btn-outline">
                <MapPin size={18} />
                Open Pothole Map
              </Link>
            </div>
          </div>

          <div className="insp-hero-card">
            <div className="insp-hero-card-icon">
              <ScanSearch size={34} />
            </div>
            <h3>Quick Field Flow</h3>
            <ol>
              <li>Record road video with smartphone</li>
              <li>Upload video &amp; GPS track data</li>
              <li>Inspect AI-detected defects on map</li>
            </ol>
          </div>
        </section>

        {/* STATS */}
        <section className="insp-stats-grid">
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <div className="insp-stat-card" key={item.label}>
                <div className={`insp-stat-icon ${item.tone}`}>
                  <Icon size={24} />
                </div>
                <div className="insp-stat-body">
                  <h3>{item.value}</h3>
                  <p className="insp-stat-label">{item.label}</p>
                  <span className="insp-stat-note">{item.note}</span>
                </div>
              </div>
            );
          })}
        </section>

        {/* QUICK ACTIONS */}
        <section className="insp-section">
          <div className="insp-section-header">
            <div>
              <h2>Inspector Tools</h2>
              <p>Access every inspection workflow from the top menu or below.</p>
            </div>
          </div>

          <div className="insp-actions-grid">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Link
                  to={action.to}
                  className="insp-action-card"
                  key={action.title}
                >
                  <div className="insp-action-icon">
                    <Icon size={24} />
                  </div>
                  <h3>{action.title}</h3>
                  <p>{action.description}</p>
                  <span className="insp-action-link">
                    Open <ArrowRight size={16} />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* RECENT INSPECTIONS */}
        <section className="insp-section insp-table-card">
          <div className="insp-section-header">
            <div>
              <h2>Recent Inspections</h2>
              <p>Latest road video submissions and detection summaries.</p>
            </div>
            <Link to="/inspector/history" className="insp-text-link">
              View All <ArrowRight size={16} />
            </Link>
          </div>

          <div className="insp-table-wrap">
            <table className="insp-table">
              <thead>
                <tr>
                  <th>Inspection ID</th>
                  <th>Road / Location</th>
                  <th>Date</th>
                  <th>Defects Found</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {recentInspections.map((item) => (
                  <tr key={item.id}>
                    <td className="insp-id">{item.id}</td>
                    <td>
                      <span className="insp-location-cell">
                        <MapPin size={15} />
                        {item.road}
                      </span>
                    </td>
                    <td>{item.date}</td>
                    <td>
                      <span className="insp-count-pill">{item.defects}</span>
                    </td>
                    <td>
                      <span
                        className={`insp-status-badge ${item.status
                          .toLowerCase()
                          .replace(" ", "-")}`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td>
                      <Link
                        to="/inspector/detection-results"
                        state={{
                          inspection: {
                            id: item.id,
                            location: item.road,
                            date: item.date,
                            videoName: `${item.id.toLowerCase()}-road-capture.mp4`
                          }
                        }}
                        className="insp-row-link"
                      >
                        Results <ArrowRight size={14} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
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

export default InspectorDashboard;
