// =============================================
// Payment Service — Razorpay Integration
// =============================================

const Razorpay = require('razorpay');
const crypto = require('crypto');
const logger = require('../utils/logger');

// Initialize Razorpay instance
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_placeholder',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'placeholder_secret'
});

/**
 * Create a Razorpay order
 * @param {number} amount - Amount in INR (will be converted to paise)
 * @param {string} bookingId - Booking reference ID
 * @param {object} notes - Additional notes
 * @returns {object} Razorpay order
 */
async function createOrder(amount, bookingId, notes = {}) {
  try {
    const options = {
      amount: Math.round(amount * 100), // Convert to paise
      currency: 'INR',
      receipt: bookingId,
      notes: {
        booking_id: bookingId,
        ...notes
      },
      payment_capture: 1 // Auto-capture payment
    };

    const order = await razorpay.orders.create(options);
    logger.info(`💰 Razorpay order created: ${order.id} for ₹${amount}`);
    return order;
  } catch (error) {
    logger.error('Failed to create Razorpay order:', error);
    throw new Error('Payment order creation failed. Please try again.');
  }
}

/**
 * Verify payment signature (Razorpay webhook verification)
 * @param {string} orderId - Razorpay order ID
 * @param {string} paymentId - Razorpay payment ID
 * @param {string} signature - Razorpay signature
 * @returns {boolean} Whether signature is valid
 */
function verifyPayment(orderId, paymentId, signature) {
  try {
    const generatedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(`${orderId}|${paymentId}`)
      .digest('hex');

    return generatedSignature === signature;
  } catch (error) {
    logger.error('Payment verification failed:', error);
    return false;
  }
}

/**
 * Fetch payment details from Razorpay
 */
async function fetchPayment(paymentId) {
  try {
    return await razorpay.payments.fetch(paymentId);
  } catch (error) {
    logger.error('Failed to fetch payment:', error);
    throw error;
  }
}

/**
 * Initiate a refund
 */
async function initiateRefund(paymentId, amount) {
  try {
    const refund = await razorpay.payments.refund(paymentId, {
      amount: Math.round(amount * 100),
      speed: 'normal',
      notes: { reason: 'Booking cancellation refund' }
    });
    logger.info(`💸 Refund initiated: ${refund.id} for ₹${amount}`);
    return refund;
  } catch (error) {
    logger.error('Refund failed:', error);
    throw error;
  }
}

module.exports = { createOrder, verifyPayment, fetchPayment, initiateRefund, razorpay };
