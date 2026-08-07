// import { useState } from "react";
import { useLocation } from "react-router-dom"
import './SingleCard.css'
import './ProductCard.css'

export default function SingleCard(){
    const location=useLocation();

    // Extract the data safety (use optional chaining '?' to prevent errore)
    const product=location.state?.product;
    if(!product){
        console.log("data not found")
    }
    console.log(product)
    const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    return (
      <>
        {'★'.repeat(fullStars)}
        {'☆'.repeat(5-fullStars)}
      </>
    );
  };
    return(
        // <h1>HEll</h1>
        <div id="fullsingleCard">
        <div id="singleCard">
            <div id="imageDIV">
                <img src={product.images[0]} alt={product.title}></img>
            </div>
         <div id="DescriptionData">
            <span id="description">{product.description}</span>
            <div className="ratingS">
              <span className="stars">{renderStars(product.rating)}</span>
              <span className="rating-number">{product.rating}</span>
            </div>

            <span id="category">Category:{product.category}</span>
             <div id="price">${product.price}</div>
             <div id="discount">Discount available:<span>{product.discountPercentage} %</span></div>
              <div id="available">Available:<span>{product.availabilityStatus}</span></div>
              <div id="brand">Brand Name:<span>{product.brand}</span></div>
              <div id="OrderQuant">Order of minimum quantity:<span>{product.minimumOrderQuantity}</span></div>
              <div id="shipping">Shipping Cost:<span>{product.shippingInformation}</span></div>
              <button id="addTOCart" >Add to Cart</button>

           </div> 
        </div>
       </div> 
    )
    
}