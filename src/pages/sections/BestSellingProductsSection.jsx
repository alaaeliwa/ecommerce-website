import React, { useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Heart,
  Star
} from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import styles from "./BestSellingProductsSection.module.css";
import { ASSETS } from "../../lib/assets";

const countdownData = [
  { label: "Days", value: "03" },
  { label: "Hours", value: "23" },
  { label: "Minutes", value: "19" },
  { label: "Seconds", value: "56" },
];

const productsData = [
  {
    id: 1,
    name: "HAVIT HV-G92 Gamepad",
    image: ASSETS.products.gamepad,
    discount: "-40%",
    currentPrice: "$120",
    originalPrice: "$160",
    rating: 5,
    reviews: 88,
  },
  {
    id: 2,
    name: "AK-900 Wired Keyboard",
    image: ASSETS.products.keyboard,
    discount: "-35%",
    currentPrice: "$960",
    originalPrice: "$1160",
    rating: 5,
    reviews: 75,
  },
  {
    id: 3,
    name: "IPS LCD Gaming Monitor",
    image: ASSETS.products.monitor,
    discount: "-30%",
    currentPrice: "$370",
    originalPrice: "$400",
    rating: 5,
    reviews: 99,
  },
  {
    id: 4,
    name: "S-Series Comfort Chair",
    image: ASSETS.products.chair,
    discount: "-25%",
    currentPrice: "$375",
    originalPrice: "$400",
    rating: 4.5,
    reviews: 99,
  },
  {
    id: 5,
    name: "S-Series Comfort Chair",
    image: ASSETS.products.chair,
    discount: "-25%",
    currentPrice: "$375",
    originalPrice: "$400",
    rating: 4.5,
    reviews: 99,
  },
];

export const BestSellingProductsSection = () => {
  const scrollRef = useRef(null);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    const { scrollLeft, clientWidth } = scrollRef.current;
    const scrollAmount = direction === "left" ? -clientWidth : clientWidth;
    scrollRef.current.scrollTo({
      left: scrollLeft + scrollAmount,
      behavior: "smooth",
    });
  };

  const handleAddToCart = (product) => {
    const numericPrice = parseFloat(product.currentPrice.replace("$", ""));
    addToCart({
      id: product.id,
      title: product.name,
      price: numericPrice,
      image: product.image,
    });
    navigate("/cart");
  };

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <div className={styles.label}>
            <div className={styles.labelLine}></div>
            <span>Today's</span>
          </div>
          <h2>Flash Sales</h2>
        </div>

        <div className={styles.countdown}>
          {countdownData.map((item, index) => (
            <React.Fragment key={item.label}>
              <div className={styles.timeUnit}>
                <span className={styles.timeLabel}>{item.label}</span>
                <span className={styles.timeValue}>{item.value}</span>
              </div>
              {index < countdownData.length - 1 && (
                <span className={styles.separator}>:</span>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className={styles.arrows}>
          <button className={styles.arrowBtn} onClick={() => scroll("left")} aria-label="Scroll Left">
            <ChevronLeft size={24} />
          </button>
          <button className={styles.arrowBtn} onClick={() => scroll("right")} aria-label="Scroll Right">
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      <div className={styles.productList} ref={scrollRef}>
        {productsData.map((product) => (
          <div key={product.id} className={styles.card}>
            <div className={styles.imageContainer}>
              <span className={styles.badge}>{product.discount}</span>

              <div className={styles.actions}>
                <button className={styles.actionBtn} aria-label="Add to Wishlist">
                  <Heart size={20} />
                </button>
                <button className={styles.actionBtn} aria-label="Quick View">
                  <Eye size={20} />
                </button>
              </div>

              <img
                src={product.image}
                alt={product.name}
                className={styles.productImage}
              />

              <button
                className={styles.addToCart}
                onClick={() => handleAddToCart(product)}
              >
                Add To Cart
              </button>
            </div>

            <div className={styles.info}>
              <h3 className={styles.productName}>{product.name}</h3>
              <div className={styles.price}>
                <span className={styles.currentPrice}>{product.currentPrice}</span>
                <span className={styles.oldPrice}>{product.originalPrice}</span>
              </div>

              <div className={styles.rating}>
                <div className={styles.stars}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      fill={i < Math.floor(product.rating) ? "#FFAD33" : "none"}
                      color={i < Math.floor(product.rating) ? "#FFAD33" : "#BFBFBF"}
                    />
                  ))}
                </div>
                <span className={styles.reviewCount}>({product.reviews})</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.viewAll}>
        <button className={styles.viewAllBtn}>View All Products</button>
      </div>
    </section>
  );
};
