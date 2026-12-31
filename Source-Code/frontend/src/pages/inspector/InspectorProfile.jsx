import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  HardHat,
  Calendar,
  Camera,
  Save,
  LockKeyhole,
  Eye,
  EyeOff,
  CheckCircle,
  Video,
  Clock
} from "lucide-react";

import Navbar from "../../components/Navbar";
import "./InspectorProfile.css";

function InspectorProfile() {
  const fileInputRef = useRef(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const [saveMessage, setSaveMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [profile, setProfile] = useState({
    name: "Field Inspector",
    email: "inspector@potholeguard.ai",
    phone: "9876543210",
    assignedArea: "Kothrud & Baner, Pune",
    badgeId: "INS-101",
    role: "Road Field Inspector",
    bio: "Recording smartphone road inspection videos, tracking GPS routes, and reviewing AI-detected road defects."
  });

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({
      ...prev,
      [name]: name === "phone" ? value.replace(/\D/g, "") : value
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
    if (profile.phone && !/^\d{10}$/.test(profile.phone)) {
      return;
    }
    setSaveMessage("Inspector profile updated successfully (frontend preview).");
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
    <div className="insp-profile-page">
      <Navbar />

      <main className="insp-profile-container">
        {/* BANNER */}
        <section className="ip-banner">
          <div className="ip-banner-left">
            <div className="ip-avatar-wrap">
              {photoPreview ? (
                <img src={photoPreview} alt="Inspector profile" className="ip-avatar-img" />
              ) : (
                <div className="ip-avatar-placeholder">
                  {profile.name.charAt(0).toUpperCase()}
                </div>
              )}
              <button
                type="button"
                className="ip-camera-btn"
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
              <p>
                {profile.role} • {profile.badgeId}
              </p>
              <span className="ip-status-badge">
                <ShieldCheck size={14} />
                Active Inspector
              </span>
            </div>
          </div>

          <Link to="/inspector/history" className="ip-banner-link">
            <Clock size={16} />
            Inspection History
          </Link>
        </section>

        {/* MINI STATS */}
        <section className="ip-stats-row">
          <div className="ip-mini-stat">
            <Video size={22} />
            <div>
              <h3>42</h3>
              <span>Videos Uploaded</span>
            </div>
          </div>
          <div className="ip-mini-stat">
            <CheckCircle size={22} />
            <div>
              <h3>37</h3>
              <span>Completed Reviews</span>
            </div>
          </div>
          <div className="ip-mini-stat">
            <Clock size={22} />
            <div>
              <h3>5</h3>
              <span>Pending Reviews</span>
            </div>
          </div>
        </section>

        {/* PROFILE GRID */}
        <div className="ip-grid">
          <aside className="ip-card ip-summary">
            <h3>Inspector Details</h3>
            <div className="ip-info-list">
              <div className="ip-info-item">
                <HardHat size={18} />
                <div>
                  <span>Inspector ID</span>
                  <strong>{profile.badgeId}</strong>
                </div>
              </div>
              <div className="ip-info-item">
                <Mail size={18} />
                <div>
                  <span>Email</span>
                  <strong>{profile.email}</strong>
                </div>
              </div>
              <div className="ip-info-item">
                <Phone size={18} />
                <div>
                  <span>Phone</span>
                  <strong>{profile.phone}</strong>
                </div>
              </div>
              <div className="ip-info-item">
                <MapPin size={18} />
                <div>
                  <span>Assigned Area</span>
                  <strong>{profile.assignedArea}</strong>
                </div>
              </div>
              <div className="ip-info-item">
                <Calendar size={18} />
                <div>
                  <span>Joined</span>
                  <strong>Dec 2026</strong>
                </div>
              </div>
            </div>
          </aside>

          <div className="ip-right-col">
            <form className="ip-card" onSubmit={handleSaveProfile}>
              <div className="ip-card-head">
                <div>
                  <h3>Edit Profile</h3>
                  <p>Update your personal and field inspection details.</p>
                </div>
                <User size={21} />
              </div>

              <div className="ip-form-grid">
                <div className="ip-field">
                  <label htmlFor="insp-name">Full Name</label>
                  <input
                    id="insp-name"
                    type="text"
                    name="name"
                    value={profile.name}
                    onChange={handleProfileChange}
                    required
                  />
                </div>

                <div className="ip-field">
                  <label htmlFor="insp-email">Email Address</label>
                  <input
                    id="insp-email"
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleProfileChange}
                    required
                  />
                </div>

                <div className="ip-field">
                  <label htmlFor="insp-phone">Mobile Number (10 digits)</label>
                  <input
                    id="insp-phone"
                    type="tel"
                    name="phone"
                    inputMode="numeric"
                    maxLength={10}
                    pattern="[0-9]{10}"
                    value={profile.phone}
                    onChange={handleProfileChange}
                    required
                  />
                </div>

                <div className="ip-field">
                  <label htmlFor="insp-area">Assigned Area</label>
                  <input
                    id="insp-area"
                    type="text"
                    name="assignedArea"
                    value={profile.assignedArea}
                    onChange={handleProfileChange}
                  />
                </div>

                <div className="ip-field">
                  <label htmlFor="insp-id">Inspector ID</label>
                  <input
                    id="insp-id"
                    type="text"
                    name="badgeId"
                    value={profile.badgeId}
                    readOnly
                  />
                </div>

                <div className="ip-field">
                  <label htmlFor="insp-role">Role</label>
                  <input
                    id="insp-role"
                    type="text"
                    name="role"
                    value={profile.role}
                    readOnly
                  />
                </div>

                <div className="ip-field ip-full">
                  <label htmlFor="insp-bio">Field Notes / Bio</label>
                  <textarea
                    id="insp-bio"
                    name="bio"
                    rows={3}
                    value={profile.bio}
                    onChange={handleProfileChange}
                  />
                </div>
              </div>

              {saveMessage && (
                <div className="ip-alert success">
                  <CheckCircle size={17} />
                  <span>{saveMessage}</span>
                </div>
              )}

              <div className="ip-form-actions">
                <button type="submit" className="ip-save-btn">
                  <Save size={17} />
                  Save Changes
                </button>
              </div>
            </form>

            <form className="ip-card" onSubmit={handleUpdatePassword}>
              <div className="ip-card-head">
                <div>
                  <h3>Change Password</h3>
                  <p>Use a strong password of at least 6 characters.</p>
                </div>
                <LockKeyhole size={21} />
              </div>

              <div className="ip-form-grid">
                <div className="ip-field ip-full">
                  <label htmlFor="insp-curr-pw">Current Password</label>
                  <div className="ip-pw-wrap">
                    <input
                      id="insp-curr-pw"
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

                <div className="ip-field">
                  <label htmlFor="insp-new-pw">New Password</label>
                  <div className="ip-pw-wrap">
                    <input
                      id="insp-new-pw"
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

                <div className="ip-field">
                  <label htmlFor="insp-conf-pw">Confirm New Password</label>
                  <div className="ip-pw-wrap">
                    <input
                      id="insp-conf-pw"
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
                <div className="ip-alert error">{passwordError}</div>
              )}

              {passwordMessage && (
                <div className="ip-alert success">
                  <CheckCircle size={17} />
                  <span>{passwordMessage}</span>
                </div>
              )}

              <div className="ip-form-actions">
                <button type="submit" className="ip-save-btn">
                  <LockKeyhole size={16} />
                  Update Password
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>

      <footer className="insp-footer">
        <p>
          © 2027 <strong>PotholeGuard AI</strong> | AI-Based Road Inspection &amp; Pothole Mapping System | All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}

export default InspectorProfile;
