import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      {/* Logo and Name on the Left */}
      <div className="header-left">
        <img src="/images/apco/Apco-logo.png" alt="Apco Lighting Logo" className="logo" />
        {/* <h1 className="company-name">Apco Lighting</h1> */}
      </div>

      {/* Hamburger Menu Button */}
      <button className="menu-toggle" onClick={toggleMenu}>
        ☰
      </button>

      {/* Navigation Links */}
      <nav className={`header-nav ${isMenuOpen ? "open" : ""}`}>
        <ul className="nav-list">
          <li><Link to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>Home</Link></li>
          <li><Link to="/about" className="nav-link" onClick={() => setIsMenuOpen(false)}>About Us</Link></li>
          <li><Link to="/products" className="nav-link" onClick={() => setIsMenuOpen(false)}>Products</Link></li>
          <li><Link to="/contact" className="nav-link" onClick={() => setIsMenuOpen(false)}>Contact Us</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;


