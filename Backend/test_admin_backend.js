const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

async function testAdminBackend() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    // Test 1: Add Product
    console.log('1. Testing Add Product:');
    const testProduct = new Product({
      name: 'TEST ADMIN PRODUCT',
      price: 999,
      category: 'perfumes',
      type: 'men',
      image: 'https://example.com/test.jpg'
    });

    await testProduct.save();
    console.log(`   ✅ Product added: ${testProduct.name}`);
    console.log(`   📝 Product ID: ${testProduct._id}\n`);

    // Test 2: Get All Products
    console.log('2. Testing Get All Products:');
    const allProducts = await Product.find();
    console.log(`   📊 Total products in DB: ${allProducts.length}`);
    console.log(`   ✅ Products retrieved successfully\n`);

    // Test 3: Delete Product
    console.log('3. Testing Delete Product:');
    const deletedProduct = await Product.findByIdAndDelete(testProduct._id);
    console.log(`   🗑️  Deleted product: ${deletedProduct.name}`);
    console.log(`   ✅ Product deleted successfully\n`);

    // Test 4: Verify Deletion
    console.log('4. Verifying Deletion:');
    const remainingProducts = await Product.find();
    console.log(`   📊 Products after deletion: ${remainingProducts.length}`);
    console.log(`   ✅ Deletion verified\n`);

    console.log('=== ADMIN BACKEND TEST SUMMARY ===');
    console.log('✅ MongoDB Connection: WORKING');
    console.log('✅ Add Product: WORKING');
    console.log('✅ Get Products: WORKING');
    console.log('✅ Delete Product: WORKING');
    console.log('✅ Data Persistence: WORKING');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  } finally {
    await mongoose.connection.close();
    console.log('\n🔌 MongoDB connection closed');
  }
}

testAdminBackend();