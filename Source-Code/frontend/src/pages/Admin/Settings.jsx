import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  UserCog,
  ClipboardList,
  MapPin,
  FileText,
  Settings as SettingsIcon,
  LogOut,
  Bell,
  Search,
  Menu,
  User,
  Lock,
  ShieldCheck,
  Mail,
  Save,
  Camera,
  CheckCircle,
  AlertCircle
} from "lucide-react";

import BrandLogo from "../../components/BrandLogo";
import "./Settings.css";

function Settings() {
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
  const [activeTab, setActiveTab] = useState("profile");
  const [message, setMessage] = useState("");

  // PROFILE INFORMATION

  const [profile, setProfile] = useState({
    name: "Administrator",
    email: "admin@potholeguard.ai",
    phone: "+91 9876543210",
    role: "System Administrator"
  });

  // NOTIFICATION SETTINGS

  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    inspectionAlerts: true,
    potholeAlerts: true,
    reportAlerts: false
  });

  // SECURITY SETTINGS

  const [security, setSecurity] = useState({
    loginAlerts: true,
    sessionTimeout: true,
    twoFactor: false
  });

  // PROFILE CHANGE

  const handleProfileChange = (e) => {

    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });

  };

  // NOTIFICATION CHANGE

  const handleNotificationChange = (e) => {

    setNotifications({
      ...notifications,
      [e.target.name]: e.target.checked
    });

  };

  // SECURITY CHANGE

  const handleSecurityChange = (e) => {

    setSecurity({
      ...security,
      [e.target.name]: e.target.checked
    });

  };

  // SAVE SETTINGS

  const handleSave = () => {

    setMessage("Settings saved successfully!");

    setTimeout(() => {
      setMessage("");
    }, 3000);

  };

  // OPEN PROFILE SETTINGS

  const openProfileSettings = () => {
    setActiveTab("profile");
  };

  return (

    <div className="admin-dashboard settings-page">

      {/* SIDEBAR */}

      <aside className={`admin-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>

        {/* LOGO */}

        <div className="admin-logo">
          <BrandLogo size={38} textSize="sm" subtitle="ADMIN PANEL" variant="light" />
        </div>


        {/* SIDEBAR MENU */}

        <div className="sidebar-menu">

          <p className="menu-heading">
            MAIN MENU
          </p>

          <Link
            to="/admin-dashboard"
            className="sidebar-link"
            onClick={() => setSidebarOpen(false)}
          >
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </Link>


          <Link
            to="/admin/inspection-records"
            className="sidebar-link"
          >
            <ClipboardList size={20} />
            <span>Inspection Records</span>
          </Link>


          <Link
            to="/admin/manage-inspectors"
            className="sidebar-link"
          >
            <UserCog size={20} />
            <span>Manage Inspectors</span>
          </Link>


          <Link
            to="/admin/manage-users"
            className="sidebar-link"
          >
            <Users size={20} />
            <span>Manage Users</span>
          </Link>


          <Link
            to="/admin/reports"
            className="sidebar-link"
          >
            <FileText size={20} />
            <span>Reports</span>
          </Link>


          <Link
            to="/admin/map"
            className="sidebar-link"
          >
            <MapPin size={20} />
            <span>Pothole Map</span>
          </Link>


          {/* SETTINGS */}

          <p className="menu-heading settings-heading">
            SETTINGS
          </p>

          <Link
            to="/admin/profile"
            className="sidebar-link"
            onClick={() => setSidebarOpen(false)}
          >
            <User size={20} />
            <span>Profile</span>
          </Link>

          <Link
            to="/admin/settings"
            className="sidebar-link active"
            onClick={openProfileSettings}
          >
            <SettingsIcon size={20} />
            <span>Settings</span>
          </Link>

        </div>


        {/* SIDEBAR BOTTOM */}

        <div className="sidebar-bottom">

          {/* ADMIN PROFILE */}

          <Link
            to="/admin/profile"
            className="sidebar-admin"
            onClick={() => setSidebarOpen(false)}
          >

            <div className="admin-avatar">
              A
            </div>

            <div>
              <h4>Administrator</h4>
              <p>System Admin</p>
            </div>

          </Link>


          {/* LOGOUT */}

          <button
            type="button"
            className="logout-link"
            onClick={handleLogout}
          >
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
              <h2>Settings</h2>

              <p>
                Manage your account and system preferences
              </p>
            </div>

          </div>


          {/* NAVBAR RIGHT */}

          <div className="navbar-right">

            <div className="admin-search">

              <Search size={18} />

              <input
                type="text"
                placeholder="Search anything..."
              />

            </div>


            <button className="notification-button">

              <Bell size={21} />

              <span></span>

            </button>


            {/* ADMIN PROFILE */}

            <Link
              to="/admin/profile"
              className="navbar-profile"
            >

              <div className="profile-avatar">
                A
              </div>

              <div>
                <h4>Admin</h4>
                <p>Administrator</p>
              </div>

            </Link>

          </div>

        </header>


        {/* SETTINGS CONTENT */}

        <div className="settings-content">


          {/* PAGE HEADING */}

          <section className="settings-welcome">

            <div>

              <h1>Account Settings</h1>

              <p>
                Customize your profile, notifications and security preferences.
              </p>

            </div>

            <div className="settings-welcome-icon">

              <SettingsIcon size={35} />

            </div>

          </section>


          {/* SETTINGS LAYOUT */}

          <section className="settings-layout">


            {/* SETTINGS NAVIGATION */}

            <div className="settings-navigation">


              {/* PROFILE TAB */}

              <button
                className={
                  activeTab === "profile"
                    ? "settings-nav-item selected"
                    : "settings-nav-item"
                }
                onClick={() => setActiveTab("profile")}
              >

                <User size={19} />

                <span>Profile Settings</span>

              </button>


              {/* NOTIFICATIONS TAB */}

              <button
                className={
                  activeTab === "notifications"
                    ? "settings-nav-item selected"
                    : "settings-nav-item"
                }
                onClick={() => setActiveTab("notifications")}
              >

                <Bell size={19} />

                <span>Notifications</span>

              </button>


              {/* SECURITY TAB */}

              <button
                className={
                  activeTab === "security"
                    ? "settings-nav-item selected"
                    : "settings-nav-item"
                }
                onClick={() => setActiveTab("security")}
              >

                <Lock size={19} />

                <span>Security</span>

              </button>

            </div>


            {/* SETTINGS DETAILS */}

            <div className="settings-details">


              {/* =================================
                  PROFILE SETTINGS
              ================================= */}

              {activeTab === "profile" && (

                <div className="settings-card">


                  <div className="settings-card-heading">

                    <div className="settings-card-icon blue">

                      <User size={22} />

                    </div>

                    <div>

                      <h3>Profile Information</h3>

                      <p>
                        Update your personal account information.
                      </p>

                    </div>

                  </div>


                  {/* PROFILE PHOTO */}

                  <div className="profile-photo-section">

                    <div className="settings-profile-avatar">
                      {profile.name.charAt(0).toUpperCase()}
                    </div>

                    <div>

                      <h4>{profile.name}</h4>

                      <p>System Administrator</p>

                    </div>

                    <button
                      className="change-photo-button"
                      type="button"
                    >

                      <Camera size={16} />

                      Profile

                    </button>

                  </div>


                  {/* PROFILE FORM */}

                  <div className="settings-form-grid">


                    <div className="settings-form-group">

                      <label>Full Name</label>

                      <input
                        type="text"
                        name="name"
                        value={profile.name}
                        onChange={handleProfileChange}
                        placeholder="Enter your name"
                      />

                    </div>


                    <div className="settings-form-group">

                      <label>Email Address</label>

                      <input
                        type="email"
                        name="email"
                        value={profile.email}
                        onChange={handleProfileChange}
                        placeholder="Enter your email"
                      />

                    </div>


                    <div className="settings-form-group">

                      <label>Phone Number</label>

                      <input
                        type="text"
                        name="phone"
                        value={profile.phone}
                        onChange={handleProfileChange}
                        placeholder="Enter phone number"
                      />

                    </div>


                    <div className="settings-form-group">

                      <label>Role</label>

                      <input
                        type="text"
                        name="role"
                        value={profile.role}
                        readOnly
                      />

                    </div>

                  </div>


                  {/* SAVE BUTTON */}

                  <div className="settings-card-footer">

                    <button
                      className="settings-save-button"
                      onClick={handleSave}
                    >

                      <Save size={17} />

                      Save Changes

                    </button>

                  </div>

                </div>

              )}


              {/* =================================
                  NOTIFICATION SETTINGS
              ================================= */}

              {activeTab === "notifications" && (

                <div className="settings-card">


                  <div className="settings-card-heading">

                    <div className="settings-card-icon purple">

                      <Bell size={22} />

                    </div>

                    <div>

                      <h3>Notification Preferences</h3>

                      <p>
                        Choose which notifications you want to receive.
                      </p>

                    </div>

                  </div>


                  <div className="settings-option-list">


                    {/* EMAIL NOTIFICATIONS */}

                    <div className="settings-option">

                      <div className="settings-option-info">

                        <Mail size={20} />

                        <div>

                          <h4>Email Notifications</h4>

                          <p>
                            Receive important updates through email.
                          </p>

                        </div>

                      </div>


                      <label className="settings-switch">

                        <input
                          type="checkbox"
                          name="emailAlerts"
                          checked={notifications.emailAlerts}
                          onChange={handleNotificationChange}
                        />

                        <span className="settings-slider"></span>

                      </label>

                    </div>


                    {/* INSPECTION ALERTS */}

                    <div className="settings-option">

                      <div className="settings-option-info">

                        <ClipboardList size={20} />

                        <div>

                          <h4>Inspection Alerts</h4>

                          <p>
                            Get updates about road inspection activities.
                          </p>

                        </div>

                      </div>


                      <label className="settings-switch">

                        <input
                          type="checkbox"
                          name="inspectionAlerts"
                          checked={notifications.inspectionAlerts}
                          onChange={handleNotificationChange}
                        />

                        <span className="settings-slider"></span>

                      </label>

                    </div>


                    {/* POTHOLE ALERTS */}

                    <div className="settings-option">

                      <div className="settings-option-info">

                        <AlertCircle size={20} />

                        <div>

                          <h4>Pothole Detection Alerts</h4>

                          <p>
                            Receive alerts when new potholes are detected.
                          </p>

                        </div>

                      </div>


                      <label className="settings-switch">

                        <input
                          type="checkbox"
                          name="potholeAlerts"
                          checked={notifications.potholeAlerts}
                          onChange={handleNotificationChange}
                        />

                        <span className="settings-slider"></span>

                      </label>

                    </div>


                    {/* REPORT ALERTS */}

                    <div className="settings-option">

                      <div className="settings-option-info">

                        <FileText size={20} />

                        <div>

                          <h4>Report Notifications</h4>

                          <p>
                            Get notified about generated reports.
                          </p>

                        </div>

                      </div>


                      <label className="settings-switch">

                        <input
                          type="checkbox"
                          name="reportAlerts"
                          checked={notifications.reportAlerts}
                          onChange={handleNotificationChange}
                        />

                        <span className="settings-slider"></span>

                      </label>

                    </div>

                  </div>


                  {/* SAVE BUTTON */}

                  <div className="settings-card-footer">

                    <button
                      className="settings-save-button"
                      onClick={handleSave}
                    >

                      <Save size={17} />

                      Save Preferences

                    </button>

                  </div>

                </div>

              )}


              {/* =================================
                  SECURITY SETTINGS
              ================================= */}

              {activeTab === "security" && (

                <div className="settings-card">


                  <div className="settings-card-heading">

                    <div className="settings-card-icon green">

                      <ShieldCheck size={22} />

                    </div>

                    <div>

                      <h3>Security Settings</h3>

                      <p>
                        Manage your account security preferences.
                      </p>

                    </div>

                  </div>


                  <div className="settings-option-list">


                    {/* LOGIN ALERTS */}

                    <div className="settings-option">

                      <div className="settings-option-info">

                        <Bell size={20} />

                        <div>

                          <h4>Login Alerts</h4>

                          <p>
                            Receive alerts for account login activity.
                          </p>

                        </div>

                      </div>


                      <label className="settings-switch">

                        <input
                          type="checkbox"
                          name="loginAlerts"
                          checked={security.loginAlerts}
                          onChange={handleSecurityChange}
                        />

                        <span className="settings-slider"></span>

                      </label>

                    </div>


                    {/* SESSION TIMEOUT */}

                    <div className="settings-option">

                      <div className="settings-option-info">

                        <Lock size={20} />

                        <div>

                          <h4>Session Timeout</h4>

                          <p>
                            Enable automatic session timeout preference.
                          </p>

                        </div>

                      </div>


                      <label className="settings-switch">

                        <input
                          type="checkbox"
                          name="sessionTimeout"
                          checked={security.sessionTimeout}
                          onChange={handleSecurityChange}
                        />

                        <span className="settings-slider"></span>

                      </label>

                    </div>


                    {/* TWO FACTOR AUTHENTICATION */}

                    <div className="settings-option">

                      <div className="settings-option-info">

                        <ShieldCheck size={20} />

                        <div>

                          <h4>Two-Factor Authentication</h4>

                          <p>
                            Enable this preference for additional account security.
                          </p>

                        </div>

                      </div>


                      <label className="settings-switch">

                        <input
                          type="checkbox"
                          name="twoFactor"
                          checked={security.twoFactor}
                          onChange={handleSecurityChange}
                        />

                        <span className="settings-slider"></span>

                      </label>

                    </div>

                  </div>


                  {/* SAVE BUTTON */}

                  <div className="settings-card-footer">

                    <button
                      className="settings-save-button"
                      onClick={handleSave}
                    >

                      <Save size={17} />

                      Save Security Settings

                    </button>

                  </div>

                </div>

              )}

            </div>

          </section>


          {/* SUCCESS MESSAGE */}

          {message && (

            <div className="settings-success-message">

              <CheckCircle size={19} />

              <span>{message}</span>

            </div>

          )}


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

export default Settings;