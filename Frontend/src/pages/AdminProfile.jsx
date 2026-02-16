import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/AdminDashboard.css';

function AdminProfile() {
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
          <Link to="/admin/manage-admins" className="admin-nav-btn">
            Manage Admins
          </Link>
          <Link to="/admin/profile" className="admin-nav-btn active">
            Admin Profile
          </Link>
        </div>
      </nav>

      <main className="admin-main">
        <div className="admin-section">
          <h2>Admin Profile</h2>
          
          <div className="profile-card">
            <div className="profile-avatar">
              <div className="avatar-circle">
                {currentUser.username.charAt(0).toUpperCase()}
              </div>
            </div>
            
            <div className="profile-info">
              <div className="info-group">
                <label>Username</label>
                <p>{currentUser.username}</p>
              </div>
              
              <div className="info-group">
                <label>Email</label>
                <p>{currentUser.email}</p>
              </div>
              
              <div className="info-group">
                <label>Role</label>
                <p className="role-badge">{currentUser.role}</p>
              </div>
              
              <div className="info-group">
                <label>Account Created</label>
                <p>{new Date(currentUser.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
          </div>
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

export default AdminProfile;