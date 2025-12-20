import React from "react";
import styles from "./MainContentSection.module.css";
import { ASSETS } from "../../lib/assets";

export const MainContentSection = () => {
  return (
    <div className={styles.sectionContainer}>
      <div className={styles.backgroundBlur}></div>

      <div className={styles.mainGrid}>
        <div className={styles.mainText}>
          <div className={styles.categoryBadge}>Categories</div>
          <h2 className={styles.mainTitle}>Enhance Your Music Experience</h2>

          <div className={styles.countdown}>
            <div className={styles.countdownItem}>
              <span className={styles.countdownValue}>05</span>
              <span className={styles.countdownLabel}>Days</span>
            </div>
            <div className={styles.countdownItem}>
              <span className={styles.countdownValue}>23</span>
              <span className={styles.countdownLabel}>Hours</span>
            </div>
            <div className={styles.countdownItem}>
              <span className={styles.countdownValue}>59</span>
              <span className={styles.countdownLabel}>Minutes</span>
            </div>
            <div className={styles.countdownItem}>
              <span className={styles.countdownValue}>35</span>
              <span className={styles.countdownLabel}>Seconds</span>
            </div>
          </div>

          <button className={styles.buyNowBtn}>Buy Now!</button>
        </div>

        <div className={styles.mainImage}>
          <img
            src={ASSETS.products.boombox}
            alt="JBL Boombox"
          />
        </div>
      </div>
    </div>
  );
};
