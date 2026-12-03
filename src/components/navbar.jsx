
import React from "react";
import "./navbar.css";

function Navbar({ cartCount, onCartClick }) {
  return (
    <nav className="navbar">
      <a href="#" className="nav-logo">
        <span className="logo-icon">✦</span>
        <span>
          ROYAL <strong>FEAST</strong>
          <small>RESTAURANT & CAFE</small>
        </span>
      </a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#food-menu">Our Menu</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div>

      <button className="nav-cart" onClick={onCartClick}>
        🛒 My Cart
        <span className="cart-badge">{cartCount}</span>
      </button>
    </nav>
  );
}

export default Navbar;
