// =============================================
// Booking Routes
// =============================================

const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/booking.controller');
const auth = require('../middleware/auth');
const { adminAuth } = require('../middleware/adminAuth');

// Public booking creation & pricing calc
router.post('/', bookingController.createBooking);
router.post('/calculate', bookingController.calculateTripPrice);

// Admin-only endpoints
router.get('/', auth, adminAuth, bookingController.getAllBookings);
router.get('/:id', auth, bookingController.getBookingById);
router.put('/:id/status', auth, adminAuth, bookingController.updateBookingStatus);
router.put('/:id/assign-driver', auth, adminAuth, bookingController.assignDriver);
router.put('/:id/cancel', auth, bookingController.cancelBooking);

module.exports = router;
