import React from "react";
import styles from "./NewArrivalsSection.module.css";
import { ASSETS } from "../../lib/assets";

const featuredProducts = [
  {
    id: 1,
    title: "PlayStation 5",
    description: "Black and White version of the PS5 coming out on sale.",
    image: ASSETS.products.ps5,
  },
  {
    id: 2,
    title: "Women's Collections",
    description: "Featured woman collections that give you another vibe.",
    image: ASSETS.products.womanHat,
  },
];

const smallProducts = [
  {
    id: 3,
    title: "Speakers",
    description: "Amazon wireless speakers",
    image: ASSETS.products.speakers,
    bgColor: "#000",
  },
  {
    id: 4,
    title: "Perfume",
    description: "GUCCI INTENSE OUD EDP",
    image: ASSETS.products.perfume,
    bgColor: "#000",
  },
];

export const NewArrivalsSection = () => {
  return (
    <section className={styles.section}>
      {/* Section Header */}
      <div className={styles.header}>
        <div className={styles.label}>
          <div className={styles.labelLine}></div>
          <span>Featured</span>
        </div>
        <h2>New Arrival</h2>
      </div>

      {/* Product Layout */}
      <div className={styles.grid}>
        {/* Left large product */}
        <div className={styles.largeCard}>
          <img
            src={featuredProducts[0].image}
            alt="PlayStation 5"
            className={styles.largeImage}
          />
          <div className={styles.content}>
            <h3>{featuredProducts[0].title}</h3>
            <p>{featuredProducts[0].description}</p>
            <button className={styles.shopNow}>Shop Now</button>
          </div>
        </div>

        {/* Right column */}
        <div className={styles.rightColumn}>
          {/* Top medium product */}
          <div className={styles.mediumCard}>
            <img
              src={featuredProducts[1].image}
              alt="Women's Collections"
              className={styles.mediumImage}
            />
            <div className={styles.content}>
              <h3>{featuredProducts[1].title}</h3>
              <p>{featuredProducts[1].description}</p>
              <button className={styles.shopNow}>Shop Now</button>
            </div>
          </div>

          {/* Bottom small products */}
          <div className={styles.smallGrid}>
            {smallProducts.map((product) => (
              <div
                key={product.id}
                className={styles.smallCard}
                style={{ backgroundColor: product.bgColor }}
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className={styles.smallImage}
                />
                <div className={styles.content}>
                  <h3>{product.title}</h3>
                  <p>{product.description}</p>
                  <button className={styles.shopNow}>Shop Now</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
