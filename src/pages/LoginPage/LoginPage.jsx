import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Navbar } from "../../components/ui/Navbar";
import { TopBanner } from "../../components/ui/TopBanner";
import { FooterSection } from "../../components/ui/FooterSection";
import "./LoginPage.css";

export default function LoginPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mock authentication
    const user = {
      name: "Test User",
      email: formData.email,
    };
    
    // Mock authentication - Save to LocalStorage
    localStorage.setItem("user", JSON.stringify(user));
    
    // Notify Navbar to update (Custom Event)
    window.dispatchEvent(new Event("auth-change"));
    
    // Redirect Home
    navigate("/");
  };

  return (
    <div className="login-page">
      <TopBanner />
      <Navbar />

      <div className="login-content">
        <div className="login-image">
          <img src="/figmaAssets/image.png" alt="Shopping" />
        </div>

        <div className="login-form-container">
          <div className="login-box">
            <h1>Log in to Exclusive</h1>
            <p>Enter your details below</p>

            <form onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Email or Phone Number"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="login-input"
              />

              <input
                type="password"
                placeholder="Password"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                className="login-input"
              />

              <div className="login-actions">
                <button type="submit" className="login-button">
                  Log In
                </button>
                <Link to="#" className="forgot-link">
                  Forget Password?
                </Link>
              </div>
            </form>

            <p className="login-toggle">
              Don't have an account?{" "}
              <Link to="/register" style={{ textDecoration: "underline", marginLeft: "8px", color: "inherit" }}>
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>


      <FooterSection />
    </div>
  );
}
