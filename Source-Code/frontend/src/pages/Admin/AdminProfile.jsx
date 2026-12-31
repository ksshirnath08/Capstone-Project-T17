import React, { useRef, useState } from "react";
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
  User,
  Mail,
  Phone,
  ShieldCheck,
  Building2,
  Calendar,
  Camera,
  Save,
  LockKeyhole,
  Eye,
  EyeOff,
  CheckCircle
} from "lucide-react";

import BrandLogo from "../../components/BrandLogo";
import "./AdminProfile.css";

function AdminProfile() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    localStorage.removeItem("admin");
    sessionStorage.clear();
    navigate("/admin-login", { replace: true });
  };
  const [photoPreview, setPhotoPreview] = useState("");
  const [saveMessage, setSaveMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [profile, setProfile] = useState({
    name: "Administrator",
    email: "admin@potholeguard.ai",
    phone: "+91 9876543210",
    department: "Road Maintenance Department",
    location: "Pune, Maharashtra",
    role: "System Administrator",
    bio: "Overseeing AI-based road inspection workflows, inspector coordination, and pothole repair status monitoring."
  });

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const handleProfileChange = (e) => {
    setProfile((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;

    const reader = new FileReader();
    reader.onload = () => {
      setPhotoPreview(String(reader.result));
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setSaveMessage("Admin profile updated successfully (frontend preview).");
    setTimeout(() => setSaveMessage(""), 3500);
  };

  const handlePasswordChange = (e) => {
    setPasswords((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleUpdatePassword = (e) => {
    e.preventDefault();
    setPasswordError("");
    setPasswordMessage("");

    if (!passwords.currentPassword) {
      setPasswordError("Please enter your current password.");
      return;
    }

    if (passwords.newPassword.length < 6) {
      setPasswordError("New password must be at least 6 characters.");
      return;
    }

    if (passwords.newPassword !== passwords.confirmPassword) {
      setPasswordError("New password and confirm password do not match.");
      return;
    }

    setPasswords({
      currentPassword: "",
      newPassword: "",
      confirmPassword: ""
    });
    setPasswordMessage("Password updated successfully (frontend preview).");
    setTimeout(() => setPasswordMessage(""), 3500);
  };

  return (
    <div className="admin-dashboard admin-profile-page">
      {/* SIDEBAR */}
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

          <Link to="/admin/inspection-records" className="sidebar-link" onClick={() => setSidebarOpen(false)}>
            <ClipboardList size={20} />
            <span>Inspection Records</span>
          </Link>

          <Link to="/admin/manage-inspectors" className="sidebar-link" onClick={() => setSidebarOpen(false)}>
            <UserCog size={20} />
            <span>Manage Inspectors</span>
          </Link>

          <Link to="/admin/manage-users" className="sidebar-link" onClick={() => setSidebarOpen(false)}>
            <Users size={20} />
            <span>Manage Users</span>
          </Link>

          <Link to="/admin/reports" className="sidebar-link" onClick={() => setSidebarOpen(false)}>
            <FileText size={20} />
            <span>Reports</span>
          </Link>

          <Link to="/admin/map" className="sidebar-link" onClick={() => setSidebarOpen(false)}>
            <MapPin size={20} />
            <span>Pothole Map</span>
          </Link>

          <p className="menu-heading settings-heading">SETTINGS</p>

          <Link to="/admin/profile" className="sidebar-link active" onClick={() => setSidebarOpen(false)}>
            <User size={20} />
            <span>Profile</span>
          </Link>

          <Link to="/admin/settings" className="sidebar-link" onClick={() => setSidebarOpen(false)}>
            <Settings size={20} />
            <span>Settings</span>
          </Link>
        </div>

        <div className="sidebar-bottom">
          <Link to="/admin/profile" className="sidebar-admin" onClick={() => setSidebarOpen(false)}>
            <div className="admin-avatar">
              {profile.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h4>{profile.name}</h4>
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
              <h2>Admin Profile</h2>
              <p>View and update your administrator account details</p>
            </div>
          </div>

          <div className="navbar-right">
            <div className="admin-search">
              <Search size={18} />
              <input type="text" placeholder="Search anything..." />
            </div>

            <button type="button" className="notification-button" aria-label="Notifications">
              <Bell size={21} />
              <span></span>
            </button>

            <Link to="/admin/profile" className="navbar-profile">
              <div className="profile-avatar">
                {profile.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h4>{profile.name}</h4>
                <p>Administrator</p>
              </div>
            </Link>
          </div>
        </header>

        {/* PROFILE CONTENT */}
        <div className="dashboard-content ap-content">
          {/* PROFILE BANNER */}
          <section className="ap-banner">
            <div className="ap-banner-left">
              <div className="ap-avatar-wrap">
                {photoPreview ? (
                  <img src={photoPreview} alt="Admin profile" className="ap-avatar-img" />
                ) : (
                  <div className="ap-avatar-placeholder">
                    {profile.name.charAt(0).toUpperCase()}
                  </div>
                )}
                <button
                  type="button"
                  className="ap-camera-btn"
                  onClick={() => fileInputRef.current?.click()}
                  aria-label="Change profile photo"
                >
                  <Camera size={15} />
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handlePhotoChange}
                />
              </div>

              <div>
                <h1>{profile.name}</h1>
                <p>{profile.role}</p>
                <span className="ap-status-badge">
                  <ShieldCheck size={14} />
                  Active Account
                </span>
              </div>
            </div>

            <Link to="/admin/settings" className="ap-settings-link">
              <Settings size={16} />
              Account Settings
            </Link>
          </section>

          {/* PROFILE GRID */}
          <div className="ap-grid">
            {/* LEFT: SUMMARY CARD */}
            <aside className="ap-card ap-summary-card">
              <h3>Account Summary</h3>

              <div className="ap-info-list">
                <div className="ap-info-item">
                  <ShieldCheck size={18} />
                  <div>
                    <span>Admin ID</span>
                    <strong>ADM-001</strong>
                  </div>
                </div>

                <div className="ap-info-item">
                  <Mail size={18} />
                  <div>
                    <span>Email</span>
                    <strong>{profile.email}</strong>
                  </div>
                </div>

                <div className="ap-info-item">
                  <Phone size={18} />
                  <div>
                    <span>Phone</span>
                    <strong>{profile.phone}</strong>
                  </div>
                </div>

                <div className="ap-info-item">
                  <Building2 size={18} />
                  <div>
                    <span>Department</span>
                    <strong>{profile.department}</strong>
                  </div>
                </div>

                <div className="ap-info-item">
                  <MapPin size={18} />
                  <div>
                    <span>Location</span>
                    <strong>{profile.location}</strong>
                  </div>
                </div>

                <div className="ap-info-item">
                  <Calendar size={18} />
                  <div>
                    <span>Member Since</span>
                    <strong>Dec 2026</strong>
                  </div>
                </div>
              </div>
            </aside>

            {/* RIGHT: EDIT PROFILE & PASSWORD */}
            <div className="ap-right-col">
              <form className="ap-card" onSubmit={handleSaveProfile}>
                <div className="ap-card-head">
                  <div>
                    <h3>Personal Information</h3>
                    <p>Keep your administrator contact details up to date.</p>
                  </div>
                  <User size={21} />
                </div>

                <div className="ap-form-grid">
                  <div className="ap-field">
                    <label htmlFor="admin-name">Full Name</label>
                    <input
                      id="admin-name"
                      type="text"
                      name="name"
                      value={profile.name}
                      onChange={handleProfileChange}
                      required
                    />
                  </div>

                  <div className="ap-field">
                    <label htmlFor="admin-email">Email Address</label>
                    <input
                      id="admin-email"
                      type="email"
                      name="email"
                      value={profile.email}
                      onChange={handleProfileChange}
                      required
                    />
                  </div>

                  <div className="ap-field">
                    <label htmlFor="admin-phone">Phone Number</label>
                    <input
                      id="admin-phone"
                      type="text"
                      name="phone"
                      value={profile.phone}
                      onChange={handleProfileChange}
                      required
                    />
                  </div>

                  <div className="ap-field">
                    <label htmlFor="admin-dept">Department</label>
                    <input
                      id="admin-dept"
                      type="text"
                      name="department"
                      value={profile.department}
                      onChange={handleProfileChange}
                    />
                  </div>

                  <div className="ap-field">
                    <label htmlFor="admin-loc">Office Location</label>
                    <input
                      id="admin-loc"
                      type="text"
                      name="location"
                      value={profile.location}
                      onChange={handleProfileChange}
                    />
                  </div>

                  <div className="ap-field">
                    <label htmlFor="admin-role">Role</label>
                    <input
                      id="admin-role"
                      type="text"
                      name="role"
                      value={profile.role}
                      readOnly
                    />
                  </div>

                  <div className="ap-field ap-full">
                    <label htmlFor="admin-bio">Bio / Notes</label>
                    <textarea
                      id="admin-bio"
                      name="bio"
                      rows={3}
                      value={profile.bio}
                      onChange={handleProfileChange}
                    />
                  </div>
                </div>

                {saveMessage && (
                  <div className="ap-alert success">
                    <CheckCircle size={17} />
                    <span>{saveMessage}</span>
                  </div>
                )}

                <div className="ap-form-actions">
                  <button type="submit" className="ap-save-btn">
                    <Save size={17} />
                    Save Profile
                  </button>
                </div>
              </form>

              <form className="ap-card" onSubmit={handleUpdatePassword}>
                <div className="ap-card-head">
                  <div>
                    <h3>Change Password</h3>
                    <p>Use a strong password of at least 6 characters.</p>
                  </div>
                  <LockKeyhole size={21} />
                </div>

                <div className="ap-form-grid">
                  <div className="ap-field ap-full">
                    <label htmlFor="admin-curr-pw">Current Password</label>
                    <div className="ap-pw-wrap">
                      <input
                        id="admin-curr-pw"
                        type={showCurrent ? "text" : "password"}
                        name="currentPassword"
                        placeholder="Enter current password"
                        value={passwords.currentPassword}
                        onChange={handlePasswordChange}
                      />
                      <button
                        type="button"
                        onClick={() => setShowCurrent((p) => !p)}
                        aria-label={showCurrent ? "Hide current password" : "Show current password"}
                      >
                        {showCurrent ? <EyeOff size={17} /> : <Eye size={17} />}
                      </button>
                    </div>
                  </div>

                  <div className="ap-field">
                    <label htmlFor="admin-new-pw">New Password</label>
                    <div className="ap-pw-wrap">
                      <input
                        id="admin-new-pw"
                        type={showNew ? "text" : "password"}
                        name="newPassword"
                        placeholder="Create new password"
                        value={passwords.newPassword}
                        onChange={handlePasswordChange}
                      />
                      <button
                        type="button"
                        onClick={() => setShowNew((p) => !p)}
                        aria-label={showNew ? "Hide new password" : "Show new password"}
                      >
                        {showNew ? <EyeOff size={17} /> : <Eye size={17} />}
                      </button>
                    </div>
                  </div>

                  <div className="ap-field">
                    <label htmlFor="admin-conf-pw">Confirm New Password</label>
                    <div className="ap-pw-wrap">
                      <input
                        id="admin-conf-pw"
                        type={showConfirm ? "text" : "password"}
                        name="confirmPassword"
                        placeholder="Confirm new password"
                        value={passwords.confirmPassword}
                        onChange={handlePasswordChange}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirm((p) => !p)}
                        aria-label={showConfirm ? "Hide confirm password" : "Show confirm password"}
                      >
                        {showConfirm ? <EyeOff size={17} /> : <Eye size={17} />}
                      </button>
                    </div>
                  </div>
                </div>

                {passwordError && (
                  <div className="ap-alert error">{passwordError}</div>
                )}

                {passwordMessage && (
                  <div className="ap-alert success">
                    <CheckCircle size={17} />
                    <span>{passwordMessage}</span>
                  </div>
                )}

                <div className="ap-form-actions">
                  <button type="submit" className="ap-save-btn">
                    <LockKeyhole size={16} />
                    Update Password
                  </button>
                </div>
              </form>
            </div>
          </div>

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

export default AdminProfile;
