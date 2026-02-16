const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');

const debugRegister = async () => {
  try {
    console.log('🔍 Debugging registration...');
    
    // Test connection
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB connected');
    
    // Test user creation
    const testData = {
      username: 'debuguser',
      email: 'debug@test.com',
      password: 'debug123',
      emailPassword: 'email123',
      role: 'user'
    };
    
    console.log('📝 Test data:', testData);
    
    // Hash passwords
    const hashedPassword = await bcrypt.hash(testData.password, 10);
    const hashedEmailPassword = await bcrypt.hash(testData.emailPassword, 10);
    
    console.log('🔐 Passwords hashed successfully');
    
    // Create user
    const user = new User({
      username: testData.username,
      email: testData.email,
      password: hashedPassword,
      emailPassword: hashedEmailPassword,
      role: testData.role
    });
    
    console.log('👤 User object created');
    
    // Save to database
    const savedUser = await user.save();
    console.log('✅ User saved to database:', {
      id: savedUser._id,
      username: savedUser.username,
      email: savedUser.email,
      role: savedUser.role
    });
    
    // Clean up
    await User.findByIdAndDelete(savedUser._id);
    console.log('🧹 Test user deleted');
    
    console.log('✅ Registration functionality working correctly');
    
  } catch (error) {
    console.error('❌ Registration debug failed:', error.message);
    console.error('Stack:', error.stack);
  }
  
  process.exit(0);
};

debugRegister();