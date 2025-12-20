import React from "react";
import styles from "./PromotionalBannerSection.module.css";
import { ASSETS } from "../../lib/assets";

const features = [
  {
    icon: ASSETS.ui.delivery,
    title: "FREE AND FAST DELIVERY",
    description: "Free delivery for all orders over $140",
  },
  {
    icon: ASSETS.ui.service,
    title: "24/7 CUSTOMER SERVICE",
    description: "Friendly 24/7 customer support",
  },
  {
    icon: ASSETS.ui.secure,
    title: "MONEY BACK GUARANTEE",
    description: "We return money within 30 days",
  },
];

export const PromotionalBannerSection = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {features.map((feature, index) => (
          <div className={styles.promoItem} key={index}>
            <div className={styles.iconWrapper}>
               <div className={styles.outerCircle}>
                 <div className={styles.innerCircle}>
                    <img src={feature.icon} alt={feature.title} className={styles.promoIcon} />
                 </div>
               </div>
            </div>

            <div className={styles.promoText}>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
