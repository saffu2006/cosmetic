const mongoose = require('mongoose');
const dns = require('dns').promises;
require('dotenv').config();

const autoFixAtlas = async () => {
  console.log('🔧 Auto-fixing MongoDB Atlas connection...');
  
  try {
    // Test DNS resolution
    console.log('🌐 Testing DNS resolution...');
    await dns.resolve('cluster0.hwihsb7.mongodb.net');
    console.log('✅ DNS resolution successful');
    
    // Test connection with minimal options
    console.log('🔗 Testing Atlas connection...');
    
    const uri = process.env.MONGODB_URI;
    const options = {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 15000,
      authSource: 'admin',
      ssl: true,
      retryWrites: true
    };
    
    await mongoose.connect(uri, options);
    await mongoose.connection.db.admin().ping();
    
    console.log('✅ MongoDB Atlas connection successful!');
    console.log('📊 Database:', mongoose.connection.db.databaseName);
    
    await mongoose.disconnect();
    console.log('✅ Connection test completed successfully');
    
  } catch (error) {
    console.error('❌ Auto-fix failed:', error.message);
    
    if (error.message.includes('IP') || error.message.includes('whitelist')) {
      console.log('\n🚨 SOLUTION: Whitelist IP 0.0.0.0/0 in MongoDB Atlas');
      console.log('📋 Steps:');
      console.log('1. https://cloud.mongodb.com/');
      console.log('2. Network Access → Add IP Address');
      console.log('3. Enter: 0.0.0.0/0');
      console.log('4. Comment: Allow all IPs');
      console.log('5. Confirm and wait 2 minutes');
    }
  }
  
  process.exit(0);
};

autoFixAtlas();