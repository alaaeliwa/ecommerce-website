import React from "react";
import { Eye, Heart, Star } from "lucide-react";
import styles from "./FeaturedProductsSection.module.css";
import { ASSETS } from "../../lib/assets";

const products = [
  {
    id: 1,
    name: "The north coat",
    price: "$260",
    originalPrice: "$360",
    image: ASSETS.products.coat,
    rating: 5,
    reviews: 65,
  },
  {
    id: 2,
    name: "Gucci duffle bag",
    price: "$960",
    originalPrice: "$1160",
    image: ASSETS.products.bag,
    rating: 4.5,
    reviews: 65,
  },
  {
    id: 3,
    name: "RGB liquid CPU Cooler",
    price: "$160",
    originalPrice: "$170",
    image: ASSETS.products.cooler,
    rating: 4.5,
    reviews: 65,
  },
  {
    id: 4,
    name: "Small BookSelf",
    price: "$360",
    originalPrice: null,
    image: ASSETS.products.bookshelf,
    rating: 5,
    reviews: 65,
  },
];

export const FeaturedProductsSection = () => {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <div className={styles.label}>
            <div className={styles.labelLine}></div>
            <span>This Month</span>
          </div>
          <h2>Best Selling Products</h2>
        </div>

        <button className={styles.viewAllBtn}>View All</button>
      </div>

      <div className={styles.productsGrid}>
        {products.map((product) => (
          <div key={product.id} className={styles.card}>
            <div className={styles.imageContainer}>
              <div className={styles.icons}>
                <button className={styles.iconBtn} aria-label="Wishlist">
                  <Heart size={20} />
                </button>
                <button className={styles.iconBtn} aria-label="Quick View">
                  <Eye size={20} />
                </button>
              </div>
              <img
                src={product.image}
                alt={product.name}
                className={styles.productImage}
              />
            </div>

            <div className={styles.info}>
              <h3>{product.name}</h3>
              <div className={styles.priceSection}>
                <span className={styles.currentPrice}>{product.price}</span>
                {product.originalPrice && (
                  <span className={styles.oldPrice}>{product.originalPrice}</span>
                )}
              </div>

              <div className={styles.rating}>
                 <div className={styles.stars}>
                  {[...Array(5)].map((_, i) => (
                     <Star
                     key={i}
                     size={16}
                     fill={i < Math.floor(product.rating) ? "#FFAD33" : "none"}
                     color={i < Math.floor(product.rating) ? "#FFAD33" : "#BFBFBF"}
                   />
                  ))}
                </div>
                <span className={styles.reviews}>({product.reviews})</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
