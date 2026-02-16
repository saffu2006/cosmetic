const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const router = express.Router();

// Get in-memory storage from server
let getInMemoryData = () => {
  if (global.inMemoryUsers) return global.inMemoryUsers;
  global.inMemoryUsers = [
    {
      id: '1',
      username: 'admin',
      password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
      email: 'admin@cosmetic.com',
      role: 'admin',
      createdAt: new Date()
    }
  ];
  return global.inMemoryUsers;
};

// Check if DB is connected
const isDbConnected = () => {
  const mongoose = require('mongoose');
  return mongoose.connection.readyState === 1;
};

// Register endpoint - Works with both Atlas and in-memory
router.post('/register', async (req, res) => {
  try {
    const { username, email, password, emailPassword, role } = req.body;

    if (!username || !email || !password || !emailPassword) {
      return res.json({
        success: false,
        message: 'All fields are required'
      });
    }

    if (isDbConnected()) {
      // MongoDB Atlas logic
      const existingUser = await User.findOne({
        $or: [{ username }, { email }]
      });

      if (existingUser) {
        return res.json({
          success: false,
          message: 'Username or email already exists!'
        });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const hashedEmailPassword = await bcrypt.hash(emailPassword, 10);

      const user = new User({
        username,
        email,
        password: hashedPassword,
        emailPassword: hashedEmailPassword,
        role: role || 'user'
      });

      await user.save();

      res.json({
        success: true,
        message: 'Registration successful!',
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
          role: user.role
        }
      });
    } else {
      // In-memory logic
      const inMemoryUsers = getInMemoryData();
      
      const existingUser = inMemoryUsers.find(u => 
        u.username === username || u.email === email
      );

      if (existingUser) {
        return res.json({
          success: false,
          message: 'Username or email already exists!'
        });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const hashedEmailPassword = await bcrypt.hash(emailPassword, 10);

      const newUser = {
        id: Date.now().toString(),
        username,
        email,
        password: hashedPassword,
        emailPassword: hashedEmailPassword,
        role: role || 'user',
        createdAt: new Date()
      };

      inMemoryUsers.push(newUser);

      res.json({
        success: true,
        message: 'Registration successful!',
        user: {
          id: newUser.id,
          username: newUser.username,
          email: newUser.email,
          role: newUser.role
        }
      });
    }

  } catch (error) {
    console.error('Registration error:', error);
    res.json({
      success: false,
      message: 'Registration failed. Please try again.'
    });
  }
});

// Login endpoint - Works with both Atlas and in-memory
router.post('/login', async (req, res) => {
  try {
    const { username, password, role } = req.body;

    if (!username || !password || !role) {
      return res.json({
        success: false,
        message: 'Username, password, and role are required'
      });
    }

    if (isDbConnected()) {
      // MongoDB Atlas logic
      const user = await User.findOne({ username });
      if (!user) {
        return res.json({
          success: false,
          message: 'Invalid username or password'
        });
      }

      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.json({
          success: false,
          message: 'Invalid username or password'
        });
      }

      if (user.role !== role) {
        return res.json({
          success: false,
          message: `This account is registered as ${user.role}, not ${role}!`
        });
      }

      res.json({
        success: true,
        message: 'Login successful!',
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
          role: user.role,
          createdAt: user.createdAt
        }
      });
    } else {
      // In-memory logic
      const inMemoryUsers = getInMemoryData();
      const user = inMemoryUsers.find(u => u.username === username);
      
      if (!user) {
        return res.json({
          success: false,
          message: 'Invalid username or password'
        });
      }

      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.json({
          success: false,
          message: 'Invalid username or password'
        });
      }

      if (user.role !== role) {
        return res.json({
          success: false,
          message: `This account is registered as ${user.role}, not ${role}!`
        });
      }

      res.json({
        success: true,
        message: 'Login successful!',
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          role: user.role,
          createdAt: user.createdAt
        }
      });
    }

  } catch (error) {
    console.error('Login error:', error);
    res.json({
      success: false,
      message: 'Login failed. Please try again.'
    });
  }
});

// Get all users (for admin) - Works with both Atlas and in-memory
router.get('/users', async (req, res) => {
  try {
    if (isDbConnected()) {
      const users = await User.find({}, { password: 0, emailPassword: 0 });
      res.json({
        success: true,
        count: users.length,
        users
      });
    } else {
      const inMemoryUsers = getInMemoryData();
      const safeUsers = inMemoryUsers.map(user => {
        const { password, emailPassword, ...safeUser } = user;
        return safeUser;
      });
      res.json({
        success: true,
        count: safeUsers.length,
        users: safeUsers
      });
    }
  } catch (error) {
    res.json({
      success: false,
      message: 'Error fetching users'
    });
  }
});

// Delete user - Works with both Atlas and in-memory
router.delete('/user/:id', async (req, res) => {
  try {
    if (isDbConnected()) {
      const user = await User.findByIdAndDelete(req.params.id);
      
      if (!user) {
        return res.json({
          success: false,
          message: 'User not found'
        });
      }

      res.json({
        success: true,
        message: 'User deleted successfully'
      });
    } else {
      const inMemoryUsers = getInMemoryData();
      const userIndex = inMemoryUsers.findIndex(u => u.id === req.params.id);
      
      if (userIndex === -1) {
        return res.json({
          success: false,
          message: 'User not found'
        });
      }

      inMemoryUsers.splice(userIndex, 1);
      
      res.json({
        success: true,
        message: 'User deleted successfully'
      });
    }
  } catch (error) {
    res.json({
      success: false,
      message: 'Error deleting user'
    });
  }
});

module.exports = router;