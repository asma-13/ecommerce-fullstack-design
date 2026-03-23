const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');

const Product = require('./models/Product');
const User = require('./models/User');
const Order = require('./models/Order');

const MONGODB_URI = process.env.MONGODB_URI;

const connectDB = async () => {
  try {
    let uri = MONGODB_URI;
    
    // Fallback to in-memory server for seamless local development
    if (!uri) {
      console.log('No MONGODB_URI defined. Starting temporary in-memory MongoDB...');
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const mongoServer = await MongoMemoryServer.create();
      uri = mongoServer.getUri();
      console.log('In-memory MongoDB started at', uri);
    }

    await mongoose.connect(uri);
    console.log('MongoDB Connected to', uri);
    await seedDatabase();
  } catch (err) {
    console.error('MongoDB connection error. Please ensure MongoDB is running or MONGODB_URI is set.');
    console.error(err);
    process.exit(1);
  }
};

const seedDatabase = async () => {
  try {
    // Check if users exist
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      console.log('Seeding initial users...');
      const adminHash = await bcrypt.hash('admin123', 10);
      const userHash = await bcrypt.hash('user123', 10);
      
      await User.create([
        { id: 'admin-001', name: "Admin User", email: "admin@shop.com", password: adminHash, role: "admin" },
        { id: 'user-001', name: "Usman Sarwar", email: "user@shop.com", password: userHash, role: "user" }
      ]);
    }

    // Check if products exist
    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      console.log('Seeding initial products...');
      await Product.create([
        // === ELECTRONICS (8) ===
        { id: uuidv4(), name: "Canon Camera EOS 2000, Black 10x zoom", price: 998.00, originalPrice: 1128.00, image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400", description: "Professional DSLR camera with 10x optical zoom.", category: "electronics", stock: 50, brand: "Canon", rating: 7.5, orders: 154, freeShipping: true },
        { id: uuidv4(), name: "GoPro HERO6 4K Action Camera - Black", price: 449.99, originalPrice: 528.00, image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400", description: "Rugged waterproof action camera with 4K60 video.", category: "electronics", stock: 35, brand: "GoPro", rating: 8.2, orders: 312, freeShipping: true },
        { id: uuidv4(), name: "MacBook Pro 14-inch Laptop Silver", price: 1999.00, originalPrice: 2199.00, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400", description: "Apple M2 Pro chip with 12-core CPU.", category: "electronics", stock: 25, brand: "Apple", rating: 9.2, orders: 780, freeShipping: true },
        { id: uuidv4(), name: "Samsung Galaxy Watch5 Pro", price: 449.99, originalPrice: 499.99, image: "https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=400", description: "Advanced GPS smartwatch with body composition analysis.", category: "electronics", stock: 40, brand: "Samsung", rating: 8.0, orders: 425, freeShipping: true },
        { id: uuidv4(), name: "Sony WH-1000XM5 Wireless Headphones", price: 348.00, originalPrice: 399.99, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400", description: "Industry-leading noise canceling.", category: "electronics", stock: 120, brand: "Sony", rating: 9.0, orders: 1250, freeShipping: true },
        { id: uuidv4(), name: "iPad Air 10.9-inch Wi-Fi 256GB", price: 749.00, originalPrice: 799.00, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400", description: "Powered by M1 chip.", category: "electronics", stock: 60, brand: "Apple", rating: 8.8, orders: 630, freeShipping: true },
        { id: uuidv4(), name: "Samsung 65-inch 4K Smart TV QLED", price: 1299.99, originalPrice: 1499.99, image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400", description: "Quantum Dot technology with 100% Color Volume.", category: "electronics", stock: 15, brand: "Samsung", rating: 8.5, orders: 210, freeShipping: true },
        { id: uuidv4(), name: "JBL Flip 6 Portable Bluetooth Speaker", price: 129.95, originalPrice: null, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400", description: "Bold sound with JBL Original Pro Sound.", category: "electronics", stock: 200, brand: "JBL", rating: 8.3, orders: 890, freeShipping: false },

        // === CLOTHES (6) ===
        { id: uuidv4(), name: "Classic Cotton T-Shirt Multi-Pack (3 pcs)", price: 29.99, originalPrice: 45.00, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400", description: "Premium 100% organic cotton t-shirts.", category: "clothes", stock: 300, brand: "Calvin Klein", rating: 7.5, orders: 2100, freeShipping: false },
        { id: uuidv4(), name: "Slim Fit Denim Jeans - Blue Wash", price: 59.99, originalPrice: 79.99, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400", description: "Classic slim fit jeans in medium blue wash.", category: "clothes", stock: 150, brand: "Levi's", rating: 8.0, orders: 1800, freeShipping: false },
        { id: uuidv4(), name: "Wool Blend Winter Overcoat - Charcoal", price: 189.00, originalPrice: 249.00, image: "https://images.unsplash.com/photo-1544923246-77307dd270ce?w=400", description: "Luxuriously warm wool-blend overcoat.", category: "clothes", stock: 45, brand: "Hugo Boss", rating: 8.5, orders: 340, freeShipping: true },
        { id: uuidv4(), name: "Nike Air Max 270 Running Shoes", price: 150.00, originalPrice: null, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400", description: "Lightweight mesh upper with foam midsole.", category: "clothes", stock: 80, brand: "Nike", rating: 8.8, orders: 3200, freeShipping: true },
        { id: uuidv4(), name: "Adidas Ultraboost Light Sneakers", price: 190.00, originalPrice: 230.00, image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400", description: "The lightest Ultraboost ever.", category: "clothes", stock: 65, brand: "Adidas", rating: 9.0, orders: 2800, freeShipping: true },
        { id: uuidv4(), name: "Elegant Summer Floral Dress", price: 49.99, originalPrice: 69.99, image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400", description: "Beautiful floral print midi dress.", category: "clothes", stock: 100, brand: "Zara", rating: 7.8, orders: 560, freeShipping: false },

        // === BAGS (4) ===
        { id: uuidv4(), name: "Canvas Travel Duffel Bag - Navy", price: 79.99, originalPrice: null, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400", description: "Durable waxed canvas duffel.", category: "bags", stock: 60, brand: "Herschel", rating: 7.5, orders: 420, freeShipping: false },
        { id: uuidv4(), name: "Anti-Theft Laptop Backpack USB Port", price: 45.99, originalPrice: 59.99, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400", description: "Water-resistant backpack with hidden zipper.", category: "bags", stock: 140, brand: "Samsonite", rating: 8.2, orders: 1540, freeShipping: true },
        { id: uuidv4(), name: "Leather Messenger Bag for Men", price: 129.00, originalPrice: 159.00, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400", description: "Full grain leather messenger bag.", category: "bags", stock: 35, brand: "Fossil", rating: 8.6, orders: 280, freeShipping: true },
        { id: uuidv4(), name: "Designer Tote Handbag - Rose Gold", price: 89.99, originalPrice: 120.00, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400", description: "Elegant faux leather tote.", category: "bags", stock: 70, brand: "Michael Kors", rating: 7.8, orders: 690, freeShipping: false },

        // === ACCESSORIES (4) ===
        { id: uuidv4(), name: "Premium Leather Bifold Wallet", price: 49.99, originalPrice: null, image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400", description: "Handcrafted genuine leather wallet.", category: "accessories", stock: 90, brand: "Tommy Hilfiger", rating: 7.5, orders: 810, freeShipping: false },
        { id: uuidv4(), name: "Ray-Ban Aviator Classic Sunglasses", price: 163.00, originalPrice: 180.00, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400", description: "Iconic aviator shape with gold metal frame.", category: "accessories", stock: 55, brand: "Ray-Ban", rating: 8.8, orders: 2400, freeShipping: true },
        { id: uuidv4(), name: "Genuine Leather Belt - Brown", price: 34.99, originalPrice: 49.99, image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=400", description: "Full grain Italian leather dress belt.", category: "accessories", stock: 120, brand: "Ralph Lauren", rating: 7.8, orders: 980, freeShipping: false },
        { id: uuidv4(), name: "Casio G-Shock Digital Watch Black", price: 99.99, originalPrice: 120.00, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400", description: "Shock-resistant with 200M water resistance.", category: "accessories", stock: 85, brand: "Casio", rating: 8.5, orders: 3100, freeShipping: true },

        // === HOME (4) ===
        { id: uuidv4(), name: "Smart LED Desk Lamp with Wireless Charging", price: 59.99, originalPrice: 79.99, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400", description: "Touch-controlled LED desk lamp.", category: "home", stock: 75, brand: "Philips", rating: 8.0, orders: 430, freeShipping: false },
        { id: uuidv4(), name: "Instant Pot Duo 7-in-1 Electric Pressure Cooker", price: 89.95, originalPrice: 119.99, image: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=400", description: "7-in-1 multi-use programmable pressure cooker.", category: "home", stock: 40, brand: "Instant Pot", rating: 9.0, orders: 5600, freeShipping: true },
        { id: uuidv4(), name: "Minimalist Ceramic Vase Set (3 pcs)", price: 39.99, originalPrice: null, image: "https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=400", description: "Elegant matte ceramic vases.", category: "home", stock: 95, brand: "West Elm", rating: 7.2, orders: 320, freeShipping: false },
        { id: uuidv4(), name: "Memory Foam Ergonomic Office Chair", price: 299.99, originalPrice: 399.99, image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400", description: "High-back mesh office chair.", category: "home", stock: 20, brand: "Herman Miller", rating: 8.7, orders: 180, freeShipping: true },

        // === SPORTS (4) ===
        { id: uuidv4(), name: "Premium Yoga Mat Non-Slip 6mm", price: 34.99, originalPrice: null, image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400", description: "Eco-friendly TPE yoga mat.", category: "sports", stock: 150, brand: "Manduka", rating: 8.2, orders: 1200, freeShipping: false },
        { id: uuidv4(), name: "Adjustable Dumbbell Set 5-25 lbs", price: 199.99, originalPrice: 249.99, image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400", description: "Space-saving adjustable dumbbells.", category: "sports", stock: 30, brand: "Bowflex", rating: 8.8, orders: 670, freeShipping: true },
        { id: uuidv4(), name: "Hydro Flask Water Bottle 32 oz Insulated", price: 44.95, originalPrice: null, image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400", description: "Double-wall vacuum insulated stainless steel.", category: "sports", stock: 180, brand: "Hydro Flask", rating: 8.5, orders: 4200, freeShipping: false },
        { id: uuidv4(), name: "Fitbit Charge 5 Advanced Fitness Tracker", price: 149.95, originalPrice: 179.95, image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400", description: "Built-in GPS, stress management tools.", category: "sports", stock: 55, brand: "Fitbit", rating: 8.3, orders: 1900, freeShipping: true }
      ]);
    }
    
    // Check if orders exist
    const orderCount = await Order.countDocuments();
    if (orderCount === 0) {
      console.log('Seeding initial orders...');
      const products = await Product.find().limit(10);
      if (products.length >= 2) {
        await Order.create([
          {
            id: 'order-001', userId: 'user-001',
            items: [
              { productId: products[0].id, name: products[0].name, price: products[0].price, qty: 1, image: products[0].image },
              { productId: products[1].id, name: products[1].name, price: products[1].price, qty: 2, image: products[1].image }
            ],
            subtotal: 1694.00, discount: 0, tax: 135.52, total: 1829.52,
            shipping: { name: "Usman Sarwar", address: "123 Main Street", city: "New York", country: "United States", phone: "+1-555-0101" },
            status: "delivered"
          },
          {
            id: 'order-002', userId: 'user-001',
            items: [
              { productId: products[2].id, name: products[2].name, price: products[2].price, qty: 1, image: products[2].image }
            ],
            subtotal: 150.00, discount: 0, tax: 12.00, total: 162.00,
            shipping: { name: "Usman Sarwar", address: "123 Main Street", city: "New York", country: "United States", phone: "+1-555-0101" },
            status: "shipped"
          }
        ]);
      }
    }
  } catch (err) {
    console.error('Seeding error:', err);
  }
};

module.exports = { connectDB, Product, User, Order };
