// =============================================
// Customer Portal Routes
// =============================================

const express = require('express');
const router = express.Router();
const customerController = require('../controllers/customer.controller');
const bookingController = require('../controllers/booking.controller');
const auth = require('../middleware/auth');

router.use(auth);

router.put('/profile', customerController.updateProfile);
router.post('/reviews', customerController.submitReview);
router.get('/bookings', bookingController.getMyBookings);

module.exports = router;
