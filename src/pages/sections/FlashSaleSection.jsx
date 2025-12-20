import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./FlashSaleSection.module.css";
import { ASSETS } from "../../lib/assets";

const categories = [
  { name: "Phones", icon: ASSETS.categories.cellphone },
  { name: "Computers", icon: ASSETS.categories.computer },
  { name: "SmartWatch", icon: ASSETS.categories.smartwatch },
  { name: "Camera", icon: ASSETS.categories.camera },
  { name: "HeadPhones", icon: ASSETS.categories.headphone },
  { name: "Gaming", icon: ASSETS.categories.gamepad },
];

export const FlashSaleSection = () => {
  const [activeIndex, setActiveIndex] = React.useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % categories.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + categories.length) % categories.length);
  };

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.label}>
            <div className={styles.labelLine}></div>
            <span>Categories</span>
          </div>
          <h2>Browse By Category</h2>
        </div>

        <div className={styles.arrows}>
          <button className={styles.arrowBtn} onClick={handlePrev} aria-label="Previous Category">
            <ChevronLeft size={24} />
          </button>
          <button className={styles.arrowBtn} onClick={handleNext} aria-label="Next Category">
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      <div className={styles.categories}>
        {categories.map((category, index) => (
          <button
            key={index}
            className={`${styles.categoryCard} ${
              index === activeIndex ? styles.active : ""
            }`}
            onClick={() => setActiveIndex(index)}
          >
            <img
              src={category.icon}
              alt={category.name}
              className={styles.categoryIcon}
            />
            <span className={styles.categoryName}>{category.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
};
