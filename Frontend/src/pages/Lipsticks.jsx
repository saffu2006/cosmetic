import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductContext';
import Navbar from '../components/Navbar.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';

function Lipsticks() {
  const { addToCart } = useCart();
  const { products } = useProducts();
  
  const lipsticks = products.filter(p => p.category === 'lipsticks');
  const [quantities, setQuantities] = useState(
    lipsticks.reduce((acc, product) => ({ ...acc, [product._id]: 1 }), {})
  );

  const increment = (productId) => {
    setQuantities({ ...quantities, [productId]: (quantities[productId] || 1) + 1 });
  };

  const decrement = (productId) => {
    if ((quantities[productId] || 1) > 1) {
      setQuantities({ ...quantities, [productId]: (quantities[productId] || 1) - 1 });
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
        <h1 className="product-title">LIPSTICKS</h1>
        <div className="product-subtitle">Premium Lip Colors for Women</div>
        <div className="title-decoration"></div>
      </div>

      <div className="products-showcase">
        {lipsticks.map((product) => (
          <div key={product._id} className="roundbox">
            <img 
              src={product.image || 'https://via.placeholder.com/200'} 
              alt={product.name} 
              width="200" 
              height="200" 
            />
            <div className="product-name">{product.name.toUpperCase()}</div>
            <div className="product-price">₹ {product.price}</div>
            <div className="quantity-controls">
              <button className="qty-btn" onClick={() => decrement(product._id)}>-</button>
              <span className="quantity">{quantities[product._id] || 1}</span>
              <button className="qty-btn" onClick={() => increment(product._id)}>+</button>
            </div>
            <button className="buy-btn" onClick={() => handleBuy(product.name, product.price, quantities[product._id] || 1)}>ADD TO CART</button>
          </div>
        ))}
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

export default Lipsticks;
