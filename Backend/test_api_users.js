const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Import routes
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

async function testAPI() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB connected');

    const server = app.listen(5001, () => {
      console.log('🚀 Test server running on port 5001');
      
      // Test the API endpoint
      setTimeout(async () => {
        try {
          const response = await fetch('http://localhost:5001/api/auth/users');
          const data = await response.json();
          
          console.log('\n📡 API Test Results:');
          console.log('Status:', response.status);
          console.log('Success:', data.success);
          console.log('Total users:', data.users?.length || 0);
          
          if (data.users) {
            const admins = data.users.filter(user => user.role === 'admin');
            console.log('Admin users:', admins.length);
            admins.forEach(admin => {
              console.log(`- ${admin.username} (${admin.email})`);
            });
          }
          
          server.close();
          process.exit(0);
        } catch (error) {
          console.error('❌ API test failed:', error.message);
          server.close();
          process.exit(1);
        }
      }, 1000);
    });

  } catch (error) {
    console.error('❌ Setup failed:', error.message);
    process.exit(1);
  }
}

testAPI();