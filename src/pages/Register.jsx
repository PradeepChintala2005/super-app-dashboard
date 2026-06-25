import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";
import "../styles/Register.css";

const Register = () => {
  const setUser = useStore((state) => state.setUser);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    mobile: "",
    agreeToTerms: false,
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const tempErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^\d{10}$/;

    if (!formData.name.trim()) {
      tempErrors.name = "Field is required";
    } else if (!/^[a-zA-Z\s]+$/.test(formData.name)) {
      tempErrors.name = "Name must only contain letters and spaces";
    }

    if (!formData.username.trim()) {
      tempErrors.username = "Field is required";
    } else if (/\s/.test(formData.username)) {
      tempErrors.username = "Username cannot contain spaces";
    } else if (!/^[a-zA-Z0-9]+$/.test(formData.username)) {
      tempErrors.username = "Username must be alphanumeric";
    }

    if (!formData.email.trim()) {
      tempErrors.email = "Field is required";
    } else if (!emailPattern.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address";
    }

    if (!formData.mobile.trim()) {
      tempErrors.mobile = "Field is required";
    } else if (!phonePattern.test(formData.mobile)) {
      tempErrors.mobile = "Phone must be exactly 10 digits";
    }

    if (!formData.agreeToTerms) {
      tempErrors.agreeToTerms = "Check this box to proceed";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleFormSubmission = (event) => {
    event.preventDefault();
    if (validateForm()) {
      // Exclude agreeToTerms from Zustand store
      const { agreeToTerms, ...userData } = formData;
      setUser(userData);
      navigate("/categories");
    }
  };

  return (
    <div className="register-container">
      {/* Left Art Pane */}
      <div className="register-art-pane">
        <div className="register-art-text">
          <h1>Discover new things on Super app</h1>
        </div>
      </div>

      {/* Right Form Pane */}
      <div className="register-form-pane">
        <div className="register-form-wrapper">
          <h1 className="register-logo">Super app</h1>
          <p className="register-subtitle">Create your new account</p>

          <form onSubmit={handleFormSubmission} className="register-form" noValidate>
            <div className="input-group">
              <input
                type="text"
                placeholder="Name"
                value={formData.name}
                className={`register-input ${errors.name ? "error-border" : ""}`}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              {errors.name && <span className="error-text">{errors.name}</span>}
            </div>

            <div className="input-group">
              <input
                type="text"
                placeholder="Username"
                value={formData.username}
                className={`register-input ${errors.username ? "error-border" : ""}`}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              />
              {errors.username && <span className="error-text">{errors.username}</span>}
            </div>

            <div className="input-group">
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                className={`register-input ${errors.email ? "error-border" : ""}`}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="input-group">
              <input
                type="tel"
                placeholder="Mobile"
                value={formData.mobile}
                className={`register-input ${errors.mobile ? "error-border" : ""}`}
                onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
              />
              {errors.mobile && <span className="error-text">{errors.mobile}</span>}
            </div>

            <div className="checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={formData.agreeToTerms}
                  onChange={(e) => setFormData({ ...formData, agreeToTerms: e.target.checked })}
                />
                <span>Share my registration data with Superapp</span>
              </label>
              {errors.agreeToTerms && <span className="error-text">{errors.agreeToTerms}</span>}
            </div>

            <button type="submit" className="register-btn">
              Sign Up
            </button>
          </form>

          <p className="register-footer">
            By clicking on Sign up, you agree to Superapp <a href="#">Terms and Conditions of Use</a>
          </p>
          <p className="register-footer" style={{ marginTop: "10px" }}>
            To learn more about how Superapp collects, uses, shares and protects your personal data please head to Superapp <a href="#">Privacy Policy</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
