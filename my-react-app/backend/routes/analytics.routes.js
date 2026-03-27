const express = require('express');
const router = express.Router();
const { getAdminAnalytics, getFinancialAnalytics, getLogisticsAnalytics } = require('../controllers/analytics.controller');
const { protect, allow } = require('../middleware/auth.middleware');

router.get('/admin',     protect, allow('admin'), getAdminAnalytics);
router.get('/financial', protect, allow('admin', 'business'), getFinancialAnalytics);
router.get('/logistics', protect, allow('admin', 'logistics'), getLogisticsAnalytics);

module.exports = router;
