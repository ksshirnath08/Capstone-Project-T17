import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  User,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  UserPlus,
  ArrowLeft,
} from "lucide-react";

import BrandLogo from "../../components/BrandLogo";
import "./AdminSignup.css";

const AdminSignup = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.fullName.trim() || !formData.email.trim()) {
      alert("Please enter your full name and email address.");
      return;
    }

    if (formData.password.length < 6) {
      alert("Password must contain at least 6 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    alert("Admin Signup form submitted! Backend is not connected yet.");
    navigate("/admin-login");
  };

  return (
    <div className="admin-signup-page">

      <div className="admin-signup-overlay"></div>

      <Link to="/login" className="admin-signup-back">
        <ArrowLeft size={18} />
        Back to Login
      </Link>

      <div className="admin-signup-container">

        <div className="admin-signup-card">

          <div className="admin-signup-brand">
            <BrandLogo size={40} textSize="lg" variant="dark" />
          </div>

          <div className="admin-signup-heading">

            <div className="admin-signup-icon">
              <UserPlus size={25} />
            </div>

            <h1>Create Admin Account</h1>

            <p>
              Register an administrator account for the system.
            </p>

          </div>

          <form onSubmit={handleSubmit}>

            <div className="admin-signup-field">
              <label>Full Name</label>

              <div className="admin-signup-input">
                <User size={19} />

                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="admin-signup-field">
              <label>Email Address</label>

              <div className="admin-signup-input">
                <Mail size={19} />

                <input
                  type="email"
                  name="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="admin-signup-field">
              <label>Password</label>

              <div className="admin-signup-input">
                <LockKeyhole size={19} />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  className="admin-signup-eye"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <div className="admin-signup-field">
              <label>Confirm Password</label>

              <div className="admin-signup-input">
                <LockKeyhole size={19} />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  className="admin-signup-eye"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            <button type="submit" className="admin-signup-submit">
              Create Admin Account
              <UserPlus size={19} />
            </button>

          </form>

          <div className="admin-signup-login">
            Already have an account?
            <Link to="/admin-login"> Sign In</Link>
          </div>

          <div className="admin-signup-security">
            <ShieldCheck size={17} />
            Administrator Registration
          </div>

        </div>

        <p className="admin-signup-footer">
          © 2027 PotholeGuard AI. All Rights Reserved.
        </p>

      </div>
    </div>
  );
};

export default AdminSignup;