const mongoose = require('mongoose');
require('dotenv').config();

const Product = require('./models/Product');

const productImages = {
  // Perfumes
  'Chanel': 'https://arabianaroma.in/cdn/shop/files/aventus_5.png?v=1751708772&width=2048',
  'Dior': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTo_h2rK5XLw-r1G34YYWg43cs35bC0MPIQhA&s',
  'Tom Ford': 'https://momperfume.in/cdn/shop/files/20250206-212907.jpg?v=1738857578',
  'Versace': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqR_L0CUIfK3rkfKUM12u9Ti7m6hZb70NFGQ&s',
  
  // Moisturizers
  'Neutrogena': 'https://images-na.ssl-images-amazon.com/images/I/71S8HLAVwIL._UL500_.jpg',
  'Olay': 'https://m.media-amazon.com/images/I/61Ngc7WyUKL._AC_UF1000,1000_QL80_.jpg',
  'Cetaphil': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrNhKTLxJnrRAlUiAtT5BWjjtEN5HVxPdd4g&s',
  "L'Oreal": 'https://rukminim2.flixcart.com/image/480/480/jp02t8w0/face-wash/7/f/f/150-men-expert-pure-power-daily-charcoal-l-oreal-paris-original-imafbc98hvft8m6g.jpeg?q=90',
  
  // Hair Wax
  'American Crew': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQofFG0II0s-nB1mMPSStlSrJYXYab1awIctg&s',
  'Gatsby': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAue8Ih1hUtA6H9nU9PrvRtCyWnp8BTyCgWA&s',
  'Set Wet': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTh7V6qSxW1i85OgwFdrPKjvcAKcZl-WolSuw&s',
  'Beardo': 'https://www.jiomart.com/images/product/original/491281184/brylcreem-dri-damage-protect-hair-gel-75-g-product-images-o491281184-p491281184-1-202307261139.jpg?im=Resize=(420,420)',
  
  // Lipsticks
  'MAC': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfMcHyUpSSY_Mb0VKS6A6THYiSumN-y7Agaw&s',
  'Maybelline': 'https://m.media-amazon.com/images/I/6146DoFc9xL._AC_UF1000,1000_QL80_.jpg',
  'Revlon': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGk7m6F1wyslZknkEQkHlynD8Co3SaTLDHuQ&s',
  'Nykaa': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3JwZPgYYBqSbdfQpsR-diGjrHcd-aLL4VdA&s',
  
  // Nail Polish
  'OPI': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy1iGOa2j9_XGZbNSjiY7-oZMa8SZVMC1Vdg&s',
  'Essie': 'https://m.media-amazon.com/images/I/61sRKVfteiL._AC_UF1000,1000_QL80_.jpg',
  'Sally Hansen': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkW-Ra-coxc2UeXZPsnnZb1tZbAyrRC1oCfg&s',
  'Lakme': 'https://media-uk.landmarkshops.in/cdn-cgi/image/h=550,w=550,q=85,fit=cover/lifestyle/0780510449999-1000000499579_01-2100.jpg',
  
  // Eyeliners
  'Urban Decay': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtgStRKicpvTwoyDpTOrPURZ7u4NevS1Qc_A&s',
  'Maybelline Eyeliner': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhetIXh4N9t-vXDo7QzofCDdp-LsvruTqefg&s',
  'Lakme Eyeliner': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTCfqNe2cEzTKwJXz3qYLN7PaMlAonrdBMmA&s',
  'Nykaa Eyeliner': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqFCIwhG6gszpkeGzAd2RTgIM2MWI7DqC4lQ&s'
};

const updateImages = async () => {
  try {
    console.log('🔄 Updating product images...');
    
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB connected');
    
    const products = await Product.find({});
    let updated = 0;
    
    for (const product of products) {
      if (productImages[product.name]) {
        product.image = productImages[product.name];
        await product.save();
        console.log(`✅ Updated: ${product.name}`);
        updated++;
      } else {
        console.log(`⏭️  Skipped: ${product.name} (no image mapping)`);
      }
    }
    
    console.log(`\n📊 Updated ${updated} products`);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
  
  process.exit(0);
};

updateImages();