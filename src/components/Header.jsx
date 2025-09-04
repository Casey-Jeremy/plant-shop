// src/components/Header.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux'; // Import useSelector
import './Header.css';

function Header() {
  // Read the totalQuantity from the Redux store's cart state
  const cartCount = useSelector(state => state.cart.totalQuantity);

  return (
    <header className="header">
      <Link to="/" className="logo">LeafyLuxe</Link>
      <nav>
        <Link to="/products">Products</Link>
        <Link to="/cart" className="cart-icon">
          🛒 
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </Link>
      </nav>
    </header>
  );
}

export default Header;