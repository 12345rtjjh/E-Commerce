// components/Hero.jsx
import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">🚀 Summer Sale</div>
          <h1 className="hero-title">
            Discover Amazing <br />
            <span className="hero-highlight">Deals Today</span>
          </h1>
          <p className="hero-subtitle">
            Shop the latest trends with up to 70% off on selected items.
            Limited time offer!
          </p>
          <div className="hero-buttons">
            <a href="/products" className="btn-primary">
              Shop Now → 
            </a>
            <a href="/deals" className="btn-secondary">
              View Deals
            </a>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">50K+</span>
              <span className="stat-label">Happy Customers</span>
            </div>
            <div className="stat">
              <span className="stat-number">10K+</span>
              <span className="stat-label">Products</span>
            </div>
            <div className="stat">
              <span className="stat-number">4.8★</span>
              <span className="stat-label">Average Rating</span>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-floating-card floating-1">
            <span>📱</span>
            <p>Electronics</p>
          </div>
          <div className="hero-floating-card floating-2">
            <span>👕</span>
            <p>Fashion</p>
          </div>
          <div className="hero-floating-card floating-3">
            <span>🎮</span>
            <p>Gaming</p>
          </div>
          <div className="hero-main-icon">🛍️</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;