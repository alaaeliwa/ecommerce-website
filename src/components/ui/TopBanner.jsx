import React from "react";
import "./TopBanner.css";

export const TopBanner = () => {
  return (
    <header className="top-banner">
      <div className="top-banner-content">
        <div className="sale-text">
          <p>
            Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!
          </p>
          <button className="shop-now">Shop Now</button>
        </div>

        <div className="language">
          <span>English</span>
          <img src="/figmaAssets/dropdown.svg" alt="dropdown" />
        </div>
      </div>
    </header>
  );
};
