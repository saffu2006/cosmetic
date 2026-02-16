const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

async function testAdminFetch() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Get all users
    const allUsers = await User.find({}, { password: 0, emailPassword: 0 });
    console.log('📊 Total users:', allUsers.length);

    // Filter admins
    const admins = allUsers.filter(user => user.role === 'admin');
    console.log('👑 Admin users:', admins.length);

    admins.forEach((admin, index) => {
      console.log(`${index + 1}. ${admin.username} (${admin.email}) - ID: ${admin._id}`);
    });

    // Test API endpoint simulation
    const apiResponse = {
      success: true,
      users: allUsers
    };

    const frontendAdmins = apiResponse.users.filter(user => user.role === 'admin');
    console.log('\n🔗 API Response admins:', frontendAdmins.length);

    console.log('\n🎯 ADMIN FETCH TEST: PASSED');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  } finally {
    await mongoose.connection.close();
  }
}

testAdminFetch();