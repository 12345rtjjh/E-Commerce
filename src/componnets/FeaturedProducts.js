// components/FeaturedProducts.jsx
import React from 'react';
import ProductCard from './ProductCard';
import './FeaturedProducts.css';

const FeaturedProducts = ({ products }) => {
  return (
    <section className="featured-products">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-badge">⭐ Featured</span>
            <h2 className="section-title">Best Sellers</h2>
            <p className="section-subtitle">Handpicked products just for you</p>
          </div>
          <a href="/products" className="view-all">View All →</a>
        </div>
        <div className="products-grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;