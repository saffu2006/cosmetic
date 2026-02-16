const mongoose = require('mongoose');
require('dotenv').config();

const User = require('./models/User');

const clearAllData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB Atlas');
    
    const result = await User.deleteMany({});
    console.log(`Deleted ${result.deletedCount} users from Atlas`);
    
    console.log('Atlas data cleared!');
    process.exit(0);
  } catch (error) {
    console.error('Clear failed:', error);
    process.exit(1);
  }
};

clearAllData();