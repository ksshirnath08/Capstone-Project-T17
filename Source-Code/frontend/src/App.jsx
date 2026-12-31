import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Landing Page
import LandingPage from "./pages/landing/LandingPage";

// Authentication Pages
import LoginSelection from "./pages/auth/LoginSelection";
import AdminLogin from "./pages/auth/AdminLogin";
import InspectorLogin from "./pages/auth/InspectorLogin";
import InspectorSignup from "./pages/auth/InspectorSignup";
import AdminSignup from "./pages/auth/AdminSignup";

// Admin Dashboard
import AdminDashboard from "./pages/Admin/AdminDashboard";

// Admin Pages
import InspectionRecords from "./pages/Admin/InspectionRecords";
import ManageInspectors from "./pages/Admin/ManageInspectors";
import ManageUsers from "./pages/Admin/ManageUsers";
import Reports from "./pages/Admin/Reports";
import PotholeMap from "./pages/Admin/PotholeMap";
import AdminProfile from "./pages/Admin/AdminProfile";
import Settings from "./pages/Admin/Settings";

// Inspector Dashboard Pages
import InspectorDashboard from "./pages/inspector/InspectorDashboard";
import UploadVideo from "./pages/inspector/UploadVideo";
import DetectionResults from "./pages/inspector/DetectionResults";
import InspectorPotholeMap from "./pages/inspector/PotholeMap";
import InspectionHistory from "./pages/inspector/InspectionHistory";
import InspectorProfile from "./pages/inspector/InspectorProfile";
function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= LANDING PAGE ================= */}

        <Route
          path="/"
          element={<LandingPage />}
        />


        {/* ================= AUTHENTICATION ROUTES ================= */}

        <Route
          path="/login"
          element={<LoginSelection />}
        />

        <Route
          path="/admin-login"
          element={<AdminLogin />}
        />

        <Route
          path="/inspector-login"
          element={<InspectorLogin />}
        />

        <Route
          path="/inspector-signup"
          element={<InspectorSignup />}
        />

        <Route
          path="/admin-signup"
          element={<AdminSignup />}
        />


        {/* ================= ADMIN DASHBOARD ================= */}

        <Route
          path="/admin-dashboard"
          element={<AdminDashboard />}
        />

        <Route
          path="/admin/dashboard"
          element={<Navigate to="/admin-dashboard" replace />}
        />


        {/* ================= ADMIN MANAGEMENT PAGES ================= */}

        <Route
          path="/admin/inspection-records"
          element={<InspectionRecords />}
        />

        <Route
          path="/admin/manage-inspectors"
          element={<ManageInspectors />}
        />

        <Route
          path="/admin/manage-users"
          element={<ManageUsers />}
        />

        <Route
          path="/admin/reports"
          element={<Reports />}
        />
        <Route path="/admin/map" element={<PotholeMap />} />
        <Route path="/admin/profile" element={<AdminProfile />} />
        <Route path="/admin/settings" element={<Settings />} />


        {/* ================= INSPECTOR DASHBOARD ================= */}

        <Route
          path="/inspector-dashboard"
          element={<InspectorDashboard />}
        />

        <Route
          path="/inspector/dashboard"
          element={<Navigate to="/inspector-dashboard" replace />}
        />

        <Route
          path="/inspector/upload-video"
          element={<UploadVideo />}
        />

        <Route
          path="/inspector/detection-results"
          element={<DetectionResults />}
        />

        <Route
          path="/inspector/map"
          element={<InspectorPotholeMap />}
        />

        <Route
          path="/inspector/history"
          element={<InspectionHistory />}
        />

        <Route
          path="/inspector/profile"
          element={<InspectorProfile />}
        />


        {/* ================= FALLBACK ROUTE ================= */}

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />


      </Routes>
    </BrowserRouter>
  );
}

export default App;