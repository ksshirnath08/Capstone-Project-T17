import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  HardHat,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  Home,
  ShieldCheck,
  UserPlus
} from "lucide-react";

import BrandLogo from "../../components/BrandLogo";
import "./InspectorLogin.css";

import roadImage from "../../assets/road1.webp";

function InspectorLogin() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      alert("Please enter your email and password.");
      return;
    }

    navigate("/inspector-dashboard");
  };

  return (
    <div
      className="inspector-login-page"
      style={{ backgroundImage: `url(${roadImage})` }}
    >

      <div className="inspector-login-overlay"></div>

      {/* HEADER */}

      <header className="inspector-login-header">

        <Link to="/" className="inspector-brand">
          <BrandLogo
            size={42}
            textSize="lg"
            subtitle="Smart Roads. Safer Tomorrow."
            variant="light"
            className="pg-logo--tagline pg-logo--inspector"
          />
        </Link>

        <Link to="/" className="inspector-home-button">
          <Home size={17} />
          Back to Home
        </Link>

      </header>

      {/* MAIN CONTAINER */}

      <main className="inspector-login-container">

        {/* LEFT INFORMATION */}

        <section className="inspector-info-section">

          <div className="inspector-welcome-icon">
            <HardHat size={45} />
          </div>

          <h1>
            Inspector
            <span> Portal</span>
          </h1>

          <p className="inspector-info-description">
            Inspect roads, upload videos and help identify
            potholes for safer journeys.
          </p>

          <div className="inspector-info-list">

            <div>
              <ShieldCheck size={21} />
              <span>Road Video Upload</span>
            </div>

            <div>
              <ShieldCheck size={21} />
              <span>GPS Location Tracking</span>
            </div>

            <div>
              <ShieldCheck size={21} />
              <span>AI-Based Pothole Detection</span>
            </div>

            <div>
              <ShieldCheck size={21} />
              <span>Inspection Reports</span>
            </div>

          </div>

        </section>

        {/* LOGIN CARD */}

        <section className="inspector-login-card">

          <div className="inspector-card-icon">
            <HardHat size={42} />
          </div>

          <h2>Inspector Login</h2>

          <p className="inspector-card-subtitle">
            Sign in to your inspector account
          </p>

          <form onSubmit={handleSubmit}>

            {/* EMAIL */}

            <div className="inspector-input-group">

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

            <div className="inspector-input-group">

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
                className="inspector-password-toggle"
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

            {/* OPTIONS */}

            <div className="inspector-form-options">

              <label className="inspector-remember">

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
                className="inspector-forgot-button"
                onClick={() =>
                  alert("Forgot Password feature will be added later.")
                }
              >
                Forgot Password?
              </button>

            </div>

            {/* SIGN IN */}

            <button
              type="submit"
              className="inspector-signin-button"
            >
              Sign In
              <ArrowRight size={19} />
            </button>

          </form>

          {/* SIGN UP LINK */}

          <div className="inspector-signup-area">

            <p>Don't have an account?</p>

            <Link
              to="/inspector-signup"
              className="inspector-signup-link"
            >
              <UserPlus size={17} />
              Create New Account
            </Link>

          </div>

          {/* SECURITY */}

          <div className="inspector-security-message">
            <ShieldCheck size={16} />
            Secure Inspector Access
          </div>

          {/* BACK LINK */}

          <Link to="/login" className="inspector-back-link">
            <ArrowLeft size={16} />
            Back to Login Selection
          </Link>

        </section>

      </main>

    </div>
  );
}

export default InspectorLogin;
