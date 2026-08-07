// components/ProductCard.jsx
import React, { useState } from 'react';
import './ProductCard.css';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const navigate=useNavigate();
  function MoveToSingleCard(){
    const APiData=product;
  navigate('/card',{state:{product:APiData}})
  }

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    return (
      <>
        {'★'.repeat(fullStars)}
        {'☆'.repeat(5-fullStars)}
      </>
    );
  };

  return (
    <div className="product-card" onClick={MoveToSingleCard}>
      <div className="product-image">
        <img src={product.images[0]} alt={product.brand}></img>
         <button 
          className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
          onClick={() => setIsWishlisted(!isWishlisted)}
        >
          {isWishlisted ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.title}</h3>
        <div className="product-rating">
          <span className="stars">{renderStars(product.rating)}</span>
          <span className="rating-number">{product.rating}</span>
        </div>
        <div className="product-price">
          <span className="current-price">${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="original-price">${product.originalPrice.toFixed(2)}</span>
          )}
        </div>
        <button className="add-to-cart">Click to see</button>
      </div>
    </div>
  );
};

export default ProductCard;