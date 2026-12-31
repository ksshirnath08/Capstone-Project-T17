import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  ShieldCheck,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  Home,
  UserPlus
} from "lucide-react";

import BrandLogo from "../../components/BrandLogo";
import "./AdminLogin.css";

import roadImage from "../../assets/road1.webp";

function AdminLogin() {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  // LOGIN AND DASHBOARD NAVIGATION
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      alert("Please enter your email and password.");
      return;
    }

    navigate("/admin-dashboard");
  };

  return (
    <div
      className="admin-login-page"
      style={{
        backgroundImage: `url(${roadImage})`
      }}
    >

      <div className="admin-login-overlay"></div>

      {/* HEADER */}

      <header className="admin-login-header">

        <Link to="/" className="admin-brand">
          <BrandLogo
            size={42}
            textSize="lg"
            subtitle="Smart Roads. Safer Tomorrow."
            variant="light"
            className="pg-logo--tagline"
          />
        </Link>

        <Link to="/" className="admin-home-button">
          <Home size={17} />
          Back to Home
        </Link>

      </header>

      {/* MAIN SECTION */}

      <main className="admin-login-container">

        {/* LEFT INFORMATION */}

        <section className="admin-info-section">

          <h1>
            Admin
            <span> Login</span>
          </h1>

          <p className="admin-info-description">
            Manage Inspections, Monitor Repairs
            and View Analytics.
          </p>

          <div className="admin-info-list">

            <div>
              <ShieldCheck size={20} />
              <span>Inspection Dashboard</span>
            </div>

            <div>
              <ShieldCheck size={20} />
              <span>Defect Analytics</span>
            </div>

            <div>
              <ShieldCheck size={20} />
              <span>Repair Management</span>
            </div>

            <div>
              <ShieldCheck size={20} />
              <span>Reports & Insights</span>
            </div>

          </div>

        </section>

        {/* RIGHT LOGIN FORM */}

        <section className="admin-login-card">

          <div className="admin-card-icon">
            <ShieldCheck size={42} />
          </div>

          <h2>Admin Login</h2>

          <p className="admin-card-subtitle">
            Enter your credentials
          </p>

          <form onSubmit={handleSubmit}>

            {/* EMAIL */}

            <div className="admin-input-group">

              <Mail size={19} />

              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

            </div>

            {/* PASSWORD */}

            <div className="admin-input-group">

              <LockKeyhole size={19} />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="admin-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>

            </div>

            {/* REMEMBER AND FORGOT */}

            <div className="admin-form-options">

              <label className="admin-remember">

                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) =>
                    setRememberMe(e.target.checked)
                  }
                />

                Remember Me

              </label>

              <button
                type="button"
                className="admin-forgot-button"
                onClick={() =>
                  alert("Forgot Password feature will be added later.")
                }
              >
                Forgot Password?
              </button>

            </div>

            {/* LOGIN BUTTON */}

            <button
              type="submit"
              className="admin-signin-button"
            >
              Sign In
              <ArrowRight size={19} />
            </button>

          </form>

          {/* SIGNUP LINK */}

          <div className="admin-signup-option">

            <p>
              Don't have an account?
            </p>

            <Link to="/admin-signup">
              <UserPlus size={17} />
              Sign Up
            </Link>

          </div>

          {/* DIVIDER */}

          <div className="admin-or-divider">
            <span></span>
            <p>Secure Access</p>
            <span></span>
          </div>

          {/* SECURITY */}

          <div className="admin-security-message">
            <ShieldCheck size={16} />
            Authorized Admin Access Only
          </div>

          {/* BACK LINK */}

          <Link to="/login" className="admin-back-link">
            <ArrowLeft size={16} />
            Back to Login Selection
          </Link>

        </section>

      </main>

    </div>
  );
}

export default AdminLogin;