const mongoose = require('mongoose');
require('dotenv').config();

const testBillSave = async () => {
  try {
    console.log('🔄 Testing bill save to MongoDB Atlas...');
    
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB connected');
    
    // Create bill directly without model
    const db = mongoose.connection.db;
    const billsCollection = db.collection('bills');
    
    const testBill = {
      userId: 'test-user',
      username: 'Test User',
      items: [
        {
          name: 'Test Product',
          price: 100,
          quantity: 2
        }
      ],
      totalAmount: 200,
      paymentMethod: 'Cash',
      createdAt: new Date()
    };
    
    const result = await billsCollection.insertOne(testBill);
    console.log('✅ Bill saved with ID:', result.insertedId);
    
    // Check if bill exists
    const savedBill = await billsCollection.findOne({ _id: result.insertedId });
    console.log('📄 Saved bill:', savedBill);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
  
  process.exit(0);
};

testBillSave();