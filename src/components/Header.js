import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const { cartItems } = useCart();

  const cartItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="header">
      <div className="header-container">
        {/* Clean Logo */}
        <Link to="/" className="logo" onClick={() => setIsMenuOpen(false)}>
          <div className="logo-icon">🌿</div>
          <div className="logo-text">
            <h3>Yuel Import</h3>
          </div>
        </Link>

        {/* Simple Navigation */}
        <nav className="navigation">
          <Link to="/products" className="nav-link">Shop</Link>
          <Link to="/categories" className="nav-link">Categories</Link>
          <Link to="/about" className="nav-link">About</Link>
          <Link to="/deals" className="nav-link nav-link-special">Deals</Link>
        </nav>

        {/* Clean Actions */}
        <div className="header-actions">
          <Link to="/login" className="account-link">Account</Link>
          <Link to="/cart" className="cart-btn">
            Cart ({cartItemsCount})
          </Link>
        </div>

        {/* Mobile Menu */}
        <button 
          className="mobile-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Simple Mobile Navigation */}
      {isMenuOpen && (
        <div className="mobile-navigation">
          <Link to="/products" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>Shop All</Link>
          <Link to="/categories" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>Categories</Link>
          <Link to="/about" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>About Us</Link>
          <Link to="/deals" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>Special Deals</Link>
          <Link to="/login" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>My Account</Link>
          <Link to="/cart" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
            Shopping Cart ({cartItemsCount})
          </Link>
        </div>
      )}
      
      <div className="header-spacer"></div>
    </header>
  );
};

export default Header;