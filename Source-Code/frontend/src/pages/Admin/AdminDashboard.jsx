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
  ShieldCheck,
  AlertTriangle,
  TrendingUp,
  ArrowUpRight,
  Activity,
  User
} from "lucide-react";

import BrandLogo from "../../components/BrandLogo";
import "./AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    localStorage.removeItem("admin");
    sessionStorage.clear();
    navigate("/admin-login", { replace: true });
  };

  const stats = [
    {
      title: "Total Inspections",
      value: "1,248",
      change: "+12.5%",
      icon: ClipboardList,
      color: "blue"
    },
    {
      title: "Potholes Detected",
      value: "856",
      change: "+8.2%",
      icon: AlertTriangle,
      color: "orange"
    },
    {
      title: "Active Inspectors",
      value: "24",
      change: "+4.5%",
      icon: Users,
      color: "green"
    },
    {
      title: "Pending Reports",
      value: "18",
      change: "-2.4%",
      icon: FileText,
      color: "purple"
    }
  ];

  const inspections = [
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
    }
  ];

  const filteredInspections = inspections.filter((item) => {
    const query = searchTerm.toLowerCase();
    return (
      item.id.toLowerCase().includes(query) ||
      item.location.toLowerCase().includes(query) ||
      item.inspector.toLowerCase().includes(query) ||
      item.status.toLowerCase().includes(query)
    );
  });

  return (

    <div className="admin-dashboard">

      {/* SIDEBAR */}

      <aside className={`admin-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>

        <div className="admin-logo">
          <BrandLogo size={38} textSize="sm" subtitle="ADMIN PANEL" variant="light" />
        </div>

        <div className="sidebar-menu">

          <p className="menu-heading">MAIN MENU</p>

          <Link to="/admin-dashboard" className="sidebar-link active" onClick={() => setSidebarOpen(false)}>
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

          <Link to="/admin/map" className="sidebar-link">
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

        {/* TOP NAVBAR */}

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
              <h2>Dashboard Overview</h2>
              <p>Welcome back, Administrator!</p>
            </div>

          </div>

          <div className="navbar-right">

            <div className="admin-search">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search inspections..."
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


        {/* DASHBOARD CONTENT */}

        <div className="dashboard-content">

          {/* WELCOME SECTION */}

          <section className="dashboard-welcome">

            <div>
              <h1>Welcome to PotholeGuard AI</h1>

              <p>
                Monitor road conditions, manage inspections
                and track pothole detection activities.
              </p>
            </div>

            <div className="welcome-icon">
              <ShieldCheck size={48} />
            </div>

          </section>


          {/* STATISTICS CARDS */}

          <section className="dashboard-stats">

            {stats.map((item, index) => {

              const Icon = item.icon;

              return (

                <div className="stat-card" key={index}>

                  <div className="stat-card-top">

                    <div className={`stat-icon ${item.color}`}>
                      <Icon size={25} />
                    </div>

                    <span className="stat-change">
                      <TrendingUp size={14} />
                      {item.change}
                    </span>

                  </div>

                  <h3>{item.value}</h3>

                  <p>{item.title}</p>

                </div>

              );

            })}

          </section>


          {/* OVERVIEW SECTION */}

          <section className="dashboard-overview">

            {/* INSPECTION OVERVIEW */}

            <div className="overview-card inspection-overview">

              <div className="overview-heading">

                <div>
                  <h3>Inspection Overview</h3>
                  <p>Road inspection activity summary</p>
                </div>

                <Activity size={23} />

              </div>

              <div className="overview-chart">

                <div className="chart-item">
                  <div className="chart-bar bar-one"></div>
                  <span>Mon</span>
                </div>

                <div className="chart-item">
                  <div className="chart-bar bar-two"></div>
                  <span>Tue</span>
                </div>

                <div className="chart-item">
                  <div className="chart-bar bar-three"></div>
                  <span>Wed</span>
                </div>

                <div className="chart-item">
                  <div className="chart-bar bar-four"></div>
                  <span>Thu</span>
                </div>

                <div className="chart-item">
                  <div className="chart-bar bar-five"></div>
                  <span>Fri</span>
                </div>

                <div className="chart-item">
                  <div className="chart-bar bar-six"></div>
                  <span>Sat</span>
                </div>

                <div className="chart-item">
                  <div className="chart-bar bar-seven"></div>
                  <span>Sun</span>
                </div>

              </div>

              <div className="chart-legend">
                <span></span>
                Weekly inspection activity
              </div>

            </div>


            {/* QUICK ACTIONS */}

            <div className="overview-card quick-actions">

              <div className="overview-heading">
                <div>
                  <h3>Quick Actions</h3>
                  <p>Manage your system easily</p>
                </div>

                <ArrowUpRight size={23} />
              </div>

              <Link to="/admin/inspection-records" className="quick-action-item">
                <div className="quick-icon blue">
                  <ClipboardList size={20} />
                </div>
                <span>View Inspections</span>
                <ArrowUpRight size={17} />
              </Link>

              <Link to="/admin/manage-inspectors" className="quick-action-item">
                <div className="quick-icon green">
                  <UserCog size={20} />
                </div>
                <span>Manage Inspectors</span>
                <ArrowUpRight size={17} />
              </Link>

              <Link to="/admin/reports" className="quick-action-item">
                <div className="quick-icon purple">
                  <FileText size={20} />
                </div>
                <span>Generate Reports</span>
                <ArrowUpRight size={17} />
              </Link>

            </div>

          </section>


          {/* RECENT INSPECTIONS */}

          <section className="recent-inspections">

            <div className="table-heading">

              <div>
                <h3>Recent Inspections</h3>
                <p>Latest road inspection activities</p>
              </div>

              <Link
                to="/admin/inspection-records"
                className="view-all-button"
              >
                View All <ArrowUpRight size={16} />
              </Link>

            </div>


            <div className="table-responsive">

              <table>

                <thead>
                  <tr>
                    <th>Inspection ID</th>
                    <th>Location</th>
                    <th>Inspector</th>
                    <th>Date</th>
                    <th>Defects</th>
                    <th>Status</th>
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
                      <td colSpan="6" style={{ textAlign: "center", padding: "24px", color: "#6b7c93" }}>
                        No matching inspections found.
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

    </div>

  );

}

export default AdminDashboard;