
import React from "react";
import { Link } from "react-router-dom";

import {
  MapPin,
  Mail,
  ArrowRight,
  Facebook,
  Instagram,
  Linkedin,
  Globe,
  ShieldCheck
} from "lucide-react";

import BrandLogo from "./BrandLogo";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer-section">

      <div className="footer-container">

        {/* BRAND SECTION */}

        <div className="footer-brand">

          <div className="footer-logo">
            <BrandLogo size={42} textSize="lg" variant="light" />
          </div>

          <p>
            AI-Based Road Inspection & Pothole Mapping System.
            Using Artificial Intelligence, Computer Vision and
            GPS technology to identify and map road defects
            for safer roads.
          </p>

          {/* SOCIAL MEDIA */}

          <div className="footer-socials">

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <Facebook size={19} />
            </a>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <Instagram size={19} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={19} />
            </a>

            <a
              href="https://www.google.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Website"
            >
              <Globe size={19} />
            </a>

          </div>

        </div>

        {/* QUICK LINKS */}

        <div className="footer-links">

          <h3>Quick Links</h3>

          <Link to="/">Home</Link>

          <Link to="/#about">About Project</Link>

          <Link to="/login">Login</Link>

          <Link to="/inspector-signup">Register</Link>

        </div>

        {/* TECHNOLOGY */}

        <div className="footer-links">

          <h3>Our Technology</h3>

          <span>Artificial Intelligence</span>

          <span>YOLO Object Detection</span>

          <span>Computer Vision</span>

          <span>GPS Mapping</span>

          <span>React Web Application</span>

        </div>

        {/* CONTACT INFORMATION */}

        <div className="footer-contact">

          <h3>Contact Information</h3>

          <div className="footer-contact-item">
            <Mail size={19} />
            <span>Project Team</span>
          </div>

          <div className="footer-contact-item">
            <MapPin size={19} />
            <span>India</span>
          </div>

          <div className="footer-contact-item">
            <ShieldCheck size={19} />
            <span>Smart Road Safety</span>
          </div>

          <Link
            to="/login"
            className="footer-explore"
          >
            Explore Project
            <ArrowRight size={17} />
          </Link>

        </div>

      </div>

      {/* FOOTER BOTTOM */}

      <div className="footer-bottom">

        <p>
          © 2027 PotholeGuard AI.
          All Rights Reserved.
        </p>

        <p>
          AI-Based Road Inspection & Pothole Mapping System
        </p>

      </div>

    </footer>
  );
}

export default Footer;