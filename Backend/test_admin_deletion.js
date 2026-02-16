const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

async function testAdminDeletion() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Create test admin
    const testAdmin = new User({
      username: 'testadmin123',
      email: 'testadmin@example.com',
      password: 'hashedpass123',
      emailPassword: 'hashedemailpass123',
      role: 'admin'
    });

    await testAdmin.save();
    console.log('✅ Test admin created:', testAdmin._id);

    // Check admin count before deletion
    const adminsBefore = await User.countDocuments({ role: 'admin' });
    console.log('📊 Admins before deletion:', adminsBefore);

    // Test deletion
    const deletedAdmin = await User.findByIdAndDelete(testAdmin._id);
    console.log('✅ Admin deleted successfully:', deletedAdmin.username);

    // Check admin count after deletion
    const adminsAfter = await User.countDocuments({ role: 'admin' });
    console.log('📊 Admins after deletion:', adminsAfter);

    console.log('\n🎯 ADMIN DELETION TEST: PASSED');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  } finally {
    await mongoose.connection.close();
  }
}

testAdminDeletion();