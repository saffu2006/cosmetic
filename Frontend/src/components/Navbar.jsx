import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { getCartCount } = useCart();
  const { currentUser, logoutUser } = useAuth();
  const cartCount = getCartCount();
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const handleLogout = () => {
    logoutUser();
    setShowProfileDropdown(false);
    alert('Logged out successfully!');
  };

  const toggleProfileDropdown = () => {
    setShowProfileDropdown(!showProfileDropdown);
  };

  return (
    <nav className="top-navbar">
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/">Products</Link></li>
        {currentUser ? (
          <li className="profile-container">
            <button onClick={toggleProfileDropdown} className="profile-btn">
              👤 Profile
            </button>
            {showProfileDropdown && (
              <div className="profile-dropdown">
                <div className="profile-info">
                  <h4>User Information</h4>
                  <p><strong>Username:</strong> {currentUser.username}</p>
                  <p><strong>Email:</strong> {currentUser.email}</p>
                  <p><strong>User ID:</strong> {currentUser.id}</p>
                  <p><strong>Joined:</strong> {new Date(currentUser.createdAt).toLocaleDateString()}</p>
                </div>
                <button onClick={handleLogout} className="logout-btn-dropdown">
                  Logout
                </button>
              </div>
            )}
          </li>
        ) : (
          <li><Link to="/login">Login</Link></li>
        )}
        <li><Link to="/aboutus">About Us</Link></li>
        <li><Link to="/faq">FAQ</Link></li>
        <li>
          <Link to="/cart" className="cart-link">
            🛒 Cart {cartCount > 0 && <span className="cart-count">({cartCount})</span>}
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
