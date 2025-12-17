import React from "react";
import { Link } from "react-router-dom";
import { ChevronUp, ChevronDown } from "lucide-react";
import "./HomePage.css";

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
    <div className="home">
      <TopBanner />
      <Navbar />
      <CategoryScreenSection />
      <section className="view-all-section">
        <Link to="/product/1" className="view-all-btn">
          View All Products
        </Link>
      </section>
      <div className="divider" />
      <BestSellingProductsSection />
      <div className="divider" />
      <FlashSaleSection />
      <MainContentSection />
      <PromotionalBannerSection />
      <FooterSection />

      <button
        className="scroll-top-btn"
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ChevronUp size={24} />
      </button>
    </div>
  );
};
