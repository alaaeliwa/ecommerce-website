import React from "react";
import "./Navbar.css";

export const Navbar = () => {
  const navItems = [
    { label: "Home", active: true },
    { label: "Contact", active: false },
    { label: "About", active: false },
    { label: "Sign Up", active: false },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h1 className="logo">Exclusive</h1>
        <ul className="nav-links">
          {navItems.map((item, i) => (
            <li key={i} className={item.active ? "active" : ""}>
              {item.label}
            </li>
          ))}
        </ul>
      </div>

      <div className="navbar-right">
        <div className="search-bar">
          <input type="text" placeholder="What are you looking for?" />
          <img src="/figmaAssets/component-2.svg" alt="Search" />
        </div>

        <div className="icons">
          <img src="/figmaAssets/vector-70.svg" alt="Wishlist" />
        </div>
        <img src="/figmaAssets/cart1.svg" alt="Cart" />
      </div>
    </nav>
  );
};
