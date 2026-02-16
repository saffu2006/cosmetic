import React from 'react';
import { Link } from 'react-router-dom';

function ProductCard({ image, name, link }) {
  return (
    <Link to={link} className="clickable" style={{ textDecoration: 'none' }}>
      <div className="roundbox">
        <img src={image} alt={name} width="200" />
        <div className="product-name">{name}</div>
      </div>
    </Link>
  );
}

export default ProductCard;
