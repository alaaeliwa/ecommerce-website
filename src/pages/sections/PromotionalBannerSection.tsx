import React from "react";
import "./PromotionalBannerSection.css";

const features = [
  {
    icon: "/figmaAssets/icon-delivery.svg",
    title: "FREE AND FAST DELIVERY",
    description: "Free delivery for all orders over $140",
  },
  {
    icon: "/figmaAssets/icon-customer-service.svg",
    title: "24/7 CUSTOMER SERVICE",
    description: "Friendly 24/7 customer support",
  },
  {
    icon: "/figmaAssets/icon-secure.svg",
    title: "MONEY BACK GUARANTEE",
    description: "We return money within 30 days",
  },
];

export const PromotionalBannerSection = () => {
  return (
    <section className="promo-section">
      <div className="promo-container">
        {features.map((feature, index) => (
          <div className="promo-item" key={index}>
            <div className="promo-icon">
              <div className="icon-bg">
                <div className="inner-circle"></div>
              </div>
              <img src={feature.icon} alt={feature.title} />
            </div>

            <div className="promo-text">
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
