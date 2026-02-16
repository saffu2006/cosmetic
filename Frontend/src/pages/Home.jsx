import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import Navbar from '../components/Navbar.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import ProductCard from '../components/ProductCard.jsx';

function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const { products } = useProducts();
  
  const categories = ['perfumes', 'moisturizers', 'hairwax', 'lipsticks', 'nailpolish', 'eyeliners'];
  
  const menCategories = categories.slice(0, 3).map(cat => {
    const product = products.find(p => p.category === cat && p.type === 'men');
    return product ? { ...product, link: `/${cat}` } : null;
  }).filter(Boolean);
  
  const womenCategories = categories.slice(3, 6).map(cat => {
    const product = products.find(p => p.category === cat && p.type === 'women');
    return product ? { ...product, link: `/${cat}` } : null;
  }).filter(Boolean);

  const allProducts = [...menCategories, ...womenCategories];

  const filteredMenProducts = menCategories.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredWomenProducts = womenCategories.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredAllProducts = allProducts.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );



  return (
    <div>
      <Navbar />
      <Header />
      
      <div className="hero-section">
        <div className="welcome-content">
          <h1 className="main-title">Welcome to our Cosmetic Store</h1>
          <p className="subtitle">Your premium online shop for beauty and skincare products</p>
          <div className="decorative-line"></div>
          
          <div className="search-container">
            <input
              type="text"
              placeholder="Search products... (e.g., perfume, lipstick, hair wax)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <div className="search-icon">🔍</div>
          </div>
        </div>
      </div>

      {searchTerm ? (
        <div className="products-section">
          <div className="section-header">
            <h2 className="section-title">Search Results for "{searchTerm}"</h2>
            <div className="title-underline"></div>
          </div>
          {filteredAllProducts.length > 0 ? (
            <div className="products-grid">
              {filteredAllProducts.map(product => (
                <ProductCard 
                  key={product._id || product.id}
                  image={product.image}
                  name={product.name}
                  link={product.link}
                />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <p>No products found matching "{searchTerm}"</p>
              <button onClick={() => setSearchTerm('')} className="clear-search-btn">
                Clear Search
              </button>
            </div>
          )}
        </div>
      ) : (
        <>
          <div className="products-section">
            <div className="section-header men-section">
              <h2 className="section-title">MEN COSMETICS</h2>
              <div className="title-underline blue"></div>
            </div>
            <div className="products-grid">
              {menCategories.map(product => (
                <ProductCard 
                  key={product._id || product.id}
                  image={product.image}
                  name={product.category.toUpperCase()}
                  link={product.link}
                />
              ))}
            </div>
          </div>

          <div className="section-divider"></div>

          <div className="products-section">
            <div className="section-header women-section">
              <h2 className="section-title">WOMEN COSMETICS</h2>
              <div className="title-underline green"></div>
            </div>
            <div className="products-grid">
              {womenCategories.map(product => (
                <ProductCard 
                  key={product._id || product.id}
                  image={product.image}
                  name={product.category.toUpperCase()}
                  link={product.link}
                />
              ))}
            </div>
          </div>
        </>
      )}

      <Footer />
    </div>
  );
}

export default Home;
