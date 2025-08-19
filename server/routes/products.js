const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Get all or filtered products
router.get('/', async (req, res) => {
  const { category, search } = req.query;

  let filter = {};
  if (category) filter.category = category;
  if (search) filter.name = new RegExp(search, 'i');

  try {
    const products = await Product.find(filter);
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// Add product
router.post('/', async (req, res) => {
  try {
    const { name, price, category, image } = req.body;

    if (!name || !price || !category || !image) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const newProduct = new Product({ name, price, category, image });
    await newProduct.save();
    res.json(newProduct);
  } catch (err) {
    console.error('Error adding product:', err);
    res.status(500).json({ error: 'Server error while adding product' });
  }
});

// Delete product
router.delete('/:id', async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

module.exports = router;
