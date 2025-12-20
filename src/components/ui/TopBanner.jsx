import React from "react";
import { ChevronDown } from "lucide-react";
import styles from "./TopBanner.module.css";

export const TopBanner = () => {
  return (
    <header className={styles.topBanner}>
      <div className={styles.content}>
        <div className={styles.saleText}>
          <p>Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!</p>
          <button className={styles.shopNow}>Shop Now</button>
        </div>

        <div className={styles.language}>
          <span>English</span>
          <ChevronDown size={16} />
        </div>
      </div>
    </header>
  );
};
