const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  productId: String,
  name: String,
  price: Number,
  qty: Number,
  image: String
});

const shippingSchema = new mongoose.Schema({
  name: String,
  address: String,
  city: String,
  country: String,
  phone: String
});

const orderSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  userId: { type: String, required: true },
  items: [itemSchema],
  subtotal: Number,
  discount: Number,
  tax: Number,
  total: Number,
  shipping: shippingSchema,
  status: { type: String, enum: ['pending', 'shipped', 'delivered', 'cancelled'], default: 'pending' },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
