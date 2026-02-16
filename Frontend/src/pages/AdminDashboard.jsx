import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/AdminDashboard.css';

function AdminDashboard() {
  const { currentUser, logoutUser } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (!currentUser || currentUser.role !== 'admin') {
      navigate('/');
    }
  }, [currentUser, navigate]);

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="admin-access-denied">
        <div className="access-denied-content">
          <h2>Access Denied</h2>
          <p>Admin access only!</p>
          <button onClick={() => navigate('/')} className="back-home-btn">← Back to Home</button>
        </div>
      </div>
    );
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
          <Link to="/admin/manage-admins" className="admin-nav-btn">
            Manage Admins
          </Link>
          <Link to="/admin/profile" className="admin-nav-btn">
            👤 Admin Profile
          </Link>
        </div>
      </nav>

      <main className="admin-main">
        <div className="admin-welcome">
          <h2>Welcome to Admin Dashboard</h2>
          <p>Select an option from the navigation above to get started.</p>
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
            <p>Email: admin@cosmeticstore.com</p>
            <p>Phone: +1 234 567 8900</p>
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

export default AdminDashboard;