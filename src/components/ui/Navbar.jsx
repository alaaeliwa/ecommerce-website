import React, { useState, useEffect } from "react";
import { Search, Heart, ShoppingCart, User, LogIn } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import styles from "./Navbar.module.css";
import { useCart } from "../../context/CartContext";

export const Navbar = () => {
  const { getTotalItems } = useCart();
  const [user, setUser] = useState(null);
  const cartCount = getTotalItems();
  const location = useLocation();
  const isAuthPage = location.pathname === "/login" || location.pathname === "/register";

  useEffect(() => {
    const checkUser = () => {
      try {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error("Error parsing user from localStorage", error);
        setUser(null);
      }
    };

    checkUser();

    window.addEventListener("auth-change", checkUser);
    window.addEventListener("storage", checkUser);

    return () => {
      window.removeEventListener("auth-change", checkUser);
      window.removeEventListener("storage", checkUser);
    };
  }, []);

  return (
    <nav className={styles.navbar}>
      <div className={styles.left}>
        <Link to="/" className={styles.logo} style={{ textDecoration: "none" }}>
          <h1 className={styles.logo}>Exclusive</h1>
        </Link>
        <ul className={styles.navLinks}>
          <li className={styles.active}>
            <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
              Contact
            </Link>
          </li>
          <li>
            <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
              About
            </Link>
          </li>
          <li>
            <Link
              to="/login"
              style={{ textDecoration: "none", color: "inherit" }}
            >
              Sign Up
            </Link>
          </li>
        </ul>
      </div>
      <div className={styles.right}>
        <div className={styles.searchBar}>
          <input type="text" placeholder="What are you looking for?" />
          <Search size={20} />
        </div>
        <div className={styles.icons}>
          <Link to="/" className={styles.iconBtn}>
            <Heart size={24} />
          </Link>
          <Link to="/cart" className={styles.iconBtn}>
            <div className={styles.cartIconWrapper}>
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className={styles.badge}>{cartCount}</span>
              )}
            </div>
          </Link>
          {!isAuthPage && (
            user ? (
              <Link to="/profile" className={styles.iconBtn}>
                <User size={24} />
              </Link>
            ) : (
              <Link to="/login" className={styles.iconBtn}>
                <LogIn size={24} />
              </Link>
            )
          )}
        </div>
      </div>
    </nav>
  );
};
