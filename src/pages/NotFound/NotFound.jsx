import React from "react";
import { Link } from "react-router-dom";
import { Navbar } from "../../components/ui/Navbar";
import { TopBanner } from "../../components/ui/TopBanner";
import { FooterSection } from "../../components/ui/FooterSection";
import styles from "./NotFound.module.css";

export default function NotFound() {
  return (
    <>
      <TopBanner />
      <Navbar />
      
      <div className={styles.breadcrumb}>
        <Link to="/">Home</Link> / <span>404 Error</span>
      </div>

      <div className={styles.container}>
        <h1 className={styles.title}>404 Not Found</h1>
        <p className={styles.description}>
          Your visited page not found. You may go home page.
        </p>
        <Link to="/" className={styles.homeBtn}>
          Back to home page
        </Link>
      </div>

      <FooterSection />
    </>
  );
}
