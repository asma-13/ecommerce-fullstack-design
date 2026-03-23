const mongoose = require('mongoose');
const connectDB = require('./db');
const Product = require('./models/Product');

const sampleProducts = [
  {
    name: "Canon Camera EOS 2000, Black 10x zoom",
    price: 998.00,
    originalPrice: 1128.00,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400",
    description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, tempor incididunt ut labore et dolore magna aliqua",
    category: "electronics",
    stock: 50,
    brand: "Canon",
    rating: 7.5,
    orders: 154,
    freeShipping: true
  },
  {
    name: "GoPro HERO6 4K Action Camera - Black",
    price: 998.00,
    originalPrice: 1128.00,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400",
    description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco ex ea commodo consequat.",
    category: "electronics",
    stock: 35,
    brand: "GoPro",
    rating: 7.5,
    orders: 154,
    freeShipping: true
  },
  {
    name: "MacBook Pro Laptop Silver",
    price: 998.00,
    originalPrice: 1128.00,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
    description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco.",
    category: "electronics",
    stock: 25,
    brand: "Apple",
    rating: 7.5,
    orders: 154,
    freeShipping: true
  },
  {
    name: "Samsung Galaxy Smartwatch",
    price: 998.00,
    originalPrice: 1128.00,
    image: "https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=400",
    description: "Duis aute irure dolor in reprehenderit in voluptate velit.",
    category: "electronics",
    stock: 40,
    brand: "Samsung",
    rating: 7.5,
    orders: 154,
    freeShipping: true
  },
  {
    name: "T-shirts with multiple colors, for men",
    price: 10.30,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
    description: "Basic comfortable t-shirt for everyday wear",
    category: "clothes",
    stock: 200,
    brand: "Generic",
    rating: 7.5,
    orders: 154,
    freeShipping: false
  },
  {
    name: "Jeans shorts for men blue color",
    price: 10.30,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400",
    description: "Classic jeans shorts perfect for summer",
    category: "clothes",
    stock: 150,
    brand: "Generic",
    rating: 7.0,
    orders: 100,
    freeShipping: false
  },
  {
    name: "Brown winter coat medium size",
    price: 12.50,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1544923246-77307dd270ce?w=400",
    description: "Warm winter coat for cold weather",
    category: "clothes",
    stock: 75,
    brand: "Generic",
    rating: 8.0,
    orders: 230,
    freeShipping: true
  },
  {
    name: "Jeans bag for travel for men",
    price: 34.00,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
    description: "Durable travel bag made from premium denim",
    category: "bags",
    stock: 60,
    brand: "Generic",
    rating: 6.5,
    orders: 87,
    freeShipping: false
  },
  {
    name: "Canon camera black, 100x zoom",
    price: 9.99,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400",
    description: "Professional camera with powerful zoom",
    category: "electronics",
    stock: 30,
    brand: "Canon",
    rating: 8.5,
    orders: 300,
    freeShipping: true
  },
  {
    name: "Headset for gaming with mic",
    price: 8.99,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    description: "High-quality gaming headset with surround sound",
    category: "electronics",
    stock: 120,
    brand: "Sony",
    rating: 7.8,
    orders: 450,
    freeShipping: false
  },
  {
    name: "Smartwatch silver color modern",
    price: 10.30,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    description: "Modern smartwatch with fitness tracking",
    category: "electronics",
    stock: 80,
    brand: "Samsung",
    rating: 9.0,
    orders: 520,
    freeShipping: true
  },
  {
    name: "Blue wallet for men leather material",
    price: 10.30,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400",
    description: "Premium leather wallet in royal blue",
    category: "accessories",
    stock: 90,
    brand: "Generic",
    rating: 6.0,
    orders: 65,
    freeShipping: false
  }
];

async function seed() {
  await connectDB();
  
  // Clear existing products
  await Product.deleteMany({});
  console.log('Cleared existing products');
  
  // Insert sample data
  const inserted = await Product.insertMany(sampleProducts);
  console.log(`Seeded ${inserted.length} products into MongoDB`);
  
  // Show what was inserted
  inserted.forEach(p => {
    console.log(`  ✓ ${p.name} ($${p.price}) [${p.category}] stock: ${p.stock}`);
  });
  
  await mongoose.connection.close();
  console.log('Done! Database connection closed.');
}

seed();
