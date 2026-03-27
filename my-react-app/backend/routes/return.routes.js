const express = require('express');
const router = express.Router();
const {
  createReturn,
  getReturns,
  getReturnById,
  schedulePickup,
  markPickedUp,
  inspectReturn,
  classifyItem,
  routeItem,
  completeReturn,
  rejectReturn,
} = require('../controllers/return.controller');
const { protect, allow } = require('../middleware/auth.middleware');

// Base CRUD
router.post('/',    protect, allow('customer', 'business'), createReturn);
router.get('/',     protect, getReturns);
router.get('/:id',  protect, getReturnById);

// ── State machine transitions ─────────────────────────────────────────────────
// Admin / Logistics → schedule pickup
router.put('/:id/schedule-pickup', protect, allow('admin', 'logistics'), schedulePickup);

// Partner → confirm item picked up
router.put('/:id/pickup',   protect, allow('partner', 'logistics'), markPickedUp);

// Partner → submit inspection score
router.put('/:id/inspect',  protect, allow('partner', 'admin'), inspectReturn);

// Admin → classify (or auto-classify)
router.put('/:id/classify', protect, allow('admin'), classifyItem);

// Admin → route to facility
router.put('/:id/route',    protect, allow('admin'), routeItem);

// Admin / Partner → mark complete + generate sustainability record
router.put('/:id/complete', protect, allow('admin', 'partner'), completeReturn);

// Admin → reject return
router.put('/:id/reject',   protect, allow('admin'), rejectReturn);

module.exports = router;
