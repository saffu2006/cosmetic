import React, { useState } from 'react';

function ProductWithCart({ image, name, price }) {
  const [quantity, setQuantity] = useState(1);

  const increment = () => setQuantity(quantity + 1);
  const decrement = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleBuy = () => {
    alert(`Added ${quantity} x ${name} to cart!`);
  };

  return (
    <div className="roundbox">
      <img src={image} alt={name} width="200" height="200" />
      <div className="product-name">{name}</div>
      <div className="product-price">₹ {price.toLocaleString()}</div>
      <div className="quantity-controls">
        <button className="qty-btn" onClick={decrement}>-</button>
        <span className="quantity">{quantity}</span>
        <button className="qty-btn" onClick={increment}>+</button>
      </div>
      <button className="buy-btn" onClick={handleBuy}>BUY</button>
    </div>
  );
}

export default ProductWithCart;
