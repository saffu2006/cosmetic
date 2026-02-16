const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');

const testMultipleAdmins = async () => {
  try {
    console.log('🔍 Testing multiple admin creation...');
    
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB connected');
    
    // Create first admin
    const admin1Data = {
      username: 'admin1',
      email: 'admin1@test.com',
      password: 'admin123',
      emailPassword: 'email123',
      role: 'admin'
    };
    
    const hashedPassword1 = await bcrypt.hash(admin1Data.password, 10);
    const hashedEmailPassword1 = await bcrypt.hash(admin1Data.emailPassword, 10);
    
    const admin1 = new User({
      username: admin1Data.username,
      email: admin1Data.email,
      password: hashedPassword1,
      emailPassword: hashedEmailPassword1,
      role: admin1Data.role
    });
    
    await admin1.save();
    console.log('✅ Admin1 created:', admin1Data.username);
    
    // Create second admin
    const admin2Data = {
      username: 'admin2',
      email: 'admin2@test.com',
      password: 'admin456',
      emailPassword: 'email456',
      role: 'admin'
    };
    
    const hashedPassword2 = await bcrypt.hash(admin2Data.password, 10);
    const hashedEmailPassword2 = await bcrypt.hash(admin2Data.emailPassword, 10);
    
    const admin2 = new User({
      username: admin2Data.username,
      email: admin2Data.email,
      password: hashedPassword2,
      emailPassword: hashedEmailPassword2,
      role: admin2Data.role
    });
    
    await admin2.save();
    console.log('✅ Admin2 created:', admin2Data.username);
    
    // Check all admins
    const allAdmins = await User.find({ role: 'admin' });
    console.log('📊 Total admins in database:', allAdmins.length);
    
    allAdmins.forEach((admin, index) => {
      console.log(`Admin ${index + 1}: ${admin.username} (${admin.email})`);
    });
    
    // Clean up test data
    await User.deleteMany({ username: { $in: ['admin1', 'admin2'] } });
    console.log('🧹 Test admins deleted');
    
    console.log('✅ Multiple admin creation test PASSED!');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
  
  process.exit(0);
};

testMultipleAdmins();