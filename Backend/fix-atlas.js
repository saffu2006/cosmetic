const https = require('https');

console.log('🔍 Checking MongoDB Atlas connectivity...');

// Get current public IP
const getCurrentIP = () => {
  return new Promise((resolve, reject) => {
    https.get('https://api.ipify.org?format=json', (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        try {
          const ip = JSON.parse(data).ip;
          resolve(ip);
        } catch (error) {
          reject(error);
        }
      });
    }).on('error', reject);
  });
};

const checkAtlasConnection = async () => {
  try {
    const currentIP = await getCurrentIP();
    console.log(`📍 Your current IP address: ${currentIP}`);
    console.log('\n🔧 To fix MongoDB Atlas connection:');
    console.log('1. Go to: https://cloud.mongodb.com/');
    console.log('2. Login with your MongoDB account');
    console.log('3. Select your project and cluster');
    console.log('4. Click "Network Access" in the left menu');
    console.log('5. Click "Add IP Address"');
    console.log(`6. Add this IP: ${currentIP}`);
    console.log('   OR add 0.0.0.0/0 to allow all IPs (less secure)');
    console.log('7. Click "Confirm" and wait 2-3 minutes');
    console.log('\n✅ After whitelisting, restart your server with: npm start');
  } catch (error) {
    console.error('❌ Could not get IP address:', error.message);
    console.log('\n🔧 Manual steps:');
    console.log('1. Go to: https://whatismyipaddress.com/');
    console.log('2. Copy your IP address');
    console.log('3. Add it to MongoDB Atlas Network Access');
  }
};

checkAtlasConnection();