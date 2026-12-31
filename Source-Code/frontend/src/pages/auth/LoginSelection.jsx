import React from "react";
import { Link } from "react-router-dom";

import {
  ShieldCheck,
  HardHat,
  ArrowRight,
  Home
} from "lucide-react";

import BrandLogo from "../../components/BrandLogo";
import "./LoginSelection.css";

import roadImage from "../../assets/road1.webp";

function LoginSelection() {
  return (
    <div
      className="login-selection-page"
      style={{
        backgroundImage: `url(${roadImage})`
      }}
    >

      <div className="login-selection-overlay"></div>

      {/* HEADER */}

      <header className="login-selection-header">

        <Link to="/" className="auth-brand">
          <BrandLogo
            size={42}
            textSize="lg"
            subtitle="Smart Roads. Safer Tomorrow."
            variant="light"
            className="pg-logo--tagline"
          />
        </Link>

        <Link to="/" className="back-home-button">
          <Home size={17} />
          Back to Home
        </Link>

      </header>

      {/* MAIN CONTENT */}

      <main className="login-selection-content">

        <div className="welcome-heading">

          <h1>Welcome Back!</h1>

          <p>
            Choose your login type to continue
          </p>

        </div>

        {/* LOGIN CARDS */}

        <div className="login-selection-cards">

          {/* ADMIN CARD */}

          <div className="selection-card admin-selection-card">

            <div className="selection-icon admin-icon">
              <ShieldCheck size={48} />
            </div>

            <h2>Admin Login</h2>

            <p>
              Access the admin dashboard to manage
              inspections, reports and repairs.
            </p>

            <Link
              to="/admin-login"
              className="selection-login-button admin-login-button"
            >
              Login
              <ArrowRight size={18} />
            </Link>

          </div>

          {/* INSPECTOR CARD */}

          <div className="selection-card inspector-selection-card">

            <div className="selection-icon inspector-icon">
              <HardHat size={48} />
            </div>

            <h2>Inspector Login</h2>

            <p>
              Upload road videos and GPS data
              for road inspection.
            </p>

            <Link
              to="/inspector-login"
              className="selection-login-button inspector-login-button"
            >
              Login
              <ArrowRight size={18} />
            </Link>

          </div>

        </div>

        {/* BOTTOM TEXT */}

        <div className="login-selection-footer">
          <span></span>
          Together for Smarter & Safer Roads
          <span></span>
        </div>

      </main>

    </div>
  );
}

export default LoginSelection;
