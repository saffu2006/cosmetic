const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();

// Create bill - Direct MongoDB insertion
router.post('/create', async (req, res) => {
  try {
    const billData = {
      userId: req.body.userId || 'guest',
      username: req.body.username || 'Guest User',
      items: req.body.items || [],
      totalAmount: req.body.totalAmount || 0,
      paymentMethod: req.body.paymentMethod || 'Cash on Delivery',
      status: 'completed',
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    const db = mongoose.connection.db;
    const result = await db.collection('bills').insertOne(billData);
    
    console.log('✅ Bill saved directly to MongoDB:', result.insertedId);
    
    res.json({
      success: true,
      message: 'Bill created successfully!',
      billId: result.insertedId
    });

  } catch (error) {
    console.error('❌ Bill error:', error.message);
    res.json({
      success: false,
      message: 'Failed to create bill. Please try again.'
    });
  }
});

// Get user bills
router.get('/user/:userId', async (req, res) => {
  try {
    const db = mongoose.connection.db;
    const bills = await db.collection('bills').find({ userId: req.params.userId }).sort({ createdAt: -1 }).toArray();
    res.json({
      success: true,
      count: bills.length,
      bills
    });
  } catch (error) {
    res.json({
      success: false,
      message: 'Error fetching bills'
    });
  }
});

// Get all bills (for admin)
router.get('/all', async (req, res) => {
  try {
    const db = mongoose.connection.db;
    const bills = await db.collection('bills').find({}).sort({ createdAt: -1 }).toArray();
    res.json({
      success: true,
      count: bills.length,
      bills
    });
  } catch (error) {
    res.json({
      success: false,
      message: 'Error fetching bills'
    });
  }
});

module.exports = router;