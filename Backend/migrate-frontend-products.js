const mongoose = require('mongoose');
require('dotenv').config();

const Product = require('./models/Product');

const frontendProducts = [
  {
    name: 'PERFUME',
    category: 'perfumes',
    type: 'men',
    image: 'https://momperfume.in/cdn/shop/files/20250206-212907.jpg?v=1738857578',
    price: 7600
  },
  {
    name: 'FACE MOISTURIZER',
    category: 'moisturizers',
    type: 'men',
    image: 'https://images-na.ssl-images-amazon.com/images/I/71S8HLAVwIL._UL500_.jpg',
    price: 299
  },
  {
    name: 'HAIR WAX',
    category: 'hairwax',
    type: 'men',
    image: '/hairwax.webp',
    price: 199
  },
  {
    name: 'LIPSTICK',
    category: 'lipsticks',
    type: 'women',
    image: '/lipstick.jfif',
    price: 1800
  },
  {
    name: 'NAIL POLISH',
    category: 'nailpolish',
    type: 'women',
    image: '/nailpolish.jfif',
    price: 850
  },
  {
    name: 'EYE LINER',
    category: 'eyeliners',
    type: 'women',
    image: '/eyeliner.jpg',
    price: 1500
  }
];

const migrateProducts = async () => {
  try {
    console.log('🔄 Migrating frontend products to MongoDB Atlas...');
    
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB connected');
    
    for (const productData of frontendProducts) {
      const existing = await Product.findOne({ name: productData.name, category: productData.category });
      
      if (!existing) {
        const product = new Product(productData);
        await product.save();
        console.log(`✅ Added: ${productData.name}`);
      } else {
        console.log(`⏭️  Skipped (already exists): ${productData.name}`);
      }
    }
    
    const allProducts = await Product.find({ isActive: true });
    console.log(`\n📊 Total active products in database: ${allProducts.length}`);
    
  } catch (error) {
    console.error('❌ Migration failed:', error.message);
  }
  
  process.exit(0);
};

migrateProducts();