import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductContext';
import Navbar from '../components/Navbar.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';

function NailPolish() {
  const { addToCart } = useCart();
  const { getBrandsByCategory } = useProducts();
  
  const brands = getBrandsByCategory('nailpolish');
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
        <h1 className="product-title">NAIL POLISH</h1>
        <div className="product-subtitle">Beautiful Nail Colors for Women</div>
        <div className="title-decoration"></div>
      </div>

      <div className="products-showcase">
        {brands.map((brand, index) => {
          const brandKey = brand.toLowerCase().replace(' ', '');
          const brandImages = {
            opi: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy1iGOa2j9_XGZbNSjiY7-oZMa8SZVMC1Vdg&s',
            essie: 'https://m.media-amazon.com/images/I/61sRKVfteiL._AC_UF1000,1000_QL80_.jpg',
            sallyhansen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkW-Ra-coxc2UeXZPsnnZb1tZbAyrRC1oCfg&s',
            lakme: 'https://media-uk.landmarkshops.in/cdn-cgi/image/h=550,w=550,q=85,fit=cover/lifestyle/0780510449999-1000000499579_01-2100.jpg'
          };
          const brandPrices = {
            opi: 850,
            essie: 699,
            sallyhansen: 399,
            lakme: 199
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
              <div className="product-price">₹ {brandPrices[brandKey] || 400}</div>
              <div className="quantity-controls">
                <button className="qty-btn" onClick={() => decrement(brandKey)}>-</button>
                <span className="quantity">{quantities[brandKey] || 1}</span>
                <button className="qty-btn" onClick={() => increment(brandKey)}>+</button>
              </div>
              <button className="buy-btn" onClick={() => handleBuy(brand, brandPrices[brandKey] || 400, quantities[brandKey] || 1)}>ADD TO CART</button>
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

export default NailPolish;
