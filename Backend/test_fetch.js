const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

async function testDataFetch() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    
    // Test 1: Fetch all users
    const allUsers = await User.find({}, '-password -emailPassword');
    console.log('✅ Fetch all users:', allUsers.length);
    
    // Test 2: Fetch by username
    const userByName = await User.findOne({ username: 'saffu126' }, '-password -emailPassword');
    console.log('✅ Fetch by username:', userByName ? userByName.username : 'Not found');
    
    // Test 3: Fetch by role
    const adminUsers = await User.find({ role: 'admin' }, '-password -emailPassword');
    console.log('✅ Fetch admins:', adminUsers.length);
    
    // Test 4: Fetch by email
    const userByEmail = await User.findOne({ email: 'user123@gmail.com' }, '-password -emailPassword');
    console.log('✅ Fetch by email:', userByEmail ? userByEmail.email : 'Not found');
    
    await mongoose.connection.close();
    console.log('✅ All fetch operations successful');
  } catch (error) {
    console.error('❌ Fetch error:', error.message);
  }
}

testDataFetch();