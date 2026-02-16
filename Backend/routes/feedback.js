const express = require('express');
const Feedback = require('../models/Feedback');
const router = express.Router();

// Submit feedback
router.post('/submit', async (req, res) => {
  try {
    const { name, email, subject, message, type } = req.body;

    const feedback = new Feedback({
      name,
      email,
      subject: subject || '',
      message,
      type: type || 'feedback'
    });

    await feedback.save();

    res.json({
      success: true,
      message: 'Feedback submitted successfully!',
      feedback: {
        id: feedback._id,
        name: feedback.name,
        type: feedback.type,
        createdAt: feedback.createdAt
      }
    });

  } catch (error) {
    res.json({
      success: false,
      message: 'Failed to submit feedback. Please try again.'
    });
  }
});

// Get all feedback (for admin)
router.get('/all', async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: feedbacks.length,
      feedbacks
    });
  } catch (error) {
    res.json({
      success: false,
      message: 'Error fetching feedback'
    });
  }
});

module.exports = router;