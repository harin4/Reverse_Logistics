const express = require('express');
const router = express.Router();
const { getMyImpact, getAdminDashboard } = require('../controllers/sustainability.controller');
const { protect, allow } = require('../middleware/auth.middleware');

router.get('/me',        protect, getMyImpact);
router.get('/dashboard', protect, allow('admin'), getAdminDashboard);

module.exports = router;
