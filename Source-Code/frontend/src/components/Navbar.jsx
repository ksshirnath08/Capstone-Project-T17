import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Upload,
  ScanSearch,
  MapPin,
  History,
  LogOut,
  Menu,
  X,
  User
} from "lucide-react";

import BrandLogo from "./BrandLogo";
import "./Navbar.css";

const navItems = [
  {
    label: "Dashboard",
    to: "/inspector-dashboard",
    icon: LayoutDashboard
  },
  {
    label: "Upload Video",
    to: "/inspector/upload-video",
    icon: Upload
  },
  {
    label: "Detection Results",
    to: "/inspector/detection-results",
    icon: ScanSearch
  },
  {
    label: "Pothole Map",
    to: "/inspector/map",
    icon: MapPin
  },
  {
    label: "History",
    to: "/inspector/history",
    icon: History
  }
];

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    localStorage.removeItem("inspector");
    sessionStorage.clear();
    navigate("/inspector-login", { replace: true });
  };

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="insp-navbar">
      <div className="insp-navbar-inner">
        <Link to="/inspector-dashboard" className="insp-nav-brand">
          <BrandLogo
            size={36}
            textSize="sm"
            subtitle="INSPECTOR PORTAL"
            variant="light"
            className="pg-logo--inspector"
          />
        </Link>

        <nav
          className={`insp-nav-links ${menuOpen ? "open" : ""}`}
          aria-label="Inspector navigation"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.to;

            return (
              <Link
                key={item.to}
                to={item.to}
                className={`insp-nav-link ${isActive ? "active" : ""}`}
                aria-current={isActive ? "page" : undefined}
              >
                <Icon size={17} />
                <span>{item.label}</span>
              </Link>
            );
          })}

          <Link
            to="/inspector/profile"
            className={`insp-nav-link insp-nav-profile-mobile ${
              location.pathname === "/inspector/profile" ? "active" : ""
            }`}
          >
            <User size={17} />
            <span>Profile</span>
          </Link>

          <button type="button" className="insp-nav-logout-mobile" onClick={handleLogout}>
            <LogOut size={17} />
            <span>Logout</span>
          </button>
        </nav>

        <div className="insp-nav-right">
          <Link
            to="/inspector/profile"
            className={`insp-nav-profile ${
              location.pathname === "/inspector/profile" ? "active" : ""
            }`}
            title="View Inspector Profile"
          >
            <div className="insp-nav-avatar">I</div>
            <div className="insp-nav-profile-text">
              <strong>Inspector</strong>
              <span>Field Officer</span>
            </div>
          </Link>

          <button type="button" className="insp-nav-logout" onClick={handleLogout}>
            <LogOut size={17} />
            <span>Logout</span>
          </button>

          <button
            type="button"
            className="insp-nav-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
