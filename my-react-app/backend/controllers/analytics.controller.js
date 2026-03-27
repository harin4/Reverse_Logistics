const ReturnRequest = require('../models/ReturnRequest.model');
const Order = require('../models/Order.model');
const User = require('../models/User.model');
const SustainabilityMetric = require('../models/SustainabilityMetric.model');

// ── GET /api/analytics/admin  [Admin] ─────────────────────────────────────────
const getAdminAnalytics = async (req, res, next) => {
  try {
    const [totalReturns, totalOrders, totalUsers, totalPartners] = await Promise.all([
      ReturnRequest.countDocuments(),
      Order.countDocuments(),
      User.countDocuments({ role: { $in: ['customer', 'business'] } }),
      User.countDocuments({ role: 'partner' }),
    ]);

    // Returns by status
    const statusBreakdown = await ReturnRequest.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    // Returns by classification
    const classBreakdown = await ReturnRequest.aggregate([
      { $match: { classification: { $ne: null } } },
      { $group: { _id: '$classification', count: { $sum: 1 } } },
    ]);

    // Weekly returns (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const weeklyReturns = await ReturnRequest.aggregate([
      { $match: { createdAt: { $gte: sevenDaysAgo } } },
      {
        $group: {
          _id: { $dayOfWeek: '$createdAt' },
          returns: { $sum: 1 },
          resolved: {
            $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] },
          },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    // Monthly trend (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
    const monthlyTrend = await ReturnRequest.aggregate([
      { $match: { createdAt: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
          value: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);

    // Recovery rate = completed / total
    const completed = await ReturnRequest.countDocuments({ status: 'completed' });
    const recoveryRate = totalReturns > 0 ? +((completed / totalReturns) * 100).toFixed(1) : 0;

    // Pending resolution = not completed/rejected
    const pendingResolution = await ReturnRequest.countDocuments({
      status: { $nin: ['completed', 'rejected'] },
    });

    res.json({
      success: true,
      data: {
        overview: { totalReturns, totalOrders, totalUsers, totalPartners, recoveryRate, pendingResolution },
        statusBreakdown,
        classBreakdown,
        weeklyReturns,
        monthlyTrend,
      },
    });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/analytics/financial  [Admin / Business] ─────────────────────────
const getFinancialAnalytics = async (req, res, next) => {
  try {
    const completedReturns = await ReturnRequest.find({ status: 'completed' })
      .populate('productId', 'name category price');

    const totalRecovered = completedReturns.reduce((sum, r) => sum + (r.refundAmount || 0), 0);
    const totalValue = completedReturns.reduce((sum, r) => sum + (r.productId?.price || 0), 0);

    const pendingRefunds = await ReturnRequest.aggregate([
      { $match: { refundStatus: 'pending' } },
      { $group: { _id: null, total: { $sum: '$refundAmount' } } },
    ]);

    // By category
    const byCategory = await ReturnRequest.aggregate([
      { $match: { status: 'completed' } },
      {
        $lookup: {
          from: 'products',
          localField: 'productId',
          foreignField: '_id',
          as: 'product',
        },
      },
      { $unwind: '$product' },
      {
        $group: {
          _id: '$product.category',
          recovered: { $sum: '$refundAmount' },
          total: { $sum: '$product.price' },
          count: { $sum: 1 },
        },
      },
    ]);

    res.json({
      success: true,
      data: {
        totalRecovered,
        totalValue,
        pendingRefunds: pendingRefunds[0]?.total || 0,
        recoveryRate: totalValue > 0 ? +((totalRecovered / totalValue) * 100).toFixed(1) : 0,
        byCategory,
      },
    });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/analytics/logistics  [Logistics / Admin] ────────────────────────
const getLogisticsAnalytics = async (req, res, next) => {
  try {
    const inTransit = await ReturnRequest.countDocuments({ status: 'in_transit' });
    const pickedUp = await ReturnRequest.countDocuments({ status: 'picked_up' });
    const scheduled = await ReturnRequest.countDocuments({ status: 'pickup_scheduled' });

    // Returns per facility
    const byFacility = await ReturnRequest.aggregate([
      { $match: { assignedFacility: { $ne: null } } },
      { $group: { _id: '$assignedFacility', count: { $sum: 1 } } },
    ]);

    res.json({
      success: true,
      data: { inTransit, pickedUp, scheduled, byFacility },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAdminAnalytics, getFinancialAnalytics, getLogisticsAnalytics };
