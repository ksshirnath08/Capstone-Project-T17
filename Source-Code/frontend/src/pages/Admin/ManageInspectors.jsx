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
  Plus,
  Eye,
  Trash2,
  X,
  Filter,
  UserCheck,
  UserX,
  Mail,
  Phone,
  Calendar,
  User
} from "lucide-react";

import BrandLogo from "../../components/BrandLogo";
import "./ManageInspectors.css";

function ManageInspectors() {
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
  const [statusFilter, setStatusFilter] = useState("All");

  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedInspector, setSelectedInspector] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const [inspectors, setInspectors] = useState([
    {
      id: "INS-101",
      name: "Rahul Patil",
      email: "rahul@example.com",
      phone: "9876543210",
      area: "Pune",
      joinDate: "10 Dec 2026",
      status: "Active"
    },
    {
      id: "INS-102",
      name: "Sneha More",
      email: "sneha@example.com",
      phone: "9876543211",
      area: "Kothrud",
      joinDate: "12 Dec 2026",
      status: "Active"
    },
    {
      id: "INS-103",
      name: "Amit Shinde",
      email: "amit@example.com",
      phone: "9876543212",
      area: "Baner",
      joinDate: "14 Dec 2026",
      status: "Inactive"
    },
    {
      id: "INS-104",
      name: "Priya Jadhav",
      email: "priya@example.com",
      phone: "9876543213",
      area: "Wakad",
      joinDate: "16 Dec 2026",
      status: "Active"
    },
    {
      id: "INS-105",
      name: "Akash More",
      email: "akash@example.com",
      phone: "9876543214",
      area: "Hinjewadi",
      joinDate: "18 Dec 2026",
      status: "Active"
    }
  ]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    area: ""
  });

  // SEARCH AND FILTER

  const filteredInspectors = inspectors.filter((inspector) => {

    const searchMatch =
      inspector.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inspector.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inspector.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inspector.area.toLowerCase().includes(searchTerm.toLowerCase());

    const statusMatch =
      statusFilter === "All" ||
      inspector.status === statusFilter;

    return searchMatch && statusMatch;
  });

  // STATISTICS

  const totalInspectors = inspectors.length;

  const activeInspectors = inspectors.filter(
    (item) => item.status === "Active"
  ).length;

  const inactiveInspectors = inspectors.filter(
    (item) => item.status === "Inactive"
  ).length;

  // FORM INPUT

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // ADD INSPECTOR

  const handleAddInspector = (e) => {
    e.preventDefault();

    const newInspector = {
      id: `INS-${Date.now().toString().slice(-6)}`,
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      area: formData.area.trim(),
      joinDate: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      }),
      status: "Active"
    };

    setInspectors((previous) => [
      newInspector,
      ...previous
    ]);

    setFormData({
      name: "",
      email: "",
      phone: "",
      area: ""
    });

    setShowAddModal(false);
  };

  // CHANGE STATUS

  const handleStatusChange = (id) => {

    setInspectors((previous) =>
      previous.map((inspector) =>
        inspector.id === id
          ? {
              ...inspector,
              status:
                inspector.status === "Active"
                  ? "Inactive"
                  : "Active"
            }
          : inspector
      )
    );
  };

  // DELETE INSPECTOR

  const handleDeleteInspector = () => {

    setInspectors((previous) =>
      previous.filter((item) => item.id !== deleteId)
    );

    setDeleteId(null);
  };

  return (

    <div className="admin-dashboard mi-page">

      {/* SIDEBAR */}

      <aside className={`admin-sidebar ${sidebarOpen ? "mi-sidebar-open" : ""}`}>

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

          <Link
            to="/admin/manage-inspectors"
            className="sidebar-link active"
          >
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

          <p className="menu-heading settings-heading">SETTINGS</p>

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


      {/* MOBILE OVERLAY */}

      {sidebarOpen && (
        <div
          className="mi-sidebar-overlay"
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
              <h2>Manage Inspectors</h2>
              <p>Manage inspector accounts and activities.</p>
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

        <div className="dashboard-content mi-content">

          {/* PAGE HEADING */}

          <section className="mi-page-heading">

            <div>
              <h1>Manage Inspectors</h1>

              <p>
                Add, view and manage road inspection team members.
              </p>
            </div>

            <button
              className="mi-add-button"
              onClick={() => setShowAddModal(true)}
            >
              <Plus size={18} />
              Add Inspector
            </button>

          </section>


          {/* STATISTICS */}

          <section className="dashboard-stats mi-stats">

            <div className="stat-card">

              <div className="stat-card-top">
                <div className="stat-icon blue">
                  <UserCog size={25} />
                </div>
              </div>

              <h3>{totalInspectors}</h3>
              <p>Total Inspectors</p>

            </div>

            <div className="stat-card">

              <div className="stat-card-top">
                <div className="stat-icon green">
                  <UserCheck size={25} />
                </div>
              </div>

              <h3>{activeInspectors}</h3>
              <p>Active Inspectors</p>

            </div>

            <div className="stat-card">

              <div className="stat-card-top">
                <div className="stat-icon orange">
                  <UserX size={25} />
                </div>
              </div>

              <h3>{inactiveInspectors}</h3>
              <p>Inactive Inspectors</p>

            </div>

          </section>


          {/* INSPECTOR TABLE */}

          <section className="recent-inspections mi-table-section">

            <div className="table-heading">

              <div>
                <h3>All Inspectors</h3>
                <p>Complete list of registered inspectors</p>
              </div>

              <span className="mi-record-count">
                {filteredInspectors.length} Inspectors
              </span>

            </div>


            {/* SEARCH AND FILTER */}

            <div className="mi-filter-row">

              <div className="mi-search-box">

                <Search size={18} />

                <input
                  type="text"
                  placeholder="Search inspector, ID or area..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />

              </div>

              <div className="mi-status-filter">

                <Filter size={17} />

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="All">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>

              </div>

            </div>


            {/* TABLE */}

            <div className="table-responsive mi-table-responsive">

              <table>

                <thead>
                  <tr>
                    <th>Inspector</th>
                    <th>Inspector ID</th>
                    <th>Contact</th>
                    <th>Assigned Area</th>
                    <th>Join Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {filteredInspectors.length > 0 ? (

                    filteredInspectors.map((inspector) => (

                      <tr key={inspector.id}>

                        <td>
                          <div className="mi-inspector-info">

                            <div className="mi-inspector-avatar">
                              {inspector.name.charAt(0).toUpperCase()}
                            </div>

                            <strong>{inspector.name}</strong>

                          </div>
                        </td>

                        <td className="mi-inspector-id">
                          {inspector.id}
                        </td>

                        <td>
                          <div className="mi-contact-info">
                            <span>
                              <Mail size={13} />
                              {inspector.email}
                            </span>

                            <span>
                              <Phone size={13} />
                              {inspector.phone}
                            </span>
                          </div>
                        </td>

                        <td>{inspector.area}</td>

                        <td>{inspector.joinDate}</td>

                        <td>
                          <span
                            className={`status-badge ${
                              inspector.status.toLowerCase()
                            }`}
                          >
                            {inspector.status}
                          </span>
                        </td>

                        <td>

                          <div className="mi-action-buttons">

                            <button
                              className="mi-view-button"
                              title="View Inspector"
                              onClick={() => setSelectedInspector(inspector)}
                            >
                              <Eye size={17} />
                            </button>

                            <button
                              className="mi-status-button"
                              title="Change Status"
                              onClick={() => handleStatusChange(inspector.id)}
                            >
                              {inspector.status === "Active"
                                ? <UserX size={17} />
                                : <UserCheck size={17} />
                              }
                            </button>

                            <button
                              className="mi-delete-button"
                              title="Delete Inspector"
                              onClick={() => setDeleteId(inspector.id)}
                            >
                              <Trash2 size={17} />
                            </button>

                          </div>

                        </td>

                      </tr>

                    ))

                  ) : (

                    <tr>
                      <td colSpan="7" className="mi-no-records">
                        No inspectors found.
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


      {/* ADD INSPECTOR MODAL */}

      {showAddModal && (

        <div
          className="mi-modal-overlay"
          onClick={() => setShowAddModal(false)}
        >

          <div
            className="mi-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="mi-modal-header">

              <div>
                <h3>Add New Inspector</h3>
                <p>Enter inspector details below.</p>
              </div>

              <button onClick={() => setShowAddModal(false)}>
                <X size={21} />
              </button>

            </div>

            <form onSubmit={handleAddInspector}>

              <div className="mi-form-group">
                <label>Full Name</label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter full name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="mi-form-group">
                <label>Email Address</label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="mi-form-group">
                <label>Phone Number</label>

                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter 10 digit phone number"
                  value={formData.phone}
                  onChange={handleInputChange}
                  pattern="[0-9]{10}"
                  maxLength="10"
                  required
                />
              </div>

              <div className="mi-form-group">
                <label>Assigned Area</label>

                <input
                  type="text"
                  name="area"
                  placeholder="Enter assigned area"
                  value={formData.area}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="mi-form-actions">

                <button
                  type="button"
                  className="mi-cancel-button"
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="mi-submit-button"
                >
                  Add Inspector
                </button>

              </div>

            </form>

          </div>

        </div>

      )}


      {/* VIEW INSPECTOR MODAL */}

      {selectedInspector && (

        <div
          className="mi-modal-overlay"
          onClick={() => setSelectedInspector(null)}
        >

          <div
            className="mi-modal mi-view-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="mi-modal-header">

              <div>
                <h3>Inspector Details</h3>
                <p>Inspector profile information</p>
              </div>

              <button onClick={() => setSelectedInspector(null)}>
                <X size={21} />
              </button>

            </div>

            <div className="mi-profile-heading">

              <div className="mi-large-avatar">
                {selectedInspector.name.charAt(0).toUpperCase()}
              </div>

              <h3>{selectedInspector.name}</h3>
              <p>{selectedInspector.id}</p>

              <span
                className={`status-badge ${
                  selectedInspector.status.toLowerCase()
                }`}
              >
                {selectedInspector.status}
              </span>

            </div>

            <div className="mi-detail-row">
              <Mail size={17} />
              <div>
                <span>Email Address</span>
                <strong>{selectedInspector.email}</strong>
              </div>
            </div>

            <div className="mi-detail-row">
              <Phone size={17} />
              <div>
                <span>Phone Number</span>
                <strong>{selectedInspector.phone}</strong>
              </div>
            </div>

            <div className="mi-detail-row">
              <MapPin size={17} />
              <div>
                <span>Assigned Area</span>
                <strong>{selectedInspector.area}</strong>
              </div>
            </div>

            <div className="mi-detail-row">
              <Calendar size={17} />
              <div>
                <span>Join Date</span>
                <strong>{selectedInspector.joinDate}</strong>
              </div>
            </div>

            <button
              className="mi-submit-button mi-modal-close"
              onClick={() => setSelectedInspector(null)}
            >
              Close
            </button>

          </div>

        </div>

      )}


      {/* DELETE CONFIRMATION */}

      {deleteId && (

        <div
          className="mi-modal-overlay"
          onClick={() => setDeleteId(null)}
        >

          <div
            className="mi-modal mi-delete-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="mi-delete-icon">
              <Trash2 size={27} />
            </div>

            <h3>Delete Inspector?</h3>

            <p>
              Are you sure you want to delete this inspector?
            </p>

            <div className="mi-form-actions">

              <button
                className="mi-cancel-button"
                onClick={() => setDeleteId(null)}
              >
                Cancel
              </button>

              <button
                className="mi-confirm-delete"
                onClick={handleDeleteInspector}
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

export default ManageInspectors;