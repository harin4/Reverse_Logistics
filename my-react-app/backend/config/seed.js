/**
 * Seed script – populates the DB with demo data
 * Run: node config/seed.js
 */

require('dotenv').config({ path: './.env' });
const mongoose = require('mongoose');

const User = require('../models/User.model');
const Product = require('../models/Product.model');
const Order = require('../models/Order.model');
const ReturnRequest = require('../models/ReturnRequest.model');

// ✅ Use local MongoDB
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ecoloop';

async function seed() {
  try {
    // ✅ Connect with better options
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB (Local)');

    // ✅ Clear existing data safely
    await Promise.all([
      User.deleteMany({}),
      Product.deleteMany({}),
      Order.deleteMany({}),
      ReturnRequest.deleteMany({}),
    ]);
    console.log('🗑 Cleared existing collections');

    // ── Users ─────────────────────────────────────────
    const users = await User.insertMany([
      { name: 'Platform Admin', email: 'admin@ecoloop.io', password: 'demo1234', role: 'admin' },
      { name: 'Jordan Lee', email: 'customer@ecoloop.io', password: 'demo1234', role: 'customer' },
      { name: 'Aisha Patel', email: 'customer2@ecoloop.io', password: 'demo1234', role: 'customer' },
      { name: 'Business User', email: 'business@ecoloop.io', password: 'demo1234', role: 'business' },
      { name: 'GreenFix Solutions', email: 'partner@ecoloop.io', password: 'demo1234', role: 'partner', partnerType: 'Repair', city: 'Chennai' },
      { name: 'FastLogix Express', email: 'logistics@ecoloop.io', password: 'demo1234', role: 'logistics', city: 'Mumbai' },
      { name: 'EcoRefurb Ltd.', email: 'partner2@ecoloop.io', password: 'demo1234', role: 'partner', partnerType: 'Refurb', city: 'Bangalore' },
      { name: 'TechRecycle Corp', email: 'partner3@ecoloop.io', password: 'demo1234', role: 'partner', partnerType: 'Recycle', city: 'Hyderabad' },
    ]);

    console.log(`👤 Seeded ${users.length} users`);

    // ── Products ──────────────────────────────────────
    const products = await Product.insertMany([
      { name: 'Laptop Pro 15"', price: 74999, category: 'Electronics', stock: 25, description: 'High-performance laptop' },
      { name: 'Wireless Headphones', price: 6499, category: 'Electronics', stock: 60, description: 'Noise-cancelling BT headphones' },
      { name: 'Smart TV 55"', price: 42999, category: 'Electronics', stock: 15, description: '4K UHD Smart TV' },
      { name: 'Coffee Maker', price: 4999, category: 'Appliances', stock: 40, description: 'Auto-drip coffee maker' },
      { name: 'Gaming Console', price: 29999, category: 'Electronics', stock: 20, description: 'Next-gen console' },
      { name: 'Tablet Air', price: 32999, category: 'Electronics', stock: 30, description: '10.9-inch tablet' },
      { name: 'Robot Vacuum', price: 14999, category: 'Appliances', stock: 18, description: 'Robot vacuum cleaner' },
      { name: 'Air Purifier', price: 8999, category: 'Appliances', stock: 22, description: 'HEPA purifier' },
    ]);

    console.log(`📦 Seeded ${products.length} products`);

    const [, customer1, customer2] = users;

    // ── Orders ────────────────────────────────────────
    const orders = await Order.insertMany([
      {
        userId: customer1._id,
        items: [{ productId: products[0]._id, quantity: 1, priceAtPurchase: products[0].price }],
        totalAmount: products[0].price,
        status: 'delivered',
        deliveredAt: new Date('2024-03-10'),
      },
      {
        userId: customer1._id,
        items: [{ productId: products[1]._id, quantity: 1, priceAtPurchase: products[1].price }],
        totalAmount: products[1].price,
        status: 'delivered',
        deliveredAt: new Date('2024-03-08'),
      },
      {
        userId: customer2._id,
        items: [{ productId: products[2]._id, quantity: 1, priceAtPurchase: products[2].price }],
        totalAmount: products[2].price,
        status: 'delivered',
        deliveredAt: new Date('2024-03-05'),
      },
    ]);

    console.log(`🛒 Seeded ${orders.length} orders`);

    // ── Return Requests ───────────────────────────────
    await ReturnRequest.insertMany([
      {
        returnId: 'RT-8821',
        orderId: orders[0]._id,
        userId: customer1._id,
        productId: products[0]._id,
        reason: 'defective',
        description: 'Screen flickering issue',
        conditionScore: 3,
        status: 'in_transit',
      },
    ]);

    console.log('📬 Seeded return requests');

    console.log('\n🎉 Seed complete!');

    await mongoose.disconnect();
    process.exit();
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
}

seed();