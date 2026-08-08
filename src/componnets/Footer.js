// components/Footer.jsx
import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-section">
            <h3 className="footer-logo">🛍️ ShopHub</h3>
            <p className="footer-description">
              Your one-stop shop for amazing products at great prices.
              Quality guaranteed.
            </p>
          
          </div>

          <div className="footer-section">
            <h4>Shop</h4>
            <ul>
              <li>New Arrivals</li>
              <li>Best Sellers</li>
              <li>Sale</li>
              <li>Gift Cards</li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Support</h4>
            <ul>
              <li>Help Center</li>
              <li>Returns</li>
              <li>Shipping</li>
              <li>Contact Us</li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Company</h4>
            <ul>
              <li>About Us</li>
              <li>Careers</li>
              <li>Blog</li>
              <li>Privacy Policy</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} ShopHub. All rights reserved.</p>
          <div className="payment-methods">
            <span>💳</span>
            <span>🏦</span>
            <span>📱</span>
            <span>💲</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;