import React from "react";
import "./Header.css";
import { FaBalanceScale, FaPhoneAlt } from "react-icons/fa";

const Header = () => {
  return (
    <header className="law-header">
      {/* Top Bar */}
      <div className="law-header-top">
        <div className="law-brand">
          <img src="/images/logo3.png" alt="Law Logo" className="law-icon" />
          {/* <FaBalanceScale className="law-icon" /> */}
          <span className="law-title">
            Advocate Molleti Venkata Ramana & Molleti Meghana
          </span>
        </div>

        <div className="law-contact">
          <span className="law-page-links">
            Home<br />About
          </span>
          <FaPhoneAlt className="law-phone-icon" />
          <span className="law-phone">9840959403</span>
        </div>
      </div>

      {/* Divider */}
      <div className="law-divider"></div>

      {/* Bottom Nav */}
      <div className="law-header-bottom">
        <nav className="law-nav">
          <a className="active" href="/">Home</a>
          <a href="/about">About</a>
          <a href="/services">Services</a>
          <a href="/contact">Contact</a>
        </nav>

        <div className="law-search">
          <input type="text" placeholder="Search..." />
        </div>
      </div>
    </header>
  );
};

export default Header;
