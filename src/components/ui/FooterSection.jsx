import React from "react";
import { Link } from "react-router-dom";
import {
  Copyright,
  Facebook,
  Instagram,
  Linkedin,
  SendHorizontal,
  Twitter,
} from "lucide-react";
import styles from "./FooterSection.module.css";
import { ASSETS } from "../../lib/assets";

const footerColumns = {
  exclusive: {
    title: "Exclusive",
    subtitle: "Subscribe",
    description: "Get 10% off your first order",
  },
  support: {
    title: "Support",
    items: [
      "111 Bijoy sarani, Dhaka,  DH 1515, Bangladesh.",
      "exclusive@gmail.com",
      "+88015-88888-9999",
    ],
  },
  account: {
    title: "Account",
    items: [
      { label: "My Account", path: "/account" },
      { label: "Login / Register", path: "/login" },
      { label: "Cart", path: "/cart" },
      { label: "Wishlist", path: "/wishlist" },
      { label: "Shop", path: "/shop" },
    ],
  },
  quickLink: {
    title: "Quick Link",
    items: [
      { label: "Privacy Policy", path: "/privacy" },
      { label: "Terms Of Use", path: "/terms" },
      { label: "FAQ", path: "/faq" },
      { label: "Contact", path: "/contact" },
    ],
  },
};

const socialIcons = [
  { icon: Facebook, alt: "Facebook" },
  { icon: Twitter, alt: "Twitter" },
  { icon: Instagram, alt: "Instagram" },
  { icon: Linkedin, alt: "LinkedIn" },
];

export const FooterSection = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Exclusive */}
          <div className={styles.column}>
            <h3>{footerColumns.exclusive.title}</h3>
            <p className={styles.subtitle}>{footerColumns.exclusive.subtitle}</p>
            <p className={styles.desc}>{footerColumns.exclusive.description}</p>

            <div className={styles.subscribeBox}>
              <input
                type="email"
                placeholder="Enter your email"
                className={styles.input}
              />
              <button className={styles.sendBtn} aria-label="Subscribe">
                <SendHorizontal size={20} />
              </button>
            </div>
          </div>

          {/* Support */}
          <div className={styles.column}>
            <h3>{footerColumns.support.title}</h3>
            {footerColumns.support.items.map((item, i) => (
              <p key={i}>{item}</p>
            ))}
          </div>

          {/* Account */}
          <div className={styles.column}>
            <h3>{footerColumns.account.title}</h3>
            {footerColumns.account.items.map((item, i) => (
              <Link
                to={item.path}
                key={i}
                style={{
                  textDecoration: "none",
                  color: "inherit",
                  marginBottom: "16px",
                  display: "block",
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Quick Links */}
          <div className={styles.column}>
            <h3>{footerColumns.quickLink.title}</h3>
            {footerColumns.quickLink.items.map((item, i) => (
              <Link
                to={item.path}
                key={i}
                style={{
                  textDecoration: "none",
                  color: "inherit",
                  marginBottom: "16px",
                  display: "block",
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Download App */}
          <div className={styles.column}>
            <h3>Download App</h3>
            <p className={styles.smallText}>Save $3 with App New User Only</p>

            <div className={styles.downloadSection}>
              <img
                src={ASSETS.qrCode}
                alt="QR Code"
                className={styles.qr}
              />
              <div className={styles.appLinks}>
                <img src={ASSETS.googlePlay} alt="Google Play" />
                <img src={ASSETS.appStore} alt="App Store" />
              </div>
            </div>

            <div className={styles.socialIcons}>
              {socialIcons.map((social, i) => {
                const Icon = social.icon;
                return (
                  <button
                    key={i}
                    className={styles.socialBtn}
                    aria-label={social.alt}
                  >
                    <Icon size={24} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <div className={styles.copyright}>
            <Copyright size={16} />
            <p>Rimel 2022. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
