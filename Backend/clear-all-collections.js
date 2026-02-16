const mongoose = require('mongoose');
require('dotenv').config();

const clearAllCollections = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB Atlas');
    
    const db = mongoose.connection.db;
    const collections = await db.listCollections().toArray();
    
    for (const collection of collections) {
      const collectionName = collection.name;
      await db.collection(collectionName).deleteMany({});
      console.log(`Cleared collection: ${collectionName}`);
    }
    
    console.log('✅ All collections cleared in MongoDB Atlas');
    process.exit(0);
  } catch (error) {
    console.error('❌ Clear failed:', error.message);
    process.exit(1);
  }
};

clearAllCollections();