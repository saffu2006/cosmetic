const express = require('express');
const Product = require('../models/Product');
const router = express.Router();

// Get all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find({ isActive: true }).sort({ createdAt: -1 });
    res.json({
      success: true,
      count: products.length,
      products
    });
  } catch (error) {
    res.json({
      success: false,
      message: 'Error fetching products'
    });
  }
});

router.get('/all', async (req, res) => {
  try {
    const products = await Product.find({}).sort({ createdAt: -1 });
    res.json({
      success: true,
      count: products.length,
      products
    });
  } catch (error) {
    res.json({
      success: false,
      message: 'Error fetching products'
    });
  }
});

// Add new product
router.post('/add', async (req, res) => {
  try {
    const { name, price, category, type, image } = req.body;

    const product = new Product({
      name,
      price,
      category,
      type,
      image: image || ''
    });

    await product.save();

    res.json({
      success: true,
      message: 'Product added successfully!',
      product: {
        id: product._id,
        name: product.name,
        price: product.price,
        category: product.category,
        type: product.type
      }
    });
  } catch (error) {
    res.json({
      success: false,
      message: 'Failed to add product'
    });
  }
});

// Delete product
router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.json({
        success: false,
        message: 'Product not found'
      });
    }

    res.json({
      success: true,
      message: 'Product deleted successfully'
    });
  } catch (error) {
    res.json({
      success: false,
      message: 'Error deleting product'
    });
  }
});

module.exports = router;