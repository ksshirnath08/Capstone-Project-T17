import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Upload,
  Video,
  MapPin,
  FileText,
  X,
  Info,
  CheckCircle,
  ScanSearch
} from "lucide-react";

import Navbar from "../../components/Navbar";
import Loader from "../../components/Loader";
import "./UploadVideo.css";

function UploadVideo() {
  const navigate = useNavigate();
  const videoInputRef = useRef(null);
  const gpsInputRef = useRef(null);

  const [videoFile, setVideoFile] = useState(null);
  const [videoPreviewUrl, setVideoPreviewUrl] = useState("");
  const [gpsFile, setGpsFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const [formData, setFormData] = useState({
    roadName: "",
    area: "",
    gpsMode: "track",
    coordinates: "",
    notes: ""
  });

  const [error, setError] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    return () => {
      if (videoPreviewUrl) {
        URL.revokeObjectURL(videoPreviewUrl);
      }
    };
  }, [videoPreviewUrl]);

  const handleVideoSelect = (file) => {
    if (!file) return;

    if (!file.type.startsWith("video/")) {
      setError("Please select a valid video file (MP4, MOV, AVI, or WebM).");
      return;
    }

    if (videoPreviewUrl) {
      URL.revokeObjectURL(videoPreviewUrl);
    }

    setError("");
    setVideoFile(file);
    setVideoPreviewUrl(URL.createObjectURL(file));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    handleVideoSelect(file);
  };

  const handleRemoveVideo = () => {
    if (videoPreviewUrl) {
      URL.revokeObjectURL(videoPreviewUrl);
    }
    setVideoFile(null);
    setVideoPreviewUrl("");
    if (videoInputRef.current) {
      videoInputRef.current.value = "";
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!videoFile) {
      setError("Please upload a road inspection video before submitting.");
      return;
    }

    if (!formData.roadName.trim() || !formData.area.trim()) {
      setError("Please enter both the road name and area / city.");
      return;
    }

    if (formData.gpsMode === "manual" && !formData.coordinates.trim()) {
      setError("Please enter approximate GPS coordinates for manual mode.");
      return;
    }

    setError("");
    setIsProcessing(true);
    setProgress(15);

    const inspectionId = `INS-${Math.floor(300 + Math.random() * 600)}`;
    const submittedDate = new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 25;
      });
    }, 350);

    setTimeout(() => {
      clearInterval(interval);
      navigate("/inspector/detection-results", {
        state: {
          inspection: {
            id: inspectionId,
            location: `${formData.roadName.trim()}, ${formData.area.trim()}`,
            date: submittedDate,
            videoName: videoFile.name,
            gpsMode: formData.gpsMode,
            gpsFileName: gpsFile ? gpsFile.name : null,
            coordinates: formData.coordinates.trim() || null,
            notes: formData.notes.trim() || null
          },
          fromUpload: true
        }
      });
    }, 1800);
  };

  return (
    <div className="insp-upload-page">
      <Navbar />

      <main className="insp-upload-container">
        <div className="insp-upload-heading">
          <div>
            <h1>Upload Road Inspection Video</h1>
            <p>
              Submit smartphone-recorded road footage along with GPS data to run
              defect detection.
            </p>
          </div>
          <span className="insp-demo-pill">
            <Info size={14} />
            Demo Preview Mode
          </span>
        </div>

        {isProcessing ? (
          <div className="insp-upload-processing">
            <Loader
              message="Preparing Inspection Results..."
              subtext="Extracting preview frames and mapping road metadata. Connect the FastAPI + YOLO backend for live AI detection."
              progress={progress}
            />
          </div>
        ) : (
          <form className="insp-upload-grid" onSubmit={handleSubmit}>
            {/* LEFT: VIDEO DROPZONE */}
            <section className="insp-upload-card">
              <h2>
                <Video size={20} />
                Road Video File
              </h2>

              {!videoFile ? (
                <div
                  className={`insp-dropzone ${dragActive ? "active" : ""}`}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragActive(true);
                  }}
                  onDragLeave={() => setDragActive(false)}
                  onDrop={handleDrop}
                  onClick={() => videoInputRef.current?.click()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      videoInputRef.current?.click();
                    }
                  }}
                >
                  <div className="insp-dropzone-icon">
                    <Upload size={32} />
                  </div>
                  <h3>Drag &amp; drop road video here</h3>
                  <p>or click to browse from your device</p>
                  <span>Supported formats: MP4, MOV, AVI, WebM</span>
                  <input
                    ref={videoInputRef}
                    type="file"
                    accept="video/*"
                    hidden
                    onChange={(e) => handleVideoSelect(e.target.files?.[0])}
                  />
                </div>
              ) : (
                <div className="insp-video-preview">
                  <video src={videoPreviewUrl} controls />
                  <div className="insp-video-meta">
                    <div>
                      <CheckCircle size={18} />
                      <div>
                        <strong>{videoFile.name}</strong>
                        <span>{formatFileSize(videoFile.size)}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="insp-remove-btn"
                      onClick={handleRemoveVideo}
                      aria-label="Remove selected video"
                    >
                      <X size={18} />
                    </button>
                  </div>
                </div>
              )}

              <div className="insp-tip-box">
                <Info size={16} />
                <p>
                  For best YOLO detection results, keep the smartphone steady
                  with clear daylight visibility of the road surface.
                </p>
              </div>
            </section>

            {/* RIGHT: LOCATION & GPS DETAILS */}
            <section className="insp-upload-card">
              <h2>
                <MapPin size={20} />
                Location &amp; GPS Details
              </h2>

              <div className="insp-field">
                <label htmlFor="roadName">Road Name / Stretch *</label>
                <input
                  id="roadName"
                  name="roadName"
                  type="text"
                  placeholder="e.g. Kothrud Main Road"
                  value={formData.roadName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="insp-field">
                <label htmlFor="area">Area / City *</label>
                <input
                  id="area"
                  name="area"
                  type="text"
                  placeholder="e.g. Pune, Maharashtra"
                  value={formData.area}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="insp-field">
                <label>GPS Data Source</label>
                <div className="insp-radio-group">
                  <button
                    type="button"
                    className={
                      formData.gpsMode === "track"
                        ? "insp-mode-btn active"
                        : "insp-mode-btn"
                    }
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, gpsMode: "track" }))
                    }
                  >
                    GPS Track File
                  </button>
                  <button
                    type="button"
                    className={
                      formData.gpsMode === "ocr"
                        ? "insp-mode-btn active"
                        : "insp-mode-btn"
                    }
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, gpsMode: "ocr" }))
                    }
                  >
                    Video OCR Overlay
                  </button>
                  <button
                    type="button"
                    className={
                      formData.gpsMode === "manual"
                        ? "insp-mode-btn active"
                        : "insp-mode-btn"
                    }
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, gpsMode: "manual" }))
                    }
                  >
                    Manual Entry
                  </button>
                </div>
              </div>

              {formData.gpsMode === "track" && (
                <div className="insp-field">
                  <label>Upload GPS Track (Optional)</label>
                  <div className="insp-gps-file-row">
                    <button
                      type="button"
                      className="insp-file-btn"
                      onClick={() => gpsInputRef.current?.click()}
                    >
                      <FileText size={16} />
                      {gpsFile ? gpsFile.name : "Choose .gpx, .csv, or .json"}
                    </button>
                    {gpsFile && (
                      <button
                        type="button"
                        className="insp-remove-btn"
                        onClick={() => {
                          setGpsFile(null);
                          if (gpsInputRef.current) gpsInputRef.current.value = "";
                        }}
                        aria-label="Remove GPS file"
                      >
                        <X size={16} />
                      </button>
                    )}
                    <input
                      ref={gpsInputRef}
                      type="file"
                      accept=".gpx,.csv,.json"
                      hidden
                      onChange={(e) => setGpsFile(e.target.files?.[0] || null)}
                    />
                  </div>
                </div>
              )}

              {formData.gpsMode === "ocr" && (
                <div className="insp-info-note">
                  <Info size={16} />
                  <span>
                    When connected to the backend, EasyOCR will extract visible
                    timestamps and GPS overlays directly from video frames.
                  </span>
                </div>
              )}

              {formData.gpsMode === "manual" && (
                <div className="insp-field">
                  <label htmlFor="coordinates">Coordinates (Lat, Lng) *</label>
                  <input
                    id="coordinates"
                    name="coordinates"
                    type="text"
                    placeholder="e.g. 18.5074, 73.8077"
                    value={formData.coordinates}
                    onChange={handleChange}
                  />
                </div>
              )}

              <div className="insp-field">
                <label htmlFor="notes">Inspection Notes (Optional)</label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={3}
                  placeholder="Weather, traffic, camera angle or road observations..."
                  value={formData.notes}
                  onChange={handleChange}
                />
              </div>

              {error && <div className="insp-upload-error">{error}</div>}

              <button type="submit" className="insp-submit-btn">
                <ScanSearch size={19} />
                Analyze &amp; View Results
              </button>
            </section>
          </form>
        )}
      </main>

      <footer className="insp-footer">
        <p>
          © 2027 <strong>PotholeGuard AI</strong> | AI-Based Road Inspection &amp; Pothole Mapping System | All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}

export default UploadVideo;
