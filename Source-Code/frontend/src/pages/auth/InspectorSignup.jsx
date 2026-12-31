import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  HardHat,
  User,
  Mail,
  Phone,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowLeft,
  ShieldCheck,
  UserPlus,
} from "lucide-react";

import BrandLogo from "../../components/BrandLogo";
import "./InspectorSignup.css";

const InspectorSignup = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "phone" ? value.replace(/\D/g, "") : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      alert("Please fill all the fields.");
      return;
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (formData.password.length < 6) {
      alert("Password must contain at least 6 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Password and Confirm Password do not match!");
      return;
    }

    alert(
      "Signup form submitted! Backend registration is not connected yet."
    );
    navigate("/inspector-login");

    // Backend registration will be connected later.
  };

  return (
    <div className="signup-page">

      <div className="signup-background"></div>
      <div className="signup-overlay"></div>

      <Link to="/login" className="signup-home-link">
        <ArrowLeft size={18} />
        Back to Login
      </Link>

      <div className="signup-container">

        <div className="signup-card">

          <div className="signup-logo">
            <BrandLogo size={40} textSize="lg" variant="dark" />
          </div>

          <div className="signup-heading">
            <div className="signup-heading-icon">
              <UserPlus size={25} />
            </div>

            <h1>Create Inspector Account</h1>

            <p>
              Register yourself to access the road inspection system.
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="signup-input-group">
              <label>Full Name</label>

              <div className="signup-input-wrapper">
                <User size={19} />

                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="signup-input-group">
              <label>Email Address</label>

              <div className="signup-input-wrapper">
                <Mail size={19} />

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="signup-input-group">
              <label>Mobile Number</label>

              <div className="signup-input-wrapper">
                <Phone size={19} />

                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter 10-digit mobile number"
                  value={formData.phone}
                  onChange={handleChange}
                  inputMode="numeric"
                  maxLength={10}
                  required
                />
              </div>
            </div>

            <div className="signup-input-group">
              <label>Password</label>

              <div className="signup-input-wrapper">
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
                  className="signup-eye-button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <div className="signup-input-group">
              <label>Confirm Password</label>

              <div className="signup-input-wrapper">
                <LockKeyhole size={19} />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  className="signup-eye-button"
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

            <button type="submit" className="signup-submit-button">
              Create Account
              <UserPlus size={19} />
            </button>

          </form>

          <div className="signup-login-link">
            Already have an account?
            <Link to="/inspector-login"> Sign In</Link>
          </div>

          <div className="signup-security">
            <ShieldCheck size={17} />
            Secure Inspector Registration
          </div>

        </div>

        <p className="signup-footer">
          © 2027 PotholeGuard AI. All Rights Reserved.
        </p>

      </div>
    </div>
  );
};

export default InspectorSignup;
