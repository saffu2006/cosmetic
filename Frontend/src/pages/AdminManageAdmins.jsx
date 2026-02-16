import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/AdminDashboard.css';

function AdminManageAdmins() {
  const { currentUser, logoutUser } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailPassword, setEmailPassword] = useState('');
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    if (!currentUser || currentUser.role !== 'admin') {
      navigate('/');
    } else {
      fetchAdmins();
    }
  }, [currentUser, navigate]);

  const fetchAdmins = async () => {
    try {
      console.log('Fetching admins from API...');
      const response = await fetch('http://localhost:8000/api/auth/users');
      const data = await response.json();
      
      console.log('API Response:', data);
      
      if (data.success) {
        const adminUsers = data.users.filter(user => user.role === 'admin');
        console.log('Filtered admins:', adminUsers);
        setAdmins(adminUsers);
      } else {
        console.error('API returned error:', data.message);
      }
    } catch (error) {
      console.error('Failed to fetch admins:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAdmin = async (adminId) => {
    if (adminId === currentUser.id || adminId === currentUser._id) {
      alert('You cannot delete yourself!');
      return;
    }
    
    if (window.confirm('Are you sure you want to delete this admin?')) {
      try {
        const response = await fetch(`http://localhost:8000/api/auth/user/${adminId}`, {
          method: 'DELETE'
        });
        
        const data = await response.json();
        
        if (data.success) {
          setAdmins(prevAdmins => prevAdmins.filter(admin => admin._id !== adminId));
          alert('Admin deleted successfully!');
        } else {
          alert(data.message || 'Failed to delete admin');
        }
      } catch (error) {
        console.error('Failed to delete admin:', error);
        alert('Failed to delete admin. Please try again.');
      }
    }
  };

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const usernameRegex = /^[a-zA-Z0-9_]{4,20}$/;
    const usernameLetterCheck = /[a-zA-Z]/;
    const passwordRegex = /^.{4,}$/;
    
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address!');
      return;
    }
    
    if (!usernameRegex.test(username)) {
      alert('Username must be 4-20 characters and contain only letters, numbers, or underscores!');
      return;
    }
    
    if (!usernameLetterCheck.test(username)) {
      alert('Username must contain at least one letter!');
      return;
    }
    
    if (!passwordRegex.test(password)) {
      alert('Password must be at least 4 characters!');
      return;
    }
    
    if (!passwordRegex.test(emailPassword)) {
      alert('Email password must be at least 4 characters!');
      return;
    }
    
    try {
      const response = await fetch('http://localhost:8000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, email, password, emailPassword, role: 'admin' })
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.success) {
        alert(`Admin user ${username} created successfully!`);
        setUsername('');
        setEmail('');
        setPassword('');
        setEmailPassword('');
        fetchAdmins(); // Refresh admin list
      } else {
        alert(data.message || 'Failed to create admin user');
      }
    } catch (error) {
      console.error('Error creating admin:', error);
      if (error.message.includes('Failed to fetch')) {
        alert('Cannot connect to server. Please make sure the backend is running.');
      } else {
        alert('Failed to create admin user. Please try again.');
      }
    }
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
          <Link to="/admin/manage-admins" className="admin-nav-btn active">
            Manage Admins
          </Link>
          <Link to="/admin/profile" className="admin-nav-btn">
            👤 Admin Profile
          </Link>
        </div>
      </nav>

      <main className="admin-main">
        <div className="admin-section">
          <h2>Existing Admins ({admins.length})</h2>
          
          {loading ? (
            <div className="no-data">
              <p>Loading admins...</p>
            </div>
          ) : admins.length === 0 ? (
            <div className="no-data">
              <p>No admin users found.</p>
            </div>
          ) : (
            <div className="users-grid">
              {admins.map(admin => (
                <div key={admin._id} className="user-card">
                  <div className="user-info">
                    <h3>{admin.username} {(admin._id === currentUser.id || admin._id === currentUser._id) && '(You)'}</h3>
                    <p><strong>Email:</strong> {admin.email}</p>
                    <p><strong>Role:</strong> {admin.role}</p>
                    <p><strong>Joined:</strong> {new Date(admin.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="user-actions">
                    <button 
                      className="delete-user-btn"
                      onClick={() => handleDeleteAdmin(admin._id)}
                      disabled={admin._id === currentUser.id || admin._id === currentUser._id}
                      style={{opacity: (admin._id === currentUser.id || admin._id === currentUser._id) ? 0.5 : 1}}
                    >
                      Delete Admin
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        <div className="admin-section">
          <h2>Add New Admin</h2>
          <p>Create new admin users for the system</p>
          
          <div className="admin-form-container">
            <form onSubmit={handleSubmit} className="admin-form">
              <div className="form-group">
                <label>Email Address</label>
                <input 
                  type="email" 
                  placeholder="Enter email address" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
              </div>
              
              <div className="form-group">
                <label>Email Password</label>
                <input 
                  type="password" 
                  placeholder="Enter email password" 
                  value={emailPassword}
                  onChange={(e) => setEmailPassword(e.target.value)}
                  required 
                />
              </div>
              
              <div className="form-group">
                <label>Username</label>
                <input 
                  type="text" 
                  placeholder="Enter username" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required 
                />
              </div>
              
              <div className="form-group">
                <label>Password</label>
                <input 
                  type="password" 
                  placeholder="Enter password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                />
              </div>
              
              <button type="submit" className="admin-submit-btn">
                Create Admin User
              </button>
            </form>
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

export default AdminManageAdmins;