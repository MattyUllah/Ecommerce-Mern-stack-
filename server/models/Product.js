const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  category: String,
  image: String, // base64 string
});

module.exports = mongoose.model('Product', productSchema);
