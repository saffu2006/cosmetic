import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Register() {
  const [email, setEmail] = useState('');
  const [emailPassword, setEmailPassword] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const navigate = useNavigate();
  const { registerUser, isUserExists, isAdminExists, checkAdminExists } = useAuth();
  const adminExists = false; // Multiple admins allowed

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const usernameRegex = /^[a-zA-Z0-9_]{4,20}$/;
    const usernameLetterCheck = /[a-zA-Z]/;
    const passwordRegex = /^.{4,}$/;
    
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address (e.g., user@example.com)!');
      return;
    }
    
    if (!passwordRegex.test(emailPassword)) {
      alert('Email password must be at least 4 characters!');
      return;
    }
    
    if (!usernameRegex.test(username)) {
      alert('Username must be 4-20 characters and contain only letters, numbers, or underscores!');
      return;
    }
    
    if (!usernameLetterCheck.test(username)) {
      alert('Username must contain at least one letter and cannot be numbers only!');
      return;
    }
    
    if (!passwordRegex.test(password)) {
      alert('Password must be at least 4 characters!');
      return;
    }
    
    try {
      const response = await fetch('http://localhost:8000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, email, password, emailPassword, role })
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.success) {
        alert(`Registration successful as ${role}! You can now login with your credentials.`);
        if (role === 'admin') {
          checkAdminExists(); // Refresh admin status
        }
        navigate('/login');
      } else {
        alert(data.message || 'Registration failed');
      }
    } catch (error) {
      console.error('Registration error:', error);
      if (error.message.includes('Failed to fetch')) {
        alert('Cannot connect to server. Please make sure the backend is running on port 8000.');
      } else {
        alert('Registration failed. Please try again.');
      }
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-background"></div>
        <div className="register-box">
        <h2>Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <input 
            type="email" 
            placeholder="Email Address" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required 
          />
          <input 
            type="password" 
            placeholder="Email Password" 
            value={emailPassword}
            onChange={(e) => setEmailPassword(e.target.value)}
            required 
          />
          <input 
            type="text" 
            placeholder="Set Username" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required 
          />
          <input 
            type="password" 
            placeholder="Set Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required 
          />
          
          <div className="role-selection">
            <label className="role-label">Register as:</label>
            <div className="radio-group">
              <label className="radio-option">
                <input 
                  type="radio" 
                  name="role" 
                  value="user" 
                  checked={role === 'user'}
                  onChange={(e) => setRole(e.target.value)}
                />
                <span>User</span>
              </label>
              <label className={`radio-option ${adminExists ? 'disabled' : ''}`}>
                <input 
                  type="radio" 
                  name="role" 
                  value="admin" 
                  checked={role === 'admin'}
                  onChange={(e) => setRole(e.target.value)}
                  disabled={adminExists}
                />
                <span>Admin {adminExists ? '(Already exists)' : ''}</span>
              </label>
            </div>
          </div>
          <button type="submit">Register</button>
        </form>
        
        <div className="login-link">
          <p>Already have an account? <Link to="/login">Login</Link></p>
        </div>
        
        <div className="back-home">
          <Link to="/">← Back to Home</Link>
        </div>
      </div>
      </div>
    </div>
  );
}

export default Register;
