import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function AdminNavbar({ activeTab }) {
  const { logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  return (
    <nav className="admin-navbar">
      <div className="admin-nav-links">
        <Link 
          to="/admin/manage-users" 
          className={`admin-nav-link ${activeTab === 'users' ? 'active' : ''}`}
        >
          Manage Users
        </Link>
        <Link 
          to="/admin/manage-products" 
          className={`admin-nav-link ${activeTab === 'products' ? 'active' : ''}`}
        >
          Manage Products
        </Link>
        <Link 
          to="/admin/profile" 
          className={`admin-nav-link ${activeTab === 'profile' ? 'active' : ''}`}
        >
          👤 Profile
        </Link>
      </div>
      <button onClick={handleLogout} className="admin-logout">
        Logout
      </button>
    </nav>
  );
}

export default AdminNavbar;