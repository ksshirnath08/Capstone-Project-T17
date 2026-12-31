import React from "react";
import "./Loader.css";

function Loader({ message = "Processing...", subtext = "", progress = null }) {
  return (
    <div className="insp-loader-card" role="status" aria-live="polite">
      <div className="insp-loader-spinner" />
      <h3>{message}</h3>
      {subtext && <p>{subtext}</p>}
      {typeof progress === "number" && (
        <div className="insp-loader-progress-wrap">
          <div className="insp-loader-progress-track">
            <div
              className="insp-loader-progress-fill"
              style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
            />
          </div>
          <span>{Math.round(progress)}%</span>
        </div>
      )}
    </div>
  );
}

export default Loader;
