const fetch = require('node-fetch');

const testAdminCreation = async () => {
  try {
    console.log('🧪 Testing admin creation via API...');
    
    const testAdmin = {
      username: 'testadmin2',
      email: 'testadmin2@test.com',
      password: 'test123',
      emailPassword: 'email123',
      role: 'admin'
    };
    
    const response = await fetch('http://localhost:8000/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testAdmin)
    });
    
    const data = await response.json();
    
    console.log('📊 Response:', data);
    
    if (data.success) {
      console.log('✅ Admin creation successful!');
      console.log('👤 Created admin:', data.user.username, 'with role:', data.user.role);
    } else {
      console.log('❌ Admin creation failed:', data.message);
    }
    
  } catch (error) {
    console.error('🚨 Test error:', error.message);
  }
};

testAdminCreation();