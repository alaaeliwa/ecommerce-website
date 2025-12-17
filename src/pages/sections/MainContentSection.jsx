import React from "react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import "./MainContentSection.css";

const countdownData = [
  { value: "23", label: "Hours" },
  { value: "05", label: "Days" },
  { value: "59", label: "Minutes" },
  { value: "35", label: "Seconds" },
];

export const MainContentSection = () => {
  return (
    <section className="main-section-container">
      <div className="background-blur" />

      <div className="main-container">
        <div className="main-grid">
          <div className="main-text">
            <Badge className="category-badge">Categories</Badge>

            <h2 className="main-title">Enhance Your Music Experience</h2>

            <div className="countdown">
              {countdownData.map((item, index) => (
                <div key={index} className="countdown-item">
                  <div className="countdown-value">{item.value}</div>
                  <div className="countdown-label">{item.label}</div>
                </div>
              ))}
            </div>

            <Button className="buy-now-btn">Buy Now!</Button>
          </div>

          <div className="main-image">
            <img
              src="/figmaAssets/jbl-boombox-2-hero-020-x1--1--1.png"
              alt="JBL Boombox"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
