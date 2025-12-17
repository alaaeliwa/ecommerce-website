import React from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Button } from "../../components/ui/button";
import "./FlashSaleSection.css";

const categories = [
  {
    name: "Phones",
    icon: "/figmaAssets/category-cellphone.svg",
  },
  {
    name: "Computers",
    icon: "/figmaAssets/category-computer.svg",
  },
  {
    name: "SmartWatch",
    icon: "/figmaAssets/category-smartwatch.svg",
  },
  {
    name: "Camera",
    icon: "/figmaAssets/category-camera.svg",
  },
  {
    name: "HeadPhones",
    icon: "/figmaAssets/category-headphone.svg",
  },
  {
    name: "Gaming",
    icon: "/figmaAssets/category-gamepad.svg",
  },
];

export const FlashSaleSection = () => {
  const [activeIndex, setActiveIndex] = React.useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % categories.length);
  };
  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + categories.length) % categories.length
    );
  };

  return (
    <section className="flashsale-section">
      <div className="flashsale-header">
        <div className="header-left">
          <div className="section-label">
            <div className="label-line"></div>
            <p>Categories</p>
          </div>
          <h2>Browse By Category</h2>
        </div>

        <div className="arrows">
          <Button className="arrow-btn" onClick={handlePrev}>
            <ChevronLeftIcon />
          </Button>
          <Button className="arrow-btn" onClick={handleNext}>
            <ChevronRightIcon />
          </Button>
        </div>
      </div>

      <div className="categories">
        {categories.map((category, index) => (
          <button
            key={index}
            className={`category-card ${index === activeIndex ? "active" : ""}`}
          >
            <img
              src={category.icon}
              alt={category.name}
              className="category-icon"
            />
            <span className="category-name">{category.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
};
