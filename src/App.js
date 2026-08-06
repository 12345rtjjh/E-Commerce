// App.js
import React, { useEffect, useState } from 'react';
import './App.css';
import Navbar from './componnets/Navbar';
import Hero from './componnets/Hero';
import CategoryGrid from './componnets/CategoryGrid';
import FeaturedProducts from './componnets/FeaturedProducts';
import Footer from './componnets/Footer';



const App = () => {

  
  const [allProducts,setAllProducts]=useState([]);

 useEffect(()=>{
   const fetchData=async function () {
    const response=await fetch('https://dummyjson.com/products');
    const ProductsData=await response.json();
      setAllProducts(ProductsData.products);

 }
   fetchData();
 },[])
// console.log(allProducts[0])
 
  // const featuredProducts = [
  //   { id: 1, name: 'Wireless Headphones', price: 79.99, rating: 4.5, image: '🎧', badge: 'Sale' },
  //   { id: 2, name: 'Smart Watch', price: 199.99, rating: 4.8, image: '⌚', badge: 'New' },
  //   { id: 3, name: 'Laptop Backpack', price: 49.99, rating: 4.3, image: '🎒', badge: 'Hot' },
  //   { id: 4, name: 'Bluetooth Speaker', price: 59.99, rating: 4.6, image: '🔊', badge: 'Sale' },
  // ];

  const categories = [
    { id: 1, name: 'Electronics', icon: '💻', color: '#e94560' },
    { id: 2, name: 'Fashion', icon: '👗', color: '#ff6b6b' },
    { id: 3, name: 'Home & Living', icon: '🏠', color: '#4ecdc4' },
    { id: 4, name: 'Books', icon: '📚', color: '#45b7d1' },
    { id: 5, name: 'Toys', icon: '🧸', color: '#f9ca24' },
    { id: 6, name: 'Sports', icon: '⚽', color: '#6ab04c' },
  ];


  return (
    <div className="app">
      <Navbar />
      <Hero />
      <CategoryGrid categories={categories} />
      <FeaturedProducts products={allProducts} />
      <Footer />
    </div>
  );
};

export default App;