const mongoose = require('mongoose');
require('dotenv').config();

const Product = require('./models/Product');

const checkProducts = async () => {
  try {
    console.log('🔍 Checking products in MongoDB Atlas...');
    
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB connected');
    
    const products = await Product.find({});
    
    console.log(`\n📊 Total products in database: ${products.length}\n`);
    
    if (products.length > 0) {
      products.forEach((product, index) => {
        console.log(`Product ${index + 1}:`);
        console.log(`  Name: ${product.name}`);
        console.log(`  Price: ₹${product.price}`);
        console.log(`  Category: ${product.category}`);
        console.log(`  Type: ${product.type}`);
        console.log(`  Active: ${product.isActive}`);
        console.log(`  Created: ${product.createdAt}`);
        console.log('');
      });
    } else {
      console.log('No products found in database.');
    }
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
  
  process.exit(0);
};

checkProducts();