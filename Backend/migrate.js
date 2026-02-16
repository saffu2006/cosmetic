const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');

// Sample localStorage data structure - replace with your actual data
const localStorageUsers = [
  // Add your localStorage users here in this format:
  // {
  //   username: "testuser",
  //   email: "test@example.com", 
  //   password: "password123",
  //   emailPassword: "emailpass123",
  //   role: "user"
  // }
];

const migrateData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB Atlas');

    for (const userData of localStorageUsers) {
      const existingUser = await User.findOne({
        $or: [{ username: userData.username }, { email: userData.email }]
      });

      if (!existingUser) {
        const hashedPassword = await bcrypt.hash(userData.password, 10);
        const hashedEmailPassword = await bcrypt.hash(userData.emailPassword, 10);

        const user = new User({
          username: userData.username,
          email: userData.email,
          password: hashedPassword,
          emailPassword: hashedEmailPassword,
          role: userData.role || 'user'
        });

        await user.save();
        console.log(`Migrated user: ${userData.username}`);
      } else {
        console.log(`User already exists: ${userData.username}`);
      }
    }

    console.log('Migration completed!');
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
};

migrateData();