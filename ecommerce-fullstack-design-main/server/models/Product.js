const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  originalPrice: { type: Number, default: null },
  image: { type: String, default: '' },
  description: { type: String, default: '' },
  category: { type: String, default: 'general' },
  stock: { type: Number, default: 0 },
  brand: { type: String, default: '' },
  rating: { type: Number, default: 0 },
  orders: { type: Number, default: 0 },
  freeShipping: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
