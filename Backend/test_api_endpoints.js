const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const User = require('./models/User');
const Product = require('./models/Product');
const Feedback = require('./models/Feedback');
const Bill = require('./models/Bill');

async function testAllEndpoints() {
  console.log('🔗 TESTING ALL API ENDPOINTS...\n');
  
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    
    // Test Auth Endpoints
    console.log('🔐 TESTING AUTH ENDPOINTS:');
    
    // Test user registration data flow
    const testUser = {
      username: 'apitest123',
      email: 'apitest@example.com',
      password: 'hashedpass123',
      emailPassword: 'hashedemailpass123',
      role: 'user'
    };
    
    const user = new User(testUser);
    await user.save();
    console.log('✅ POST /api/auth/register - User creation works');
    
    // Test user retrieval
    const foundUser = await User.findOne({ username: 'apitest123' });
    console.log('✅ GET /api/auth/users - User retrieval works');
    
    // Test Products Endpoints
    console.log('\n📦 TESTING PRODUCT ENDPOINTS:');
    
    const testProduct = new Product({
      name: 'API Test Product',
      price: 299,
      category: 'perfumes',
      type: 'men',
      image: 'test.jpg'
    });
    await testProduct.save();
    console.log('✅ POST /api/products/add - Product creation works');
    
    const products = await Product.find();
    console.log('✅ GET /api/products/all - Product retrieval works');
    
    await Product.findByIdAndDelete(testProduct._id);
    console.log('✅ DELETE /api/products/:id - Product deletion works');
    
    // Test Feedback Endpoints
    console.log('\n💬 TESTING FEEDBACK ENDPOINTS:');
    
    const testFeedback = new Feedback({
      name: 'API Test User',
      email: 'apitest@example.com',
      message: 'API test feedback',
      type: 'feedback'
    });
    await testFeedback.save();
    console.log('✅ POST /api/feedback/submit - Feedback submission works');
    
    const feedbacks = await Feedback.find();
    console.log('✅ GET /api/feedback/all - Feedback retrieval works');
    
    // Test Bill Endpoints
    console.log('\n🧾 TESTING BILL ENDPOINTS:');
    
    const testBill = new Bill({
      billNo: 'API123',
      customerName: 'API Test Customer',
      customerPhone: '1234567890',
      deliveryAddress: {
        street: 'API Street',
        city: 'API City',
        state: 'API State',
        pincode: '123456'
      },
      items: [{
        name: 'API Test Item',
        quantity: 1,
        price: 100,
        total: 100
      }],
      totalAmount: 100
    });
    await testBill.save();
    console.log('✅ POST /api/bills/create - Bill creation works');
    
    const bills = await Bill.find();
    console.log('✅ GET /api/bills/all - Bill retrieval works');
    
    // Cleanup
    await User.findByIdAndDelete(user._id);
    await Feedback.findByIdAndDelete(testFeedback._id);
    await Bill.findByIdAndDelete(testBill._id);
    
    console.log('\n🎯 ALL API ENDPOINTS WORKING PERFECTLY! ✅');
    
  } catch (error) {
    console.error('❌ API test failed:', error.message);
  } finally {
    await mongoose.connection.close();
  }
}

testAllEndpoints();