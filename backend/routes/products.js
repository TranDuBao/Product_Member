const express = require('express');
const router = express.Router();
const protect = require('../middleware/auth');

const {
  getProductsPublic,
  getProductPublic,
  getProductsPrivate,
  getProductsTrash,
  createProduct,
  updateProduct,
  toggleProductStatus,
  deleteProduct,
  restoreProduct
} = require('../controllers/productController');

/* ========= PUBLIC ========= */
router.get('/', getProductsPublic);

/* ========= PRIVATE ========= */
router.get('/private/all', protect, getProductsPrivate);
router.get('/private/trash', protect, getProductsTrash);
router.post('/private', protect, createProduct);
router.put('/:id', protect, updateProduct);
router.patch('/:id/toggle', protect, toggleProductStatus);
router.patch('/:id/restore', protect, restoreProduct);
router.delete('/:id', protect, deleteProduct);

/* ========= DETAIL ========= */
router.get('/:id', getProductPublic);

module.exports = router;