import React from "react";
import { ArrowRightIcon } from "lucide-react";
import { Button } from "../../components/ui/button";
import "./CategoryScreenSection.css";

const carouselDots = [
  { active: false },
  { active: false },
  { active: true },
  { active: false },
  { active: false },
];

const categoryItems = [
  { label: "Woman's Fashion", hasDropdown: true },
  { label: "Men's Fashion", hasDropdown: true },
  { label: "Electronics", hasDropdown: false },
  { label: "Home & Lifestyle", hasDropdown: false },
  { label: "Medicine", hasDropdown: false },
  { label: "Sports & Outdoor", hasDropdown: false },
  { label: "Baby's & Toys", hasDropdown: false },
  { label: "Groceries & Pets", hasDropdown: false },
  { label: "Health & Beauty", hasDropdown: false },
];

export const CategoryScreenSection = () => {
  return (
    <section className="category-section">
      <div className="category-layout">
        {/* Sidebar */}
        <aside className="sidebar">
          {categoryItems.map((item, i) => (
            <button key={i} className="category-item">
              {item.label}
              {item.hasDropdown && (
                <img src="/figmaAssets/dropdown-1.svg" alt="Dropdown" />
              )}
            </button>
          ))}
        </aside>
        <div className="category-container">
          {/* Left Content */}
          <div className="category-info">
            <div className="brand">
              <img
                className="brand-logo"
                alt="Apple logo"
                src="/figmaAssets/1200px-apple-gray-logo-1.png"
              />
              <span className="brand-text">iPhone 14 Series</span>
            </div>

            <h2 className="category-title">Up to 10% off Voucher</h2>

            <Button variant="link" className="shop-now-btn">
              <div className="shop-now-text">
                <span>Shop Now</span>
                <img
                  className="underline-img"
                  alt="Underline"
                  src="/figmaAssets/line-1.svg"
                />
              </div>
              <ArrowRightIcon size={20} />
            </Button>
          </div>

          {/* Right Image */}
          <div className="category-image">
            <img
              src="/figmaAssets/hero-endframe--cvklg0xk3w6e-large-2.png"
              alt="iPhone 14 Series hero"
            />
          </div>
          {/* Dots */}
          <div className="carousel-dots">
            {carouselDots.map((dot, index) => (
              <div
                key={index}
                className={`dot ${dot.active ? "active" : ""}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
