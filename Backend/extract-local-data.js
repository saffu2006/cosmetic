// Run this in your browser console on your frontend to get localStorage data
console.log('=== COPY THIS DATA ===');
const users = JSON.parse(localStorage.getItem('cosmeticStoreUsers') || '[]');
console.log('localStorage users:', JSON.stringify(users, null, 2));
console.log('=== END DATA ===');