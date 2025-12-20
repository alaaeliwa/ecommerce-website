import React from "react";
import { Navbar } from "../../components/ui/Navbar";
import { TopBanner } from "../../components/ui/TopBanner";
import { FooterSection } from "../../components/ui/FooterSection";
import { useCart } from "../../context/CartContext";
import "./ProfilePage.css";

export default function ProfilePage() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const { clearCart } = useCart();

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    clearCart();
    
    window.dispatchEvent(new Event("auth-change"));
    window.location.href = "/login";
  };

  return (
    <div className="profile-page">
      <TopBanner />
      <Navbar />
      
      <div className="profile-container">
        <div className="profile-header">
          <h1>My Profile</h1>
          <p>Welcome, {user.name || "User"}!</p>
        </div>
        
        <div className="profile-content">
          <div className="profile-card">
            <h2>Account Details</h2>
            <div className="detail-row">
              <span className="label">Name:</span>
              <span className="value">{user.name || "Not provided"}</span>
            </div>
            <div className="detail-row">
              <span className="label">Email:</span>
              <span className="value">{user.email || "Not provided"}</span>
            </div>
            
            <button onClick={handleLogout} className="logout-btn">
              Log Out
            </button>
          </div>
        </div>
      </div>

      <FooterSection />
    </div>
  );
}
