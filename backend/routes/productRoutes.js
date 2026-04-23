const express = require('express');
const router = express.Router();
const { createProduct, getProducts, deleteProduct } = require('../controllers/productController');
const { authMiddleware, roleMiddleware } = require('../middleware/authMiddleware');

router.route('/')
    .get(authMiddleware, getProducts)
    .post(authMiddleware, roleMiddleware('user'), createProduct);

router.route('/:id')
    .delete(authMiddleware, roleMiddleware('admin'), deleteProduct);

module.exports = router;
