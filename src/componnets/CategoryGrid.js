// components/CategoryGrid.jsx
import React from 'react';
import './CategoryGrid.css';

const CategoryGrid = ({ categories }) => {
  return (
    <section className="categories">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-badge">📂 Browse</span>
            <h2 className="section-title">Shop by Category</h2>
            <p className="section-subtitle">Find what you're looking for</p>
          </div>
        </div>
        <div className="categories-grid">
          {categories.map(category => (
            <a href={`/category/${category.id}`} key={category.id} className="category-card">
              <div className="category-icon" style={{ background: category.color }}>
                {category.icon}
              </div>
              <h3 className="category-name">{category.name}</h3>
              <span className="category-arrow">→</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;