// Navbar.jsx
import React, { useContext, useState } from 'react';
import './Navbar.css';
import { searchContext } from './Context';
const Navbar = () => {
  // const [searchValue,fixedSearchValue]=useState('')
  const {inputValue,setInputValue}=useContext(searchContext);
  const [isOpen, setIsOpen] = useState(false);
  // const [cartCount, setCartCount] = useState(3);
  const cartCount=3

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  // console.log(searchValue);

  return (
    <>
    <nav className="navbar">
      
         <input type='text' value={inputValue} placeholder='Search a new product' onChange={(e)=>setInputValue(e.target.value)}></input>

  
    <div className="navbar-container">
        <div className="navbar-logo">
          <a href="/">
            <span className="logo-icon">🛍️</span> ShopHub
          </a>
        </div>

        <div className="menu-icon" onClick={toggleMenu}>
          <span className={isOpen ? 'hamburger open' : 'hamburger'}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </div>

        <ul className={isOpen ? 'nav-menu active' : 'nav-menu'}>
          <li className="nav-item">
            <a href="/" className="nav-link">Home</a>
          </li>
          <li className="nav-item">
            <a href="/products" className="nav-link">Products</a>
          </li>
          <li className="nav-item">
            <a href="/categories" className="nav-link">Categories</a>
          </li>
          <li className="nav-item">
            <a href="/deals" className="nav-link hot">🔥 Deals</a>
          </li>
          <li className="nav-item">
            <a href="/about" className="nav-link">About</a>
          </li>
          <li className="nav-item nav-icons">
            <a href="/search" className="nav-link icon-link">
              <span className="icon">🔍</span>
            </a>
          </li>
          <li className="nav-item nav-icons">
            <a href="/wishlist" className="nav-link icon-link">
              <span className="icon">❤️</span>
            </a>
          </li>
          <li className="nav-item nav-icons">
            <a href="/cart" className="nav-link icon-link cart-link">
              <span className="icon">🛒</span>
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </a>
          </li>
          <li className="nav-item">
            <a href="/account" className="nav-link account-btn">Sign In</a>
          </li>
        </ul>
      </div>
    </nav>
    </>
  );
};

export default Navbar;