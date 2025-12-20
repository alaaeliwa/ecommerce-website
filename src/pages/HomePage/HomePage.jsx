import React from "react";
import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import styles from "./HomePage.module.css";

import { TopBanner } from "../../components/ui/TopBanner";
import { Navbar } from "../../components/ui/Navbar";
import { CategoryScreenSection } from "../sections/CategoryScreenSection";
import { FlashSaleSection } from "../sections/FlashSaleSection";
import { BestSellingProductsSection } from "../sections/BestSellingProductsSection";
import { MainContentSection } from "../sections/MainContentSection";
import { PromotionalBannerSection } from "../sections/PromotionalBannerSection";
import { FooterSection } from "../../components/ui/FooterSection";

export const HomePage = () => {
  return (
    <div className={styles.home}>
      <TopBanner />
      <Navbar />
      
      <CategoryScreenSection />
      
      <section className={styles.viewAllSection}>
        <Link to="/product/1" className={styles.viewAllBtn}>
          View All Products
        </Link>
      </section>
      
      <div className={styles.divider} />
      
      <BestSellingProductsSection />
      
      <div className={styles.divider} />
      
      <FlashSaleSection />
      
      <MainContentSection />
            
      <PromotionalBannerSection />
      
      <FooterSection />

      <button
        className={styles.scrollTopBtn}
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ArrowUp size={24} />
      </button>
    </div>
  );
};
