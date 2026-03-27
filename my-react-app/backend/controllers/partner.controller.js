const User = require('../models/User.model');
const ReturnRequest = require('../models/ReturnRequest.model');

// ── GET /api/partners  [Admin] ─────────────────────────────────────────────────
const getPartners = async (req, res, next) => {
  try {
    const { type, city } = req.query;
    const filter = { role: 'partner' };
    if (type) filter.partnerType = type;
    if (city) filter.city = { $regex: city, $options: 'i' };

    const partners = await User.find(filter).select('-password');
    res.json({ success: true, count: partners.length, data: partners });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/partners/:id/tasks  [Partner / Admin] ───────────────────────────
// All returns assigned to this partner
const getPartnerTasks = async (req, res, next) => {
  try {
    const partnerId = req.params.id || req.user._id;

    // Partners can only see their own tasks
    if (req.user.role === 'partner' && partnerId.toString() !== req.user._id.toString())
      return res.status(403).json({ success: false, message: 'Forbidden' });

    const tasks = await ReturnRequest.find({ assignedPartnerId: partnerId })
      .populate('productId', 'name category imageUrl')
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: tasks.length, data: tasks });
  } catch (err) {
    next(err);
  }
};

// ── POST /api/partners  [Admin] ───────────────────────────────────────────────
const createPartner = async (req, res, next) => {
  try {
    const { name, email, password, partnerType, city } = req.body;
    const partner = await User.create({ name, email, password, role: 'partner', partnerType, city });
    res.status(201).json({ success: true, data: { _id: partner._id, name: partner.name, email: partner.email, partnerType: partner.partnerType, city: partner.city } });
  } catch (err) {
    next(err);
  }
};

// ── PUT /api/partners/:id  [Admin] ────────────────────────────────────────────
const updatePartner = async (req, res, next) => {
  try {
    const allowed = ['name', 'partnerType', 'city', 'isActive'];
    const updates = Object.fromEntries(Object.entries(req.body).filter(([k]) => allowed.includes(k)));
    const partner = await User.findByIdAndUpdate(req.params.id, updates, { new: true }).select('-password');
    if (!partner) return res.status(404).json({ success: false, message: 'Partner not found' });
    res.json({ success: true, data: partner });
  } catch (err) {
    next(err);
  }
};

module.exports = { getPartners, getPartnerTasks, createPartner, updatePartner };
