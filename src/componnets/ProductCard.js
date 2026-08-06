// components/ProductCard.jsx
import React, { useState } from 'react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    // const hasHalfStar = rating % 1 >= 0.5;
    // const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    return (
      <>
        {'★'.repeat(fullStars)}
        {'☆'.repeat(5-fullStars)}
        {/* {hasHalfStar && '☆'} */}
        {/* {'★'.repeat(emptyStars)} */}
      </>
    );
  };

  return (
    <div className="product-card">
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
        <button className="add-to-cart">Add to Cart</button>
      </div>
    </div>
  );
};

export default ProductCard;