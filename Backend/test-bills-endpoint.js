const fetch = require('node-fetch');

const testBillsEndpoint = async () => {
  try {
    console.log('🧪 Testing bills endpoint...');
    
    const testBill = {
      userId: 'test123',
      username: 'Test User',
      items: [
        {
          name: 'Test Product',
          price: 100,
          quantity: 2
        }
      ],
      totalAmount: 200
    };
    
    console.log('📤 Sending:', JSON.stringify(testBill, null, 2));
    
    const response = await fetch('http://localhost:8000/api/bills/create', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testBill)
    });
    
    const result = await response.json();
    console.log('📥 Response:', JSON.stringify(result, null, 2));
    
    if (result.success) {
      console.log('✅ Bill creation successful!');
    } else {
      console.log('❌ Bill creation failed:', result.message);
    }
    
  } catch (error) {
    console.error('🚨 Test error:', error.message);
  }
};

testBillsEndpoint();