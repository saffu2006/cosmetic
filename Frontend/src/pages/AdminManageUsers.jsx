import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/AdminDashboard.css';

function AdminManageUsers() {
  const { currentUser, deleteUser, logoutUser } = useAuth();
  const navigate = useNavigate();
  const [users, setUsers] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    if (!currentUser || currentUser.role !== 'admin') {
      navigate('/');
    } else {
      fetchUsers();
    }
  }, [currentUser, navigate]);

  const fetchUsers = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/auth/users');
      const data = await response.json();
      
      if (data.success) {
        setUsers(data.users);
      }
    } catch (error) {
      console.error('Failed to fetch users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        const response = await fetch(`http://localhost:8000/api/auth/user/${userId}`, {
          method: 'DELETE'
        });
        
        const data = await response.json();
        
        if (data.success) {
          setUsers(prevUsers => prevUsers.filter(user => user._id !== userId));
          alert('User deleted successfully!');
        } else {
          alert(data.message || 'Failed to delete user');
        }
      } catch (error) {
        console.error('Failed to delete user:', error);
        alert('Failed to delete user. Please try again.');
      }
    }
  };

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  const regularUsers = users.filter(user => user.role !== 'admin');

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
          <Link to="/admin/manage-users" className="admin-nav-btn active">
            Manage Users
          </Link>
          <Link to="/admin/manage-products" className="admin-nav-btn">
            Manage Products
          </Link>
          <Link to="/admin/manage-admins" className="admin-nav-btn">
            Manage Admins
          </Link>
          <Link to="/admin/profile" className="admin-nav-btn">
            Admin Profile
          </Link>
        </div>
      </nav>

      <main className="admin-main">
        <div className="admin-section">
          <h2>Manage Users ({regularUsers.length})</h2>
          
          {loading ? (
            <div className="no-data">
              <p>Loading users...</p>
            </div>
          ) : regularUsers.length === 0 ? (
            <div className="no-data">
              <p>No users registered yet.</p>
            </div>
          ) : (
            <div className="users-grid">
              {regularUsers.map(user => (
                <div key={user._id} className="user-card">
                  <div className="user-info">
                    <h3>{user.username}</h3>
                    <p><strong>Email:</strong> {user.email}</p>
                    <p><strong>Role:</strong> {user.role}</p>
                    <p><strong>Joined:</strong> {new Date(user.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="user-actions">
                    <button 
                      className="delete-user-btn"
                      onClick={() => handleDeleteUser(user._id)}
                    >
                      Delete User
                    </button>
                  </div>
                </div>
              ))}
            </div>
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

export default AdminManageUsers;