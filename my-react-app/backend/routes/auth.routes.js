const express = require('express');
const router = express.Router();

const { login } = require('../controllers/auth.controller');

// 🔐 Login OR Register (auto)
router.post('/login', login);

module.exports = router;