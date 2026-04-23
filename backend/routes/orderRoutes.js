const express = require('express');
const router = express.Router();
const { createOrder, getOrders } = require('../controllers/orderController');
const { authMiddleware, roleMiddleware } = require('../middleware/authMiddleware');

router.route('/')
    .post(authMiddleware, roleMiddleware('user'), createOrder)
    .get(authMiddleware, roleMiddleware('user'), getOrders);

module.exports = router;
