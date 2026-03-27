const Order = require('../models/Order.model');
const Product = require('../models/Product.model');

// ── POST /api/orders ──────────────────────────────────────────────────────────
const createOrder = async (req, res, next) => {
  try {
    const { items, deliveryAddress } = req.body;
    if (!items || items.length === 0)
      return res.status(400).json({ success: false, message: 'No items in order' });

    let totalAmount = 0;
    const enrichedItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product || !product.isActive)
        return res.status(404).json({ success: false, message: `Product ${item.productId} not found` });
      if (product.stock < item.quantity)
        return res.status(400).json({ success: false, message: `Insufficient stock for ${product.name}` });

      enrichedItems.push({ productId: product._id, quantity: item.quantity, priceAtPurchase: product.price });
      totalAmount += product.price * item.quantity;

      // Deduct stock
      product.stock -= item.quantity;
      await product.save();
    }

    const order = await Order.create({
      userId: req.user._id,
      items: enrichedItems,
      totalAmount,
      deliveryAddress,
    });

    res.status(201).json({ success: true, data: order });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/orders  (own orders for customer, all for admin) ─────────────────
const getOrders = async (req, res, next) => {
  try {
    const filter = ['admin', 'logistics'].includes(req.user.role) ? {} : { userId: req.user._id };
    const orders = await Order.find(filter)
      .populate('userId', 'name email')
      .populate('items.productId', 'name category price')
      .sort({ createdAt: -1 });
    res.json({ success: true, count: orders.length, data: orders });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/orders/:id ───────────────────────────────────────────────────────
const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('userId', 'name email')
      .populate('items.productId', 'name category price imageUrl');

    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

    // Customers can only see their own orders
    if (req.user.role === 'customer' && order.userId._id.toString() !== req.user._id.toString())
      return res.status(403).json({ success: false, message: 'Forbidden' });

    res.json({ success: true, data: order });
  } catch (err) {
    next(err);
  }
};

// ── PUT /api/orders/:id/status  [Admin / Logistics] ──────────────────────────
const updateOrderStatus = async (req, res, next) => {
  try {
    const { status, deliveredAt } = req.body;
    const update = { status };
    if (status === 'delivered') update.deliveredAt = deliveredAt || new Date();

    const order = await Order.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true });
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    res.json({ success: true, data: order });
  } catch (err) {
    next(err);
  }
};

module.exports = { createOrder, getOrders, getOrderById, updateOrderStatus };
