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
  Navigation,
  AlertTriangle,
  CheckCircle,
  Filter,
  LocateFixed,
  Activity,
  X,
  User
} from "lucide-react";

import BrandLogo from "../../components/BrandLogo";
import "./PotholeMap.css";

function PotholeMap() {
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
  const [severityFilter, setSeverityFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [zoomLevel, setZoomLevel] = useState(1);
  const [selectedPotholeId, setSelectedPotholeId] = useState(null);

  const potholes = [
    {
      id: "PH-001",
      location: "Kothrud Main Road",
      area: "Kothrud, Pune",
      severity: "High",
      status: "Pending",
      coordinates: "18.5074, 73.8077",
      position: { top: "27%", left: "34%" }
    },
    {
      id: "PH-002",
      location: "Baner Road",
      area: "Baner, Pune",
      severity: "Medium",
      status: "In Progress",
      coordinates: "18.5590, 73.7868",
      position: { top: "45%", left: "62%" }
    },
    {
      id: "PH-003",
      location: "Wakad Road",
      area: "Wakad, Pune",
      severity: "Low",
      status: "Resolved",
      coordinates: "18.5975, 73.7630",
      position: { top: "68%", left: "42%" }
    },
    {
      id: "PH-004",
      location: "Hinjewadi Road",
      area: "Hinjewadi, Pune",
      severity: "High",
      status: "Pending",
      coordinates: "18.5913, 73.7389",
      position: { top: "22%", left: "78%" }
    },
    {
      id: "PH-005",
      location: "FC Road",
      area: "Shivajinagar, Pune",
      severity: "Medium",
      status: "In Progress",
      coordinates: "18.5196, 73.8410",
      position: { top: "72%", left: "76%" }
    }
  ];

  const filteredPotholes = potholes.filter((item) => {
    const matchesSearch =
      item.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.area.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSeverity =
      severityFilter === "All" || item.severity === severityFilter;

    const matchesStatus =
      statusFilter === "All" || item.status === statusFilter;

    return matchesSearch && matchesSeverity && matchesStatus;
  });

  const highCount = potholes.filter(
    (item) => item.severity === "High"
  ).length;

  const mediumCount = potholes.filter(
    (item) => item.severity === "Medium"
  ).length;

  const resolvedCount = potholes.filter(
    (item) => item.status === "Resolved"
  ).length;

  return (
    <div className="admin-dashboard pothole-map-page">

      {/* SIDEBAR - SAME AS ADMIN DASHBOARD */}

      <aside className={`admin-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>

        <div className="admin-logo">
          <BrandLogo size={38} textSize="sm" subtitle="ADMIN PANEL" variant="light" />
        </div>

        <div className="sidebar-menu">

          <p className="menu-heading">MAIN MENU</p>

          <Link to="/admin-dashboard" className="sidebar-link" onClick={() => setSidebarOpen(false)}>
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

          <Link to="/admin/reports" className="sidebar-link">
            <FileText size={20} />
            <span>Reports</span>
          </Link>

          <Link to="/admin/map" className="sidebar-link active">
            <MapPin size={20} />
            <span>Pothole Map</span>
          </Link>

          <p className="menu-heading settings-heading">
            SETTINGS
          </p>

          <Link to="/admin/profile" className="sidebar-link" onClick={() => setSidebarOpen(false)}>
            <User size={20} />
            <span>Profile</span>
          </Link>

          <Link to="/admin/settings" className="sidebar-link">
            <Settings size={20} />
            <span>Settings</span>
          </Link>

        </div>

        <div className="sidebar-bottom">

          <Link to="/admin/profile" className="sidebar-admin" onClick={() => setSidebarOpen(false)}>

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

      {sidebarOpen && (
        <div
          className="admin-sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}


      {/* MAIN CONTENT */}

      <main className="admin-main">

        {/* TOP NAVBAR - SAME AS ADMIN DASHBOARD */}

        <header className="admin-navbar">

          <div className="navbar-left">

            <button
              type="button"
              className="menu-toggle"
              onClick={() => setSidebarOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
            >
              <Menu size={23} />
            </button>

            <div>
              <h2>Pothole Map</h2>
              <p>Monitor and track detected potholes</p>
            </div>

          </div>

          <div className="navbar-right">

            <div className="admin-search">
              <Search size={18} />

              <input
                type="text"
                placeholder="Search locations..."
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


        {/* MAP CONTENT */}

        <div className="dashboard-content">

          {/* PAGE HEADING */}

          <section className="map-page-heading">

            <div>
              <h1>Pothole Mapping</h1>

              <p>
                View detected potholes and monitor their locations
                across different road areas.
              </p>
            </div>

            <div className="map-live-status">
              <span></span>
              Live Monitoring
            </div>

          </section>


          {/* STATISTICS */}

          <section className="dashboard-stats map-stats">

            <div className="stat-card">

              <div className="stat-card-top">
                <div className="stat-icon blue">
                  <MapPin size={25} />
                </div>

                <span className="map-stat-label">
                  Total Locations
                </span>
              </div>

              <h3>{potholes.length}</h3>
              <p>Detected pothole locations</p>

            </div>


            <div className="stat-card">

              <div className="stat-card-top">
                <div className="stat-icon orange">
                  <AlertTriangle size={25} />
                </div>

                <span className="map-stat-label">
                  High Severity
                </span>
              </div>

              <h3>{highCount}</h3>
              <p>Requires priority attention</p>

            </div>


            <div className="stat-card">

              <div className="stat-card-top">
                <div className="stat-icon purple">
                  <Activity size={25} />
                </div>

                <span className="map-stat-label">
                  Medium Severity
                </span>
              </div>

              <h3>{mediumCount}</h3>
              <p>Moderate road damage</p>

            </div>


            <div className="stat-card">

              <div className="stat-card-top">
                <div className="stat-icon green">
                  <CheckCircle size={25} />
                </div>

                <span className="map-stat-label">
                  Resolved
                </span>
              </div>

              <h3>{resolvedCount}</h3>
              <p>Successfully resolved</p>

            </div>

          </section>


          {/* MAP AND LOCATION LIST */}

          <section className="pothole-map-layout">

            {/* MAP SECTION */}

            <div className="pothole-map-card">

              <div className="map-card-heading">

                <div>
                  <h3>Road Pothole Map</h3>
                  <p>Geographical pothole overview - Pune</p>
                </div>

                <button className="map-location-button">
                  <LocateFixed size={16} />
                  Pune
                </button>

              </div>


              {/* ILLUSTRATIVE MAP */}

              <div className="pothole-map-canvas">
                <div
                  className="pothole-map-zoom-layer"
                  style={{
                    position: "absolute",
                    inset: 0,
                    transform: `scale(${zoomLevel})`,
                    transformOrigin: "center center",
                    transition: "transform 0.25s ease"
                  }}
                >

                <div className="map-grid"></div>

                <div className="map-water"></div>

                <div className="map-park park-one"></div>
                <div className="map-park park-two"></div>

                <div className="map-road road-horizontal road-one"></div>
                <div className="map-road road-horizontal road-two"></div>
                <div className="map-road road-horizontal road-three"></div>

                <div className="map-road road-vertical road-four"></div>
                <div className="map-road road-vertical road-five"></div>
                <div className="map-road road-vertical road-six"></div>

                <div className="map-road road-diagonal"></div>

                <span className="map-area-label area-one">
                  Kothrud
                </span>

                <span className="map-area-label area-two">
                  Baner
                </span>

                <span className="map-area-label area-three">
                  Wakad
                </span>

                <span className="map-area-label area-four">
                  Hinjewadi
                </span>

                <span className="map-area-label area-five">
                  Shivajinagar
                </span>


                {filteredPotholes.map((item) => (

                  <button
                    type="button"
                    className={`map-marker marker-${item.severity.toLowerCase()}`}
                    key={item.id}
                    style={{
                      ...item.position,
                      border: selectedPotholeId === item.id ? "2px solid #0b2545" : undefined,
                      transform: selectedPotholeId === item.id
                        ? "translate(-50%, -50%) rotate(-45deg) scale(1.2)"
                        : undefined
                    }}
                    title={`${item.id} - ${item.location}`}
                    aria-label={`${item.id} ${item.location}`}
                    onClick={() => setSelectedPotholeId(item.id)}
                  >
                    <MapPin size={23} />
                  </button>

                ))}

                </div>

                <div className="map-compass">
                  N
                  <Navigation size={20} />
                </div>


                <div className="map-zoom-controls">
                  <button
                    type="button"
                    aria-label="Zoom in"
                    onClick={() => setZoomLevel((z) => Math.min(1.5, Number((z + 0.15).toFixed(2))))}
                  >
                    +
                  </button>
                  <button
                    type="button"
                    aria-label="Zoom out"
                    onClick={() => setZoomLevel((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))}
                  >
                    −
                  </button>
                </div>


                <div className="map-marker-count">
                  <MapPin size={15} />
                  {filteredPotholes.length} Locations
                </div>

              </div>


              {/* MAP LEGEND */}

              <div className="map-legend">

                <div>
                  <span className="legend-dot high"></span>
                  High Severity
                </div>

                <div>
                  <span className="legend-dot medium"></span>
                  Medium Severity
                </div>

                <div>
                  <span className="legend-dot low"></span>
                  Low Severity
                </div>

              </div>

            </div>


            {/* LOCATION LIST */}

            <div className="pothole-location-card">

              <div className="location-card-heading">

                <div>
                  <h3>Detected Locations</h3>
                  <p>Recently detected potholes</p>
                </div>

                <span className="location-total">
                  {filteredPotholes.length}
                </span>

              </div>


              {/* SEARCH */}

              <div className="location-search">

                <Search size={17} />

                <input
                  type="text"
                  placeholder="Search location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />

                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm("")}
                  >
                    <X size={15} />
                  </button>
                )}

              </div>


              {/* FILTERS */}

              <div className="location-filters">

                <div className="filter-title">
                  <Filter size={15} />
                  Filters
                </div>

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


              {/* LOCATION ITEMS */}

              <div className="location-list">

                {filteredPotholes.length > 0 ? (

                  filteredPotholes.map((item) => (

                    <div
                      className="location-item"
                      key={item.id}
                      onClick={() => setSelectedPotholeId(item.id)}
                      style={{
                        borderColor: selectedPotholeId === item.id ? "#0874e8" : undefined,
                        cursor: "pointer"
                      }}
                    >

                      <div className={`location-pin ${item.severity.toLowerCase()}`}>
                        <MapPin size={19} />
                      </div>

                      <div className="location-item-details">

                        <div className="location-item-top">
                          <h4>{item.location}</h4>
                          <span className="location-id">
                            {item.id}
                          </span>
                        </div>

                        <p className="location-area">
                          <MapPin size={12} />
                          {item.area}
                        </p>

                        <p className="location-coordinates">
                          {item.coordinates}
                        </p>

                        <div className="location-item-bottom">

                          <span className={`severity-badge ${item.severity.toLowerCase()}`}>
                            {item.severity}
                          </span>

                          <span className={`map-status-badge ${item.status.toLowerCase().replace(" ", "-")}`}>
                            {item.status}
                          </span>

                        </div>

                      </div>

                    </div>

                  ))

                ) : (

                  <div className="no-location-found">
                    <MapPin size={30} />
                    <p>No locations found</p>
                    <span>Try changing your search or filters.</span>
                  </div>

                )}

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

export default PotholeMap;