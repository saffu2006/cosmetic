const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

let isDbConnected = false;

// Initialize global in-memory storage
global.inMemoryUsers = [];
global.inMemoryProducts = [];
global.inMemoryBills = [];
global.inMemoryFeedback = [];

// MongoDB Atlas connection with fallback to in-memory
const connectDB = async () => {
  try {
    console.log('🔄 Connecting to MongoDB Atlas...');
    
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    
    console.log('✅ MongoDB Atlas connected successfully!');
    console.log('🌐 Database:', mongoose.connection.db.databaseName);
    
    isDbConnected = true;
    
  } catch (error) {
    console.error('❌ MongoDB Atlas connection failed:', error.message);
    console.log('🔄 Falling back to in-memory storage...');
    isDbConnected = false;
    
    // Initialize with some default data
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
    
    console.log('✅ In-memory storage initialized with default admin');
    console.log('🔑 Default login: username=admin, password=password, role=admin');
  }
};

// Initialize database connection
connectDB().catch(err => {
  console.error('Database initialization failed:', err.message);
});

// Routes
const authRoutes = require('./routes/auth');
const feedbackRoutes = require('./routes/feedback');
const billRoutes = require('./routes/bills');
const productRoutes = require('./routes/products');

app.use('/api/auth', authRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api/bills', billRoutes);
app.use('/api/products', productRoutes);

// Health check
app.get('/', (req, res) => {
  res.json({ 
    message: 'Cosmetic Store Backend API is running!',
    database: isDbConnected ? 'MongoDB' : 'In-Memory',
    status: 'OK'
  });
});

// Check users in database
app.get('/api/users', async (req, res) => {
  try {
    if (isDbConnected) {
      const User = require('./models/User');
      const users = await User.find({}, { password: 0, emailPassword: 0 });
      res.json({ success: true, count: users.length, users });
    } else {
      // Return in-memory users without passwords
      const safeUsers = global.inMemoryUsers.map(user => {
        const { password, emailPassword, ...safeUser } = user;
        return safeUser;
      });
      res.json({ success: true, count: safeUsers.length, users: safeUsers });
    }
  } catch (error) {
    res.json({ success: false, message: 'Error fetching users' });
  }
});

// Clear all data
app.delete('/api/clear-all', async (req, res) => {
  try {
    if (isDbConnected) {
      const User = require('./models/User');
      const result = await User.deleteMany({});
      res.json({ success: true, message: `Cleared ${result.deletedCount} users from Atlas` });
    } else {
      const count = global.inMemoryUsers.length;
      global.inMemoryUsers = [];
      res.json({ success: true, message: `Cleared ${count} users from memory` });
    }
  } catch (error) {
    res.json({ success: false, message: 'Error clearing data' });
  }
});

const PORT = process.env.PORT || 8000;

// Function to find available port
const startServer = (port) => {
  const server = app.listen(port, () => {
    console.log(`🚀 Server running on port ${port}`);
    console.log(`📊 Database: ${isDbConnected ? 'MongoDB' : 'In-Memory Storage'}`);
    console.log(`🌐 API URL: http://localhost:${port}`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      const nextPort = parseInt(port) + 1;
      console.log(`Port ${port} is busy, trying ${nextPort}...`);
      startServer(nextPort);
    } else {
      console.error('Server error:', err);
    }
  });
};

startServer(PORT);