// src/components/Navbar.js
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import { useCart } from "../context/CartContext";
import { FaShoppingBag, FaHome, FaSearch } from "react-icons/fa";

function Navbar() {
  const { cart } = useCart();
  const count = cart.reduce((s, i) => s + (i.qty || 0), 0);
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="nav-left" onClick={() => navigate("/")}>
        <FaShoppingBag className="logo-icon" />
        <h1 className="logo-text">ShopEase</h1>
      </div>

      <div className="nav-center">
        <div className="search-bar">
          <FaSearch className="search-icon" />
          <input type="text" placeholder="Search for products..." />
        </div>
      </div>

      <ul className="nav-right">
        <li><Link to="/"><FaHome /> Home</Link></li>
        <li>
          <Link to="/cart" className="cart-link">
            <FaShoppingBag className="cart-icon" />
            <span className="cart-text">Cart</span>
            {count > 0 && <span className="cart-badge">{count}</span>}
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
