const ReturnRequest = require('../models/ReturnRequest.model');
const Order = require('../models/Order.model');
const Product = require('../models/Product.model');
const SustainabilityMetric = require('../models/SustainabilityMetric.model');
const { calculateImpact, classifyReturn, routeToFacility } = require('../utils/sustainability.util');

// ── Helper: append status to audit trail ─────────────────────────────────────
function pushHistory(returnDoc, status, userId, note = '') {
  returnDoc.statusHistory.push({ status, changedBy: userId, note, changedAt: new Date() });
}

// ── POST /api/returns ─────────────────────────────────────────────────────────
// Customer initiates a return
const createReturn = async (req, res, next) => {
  try {
    const { orderId, productId, reason, description, pickup, images } = req.body;

    // Validate the order exists and belongs to this user
    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    if (order.userId.toString() !== req.user._id.toString())
      return res.status(403).json({ success: false, message: 'Forbidden: not your order' });
    if (order.status !== 'delivered')
      return res.status(400).json({ success: false, message: 'Can only return delivered orders' });

    // Check product is actually in this order
    const hasProduct = order.items.some((i) => i.productId.toString() === productId);
    if (!hasProduct)
      return res.status(400).json({ success: false, message: 'Product not found in this order' });

    // Prevent duplicate return for same product+order
    const existing = await ReturnRequest.findOne({ orderId, productId, userId: req.user._id });
    if (existing)
      return res.status(400).json({ success: false, message: 'Return already initiated for this product' });

    const returnRequest = await ReturnRequest.create({
      orderId,
      userId: req.user._id,
      productId,
      reason,
      description,
      images: images || [],
      pickup: pickup || {},
      status: 'requested',
    });

    pushHistory(returnRequest, 'requested', req.user._id, 'Return initiated by customer');
    await returnRequest.save();

    // Update order status
    order.status = 'returned';
    await order.save();

    res.status(201).json({ success: true, data: returnRequest });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/returns ──────────────────────────────────────────────────────────
// Admin/logistics → all; Customer/business → own only
const getReturns = async (req, res, next) => {
  try {
    const { status, classification, search } = req.query;
    const filter = {};

    if (!['admin', 'logistics'].includes(req.user.role)) filter.userId = req.user._id;
    if (status) filter.status = status;
    if (classification) filter.classification = classification;

    let query = ReturnRequest.find(filter)
      .populate('userId', 'name email city')
      .populate('productId', 'name category price imageUrl')
      .populate('orderId', 'totalAmount createdAt')
      .sort({ createdAt: -1 });

    const returns = await query;

    // Text search on product name or returnId
    const filtered = search
      ? returns.filter(
          (r) =>
            r.returnId?.toLowerCase().includes(search.toLowerCase()) ||
            r.productId?.name?.toLowerCase().includes(search.toLowerCase())
        )
      : returns;

    res.json({ success: true, count: filtered.length, data: filtered });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/returns/:id ──────────────────────────────────────────────────────
const getReturnById = async (req, res, next) => {
  try {
    const ret = await ReturnRequest.findById(req.params.id)
      .populate('userId', 'name email')
      .populate('productId', 'name category price imageUrl')
      .populate('orderId')
      .populate('assignedPartnerId', 'name email partnerType city');

    if (!ret) return res.status(404).json({ success: false, message: 'Return not found' });

    if (req.user.role === 'customer' && ret.userId._id.toString() !== req.user._id.toString())
      return res.status(403).json({ success: false, message: 'Forbidden' });

    res.json({ success: true, data: ret });
  } catch (err) {
    next(err);
  }
};

// ── PUT /api/returns/:id/schedule-pickup  [Admin / Logistics] ─────────────────
const schedulePickup = async (req, res, next) => {
  try {
    const { date, timeSlot, address, assignedAgentId } = req.body;
    const ret = await ReturnRequest.findById(req.params.id);
    if (!ret) return res.status(404).json({ success: false, message: 'Return not found' });

    ret.pickup = { date, timeSlot, address, assignedAgentId, confirmedAt: new Date() };
    ret.status = 'pickup_scheduled';
    pushHistory(ret, 'pickup_scheduled', req.user._id, `Pickup scheduled for ${timeSlot}`);
    await ret.save();

    res.json({ success: true, data: ret });
  } catch (err) {
    next(err);
  }
};

// ── PUT /api/returns/:id/pickup  [Partner / Logistics] ───────────────────────
const markPickedUp = async (req, res, next) => {
  try {
    const ret = await ReturnRequest.findById(req.params.id);
    if (!ret) return res.status(404).json({ success: false, message: 'Return not found' });

    ret.status = 'picked_up';
    ret.pickup.pickedUpAt = new Date();
    pushHistory(ret, 'picked_up', req.user._id, 'Item picked up from customer');
    await ret.save();

    res.json({ success: true, data: ret });
  } catch (err) {
    next(err);
  }
};

// ── PUT /api/returns/:id/inspect  [Partner] ──────────────────────────────────
// Partner provides condition score after physical inspection
const inspectReturn = async (req, res, next) => {
  try {
    const { conditionScore, inspectionNotes } = req.body;
    if (!conditionScore || conditionScore < 1 || conditionScore > 5)
      return res.status(400).json({ success: false, message: 'conditionScore must be 1–5' });

    const ret = await ReturnRequest.findById(req.params.id);
    if (!ret) return res.status(404).json({ success: false, message: 'Return not found' });

    ret.conditionScore = conditionScore;
    ret.status = 'inspected';
    pushHistory(ret, 'inspected', req.user._id, inspectionNotes || `Score: ${conditionScore}/5`);
    await ret.save();

    res.json({ success: true, data: ret });
  } catch (err) {
    next(err);
  }
};

// ── PUT /api/returns/:id/classify  [Admin] ────────────────────────────────────
// Admin classifies the item (or system auto-classifies from conditionScore)
const classifyItem = async (req, res, next) => {
  try {
    const ret = await ReturnRequest.findById(req.params.id).populate('productId', 'category');
    if (!ret) return res.status(404).json({ success: false, message: 'Return not found' });

    // Use provided classification OR auto-compute
    const classification =
      req.body.classification || classifyReturn(ret.conditionScore, ret.reason);

    ret.classification = classification;
    ret.status = 'classified';
    pushHistory(ret, 'classified', req.user._id, `Classified as: ${classification}`);
    await ret.save();

    res.json({ success: true, data: ret, autoClassified: !req.body.classification });
  } catch (err) {
    next(err);
  }
};

// ── PUT /api/returns/:id/route  [Admin] ───────────────────────────────────────
const routeItem = async (req, res, next) => {
  try {
    const ret = await ReturnRequest.findById(req.params.id);
    if (!ret) return res.status(404).json({ success: false, message: 'Return not found' });
    if (!ret.classification)
      return res.status(400).json({ success: false, message: 'Item must be classified first' });

    const facility = req.body.assignedFacility || routeToFacility(ret.classification);
    ret.assignedFacility = facility;
    ret.assignedPartnerId = req.body.assignedPartnerId || null;
    ret.status = 'routed';
    pushHistory(ret, 'routed', req.user._id, `Routed to: ${facility}`);
    await ret.save();

    res.json({ success: true, data: ret });
  } catch (err) {
    next(err);
  }
};

// ── PUT /api/returns/:id/complete  [Admin / Partner] ─────────────────────────
// Marks return complete AND auto-generates sustainability record
const completeReturn = async (req, res, next) => {
  try {
    const ret = await ReturnRequest.findById(req.params.id).populate('productId', 'name category price');
    if (!ret) return res.status(404).json({ success: false, message: 'Return not found' });
    if (!ret.classification)
      return res.status(400).json({ success: false, message: 'Item must be classified before completion' });

    ret.status = 'completed';
    ret.completedAt = new Date();
    ret.refundAmount = req.body.refundAmount || 0;
    ret.refundStatus = req.body.refundStatus || 'approved';
    pushHistory(ret, 'completed', req.user._id, 'Return process completed');
    await ret.save();

    // ── Auto-generate sustainability record ──────────────────────────────────
    const { wasteSavedKg, carbonSavedKg, ecoPoints, reused } = calculateImpact({
      classification: ret.classification,
      conditionScore: ret.conditionScore || 3,
      productCategory: ret.productId?.category || 'Other',
    });

    const metric = await SustainabilityMetric.create({
      returnId: ret._id,
      userId: ret.userId,
      classification: ret.classification,
      wasteSavedKg,
      carbonSavedKg,
      ecoPoints,
      reused,
      calculationBasis: {
        conditionScore: ret.conditionScore,
        classification: ret.classification,
        productCategory: ret.productId?.category,
      },
    });

    // If resell → re-add to inventory as refurbished product
    if (ret.classification === 'resell' && ret.productId) {
      await Product.findByIdAndUpdate(ret.productId._id, {
        $inc: { stock: 1 },
        isRefurbished: true,
        originalReturnId: ret._id,
      });
    }

    res.json({ success: true, data: ret, sustainabilityImpact: metric });
  } catch (err) {
    next(err);
  }
};

// ── PUT /api/returns/:id/reject  [Admin] ──────────────────────────────────────
const rejectReturn = async (req, res, next) => {
  try {
    const ret = await ReturnRequest.findById(req.params.id);
    if (!ret) return res.status(404).json({ success: false, message: 'Return not found' });

    ret.status = 'rejected';
    ret.refundStatus = 'rejected';
    pushHistory(ret, 'rejected', req.user._id, req.body.reason || 'Rejected by admin');
    await ret.save();

    res.json({ success: true, data: ret });
  } catch (err) {
    next(err);
  }
};

module.exports = {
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
};
