const SustainabilityMetric = require('../models/SustainabilityMetric.model');

// ── GET /api/sustainability/me  [Customer / Business] ────────────────────────
const getMyImpact = async (req, res, next) => {
  try {
    const metrics = await SustainabilityMetric.find({ userId: req.user._id })
      .populate('returnId', 'returnId productId classification createdAt')
      .sort({ createdAt: -1 });

    const totals = metrics.reduce(
      (acc, m) => ({
        totalWasteSavedKg: +(acc.totalWasteSavedKg + m.wasteSavedKg).toFixed(2),
        totalCarbonSavedKg: +(acc.totalCarbonSavedKg + m.carbonSavedKg).toFixed(2),
        totalEcoPoints: acc.totalEcoPoints + m.ecoPoints,
        totalReused: acc.totalReused + (m.reused ? 1 : 0),
        totalReturns: acc.totalReturns + 1,
      }),
      { totalWasteSavedKg: 0, totalCarbonSavedKg: 0, totalEcoPoints: 0, totalReused: 0, totalReturns: 0 }
    );

    res.json({ success: true, data: { totals, metrics } });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/sustainability/dashboard  [Admin] ────────────────────────────────
const getAdminDashboard = async (req, res, next) => {
  try {
    const allMetrics = await SustainabilityMetric.find();

    const totals = allMetrics.reduce(
      (acc, m) => ({
        totalWasteSavedKg: +(acc.totalWasteSavedKg + m.wasteSavedKg).toFixed(2),
        totalCarbonSavedKg: +(acc.totalCarbonSavedKg + m.carbonSavedKg).toFixed(2),
        totalEcoPoints: acc.totalEcoPoints + m.ecoPoints,
        totalReused: acc.totalReused + (m.reused ? 1 : 0),
        totalReturns: allMetrics.length,
      }),
      { totalWasteSavedKg: 0, totalCarbonSavedKg: 0, totalEcoPoints: 0, totalReused: 0 }
    );

    // Classification breakdown
    const breakdown = allMetrics.reduce((acc, m) => {
      acc[m.classification] = (acc[m.classification] || 0) + 1;
      return acc;
    }, {});

    // Monthly carbon trend (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const monthly = await SustainabilityMetric.aggregate([
      { $match: { createdAt: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
          carbonSaved: { $sum: '$carbonSavedKg' },
          wasteSaved: { $sum: '$wasteSavedKg' },
          count: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);

    res.json({ success: true, data: { totals, breakdown, monthly } });
  } catch (err) {
    next(err);
  }
};

module.exports = { getMyImpact, getAdminDashboard };
