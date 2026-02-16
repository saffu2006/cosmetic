import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductContext';
import Navbar from '../components/Navbar.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';

function Eyeliners() {
  const { addToCart } = useCart();
  const { getBrandsByCategory } = useProducts();
  
  const brands = getBrandsByCategory('eyeliners');
  const [quantities, setQuantities] = useState(
    brands.reduce((acc, brand) => ({ ...acc, [brand.toLowerCase().replace(' ', '')]: 1 }), {})
  );

  const increment = (product) => {
    setQuantities({ ...quantities, [product]: quantities[product] + 1 });
  };

  const decrement = (product) => {
    if (quantities[product] > 1) {
      setQuantities({ ...quantities, [product]: quantities[product] - 1 });
    }
  };

  const handleBuy = (name, price, quantity) => {
    addToCart({ name, price, quantity });
    alert(`Added ${quantity} x ${name} to cart!`);
  };

  return (
    <div className="product-page women-theme">
      <Navbar />
      <Header />
      
      <div className="product-hero">
        <h1 className="product-title">EYELINERS</h1>
        <div className="product-subtitle">Perfect Eye Definition for Women</div>
        <div className="title-decoration"></div>
      </div>

      <div className="products-showcase">
        {brands.map((brand, index) => {
          const brandKey = brand.toLowerCase().replace(' ', '');
          const brandImages = {
            urbandecay: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtgStRKicpvTwoyDpTOrPURZ7u4NevS1Qc_A&s',
            maybelline: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhetIXh4N9t-vXDo7QzofCDdp-LsvruTqefg&s',
            lakme: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTCfqNe2cEzTKwJXz3qYLN7PaMlAonrdBMmA&s',
            nykaa: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqFCIwhG6gszpkeGzAd2RTgIM2MWI7DqC4lQ&s'
          };
          const brandPrices = {
            urbandecay: 1500,
            maybelline: 650,
            lakme: 225,
            nykaa: 399
          };
          
          return (
            <div key={index} className="roundbox">
              <img 
                src={brandImages[brandKey] || 'https://via.placeholder.com/200'} 
                alt={brand} 
                width="200" 
                height="200" 
              />
              <div className="product-name">{brand.toUpperCase()}</div>
              <div className="product-price">₹ {brandPrices[brandKey] || 500}</div>
              <div className="quantity-controls">
                <button className="qty-btn" onClick={() => decrement(brandKey)}>-</button>
                <span className="quantity">{quantities[brandKey] || 1}</span>
                <button className="qty-btn" onClick={() => increment(brandKey)}>+</button>
              </div>
              <button className="buy-btn" onClick={() => handleBuy(brand, brandPrices[brandKey] || 500, quantities[brandKey] || 1)}>ADD TO CART</button>
            </div>
          );
        })}
      </div>

      <div className="back-section">
        <Link to="/">
          <button className="back-home-btn">← Back to Home</button>
        </Link>
      </div>

      <Footer />
    </div>
  );
}

export default Eyeliners;
