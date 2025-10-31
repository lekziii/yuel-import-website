import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Brand Column */}
          <div className="footer-section">
            <div className="footer-logo">
              <h4>Yuel Import</h4>
            </div>
            <p className="footer-description">
              Premium Australian goods delivered worldwide.
            </p>
          </div>

          {/* Shop Column */}
          <div className="footer-section">
            <h5>Shop</h5>
            <div className="footer-links">
              <Link to="/products">All Products</Link>
              <Link to="/categories/home-living">Home & Living</Link>
              <Link to="/categories/fashion">Fashion</Link>
              <Link to="/categories/jewelry">Jewelry</Link>
              <Link to="/deals">Special Deals</Link>
            </div>
          </div>

          {/* Help Column */}
          <div className="footer-section">
            <h5>Help & Support</h5>
            <div className="footer-links">
              <Link to="/shipping">Shipping Info</Link>
              <Link to="/returns">Returns</Link>
              <Link to="/faq">FAQ</Link>
              <Link to="/contact">Contact Us</Link>
            </div>
          </div>

          {/* Company Column */}
          <div className="footer-section">
            <h5>Company</h5>
            <div className="footer-links">
              <Link to="/about">About Us</Link>
              <Link to="/contact">Contact</Link>
              <a href="#">Careers</a>
              <a href="#">Sustainability</a>
            </div>
          </div>
        </div>

        {/* Simple Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; 2024 Yuel Import. All rights reserved.</p>
            <div className="footer-bottom-links">
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
              <a href="#">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;