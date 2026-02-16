import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductContext';
import Navbar from '../components/Navbar.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';

function Moisturizers() {
  const { addToCart } = useCart();
  const { getBrandsByCategory } = useProducts();
  
  const brands = getBrandsByCategory('moisturizers');
  const [quantities, setQuantities] = useState(
    brands.reduce((acc, brand) => ({ ...acc, [brand.toLowerCase()]: 1 }), {})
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
    <div className="product-page men-theme">
      <Navbar />
      <Header />
      
      <div className="product-hero">
        <h1 className="product-title">FACE MOISTURIZERS</h1>
        <div className="product-subtitle">Premium Skincare for Men</div>
        <div className="title-decoration"></div>
      </div>

      <div className="products-showcase">
        {brands.map((brand, index) => {
          const brandKey = brand.toLowerCase();
          const brandImages = {
            neutrogena: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3PS7OrdtYZfauZDoc2LmkmNT306vN4mPfIQ&s',
            olay: 'https://m.media-amazon.com/images/I/61Ngc7WyUKL._AC_UF1000,1000_QL80_.jpg',
            cetaphil: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrNhKTLxJnrRAlUiAtT5BWjjtEN5HVxPdd4g&s',
            "l'oreal": 'https://rukminim2.flixcart.com/image/480/480/jp02t8w0/face-wash/7/f/f/150-men-expert-pure-power-daily-charcoal-l-oreal-paris-original-imafbc98hvft8m6g.jpeg?q=90'
          };
          const brandPrices = {
            neutrogena: 599,
            olay: 449,
            cetaphil: 399,
            "l'oreal": 449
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

export default Moisturizers;
