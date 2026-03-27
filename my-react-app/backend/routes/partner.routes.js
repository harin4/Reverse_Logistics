const express = require('express');
const router = express.Router();
const { getPartners, getPartnerTasks, createPartner, updatePartner } = require('../controllers/partner.controller');
const { protect, allow } = require('../middleware/auth.middleware');

router.get('/',              protect, allow('admin'), getPartners);
router.post('/',             protect, allow('admin'), createPartner);
router.put('/:id',           protect, allow('admin'), updatePartner);
router.get('/:id/tasks',     protect, allow('admin', 'partner'), getPartnerTasks);

// Partner viewing their own tasks
router.get('/me/tasks', protect, allow('partner'), (req, res, next) => {
  req.params.id = req.user._id.toString();
  next();
}, getPartnerTasks);

module.exports = router;
