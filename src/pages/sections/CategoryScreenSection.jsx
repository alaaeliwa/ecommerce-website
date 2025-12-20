import React from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import styles from "./CategoryScreenSection.module.css";
import { ASSETS } from "../../lib/assets";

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
    <section className={styles.section}>
      <div className={styles.container}>
        {/* Sidebar */}
        <aside className={styles.sidebar}>
          {categoryItems.map((item, i) => (
            <button key={i} className={styles.categoryItem}>
              {item.label}
              {item.hasDropdown && <ChevronRight size={20} />}
            </button>
          ))}
        </aside>

        {/* Banner */}
        <div className={styles.banner}>
          <div className={styles.bannerContent}>
            <div className={styles.brand}>
              <img src={ASSETS.appleLogo} alt="Apple logo" />
              <span>iPhone 14 Series</span>
            </div>

            <h2 className={styles.bannerTitle}>Up to 10% off Voucher</h2>

            <button className={styles.shopNow}>
              Shop Now
              <ArrowRight size={20} />
            </button>
          </div>

          <div className={styles.bannerImage}>
            <img src={ASSETS.ui.heroFrame} alt="iPhone 14 Series hero" />
          </div>

          <div className={styles.dots}>
            {carouselDots.map((dot, index) => (
              <div
                key={index}
                className={`${styles.dot} ${dot.active ? styles.activeDot : ""}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
