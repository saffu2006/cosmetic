const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  subject: {
    type: String,
    default: ''
  },
  message: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['feedback', 'complaint', 'suggestion', 'compliment'],
    default: 'feedback'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Feedback', feedbackSchema);