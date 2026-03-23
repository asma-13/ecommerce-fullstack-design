require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const { connectDB, Product, User, Order } = require('./db');
const { authenticateToken, requireAdmin, generateToken } = require('./auth');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// ===== Connect to MongoDB & Start Server =====
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error("Failed to connect to DB", err);
  process.exit(1);
});

// ===== Serve static frontend in production =====
app.use(express.static(path.join(__dirname, '..', 'client', 'dist')));

// ===== AUTH Routes =====

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ error: 'Name, email and password are required' });
    if (password.length < 6) return res.status(400).json({ error: 'Password must be at least 6 characters' });

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) return res.status(409).json({ error: 'Email already registered' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      id: uuidv4(),
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      role: 'user'
    });

    const token = generateToken(user);
    res.status(201).json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password are required' });

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) return res.status(401).json({ error: 'Invalid email or password' });

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) return res.status(401).json({ error: 'Invalid email or password' });

    const token = generateToken(user);
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/auth/me', authenticateToken, async (req, res) => {
  try {
    const user = await User.findOne({ id: req.user.id });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ id: user.id, name: user.name, email: user.email, role: user.role });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/auth/me', authenticateToken, async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email) return res.status(400).json({ error: 'Name and email are required' });

    const user = await User.findOne({ id: req.user.id });
    if (!user) return res.status(404).json({ error: 'User not found' });

    if (email.toLowerCase() !== user.email) {
      const existing = await User.findOne({ email: email.toLowerCase() });
      if (existing) return res.status(409).json({ error: 'Email already in use' });
    }

    user.name = name;
    user.email = email.toLowerCase();

    if (password) {
      if (password.length < 6) return res.status(400).json({ error: 'Password must be at least 6 characters' });
      const hashedPassword = await bcrypt.hash(password, 10);
      user.password = hashedPassword;
    }

    await User.findOneAndUpdate(
      { id: req.user.id },
      { name: user.name, email: user.email, ...(password && { password: user.password }) }
    );
    
    res.json({ id: user.id, name: user.name, email: user.email, role: user.role });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ===== CRUD Routes for Products =====

app.get('/api/products', async (req, res) => {
  try {
    const { search, category } = req.query;
    let query = {};
    
    // Add category filter if provided
    if (category && category !== 'All category') {
      query.category = new RegExp(`^${category}$`, 'i'); // case-insensitive exact match
    }

    // Add search filter if provided
    if (search) {
      const regex = new RegExp(search, 'i');
      query.$or = [{ name: regex }, { category: regex }, { brand: regex }];
    }

    const products = await Product.find(query);
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findOne({ id: req.params.id });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/products', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { name, price } = req.body;
    if (!name || price === undefined) return res.status(400).json({ error: 'Name and price are required' });

    const product = await Product.create({
      id: uuidv4(),
      name: req.body.name,
      price: Number(req.body.price),
      originalPrice: req.body.originalPrice || null,
      image: req.body.image || '',
      description: req.body.description || '',
      category: req.body.category || 'general',
      stock: Number(req.body.stock) || 0,
      brand: req.body.brand || '',
      rating: Number(req.body.rating) || 0,
      orders: Number(req.body.orders) || 0,
      freeShipping: req.body.freeShipping || false
    });
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.put('/api/products/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const updated = await Product.findOneAndUpdate({ id: req.params.id }, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: 'Product not found' });
    res.json(updated);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/products/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const deleted = await Product.findOneAndDelete({ id: req.params.id });
    if (!deleted) return res.status(404).json({ error: 'Product not found' });
    res.json({ message: 'Product deleted', product: deleted });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/categories', async (req, res) => {
  try {
    const categories = await Product.distinct('category');
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ===== ORDER Routes =====

app.post('/api/orders', authenticateToken, async (req, res) => {
  try {
    const { items, shipping } = req.body;
    if (!items || !items.length) return res.status(400).json({ error: 'Order must contain at least one item' });
    if (!shipping || !shipping.name || !shipping.address || !shipping.city) {
      return res.status(400).json({ error: 'Shipping name, address, and city are required' });
    }

    const subtotal = items.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const tax = +(subtotal * 0.08).toFixed(2);
    const discount = subtotal > 200 ? 60 : 0;
    const total = +(subtotal - discount + tax).toFixed(2);

    const order = await Order.create({
      id: uuidv4(),
      userId: req.user.id,
      items: items.map(item => ({
        productId: item.id,
        name: item.name,
        price: item.price,
        qty: item.qty,
        image: item.image || ''
      })),
      subtotal: +subtotal.toFixed(2),
      discount,
      tax,
      total,
      shipping,
      status: 'pending'
    });

    // Decrement stock for each item asynchronously
    for (const item of items) {
      await Product.findOneAndUpdate(
        { id: item.id, stock: { $gte: item.qty } },
        { 
          $inc: { stock: -item.qty, orders: item.qty } 
        }
      );
    }

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/orders', authenticateToken, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/orders/:id', authenticateToken, async (req, res) => {
  try {
    const order = await Order.findOne({ id: req.params.id });
    if (!order) return res.status(404).json({ error: 'Order not found' });
    if (order.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/admin/orders', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).lean();
    
    // Attach user info to each order
    const enriched = await Promise.all(orders.map(async (order) => {
      const user = await User.findOne({ id: order.userId });
      return { 
        ...order, 
        userName: user ? user.name : 'Unknown', 
        userEmail: user ? user.email : '' 
      };
    }));
    
    res.json(enriched);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/admin/orders/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const updated = await Order.findOneAndUpdate(
      { id: req.params.id },
      { status: req.body.status },
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: 'Order not found' });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ===== SPA Fallback — serve index.html for client routes =====
app.use((req, res, next) => {
  if (req.method === 'GET' && !req.path.startsWith('/api')) {
    const indexPath = path.join(__dirname, '..', 'client', 'dist', 'index.html');
    res.sendFile(indexPath, (err) => {
      if (err) next();
    });
  } else {
    next();
  }
});

// Removed old start block
