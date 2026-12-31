import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Filter,
  Download,
  Eye,
  Trash2,
  MapPin,
  X,
  ArrowRight,
  CheckCircle,
  Clock,
  ClipboardList,
  AlertTriangle
} from "lucide-react";

import Navbar from "../../components/Navbar";
import "./InspectionHistory.css";

function InspectionHistory() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const [records, setRecords] = useState([
    {
      id: "INS-204",
      location: "Kothrud Main Road, Pune",
      date: "24 Dec 2026",
      videoName: "kothrud-main-road-24dec.mp4",
      defects: 11,
      status: "Completed"
    },
    {
      id: "INS-203",
      location: "Baner Pashan Link Road, Pune",
      date: "22 Dec 2026",
      videoName: "baner-link-road.mp4",
      defects: 7,
      status: "In Progress"
    },
    {
      id: "INS-202",
      location: "Wakad Highway Service Road, Pune",
      date: "20 Dec 2026",
      videoName: "wakad-service-road.mp4",
      defects: 14,
      status: "Completed"
    },
    {
      id: "INS-201",
      location: "FC Road, Shivajinagar",
      date: "18 Dec 2026",
      videoName: "fc-road-morning.mp4",
      defects: 5,
      status: "Pending"
    },
    {
      id: "INS-200",
      location: "Aundh DP Road, Pune",
      date: "15 Dec 2026",
      videoName: "aundh-dp-road.mp4",
      defects: 9,
      status: "Completed"
    }
  ]);

  const filtered = records.filter((item) => {
    const query = searchTerm.toLowerCase();
    const matchSearch =
      item.id.toLowerCase().includes(query) ||
      item.location.toLowerCase().includes(query) ||
      item.videoName.toLowerCase().includes(query);
    const matchStatus =
      statusFilter === "All" || item.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const completedCount = records.filter((r) => r.status === "Completed").length;
  const pendingCount = records.filter((r) => r.status === "Pending").length;
  const totalDefects = records.reduce((sum, r) => sum + r.defects, 0);

  const handleDelete = () => {
    setRecords((prev) => prev.filter((item) => item.id !== deleteId));
    setDeleteId(null);
  };

  const exportCSV = () => {
    const headers = [
      "Inspection ID",
      "Location",
      "Date",
      "Video File",
      "Defects",
      "Status"
    ];

    const rows = filtered.map((item) => [
      item.id,
      item.location,
      item.date,
      item.videoName,
      item.defects,
      item.status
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
    link.download = "PotholeGuard-Inspector-History.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="insp-history-page">
      <Navbar />

      <main className="insp-history-container">
        <div className="insp-history-heading">
          <div>
            <h1>Inspection History</h1>
            <p>Track all your submitted road inspection videos and statuses.</p>
          </div>
          <button
            type="button"
            className="insp-export-btn"
            onClick={exportCSV}
          >
            <Download size={16} />
            Export CSV
          </button>
        </div>

        {/* SUMMARY */}
        <section className="insp-hist-stats">
          <div className="insp-hist-stat">
            <ClipboardList size={22} />
            <div>
              <h3>{records.length}</h3>
              <span>Total Submissions</span>
            </div>
          </div>
          <div className="insp-hist-stat ok">
            <CheckCircle size={22} />
            <div>
              <h3>{completedCount}</h3>
              <span>Completed</span>
            </div>
          </div>
          <div className="insp-hist-stat pending">
            <Clock size={22} />
            <div>
              <h3>{pendingCount}</h3>
              <span>Pending</span>
            </div>
          </div>
          <div className="insp-hist-stat alert">
            <AlertTriangle size={22} />
            <div>
              <h3>{totalDefects}</h3>
              <span>Total Defects</span>
            </div>
          </div>
        </section>

        {/* TABLE */}
        <section className="insp-hist-card">
          <div className="insp-hist-toolbar">
            <div className="insp-hist-search">
              <Search size={17} />
              <input
                type="text"
                placeholder="Search ID, location or video file..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="insp-hist-filter">
              <Filter size={16} />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Status</option>
                <option value="Completed">Completed</option>
                <option value="In Progress">In Progress</option>
                <option value="Pending">Pending</option>
              </select>
            </div>
          </div>

          <div className="insp-hist-table-wrap">
            <table className="insp-hist-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Location</th>
                  <th>Date</th>
                  <th>Defects</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length > 0 ? (
                  filtered.map((item) => (
                    <tr key={item.id}>
                      <td className="insp-hist-id">{item.id}</td>
                      <td>
                        <span className="insp-hist-loc">
                          <MapPin size={14} />
                          {item.location}
                        </span>
                      </td>
                      <td>{item.date}</td>
                      <td>
                        <span className="insp-hist-count">{item.defects}</span>
                      </td>
                      <td>
                        <span
                          className={`insp-hist-badge ${item.status
                            .toLowerCase()
                            .replace(" ", "-")}`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td>
                        <div className="insp-hist-actions">
                          <button
                            type="button"
                            className="insp-icon-btn view"
                            title="View details"
                            aria-label={`View details for ${item.id}`}
                            onClick={() => setSelectedRecord(item)}
                          >
                            <Eye size={16} />
                          </button>
                          <Link
                            to="/inspector/detection-results"
                            state={{ inspection: item }}
                            className="insp-open-results"
                          >
                            Results <ArrowRight size={13} />
                          </Link>
                          <button
                            type="button"
                            className="insp-icon-btn delete"
                            title="Delete record"
                            aria-label={`Delete ${item.id}`}
                            onClick={() => setDeleteId(item.id)}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="insp-hist-empty">
                      No inspection records match your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {/* VIEW MODAL */}
      {selectedRecord && (
        <div
          className="insp-h-modal-overlay"
          onClick={() => setSelectedRecord(null)}
        >
          <div
            className="insp-h-modal"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="insp-h-modal-head">
              <div>
                <h3>Inspection Details</h3>
                <p>{selectedRecord.id}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRecord(null)}
                aria-label="Close modal"
              >
                <X size={19} />
              </button>
            </div>
            <div className="insp-h-modal-rows">
              <div>
                <span>Location</span>
                <strong>{selectedRecord.location}</strong>
              </div>
              <div>
                <span>Date</span>
                <strong>{selectedRecord.date}</strong>
              </div>
              <div>
                <span>Video File</span>
                <strong>{selectedRecord.videoName}</strong>
              </div>
              <div>
                <span>Defects Found</span>
                <strong>{selectedRecord.defects}</strong>
              </div>
              <div>
                <span>Status</span>
                <strong>{selectedRecord.status}</strong>
              </div>
            </div>
            <div className="insp-h-modal-foot">
              <button
                type="button"
                className="insp-h-btn secondary"
                onClick={() => setSelectedRecord(null)}
              >
                Close
              </button>
              <Link
                to="/inspector/detection-results"
                state={{ inspection: selectedRecord }}
                className="insp-h-btn primary"
              >
                Open Detection Results
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* DELETE MODAL */}
      {deleteId && (
        <div
          className="insp-h-modal-overlay"
          onClick={() => setDeleteId(null)}
        >
          <div
            className="insp-h-modal small"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="insp-h-delete-icon">
              <Trash2 size={24} />
            </div>
            <h3>Delete Record {deleteId}?</h3>
            <p>This removes the record from your current preview list.</p>
            <div className="insp-h-modal-foot center">
              <button
                type="button"
                className="insp-h-btn secondary"
                onClick={() => setDeleteId(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="insp-h-btn danger"
                onClick={handleDelete}
              >
                Delete
              </button>
            </div>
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

export default InspectionHistory;
