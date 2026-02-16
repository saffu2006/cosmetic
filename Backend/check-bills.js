const mongoose = require('mongoose');
require('dotenv').config();

const checkBills = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB connected');
    
    const db = mongoose.connection.db;
    const bills = await db.collection('bills').find({}).toArray();
    
    console.log(`📊 Total bills: ${bills.length}`);
    bills.forEach((bill, index) => {
      console.log(`\nBill ${index + 1}:`);
      console.log(JSON.stringify(bill, null, 2));
    });
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
  
  process.exit(0);
};

checkBills();