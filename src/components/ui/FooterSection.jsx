import React from "react";
import {
  CopyrightIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  SendIcon,
  TwitterIcon,
} from "lucide-react";
import { Button } from "./button";
import { Input } from "./input";
import "./FooterSection.css";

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
    items: ["My Account", "Login / Register", "Cart", "Wishlist", "Shop"],
  },
  quickLink: {
    title: "Quick Link",
    items: ["Privacy Policy", "Terms Of Use", "FAQ", "Contact"],
  },
};

const socialIcons = [
  { icon: FacebookIcon, alt: "Facebook" },
  { icon: TwitterIcon, alt: "Twitter" },
  { icon: InstagramIcon, alt: "Instagram" },
  { icon: LinkedinIcon, alt: "LinkedIn" },
];

export const FooterSection = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Exclusive */}
          <div className="footer-column">
            <h3>{footerColumns.exclusive.title}</h3>
            <p className="subtitle">{footerColumns.exclusive.subtitle}</p>
            <p className="desc">{footerColumns.exclusive.description}</p>

            <div className="subscribe-box">
              <Input placeholder="Enter your email" className="footer-input" />
              <Button className="send-btn">
                <SendIcon />
              </Button>
            </div>
          </div>

          {/* Support */}
          <div className="footer-column">
            <h3>{footerColumns.support.title}</h3>
            {footerColumns.support.items.map((item, i) => (
              <p key={i}>{item}</p>
            ))}
          </div>

          {/* Account */}
          <div className="footer-column">
            <h3>{footerColumns.account.title}</h3>
            {footerColumns.account.items.map((item, i) => (
              <a href="#" key={i}>
                {item}
              </a>
            ))}
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h3>{footerColumns.quickLink.title}</h3>
            {footerColumns.quickLink.items.map((item, i) => (
              <a href="#" key={i}>
                {item}
              </a>
            ))}
          </div>

          {/* Download App */}
          <div className="footer-column">
            <h3>Download App</h3>
            <p className="small-text">Save $3 with App New User Only</p>

            <div className="download-section">
              <img
                src="/figmaAssets/qrcode-1.png"
                alt="QR Code"
                className="qr"
              />
              <div className="app-links">
                <img
                  src="/figmaAssets/png-transparent-google-play-store-logo-google-play-app-store-and.png"
                  alt="Google Play"
                />
                <img src="/figmaAssets/download-appstore.png" alt="App Store" />
              </div>
            </div>

            <div className="social-icons">
              {socialIcons.map((social, i) => {
                const Icon = social.icon;
                return (
                  <Button
                    key={i}
                    className="social-btn"
                    aria-label={social.alt}
                  >
                    <Icon />
                  </Button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="divider"></div>
          <div className="copyright">
            <CopyrightIcon />
            <p>Rimel 2022. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
