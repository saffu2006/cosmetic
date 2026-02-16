const mongoose = require('mongoose');
require('dotenv').config();

// Import User model
const User = require('./models/User');

async function checkMongoDBData() {
  try {
    // Connect to MongoDB
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/cosmeticstore', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000
    });
    console.log('✅ Connected to MongoDB successfully');

    // Check database connection
    const db = mongoose.connection.db;
    const dbName = db.databaseName;
    console.log(`📊 Database: ${dbName}`);

    // List all collections
    const collections = await db.listCollections().toArray();
    console.log(`📁 Collections found: ${collections.length}`);
    collections.forEach(col => console.log(`  - ${col.name}`));

    // Check Users collection
    console.log('\n👥 Checking Users collection:');
    const userCount = await User.countDocuments();
    console.log(`📈 Total users: ${userCount}`);

    if (userCount > 0) {
      // Get all users (without passwords)
      const users = await User.find({}, '-password -emailPassword').sort({ createdAt: -1 });
      
      console.log('\n📋 User Details:');
      users.forEach((user, index) => {
        console.log(`${index + 1}. Username: ${user.username}`);
        console.log(`   Email: ${user.email}`);
        console.log(`   Role: ${user.role}`);
        console.log(`   Created: ${user.createdAt}`);
        console.log(`   ID: ${user._id}`);
        console.log('   ---');
      });

      // Check for admin users
      const adminCount = await User.countDocuments({ role: 'admin' });
      console.log(`👑 Admin users: ${adminCount}`);

      // Check for regular users
      const regularUserCount = await User.countDocuments({ role: 'user' });
      console.log(`👤 Regular users: ${regularUserCount}`);

      // Validate data integrity
      console.log('\n🔍 Data Validation:');
      const usersWithMissingFields = await User.find({
        $or: [
          { username: { $exists: false } },
          { email: { $exists: false } },
          { password: { $exists: false } },
          { role: { $exists: false } }
        ]
      });
      
      if (usersWithMissingFields.length > 0) {
        console.log(`⚠️  Found ${usersWithMissingFields.length} users with missing required fields`);
      } else {
        console.log('✅ All users have required fields');
      }

      // Check for duplicate usernames
      const duplicateUsernames = await User.aggregate([
        { $group: { _id: '$username', count: { $sum: 1 } } },
        { $match: { count: { $gt: 1 } } }
      ]);
      
      if (duplicateUsernames.length > 0) {
        console.log(`⚠️  Found ${duplicateUsernames.length} duplicate usernames`);
      } else {
        console.log('✅ No duplicate usernames found');
      }

      // Check for duplicate emails
      const duplicateEmails = await User.aggregate([
        { $group: { _id: '$email', count: { $sum: 1 } } },
        { $match: { count: { $gt: 1 } } }
      ]);
      
      if (duplicateEmails.length > 0) {
        console.log(`⚠️  Found ${duplicateEmails.length} duplicate emails`);
      } else {
        console.log('✅ No duplicate emails found');
      }

    } else {
      console.log('📭 No users found in the database');
    }

    // Check indexes
    console.log('\n🔍 Checking Indexes:');
    const indexes = await User.collection.getIndexes();
    console.log('Indexes:', Object.keys(indexes));

  } catch (error) {
    if (error.name === 'MongoServerSelectionError') {
      console.log('❌ MongoDB connection failed - server not running or unreachable');
      console.log('💡 Make sure MongoDB is running on localhost:27017');
    } else {
      console.error('❌ Error checking MongoDB:', error.message);
    }
  } finally {
    await mongoose.connection.close();
    console.log('\n🔌 MongoDB connection closed');
  }
}

// Run the check
checkMongoDBData();