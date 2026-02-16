import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useProducts } from '../context/ProductContext';
import '../styles/AdminDashboard.css';

function AdminAddProduct() {
  const { currentUser, logoutUser } = useAuth();
  const { addProduct } = useProducts();
  const navigate = useNavigate();

  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    category: 'perfumes',
    type: 'men',
    image: ''
  });

  React.useEffect(() => {
    if (!currentUser || currentUser.role !== 'admin') {
      navigate('/');
    }
  }, [currentUser, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('http://localhost:8000/api/products/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...newProduct,
          price: parseFloat(newProduct.price)
        })
      });
      
      const data = await response.json();
      
      if (data.success) {
        alert('Product added successfully!');
        setNewProduct({ name: '', price: '', category: 'perfumes', type: 'men', image: '' });
        navigate('/admin/manage-products');
      } else {
        alert(data.message || 'Failed to add product');
      }
    } catch (error) {
      console.error('Failed to add product:', error);
      alert('Failed to add product. Please try again.');
    }
  };

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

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
          <Link to="/admin/manage-products" className="admin-nav-btn">
            Manage Products
          </Link>
          <Link to="/admin/profile" className="admin-nav-btn">
            Admin Profile
          </Link>
        </div>
      </nav>

      <main className="admin-main">
        <div className="admin-section">
          <h2>Add New Product</h2>
          
          <form onSubmit={handleSubmit} className="add-product-form">
            <div className="form-group">
              <label>Product Name</label>
              <input
                type="text"
                value={newProduct.name}
                onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label>Price (₹)</label>
              <input
                type="number"
                value={newProduct.price}
                onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label>Category</label>
              <select
                value={newProduct.category}
                onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
              >
                <option value="perfumes">Perfumes</option>
                <option value="moisturizers">Moisturizers</option>
                <option value="hairwax">Hair Wax</option>
                <option value="lipsticks">Lipsticks</option>
                <option value="nailpolish">Nail Polish</option>
                <option value="eyeliners">Eyeliners</option>
              </select>
            </div>

            <div className="form-group">
              <label>Type</label>
              <select
                value={newProduct.type}
                onChange={(e) => setNewProduct({...newProduct, type: e.target.value})}
              >
                <option value="men">Men</option>
                <option value="women">Women</option>
              </select>
            </div>

            <div className="form-group">
              <label>Image URL</label>
              <input
                type="url"
                value={newProduct.image}
                onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="submit-btn">Add Product</button>
              <Link to="/admin/manage-products" className="cancel-btn">Cancel</Link>
            </div>
          </form>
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

export default AdminAddProduct;