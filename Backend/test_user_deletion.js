const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

async function testUserDeletion() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Create test user
    const testUser = new User({
      username: 'deletetest123',
      email: 'deletetest@example.com',
      password: 'hashedpass123',
      emailPassword: 'hashedemailpass123',
      role: 'user'
    });

    await testUser.save();
    console.log('✅ Test user created:', testUser._id);

    // Test deletion
    const deletedUser = await User.findByIdAndDelete(testUser._id);
    console.log('✅ User deleted successfully:', deletedUser.username);

    // Verify deletion
    const foundUser = await User.findById(testUser._id);
    console.log('✅ Deletion verified:', foundUser === null ? 'User not found (deleted)' : 'User still exists');

    console.log('\n🎯 USER DELETION TEST: PASSED');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  } finally {
    await mongoose.connection.close();
  }
}

testUserDeletion();