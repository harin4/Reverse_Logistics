const express = require('express');
const router = express.Router();
const {
  getProducts, getProductById, createProduct, updateProduct, deleteProduct,
} = require('../controllers/product.controller');
const { protect, allow } = require('../middleware/auth.middleware');

router.get('/',     getProducts);                                     // Public
router.get('/:id',  getProductById);                                  // Public
router.post('/',    protect, allow('admin'), createProduct);          // Admin only
router.put('/:id',  protect, allow('admin'), updateProduct);          // Admin only
router.delete('/:id', protect, allow('admin'), deleteProduct);        // Admin only

module.exports = router;
