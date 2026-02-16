import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useProducts } from '../context/ProductContext';
import '../styles/AdminDashboard.css';

function AdminManageProducts() {
  const { currentUser, logoutUser } = useAuth();
  const { products, deleteProduct, getBrandsByCategory, deleteBrand, migrateLocalToMongoDB, fetchProducts } = useProducts();
  const navigate = useNavigate();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showBrands, setShowBrands] = useState(false);

  React.useEffect(() => {
    if (!currentUser || currentUser.role !== 'admin') {
      navigate('/');
    } else {
      fetchProducts();
    }
  }, [currentUser, navigate, fetchProducts]);

  const handleMigrateData = async () => {
    if (window.confirm('Migrate local products to MongoDB Atlas?')) {
      const result = await migrateLocalToMongoDB();
      if (result.success) {
        alert(`Successfully migrated ${result.added} products to MongoDB Atlas!`);
        await fetchProducts();
      } else {
        alert(result.message || 'Migration failed');
      }
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        const response = await fetch(`http://localhost:8000/api/products/${productId}`, {
          method: 'DELETE'
        });
        
        const data = await response.json();
        
        if (data.success) {
          alert('Product deleted successfully!');
          await fetchProducts();
        } else {
          alert(data.message || 'Failed to delete product');
        }
      } catch (error) {
        console.error('Failed to delete product:', error);
        alert('Failed to delete product. Please try again.');
      }
    }
  };

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setShowBrands(true);
  };

  const handleBackToProducts = () => {
    setShowBrands(false);
    setSelectedProduct(null);
  };

  const handleDeleteBrand = (brandName) => {
    if (window.confirm(`Are you sure you want to delete the brand "${brandName}"?`)) {
      deleteBrand(selectedProduct.category, brandName);
      alert(`Brand "${brandName}" deleted successfully!`);
    }
  };

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  const menProducts = products.filter(product => product.type === 'men');
  const womenProducts = products.filter(product => product.type === 'women');

  if (!currentUser || currentUser.role !== 'admin') {
    return null;
  }

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <div className="admin-header-content">
          <h1>Admin Access</h1>
          <div className="admin-user-info">
            <span>Welcome, {currentUser.username}</span>
            <button onClick={handleLogout} className="admin-logout-btn">Logout</button>
          </div>
        </div>
      </header>

      <nav className="admin-navbar">
        <div className="admin-nav-content">
          <Link to="/admin/manage-users" className="admin-nav-btn">
            Manage Users
          </Link>
          <Link to="/admin/manage-products" className="admin-nav-btn active">
            Manage Products
          </Link>
          <Link to="/admin/profile" className="admin-nav-btn">
            Admin Profile
          </Link>
        </div>
      </nav>

      <main className="admin-main">
        <div className="admin-section">
          {!showBrands ? (
            <>
              <h2>Manage Products</h2>
              
              <div className="products-section">
                <h3>Men Cosmetics ({menProducts.length})</h3>
                <div className="products-grid">
                  {menProducts.map(product => (
                    <div key={product._id || product.id} className="product-card">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        onClick={() => handleProductClick(product)}
                        style={{cursor: 'pointer'}}
                        onError={(e) => {e.target.src = 'https://via.placeholder.com/200'}}
                      />
                      <div className="product-info">
                        <h4 
                          onClick={() => handleProductClick(product)}
                          style={{cursor: 'pointer', color: '#ffd700'}}
                        >
                          {product.name}
                        </h4>
                        <p className="product-price">₹{product.price}</p>
                        <p className="product-category">{product.category}</p>
                      </div>
                      <button 
                        className="delete-product-btn"
                        onClick={() => handleDeleteProduct(product._id || product.id)}
                      >
                        Delete Product
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="products-section">
                <h3>Women Cosmetics ({womenProducts.length})</h3>
                <div className="products-grid">
                  {womenProducts.map(product => (
                    <div key={product._id || product.id} className="product-card">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        onClick={() => handleProductClick(product)}
                        style={{cursor: 'pointer'}}
                        onError={(e) => {e.target.src = 'https://via.placeholder.com/200'}}
                      />
                      <div className="product-info">
                        <h4 
                          onClick={() => handleProductClick(product)}
                          style={{cursor: 'pointer', color: '#ffd700'}}
                        >
                          {product.name}
                        </h4>
                        <p className="product-price">₹{product.price}</p>
                        <p className="product-category">{product.category}</p>
                      </div>
                      <button 
                        className="delete-product-btn"
                        onClick={() => handleDeleteProduct(product._id || product.id)}
                      >
                        Delete Product
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="add-product-section">
                <Link to="/admin/add-product" className="add-product-btn">
                  Add New Product
                </Link>
              </div>
            </>
          ) : (
            <>
              <div className="brand-header">
                <button onClick={handleBackToProducts} className="back-btn">
                  ← Back to Products
                </button>
                <h2>Brands for {selectedProduct.name}</h2>
              </div>
              
              <div className="brands-grid">
                {getBrandsByCategory(selectedProduct.category).map((brand, index) => (
                  <div key={index} className="brand-card">
                    <div className="brand-info">
                      <h4>{brand}</h4>
                      <p>Category: {selectedProduct.category}</p>
                      <p>Type: {selectedProduct.type}</p>
                    </div>
                    <button 
                      className="delete-brand-btn"
                      onClick={() => handleDeleteBrand(brand)}
                    >
                      Delete Brand
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </main>

      <footer className="admin-footer">
        <div className="admin-footer-content">
          <div className="footer-section">
            <h3>About Us</h3>
            <p>Premium cosmetics for everyone</p>
          </div>
          <div className="footer-section">
            <h3>Contact</h3>
            <p>Email: mohamedsafwaan40@gmail.com</p>
            <p>Phone: 9940342407</p>
          </div>
          <div className="footer-section">
            <h3>Follow Us</h3>
            <p>Facebook | Instagram | Twitter</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Cosmetic Store Admin. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default AdminManageProducts;