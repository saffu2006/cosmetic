import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { API_ENDPOINTS, checkBackendConnection } from '../config';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [role, setRole] = useState('user');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { loginUser } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    const usernameRegex = /^[a-zA-Z0-9_]{4,20}$/;
    const usernameLetterCheck = /[a-zA-Z]/;
    const passwordRegex = /^.{4,}$/;
    
    if (!usernameRegex.test(username)) {
      alert('Username must be 4-20 characters and contain only letters, numbers, or underscores!');
      setIsLoading(false);
      return;
    }
    
    if (!usernameLetterCheck.test(username)) {
      alert('Username must contain at least one letter and cannot be numbers only!');
      setIsLoading(false);
      return;
    }
    
    if (!passwordRegex.test(password)) {
      alert('Password must be at least 4 characters!');
      setIsLoading(false);
      return;
    }
    
    try {
      // Check backend connection first
      const isBackendAvailable = await checkBackendConnection();
      if (!isBackendAvailable) {
        alert('Cannot connect to server. Please make sure the backend is running on port 8000.');
        setIsLoading(false);
        return;
      }

      const response = await fetch(API_ENDPOINTS.AUTH.LOGIN, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password, role })
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.success) {
        alert(`Welcome back, ${data.user.username} (${data.user.role})!`);
        
        // Use loginUser to update context
        loginUser(data.user);
        
        if (data.user.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/');
        }
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error('Login failed:', error);
      if (error.message.includes('Failed to fetch')) {
        alert('Cannot connect to server. Please make sure the backend is running on port 8000.');
      } else {
        alert('Login failed. Please check your connection and try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    
    if (!email) {
      alert('Please enter your email address');
      return;
    }
    
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address (e.g., user@example.com)');
      return;
    }
    
    alert(`A password reset link has been sent to ${email}. Please check your inbox.`);
    setShowForgotPassword(false);
    setEmail('');
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-background"></div>
        <div className="login-box">
        <h2>{showForgotPassword ? 'Forgot Password' : 'Login'}</h2>
        
        {!showForgotPassword ? (
          <>
            <form onSubmit={handleSubmit}>
              <input 
                type="text" 
                placeholder="Username" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required 
              />
              <input 
                type="password" 
                placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
              
              <div className="role-selection">
                <label className="role-label">Login as:</label>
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
                  <label className="radio-option">
                    <input 
                      type="radio" 
                      name="role" 
                      value="admin" 
                      checked={role === 'admin'}
                      onChange={(e) => setRole(e.target.value)}
                    />
                    <span>Admin</span>
                  </label>
                </div>
              </div>
              <button type="submit" disabled={isLoading}>
                {isLoading ? 'Logging in...' : 'Submit'}
              </button>
            </form>
            
            <div style={{ marginTop: '10px', textAlign: 'right' }}>
              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); setShowForgotPassword(true); }}
                style={{ color: '#B76E79', fontSize: '14px', textDecoration: 'none' }}
              >
                Forgot Password?
              </a>
            </div>
            
            <div className="signup-link">
              <p>If you have no account, <Link to="/register">Sign Up</Link></p>
            </div>
          </>
        ) : (
          <>
            <p style={{ fontSize: '14px', marginBottom: '20px' }}>Enter your email to receive a password reset link</p>
            <form onSubmit={handleForgotPassword}>
              <input 
                type="email" 
                placeholder="Email Address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
              <button type="submit">Send Reset Link</button>
            </form>
            
            <div style={{ marginTop: '15px' }}>
              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); setShowForgotPassword(false); }}
                style={{ color: '#B76E79', fontSize: '14px', textDecoration: 'none' }}
              >
                ← Back to Login
              </a>
            </div>
          </>
        )}
        
        <div className="back-home">
          <Link to="/">← Back to Home</Link>
        </div>
      </div>
      </div>
    </div>
  );
}

export default Login;
