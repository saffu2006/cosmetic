const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

async function verifyData() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    
    const users = await User.find({}, '-password -emailPassword');
    console.log(`Total users: ${users.length}`);
    
    users.forEach(user => {
      console.log(`${user.username} (${user.email}) - ${user.role}`);
    });
    
    await mongoose.connection.close();
  } catch (error) {
    console.error('Error:', error.message);
  }
}

verifyData();