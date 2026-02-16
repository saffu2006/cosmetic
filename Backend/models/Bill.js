const mongoose = require('mongoose');

const billSchema = new mongoose.Schema({
  userId: String,
  username: String,
  items: [{
    name: String,
    price: Number,
    quantity: Number
  }],
  totalAmount: Number,
  paymentMethod: { type: String, default: 'Cash' },
  status: { type: String, default: 'completed' }
}, {
  timestamps: true,
  strict: false
});

module.exports = mongoose.model('Bill', billSchema);