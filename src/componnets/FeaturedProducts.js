
import ProductCard from './ProductCard';
import './FeaturedProducts.css';
import { useContext } from 'react';
import { searchContext } from './Context';

const FeaturedProducts = ({ products }) => {
  const {inputValue}=useContext(searchContext)
 const FilteredProducts= products.filter(product=> product.brand?.includes(inputValue))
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
          {FilteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;