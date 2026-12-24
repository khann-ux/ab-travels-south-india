// =============================================
// Payment Routes
// =============================================

const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/payment.controller');
const auth = require('../middleware/auth');

router.post('/create-order', auth, paymentController.createOrder);
router.post('/verify', auth, paymentController.verifyPayment);
router.post('/webhook', paymentController.webhook);

module.exports = router;
