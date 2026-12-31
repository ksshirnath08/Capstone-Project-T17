
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle,
  ArrowRight,
  X,
  Users
} from "lucide-react";

import "./About.css";

import roadImage from "../../assets/road1.webp";

function About() {
  const [showDetails, setShowDetails] = useState(false);

  const points = [
    "Real-Time Detection",
    "Accurate Mapping",
    "Data-Driven Insights",
    "Safer & Smarter Roads"
  ];

  const modules = [
    "Video Collection & Upload Module",
    "OpenCV Frame Extraction Module",
    "YOLO Defect Detection Module",
    "ByteTrack Object Tracking Module",
    "GPS Track / EasyOCR Extraction Module",
    "Timestamp Location Matching Module",
    "MongoDB Inspection Storage Module",
    "Interactive Leaflet Map Dashboard"
  ];

  const repairStatuses = [
    "Pending",
    "Assigned",
    "In Progress",
    "Repaired",
    "Verification Required",
    "Closed"
  ];

  const teamMembers = [
    { name: "Khushi S. Shirnath", role: "Team Leader" },
    { name: "Vaishnavi S. Lahudkar", role: "Team Member" },
    { name: "Jidnyasa A. Kharche", role: "Team Member" },
    { name: "Pavan P. Mengade", role: "Team Member" }
  ];

  useEffect(() => {
    if (!showDetails) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setShowDetails(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showDetails]);

  return (
    <section className="about-section" id="about">

      <div className="about-container">

        {/* LEFT IMAGE */}

        <div className="about-image-box">

          <img
            src={roadImage}
            alt="AI Based Road Pothole Detection"
            className="about-image"
          />

          <div className="about-image-label">
            Pothole Detection
          </div>

        </div>

        {/* RIGHT CONTENT */}

        <div className="about-content">

          <h2>About Our Project</h2>

          <p className="about-description">
            PotholeGuard AI is an innovative solution that
            leverages Artificial Intelligence to automatically
            detect road defects like potholes and cracks,
            map them on a digital map, and help authorities
            take quick action for safer roads.
          </p>

          <div className="about-points">

            {points.map((point) => (
              <div className="about-point" key={point}>

                <CheckCircle size={19} />

                <span>{point}</span>

              </div>
            ))}

          </div>

          <button
            type="button"
            className="about-button"
            onClick={() => setShowDetails(true)}
          >
            Learn More
            <ArrowRight size={18} />
          </button>

        </div>

        {/* RIGHT SIDE MESSAGE */}

        <div className="about-message">

          <h2>
            Together for
            <br />
            Better Roads
          </h2>

          <div className="about-message-line"></div>

          <p>
            Smart Technology
            <br />
            Safer Journeys
          </p>

        </div>

      </div>

      {/* PROJECT DETAILS MODAL */}

      {showDetails && (
        <div
          className="about-modal-overlay"
          onClick={() => setShowDetails(false)}
        >
          <div
            className="about-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="about-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="about-modal-header">
              <div>
                <h3 id="about-modal-title">
                  PotholeGuard <span>AI</span>
                </h3>
                <p>AI-Based Road Inspection &amp; Pothole Mapping System</p>
              </div>
              <button
                type="button"
                className="about-modal-close"
                onClick={() => setShowDetails(false)}
                aria-label="Close project details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="about-modal-body">
              <div className="about-modal-block">
                <h4>System Modules</h4>
                <ul className="about-modal-list">
                  {modules.map((item) => (
                    <li key={item}>
                      <CheckCircle size={15} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="about-modal-block">
                <h4>Repair Status Tracking</h4>
                <div className="about-status-chips">
                  {repairStatuses.map((status) => (
                    <span className="about-status-chip" key={status}>
                      {status}
                    </span>
                  ))}
                </div>
                <p className="about-modal-note">
                  Authorized officials review detections and update repair
                  statuses directly on the dashboard.
                </p>
              </div>

              <div className="about-modal-block">
                <h4>
                  <Users size={16} />
                  <span>Project Team — Government Polytechnic Khamgaon</span>
                </h4>
                <p className="about-modal-dept">
                  Department of Computer Engineering
                </p>
                <div className="about-team-grid">
                  {teamMembers.map((member) => (
                    <div className="about-team-card" key={member.name}>
                      <strong>{member.name}</strong>
                      <span>{member.role}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="about-modal-footer">
              <button
                type="button"
                className="about-modal-secondary"
                onClick={() => setShowDetails(false)}
              >
                Close
              </button>
              <Link
                to="/login"
                className="about-button"
                onClick={() => setShowDetails(false)}
              >
                Get Started
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}

export default About;
