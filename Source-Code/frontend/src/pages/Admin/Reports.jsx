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
  Download,
  Printer,
  AlertTriangle,
  CheckCircle,
  Clock,
  CalendarDays,
  FileBarChart,
  User
} from "lucide-react";

import BrandLogo from "../../components/BrandLogo";
import "./Reports.css";

function Reports() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    localStorage.removeItem("admin");
    sessionStorage.clear();
    navigate("/admin-login", { replace: true });
  };
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("All");

  const reports = [
    {
      id: "RPT-001",
      location: "Pune - Mumbai Highway",
      date: "24 Dec 2026",
      defects: 12,
      resolved: 8,
      pending: 4,
      status: "Completed"
    },
    {
      id: "RPT-002",
      location: "Kothrud Main Road",
      date: "23 Dec 2026",
      defects: 8,
      resolved: 5,
      pending: 3,
      status: "In Progress"
    },
    {
      id: "RPT-003",
      location: "Baner Road",
      date: "22 Dec 2026",
      defects: 15,
      resolved: 12,
      pending: 3,
      status: "Completed"
    },
    {
      id: "RPT-004",
      location: "Wakad Road",
      date: "21 Nov 2026",
      defects: 6,
      resolved: 2,
      pending: 4,
      status: "Pending"
    },
    {
      id: "RPT-005",
      location: "Hinjewadi Road",
      date: "20 Nov 2026",
      defects: 10,
      resolved: 7,
      pending: 3,
      status: "Completed"
    }
  ];

  const totalDefects = reports.reduce(
    (sum, item) => sum + item.defects, 0
  );

  const totalResolved = reports.reduce(
    (sum, item) => sum + item.resolved, 0
  );

  const totalPending = reports.reduce(
    (sum, item) => sum + item.pending, 0
  );

  const totalInspections = reports.length;

  const filteredReports = reports.filter((item) => {
    const matchesSearch =
      item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.location.toLowerCase().includes(searchTerm.toLowerCase());

    const month = item.date.split(" ")[1];

    const matchesMonth =
      selectedMonth === "All" || month === selectedMonth;

    return matchesSearch && matchesMonth;
  });

  const downloadCSV = () => {
    const headers = [
      "Report ID",
      "Location",
      "Date",
      "Defects",
      "Resolved",
      "Pending",
      "Status"
    ];

    const rows = filteredReports.map((item) => [
      item.id,
      item.location,
      item.date,
      item.defects,
      item.resolved,
      item.pending,
      item.status
    ]);

    const csv = [
      headers.join(","),
      ...rows.map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
    ].join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "PotholeGuard_Reports.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="admin-dashboard reports-page">

      {/* SIDEBAR */}

      <aside className={`admin-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>

        <div className="admin-logo">
          <BrandLogo size={38} textSize="sm" subtitle="ADMIN PANEL" variant="light" />
        </div>

        <div className="sidebar-menu">

          <p className="menu-heading">MAIN MENU</p>

          <Link to="/admin-dashboard" className="sidebar-link">
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </Link>

          <Link to="/admin/inspection-records" className="sidebar-link">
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

          <Link to="/admin/reports" className="sidebar-link active">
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

            <div className="admin-avatar">A</div>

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

      {sidebarOpen && (
        <div
          className="reports-overlay"
          onClick={() => setSidebarOpen(false)}
        />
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
              <h2>Reports Overview</h2>
              <p>View and manage road inspection reports</p>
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

        {/* REPORT CONTENT */}

        <div className="dashboard-content reports-content">

          {/* PAGE HEADING */}

          <section className="reports-welcome">

            <div>
              <h1>Road Inspection Reports</h1>

              <p>
                Monitor pothole detection, inspection activities
                and repair progress.
              </p>
            </div>

            <div className="reports-welcome-icon">
              <FileBarChart size={45} />
            </div>

          </section>

          {/* STATISTICS */}

          <section className="dashboard-stats">

            <div className="stat-card">

              <div className="stat-card-top">
                <div className="stat-icon blue">
                  <ClipboardList size={25} />
                </div>
              </div>

              <h3>{totalInspections}</h3>
              <p>Total Reports</p>

            </div>

            <div className="stat-card">

              <div className="stat-card-top">
                <div className="stat-icon orange">
                  <AlertTriangle size={25} />
                </div>
              </div>

              <h3>{totalDefects}</h3>
              <p>Potholes Detected</p>

            </div>

            <div className="stat-card">

              <div className="stat-card-top">
                <div className="stat-icon green">
                  <CheckCircle size={25} />
                </div>
              </div>

              <h3>{totalResolved}</h3>
              <p>Resolved Issues</p>

            </div>

            <div className="stat-card">

              <div className="stat-card-top">
                <div className="stat-icon purple">
                  <Clock size={25} />
                </div>
              </div>

              <h3>{totalPending}</h3>
              <p>Pending Issues</p>

            </div>

          </section>

          {/* REPORT TABLE */}

          <section className="recent-inspections reports-table-section">

            <div className="table-heading">

              <div>
                <h3>Inspection Reports</h3>
                <p>All generated road inspection reports</p>
              </div>

              <div className="reports-actions">

                <button
                  className="reports-print-button"
                  onClick={() => window.print()}
                >
                  <Printer size={16} />
                  Print
                </button>

                <button
                  className="reports-export-button"
                  onClick={downloadCSV}
                >
                  <Download size={16} />
                  Export
                </button>

              </div>

            </div>

            {/* FILTERS */}

            <div className="reports-filter-row">

              <div className="reports-filter-search">
                <Search size={17} />

                <input
                  type="text"
                  placeholder="Search report ID or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="reports-month-select">
                <CalendarDays size={17} />

                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                >
                  <option value="All">All Months</option>
                  <option value="Jan">January</option>
                  <option value="Feb">February</option>
                  <option value="Mar">March</option>
                  <option value="Apr">April</option>
                  <option value="May">May</option>
                  <option value="Jun">June</option>
                  <option value="Jul">July</option>
                  <option value="Aug">August</option>
                  <option value="Sep">September</option>
                  <option value="Oct">October</option>
                  <option value="Nov">November</option>
                  <option value="Dec">December</option>
                </select>
              </div>

            </div>

            {/* TABLE */}

            <div className="table-responsive reports-table-responsive">

              <table>

                <thead>
                  <tr>
                    <th>Report ID</th>
                    <th>Location</th>
                    <th>Date</th>
                    <th>Defects</th>
                    <th>Resolved</th>
                    <th>Pending</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>

                  {filteredReports.length > 0 ? (

                    filteredReports.map((item) => (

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

                        <td>{item.date}</td>

                        <td>
                          <span className="defect-count">
                            {item.defects}
                          </span>
                        </td>

                        <td className="report-resolved">
                          {item.resolved}
                        </td>

                        <td className="report-pending">
                          {item.pending}
                        </td>

                        <td>
                          <span className={`status-badge ${
                            item.status.toLowerCase().replace(" ", "-")
                          }`}>
                            {item.status}
                          </span>
                        </td>

                      </tr>

                    ))

                  ) : (

                    <tr>
                      <td colSpan="7" className="reports-no-data">
                        No reports found.
                      </td>
                    </tr>

                  )}

                </tbody>

              </table>

            </div>

            <div className="reports-table-footer">
              Showing {filteredReports.length} of {reports.length} reports
            </div>

          </section>

          {/* SUMMARY */}

          <section className="reports-summary">

            <div className="overview-card">

              <div className="overview-heading">
                <div>
                  <h3>Resolution Summary</h3>
                  <p>Overall pothole repair progress</p>
                </div>

                <CheckCircle size={23} />
              </div>

              <div className="reports-progress-info">

                <h2>
                  {totalDefects > 0
                    ? Math.round((totalResolved / totalDefects) * 100)
                    : 0}%
                </h2>

                <span>Issues Resolved</span>

              </div>

              <div className="reports-progress-track">

                <div
                  className="reports-progress-fill"
                  style={{
                    width: `${
                      totalDefects > 0
                        ? (totalResolved / totalDefects) * 100
                        : 0
                    }%`
                  }}
                />

              </div>

              <div className="reports-progress-labels">
                <span>{totalResolved} Resolved</span>
                <span>{totalPending} Pending</span>
              </div>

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

    </div>
  );
}

export default Reports;