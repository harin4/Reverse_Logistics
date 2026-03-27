const express = require('express');
const router = express.Router();

const {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
} = require('../controllers/order.controller');

const { protect, allow } = require('../middleware/auth.middleware');

// ── DEV MODE (auth disabled for GET) ───────────────────────────────

// ✅ Allow fetching orders without login
router.get('/', getOrders);
router.get('/:id', getOrderById);

// ── KEEP PROTECTED (important actions) ─────────────────────────────

// 🔒 Only logged-in users can create orders
router.post('/', protect, allow('customer', 'business'), createOrder);

// 🔒 Only admin/logistics can update status
router.put('/:id/status', protect, allow('admin', 'logistics'), updateOrderStatus);

module.exports = router;