import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  UserCog,
  ClipboardList,
  MapPin,
  FileText,
  Settings,
  LogOut,
  Bell,
  Search,
  Menu,
  Filter,
  Eye,
  Trash2,
  X,
  AlertTriangle,
  CheckCircle,
  Clock,
  Download,
  User
} from "lucide-react";

import BrandLogo from "../../components/BrandLogo";
import "./InspectionRecords.css";

function InspectionRecords() {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    localStorage.removeItem("admin");
    sessionStorage.clear();
    navigate("/admin-login", { replace: true });
  };
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [inspections, setInspections] = useState([
    {
      id: "INS-001",
      location: "Pune - Mumbai Highway",
      inspector: "Rahul Patil",
      date: "24 Dec 2026",
      defects: 12,
      status: "Completed"
    },
    {
      id: "INS-002",
      location: "Kothrud Main Road",
      inspector: "Sneha More",
      date: "23 Dec 2026",
      defects: 8,
      status: "In Progress"
    },
    {
      id: "INS-003",
      location: "Baner Road",
      inspector: "Amit Shinde",
      date: "22 Dec 2026",
      defects: 15,
      status: "Completed"
    },
    {
      id: "INS-004",
      location: "Wakad Road",
      inspector: "Priya Jadhav",
      date: "21 Dec 2026",
      defects: 6,
      status: "Pending"
    },
    {
      id: "INS-005",
      location: "Hinjewadi Road",
      inspector: "Akash More",
      date: "20 Dec 2026",
      defects: 10,
      status: "Completed"
    },
    {
      id: "INS-006",
      location: "Pimpri Main Road",
      inspector: "Sneha More",
      date: "19 Dec 2026",
      defects: 9,
      status: "In Progress"
    },
    {
      id: "INS-007",
      location: "Aundh Road",
      inspector: "Rahul Patil",
      date: "18 Dec 2026",
      defects: 4,
      status: "Pending"
    }
  ]);

  // SEARCH AND FILTER

  const filteredInspections = inspections.filter((item) => {

    const searchMatch =
      item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.inspector.toLowerCase().includes(searchTerm.toLowerCase());

    const statusMatch =
      statusFilter === "All" || item.status === statusFilter;

    return searchMatch && statusMatch;
  });

  // STATISTICS

  const totalInspections = inspections.length;

  const completedInspections = inspections.filter(
    (item) => item.status === "Completed"
  ).length;

  const pendingInspections = inspections.filter(
    (item) => item.status === "Pending"
  ).length;

  const totalDefects = inspections.reduce(
    (total, item) => total + item.defects,
    0
  );

  // DELETE RECORD

  const handleDelete = () => {

    setInspections((previous) =>
      previous.filter((item) => item.id !== deleteId)
    );

    setShowDeleteModal(false);
    setDeleteId(null);
  };

  // CSV DOWNLOAD

  const handleDownload = () => {

    const headers = [
      "Inspection ID",
      "Location",
      "Inspector",
      "Date",
      "Defects",
      "Status"
    ];

    const rows = filteredInspections.map((item) => [
      item.id,
      item.location,
      item.inspector,
      item.date,
      item.defects,
      item.status
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "PotholeGuard-Inspection-Records.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (

    <div className="admin-dashboard ir-page">

      {/* SIDEBAR */}

      <aside className={`admin-sidebar ${sidebarOpen ? "ir-sidebar-open" : ""}`}>

        <div className="admin-logo">
          <BrandLogo size={38} textSize="sm" subtitle="ADMIN PANEL" variant="light" />
        </div>

        <div className="sidebar-menu">

          <p className="menu-heading">MAIN MENU</p>

          <Link to="/admin-dashboard" className="sidebar-link">
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </Link>

          <Link
            to="/admin/inspection-records"
            className="sidebar-link active"
          >
            <ClipboardList size={20} />
            <span>Inspection Records</span>
          </Link>

          <Link to="/admin/manage-inspectors" className="sidebar-link">
            <UserCog size={20} />
            <span>Manage Inspectors</span>
          </Link>

          <Link to="/admin/manage-users" className="sidebar-link">
            <Users size={20} />
            <span>Manage Users</span>
          </Link>

          <Link to="/admin/reports" className="sidebar-link">
            <FileText size={20} />
            <span>Reports</span>
          </Link>

          <Link to="/admin/map" className="sidebar-link">
            <MapPin size={20} />
            <span>Pothole Map</span>
          </Link>

          <p className="menu-heading settings-heading">
            SETTINGS
          </p>

          <Link to="/admin/profile" className="sidebar-link">
            <User size={20} />
            <span>Profile</span>
          </Link>

          <Link to="/admin/settings" className="sidebar-link">
            <Settings size={20} />
            <span>Settings</span>
          </Link>

        </div>

        <div className="sidebar-bottom">

          <Link to="/admin/profile" className="sidebar-admin">

            <div className="admin-avatar">
              A
            </div>

            <div>
              <h4>Administrator</h4>
              <p>System Admin</p>
            </div>

          </Link>

          <button type="button" className="logout-link" onClick={handleLogout}>
            <LogOut size={19} />
            <span>Logout</span>
          </button>

        </div>

      </aside>


      {/* SIDEBAR OVERLAY */}

      {sidebarOpen && (
        <div
          className="ir-sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}


      {/* MAIN CONTENT */}

      <main className="admin-main">

        {/* NAVBAR */}

        <header className="admin-navbar">

          <div className="navbar-left">

            <button
              className="menu-toggle"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <Menu size={23} />
            </button>

            <div>
              <h2>Inspection Records</h2>
              <p>Manage and monitor all road inspections.</p>
            </div>

          </div>

          <div className="navbar-right">

            <div className="admin-search">
              <Search size={18} />

              <input
                type="text"
                placeholder="Search anything..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <button className="notification-button">
              <Bell size={21} />
              <span></span>
            </button>

            <Link to="/admin/profile" className="navbar-profile">

              <div className="profile-avatar">A</div>

              <div>
                <h4>Admin</h4>
                <p>Administrator</p>
              </div>

            </Link>

          </div>

        </header>


        {/* PAGE CONTENT */}

        <div className="dashboard-content ir-content">

          {/* PAGE HEADING */}

          <section className="ir-page-heading">

            <div>
              <h1>Inspection Records</h1>

              <p>
                View, search and manage road inspection activities.
              </p>
            </div>

            <button
              className="ir-download-button"
              onClick={handleDownload}
            >
              <Download size={17} />
              Download Records
            </button>

          </section>


          {/* STATISTICS */}

          <section className="dashboard-stats ir-stats">

            <div className="stat-card">

              <div className="stat-card-top">
                <div className="stat-icon blue">
                  <ClipboardList size={25} />
                </div>
              </div>

              <h3>{totalInspections}</h3>
              <p>Total Inspections</p>

            </div>

            <div className="stat-card">

              <div className="stat-card-top">
                <div className="stat-icon green">
                  <CheckCircle size={25} />
                </div>
              </div>

              <h3>{completedInspections}</h3>
              <p>Completed Inspections</p>

            </div>

            <div className="stat-card">

              <div className="stat-card-top">
                <div className="stat-icon orange">
                  <Clock size={25} />
                </div>
              </div>

              <h3>{pendingInspections}</h3>
              <p>Pending Inspections</p>

            </div>

            <div className="stat-card">

              <div className="stat-card-top">
                <div className="stat-icon purple">
                  <AlertTriangle size={25} />
                </div>
              </div>

              <h3>{totalDefects}</h3>
              <p>Total Defects Found</p>

            </div>

          </section>


          {/* INSPECTION TABLE */}

          <section className="recent-inspections ir-records-section">

            <div className="table-heading">

              <div>
                <h3>All Inspection Records</h3>

                <p>
                  Complete list of road inspection activities
                </p>
              </div>

              <span className="ir-record-count">
                {filteredInspections.length} Records
              </span>

            </div>


            {/* SEARCH AND FILTER */}

            <div className="ir-filter-row">

              <div className="ir-search-box">

                <Search size={18} />

                <input
                  type="text"
                  placeholder="Search ID, location or inspector..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />

              </div>

              <div className="ir-status-filter">

                <Filter size={17} />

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


            {/* TABLE */}

            <div className="table-responsive ir-table-responsive">

              <table>

                <thead>
                  <tr>
                    <th>Inspection ID</th>
                    <th>Location</th>
                    <th>Inspector</th>
                    <th>Date</th>
                    <th>Defects</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {filteredInspections.length > 0 ? (

                    filteredInspections.map((item) => (

                      <tr key={item.id}>

                        <td className="inspection-id">
                          {item.id}
                        </td>

                        <td>
                          <div className="location-cell">
                            <MapPin size={15} />
                            {item.location}
                          </div>
                        </td>

                        <td>{item.inspector}</td>

                        <td>{item.date}</td>

                        <td>
                          <span className="defect-count">
                            {item.defects}
                          </span>
                        </td>

                        <td>
                          <span
                            className={`status-badge ${
                              item.status.toLowerCase().replace(" ", "-")
                            }`}
                          >
                            {item.status}
                          </span>
                        </td>

                        <td>

                          <div className="ir-action-buttons">

                            <button
                              className="ir-view-button"
                              title="View Details"
                              onClick={() => setSelectedRecord(item)}
                            >
                              <Eye size={17} />
                            </button>

                            <button
                              className="ir-delete-button"
                              title="Delete Record"
                              onClick={() => {
                                setDeleteId(item.id);
                                setShowDeleteModal(true);
                              }}
                            >
                              <Trash2 size={17} />
                            </button>

                          </div>

                        </td>

                      </tr>

                    ))

                  ) : (

                    <tr>
                      <td colSpan="7" className="ir-no-records">
                        No inspection records found.
                      </td>
                    </tr>

                  )}

                </tbody>

              </table>

            </div>

          </section>


          {/* FOOTER */}

          <footer className="dashboard-footer">
            <p>
              © 2027 <strong>PotholeGuard AI</strong> | AI-Based Road Inspection &amp; Pothole Mapping System | All Rights Reserved.
            </p>
          </footer>

        </div>

      </main>


      {/* VIEW DETAILS MODAL */}

      {selectedRecord && (

        <div
          className="ir-modal-overlay"
          onClick={() => setSelectedRecord(null)}
        >

          <div
            className="ir-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="ir-modal-header">

              <div>
                <h3>Inspection Details</h3>
                <p>Complete inspection information</p>
              </div>

              <button onClick={() => setSelectedRecord(null)}>
                <X size={21} />
              </button>

            </div>

            <div className="ir-modal-body">

              <div className="ir-detail-row">
                <span>Inspection ID</span>
                <strong>{selectedRecord.id}</strong>
              </div>

              <div className="ir-detail-row">
                <span>Location</span>
                <strong>{selectedRecord.location}</strong>
              </div>

              <div className="ir-detail-row">
                <span>Inspector</span>
                <strong>{selectedRecord.inspector}</strong>
              </div>

              <div className="ir-detail-row">
                <span>Inspection Date</span>
                <strong>{selectedRecord.date}</strong>
              </div>

              <div className="ir-detail-row">
                <span>Detected Defects</span>
                <strong>{selectedRecord.defects}</strong>
              </div>

              <div className="ir-detail-row">
                <span>Status</span>

                <strong>
                  {selectedRecord.status}
                </strong>
              </div>

            </div>

            <button
              className="ir-close-button"
              onClick={() => setSelectedRecord(null)}
            >
              Close
            </button>

          </div>

        </div>

      )}


      {/* DELETE CONFIRMATION MODAL */}

      {showDeleteModal && (

        <div
          className="ir-modal-overlay"
          onClick={() => setShowDeleteModal(false)}
        >

          <div
            className="ir-modal ir-delete-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="ir-delete-icon">
              <Trash2 size={27} />
            </div>

            <h3>Delete Inspection Record?</h3>

            <p>
              Are you sure you want to delete this inspection record?
            </p>

            <div className="ir-delete-actions">

              <button
                className="ir-cancel-button"
                onClick={() => setShowDeleteModal(false)}
              >
                Cancel
              </button>

              <button
                className="ir-confirm-delete"
                onClick={handleDelete}
              >
                Delete
              </button>

            </div>

          </div>

        </div>

      )}

    </div>

  );
}

export default InspectionRecords;