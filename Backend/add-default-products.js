const mongoose = require('mongoose');
require('dotenv').config();

const Product = require('./models/Product');

const defaultProducts = [
  // Perfumes (Men)
  { name: 'Chanel', category: 'perfumes', type: 'men', image: 'https://arabianaroma.in/cdn/shop/files/aventus_5.png?v=1751708772&width=2048', price: 7600 },
  { name: 'Dior', category: 'perfumes', type: 'men', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTo_h2rK5XLw-r1G34YYWg43cs35bC0MPIQhA&s', price: 5700 },
  { name: 'Tom Ford', category: 'perfumes', type: 'men', image: 'https://momperfume.in/cdn/shop/files/20250206-212907.jpg?v=1738857578', price: 8500 },
  { name: 'Versace', category: 'perfumes', type: 'men', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqR_L0CUIfK3rkfKUM12u9Ti7m6hZb70NFGQ&s', price: 6000 },
  
  // Moisturizers (Men)
  { name: 'Neutrogena', category: 'moisturizers', type: 'men', image: 'https://images-na.ssl-images-amazon.com/images/I/71S8HLAVwIL._UL500_.jpg', price: 299 },
  { name: 'Olay', category: 'moisturizers', type: 'men', image: 'https://via.placeholder.com/200', price: 350 },
  { name: 'Cetaphil', category: 'moisturizers', type: 'men', image: 'https://via.placeholder.com/200', price: 450 },
  { name: 'L\'Oreal', category: 'moisturizers', type: 'men', image: 'https://via.placeholder.com/200', price: 400 },
  
  // Hair Wax (Men)
  { name: 'American Crew', category: 'hairwax', type: 'men', image: '/hairwax.webp', price: 199 },
  { name: 'Gatsby', category: 'hairwax', type: 'men', image: 'https://via.placeholder.com/200', price: 150 },
  { name: 'Set Wet', category: 'hairwax', type: 'men', image: 'https://via.placeholder.com/200', price: 120 },
  { name: 'Beardo', category: 'hairwax', type: 'men', image: 'https://via.placeholder.com/200', price: 180 },
  
  // Lipsticks (Women)
  { name: 'MAC', category: 'lipsticks', type: 'women', image: '/lipstick.jfif', price: 1800 },
  { name: 'Maybelline', category: 'lipsticks', type: 'women', image: 'https://via.placeholder.com/200', price: 500 },
  { name: 'Revlon', category: 'lipsticks', type: 'women', image: 'https://via.placeholder.com/200', price: 600 },
  { name: 'Nykaa', category: 'lipsticks', type: 'women', image: 'https://via.placeholder.com/200', price: 400 },
  
  // Nail Polish (Women)
  { name: 'OPI', category: 'nailpolish', type: 'women', image: '/nailpolish.jfif', price: 850 },
  { name: 'Essie', category: 'nailpolish', type: 'women', image: 'https://via.placeholder.com/200', price: 700 },
  { name: 'Sally Hansen', category: 'nailpolish', type: 'women', image: 'https://via.placeholder.com/200', price: 600 },
  { name: 'Lakme', category: 'nailpolish', type: 'women', image: 'https://via.placeholder.com/200', price: 300 },
  
  // Eyeliners (Women)
  { name: 'Urban Decay', category: 'eyeliners', type: 'women', image: '/eyeliner.jpg', price: 1500 },
  { name: 'Maybelline Eyeliner', category: 'eyeliners', type: 'women', image: 'https://via.placeholder.com/200', price: 400 },
  { name: 'Lakme Eyeliner', category: 'eyeliners', type: 'women', image: 'https://via.placeholder.com/200', price: 350 },
  { name: 'Nykaa Eyeliner', category: 'eyeliners', type: 'women', image: 'https://via.placeholder.com/200', price: 300 }
];

const addProducts = async () => {
  try {
    console.log('🔄 Connecting to MongoDB Atlas...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected');
    
    // Remove duplicates first
    console.log('🧹 Removing duplicates...');
    await Product.deleteMany({});
    console.log('✅ Cleared all products');
    
    // Add all products
    console.log('📦 Adding products...');
    for (const product of defaultProducts) {
      const newProduct = new Product(product);
      await newProduct.save();
      console.log(`✅ Added: ${product.name}`);
    }
    
    const total = await Product.countDocuments({ isActive: true });
    console.log(`\n📊 Total products in database: ${total}`);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
  
  process.exit(0);
};

addProducts();