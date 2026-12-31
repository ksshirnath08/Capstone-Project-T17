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
import "./ManageUsers.css";

function ManageUsers() {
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
  const [selectedUser, setSelectedUser] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const [users, setUsers] = useState([
    {
      id: "USR-101",
      name: "Aarav Kulkarni",
      email: "aarav@example.com",
      phone: "9876543210",
      role: "Citizen",
      joinDate: "10 Dec 2026",
      status: "Active"
    },
    {
      id: "USR-102",
      name: "Ananya Deshmukh",
      email: "ananya@example.com",
      phone: "9876543211",
      role: "Citizen",
      joinDate: "12 Dec 2026",
      status: "Active"
    },
    {
      id: "USR-103",
      name: "Rohan Joshi",
      email: "rohan@example.com",
      phone: "9876543212",
      role: "Citizen",
      joinDate: "14 Dec 2026",
      status: "Inactive"
    },
    {
      id: "USR-104",
      name: "Sakshi Pawar",
      email: "sakshi@example.com",
      phone: "9876543213",
      role: "Citizen",
      joinDate: "16 Dec 2026",
      status: "Active"
    },
    {
      id: "USR-105",
      name: "Omkar Patil",
      email: "omkar@example.com",
      phone: "9876543214",
      role: "Citizen",
      joinDate: "18 Dec 2026",
      status: "Active"
    },
    {
      id: "USR-106",
      name: "Neha Shinde",
      email: "neha@example.com",
      phone: "9876543215",
      role: "Citizen",
      joinDate: "19 Dec 2026",
      status: "Inactive"
    }
  ]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: ""
  });


  // SEARCH AND FILTER

  const filteredUsers = users.filter((user) => {

    const searchMatch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.id.toLowerCase().includes(searchTerm.toLowerCase());

    const statusMatch =
      statusFilter === "All" ||
      user.status === statusFilter;

    return searchMatch && statusMatch;
  });


  // STATISTICS

  const totalUsers = users.length;

  const activeUsers = users.filter(
    (user) => user.status === "Active"
  ).length;

  const inactiveUsers = users.filter(
    (user) => user.status === "Inactive"
  ).length;


  // INPUT CHANGE

  const handleInputChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };


  // ADD USER

  const handleAddUser = (e) => {

    e.preventDefault();

    const newUser = {
      id: `USR-${Date.now().toString().slice(-6)}`,
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      role: "Citizen",
      joinDate: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      }),
      status: "Active"
    };

    setUsers((previous) => [
      newUser,
      ...previous
    ]);

    setFormData({
      name: "",
      email: "",
      phone: ""
    });

    setShowAddModal(false);

  };


  // CHANGE STATUS

  const handleStatusChange = (id) => {

    setUsers((previous) =>
      previous.map((user) =>
        user.id === id
          ? {
              ...user,
              status:
                user.status === "Active"
                  ? "Inactive"
                  : "Active"
            }
          : user
      )
    );

  };


  // DELETE USER

  const handleDeleteUser = () => {

    setUsers((previous) =>
      previous.filter((user) => user.id !== deleteId)
    );

    setDeleteId(null);

  };


  return (

    <div className="admin-dashboard mu-page">


      {/* SIDEBAR */}

      <aside className={`admin-sidebar ${sidebarOpen ? "mu-sidebar-open" : ""}`}>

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

          <Link
            to="/admin/manage-users"
            className="sidebar-link active"
          >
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
          className="mu-sidebar-overlay"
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
              <h2>Manage Users</h2>
              <p>Manage registered users and their accounts.</p>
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

        <div className="dashboard-content mu-content">


          {/* PAGE HEADING */}

          <section className="mu-page-heading">

            <div>
              <h1>Manage Users</h1>

              <p>
                View, add and manage registered citizen accounts.
              </p>
            </div>

            <button
              className="mu-add-button"
              onClick={() => setShowAddModal(true)}
            >
              <Plus size={18} />
              Add User
            </button>

          </section>


          {/* STATISTICS */}

          <section className="dashboard-stats mu-stats">

            <div className="stat-card">

              <div className="stat-card-top">
                <div className="stat-icon blue">
                  <Users size={25} />
                </div>
              </div>

              <h3>{totalUsers}</h3>
              <p>Total Users</p>

            </div>


            <div className="stat-card">

              <div className="stat-card-top">
                <div className="stat-icon green">
                  <UserCheck size={25} />
                </div>
              </div>

              <h3>{activeUsers}</h3>
              <p>Active Users</p>

            </div>


            <div className="stat-card">

              <div className="stat-card-top">
                <div className="stat-icon orange">
                  <UserX size={25} />
                </div>
              </div>

              <h3>{inactiveUsers}</h3>
              <p>Inactive Users</p>

            </div>

          </section>


          {/* USERS TABLE */}

          <section className="recent-inspections mu-table-section">

            <div className="table-heading">

              <div>
                <h3>All Registered Users</h3>
                <p>Complete list of citizen accounts</p>
              </div>

              <span className="mu-record-count">
                {filteredUsers.length} Users
              </span>

            </div>


            {/* SEARCH AND FILTER */}

            <div className="mu-filter-row">

              <div className="mu-search-box">

                <Search size={18} />

                <input
                  type="text"
                  placeholder="Search user, ID or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />

              </div>


              <div className="mu-status-filter">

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

            <div className="table-responsive mu-table-responsive">

              <table>

                <thead>
                  <tr>
                    <th>User</th>
                    <th>User ID</th>
                    <th>Contact</th>
                    <th>Role</th>
                    <th>Join Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>


                <tbody>

                  {filteredUsers.length > 0 ? (

                    filteredUsers.map((user) => (

                      <tr key={user.id}>

                        <td>

                          <div className="mu-user-info">

                            <div className="mu-user-avatar">
                              {user.name.charAt(0).toUpperCase()}
                            </div>

                            <strong>{user.name}</strong>

                          </div>

                        </td>


                        <td className="mu-user-id">
                          {user.id}
                        </td>


                        <td>

                          <div className="mu-contact-info">

                            <span>
                              <Mail size={13} />
                              {user.email}
                            </span>

                            <span>
                              <Phone size={13} />
                              {user.phone}
                            </span>

                          </div>

                        </td>


                        <td>
                          <span className="mu-role-badge">
                            {user.role}
                          </span>
                        </td>


                        <td>{user.joinDate}</td>


                        <td>

                          <span
                            className={`status-badge ${
                              user.status.toLowerCase()
                            }`}
                          >
                            {user.status}
                          </span>

                        </td>


                        <td>

                          <div className="mu-action-buttons">

                            <button
                              className="mu-view-button"
                              title="View User"
                              onClick={() => setSelectedUser(user)}
                            >
                              <Eye size={17} />
                            </button>


                            <button
                              className="mu-status-button"
                              title="Change Status"
                              onClick={() => handleStatusChange(user.id)}
                            >
                              {user.status === "Active"
                                ? <UserX size={17} />
                                : <UserCheck size={17} />
                              }
                            </button>


                            <button
                              className="mu-delete-button"
                              title="Delete User"
                              onClick={() => setDeleteId(user.id)}
                            >
                              <Trash2 size={17} />
                            </button>

                          </div>

                        </td>

                      </tr>

                    ))

                  ) : (

                    <tr>
                      <td colSpan="7" className="mu-no-records">
                        No users found.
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


      {/* ADD USER MODAL */}

      {showAddModal && (

        <div
          className="mu-modal-overlay"
          onClick={() => setShowAddModal(false)}
        >

          <div
            className="mu-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="mu-modal-header">

              <div>
                <h3>Add New User</h3>
                <p>Enter user details below.</p>
              </div>

              <button onClick={() => setShowAddModal(false)}>
                <X size={21} />
              </button>

            </div>


            <form onSubmit={handleAddUser}>

              <div className="mu-form-group">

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


              <div className="mu-form-group">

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


              <div className="mu-form-group">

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


              <div className="mu-form-actions">

                <button
                  type="button"
                  className="mu-cancel-button"
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="mu-submit-button"
                >
                  Add User
                </button>

              </div>

            </form>

          </div>

        </div>

      )}


      {/* VIEW USER MODAL */}

      {selectedUser && (

        <div
          className="mu-modal-overlay"
          onClick={() => setSelectedUser(null)}
        >

          <div
            className="mu-modal mu-view-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="mu-modal-header">

              <div>
                <h3>User Details</h3>
                <p>Registered user information</p>
              </div>

              <button onClick={() => setSelectedUser(null)}>
                <X size={21} />
              </button>

            </div>


            <div className="mu-profile-heading">

              <div className="mu-large-avatar">
                {selectedUser.name.charAt(0).toUpperCase()}
              </div>

              <h3>{selectedUser.name}</h3>

              <p>{selectedUser.id}</p>

              <span
                className={`status-badge ${
                  selectedUser.status.toLowerCase()
                }`}
              >
                {selectedUser.status}
              </span>

            </div>


            <div className="mu-detail-row">
              <Mail size={17} />

              <div>
                <span>Email Address</span>
                <strong>{selectedUser.email}</strong>
              </div>
            </div>


            <div className="mu-detail-row">
              <Phone size={17} />

              <div>
                <span>Phone Number</span>
                <strong>{selectedUser.phone}</strong>
              </div>
            </div>


            <div className="mu-detail-row">
              <Users size={17} />

              <div>
                <span>User Role</span>
                <strong>{selectedUser.role}</strong>
              </div>
            </div>


            <div className="mu-detail-row">
              <Calendar size={17} />

              <div>
                <span>Join Date</span>
                <strong>{selectedUser.joinDate}</strong>
              </div>
            </div>


            <button
              className="mu-submit-button mu-modal-close"
              onClick={() => setSelectedUser(null)}
            >
              Close
            </button>

          </div>

        </div>

      )}


      {/* DELETE CONFIRMATION */}

      {deleteId && (

        <div
          className="mu-modal-overlay"
          onClick={() => setDeleteId(null)}
        >

          <div
            className="mu-modal mu-delete-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="mu-delete-icon">
              <Trash2 size={27} />
            </div>

            <h3>Delete User?</h3>

            <p>
              Are you sure you want to delete this user account?
            </p>


            <div className="mu-form-actions">

              <button
                className="mu-cancel-button"
                onClick={() => setDeleteId(null)}
              >
                Cancel
              </button>

              <button
                className="mu-confirm-delete"
                onClick={handleDeleteUser}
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

export default ManageUsers;