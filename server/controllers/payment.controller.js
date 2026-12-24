// =============================================
// Payment Controller — Razorpay Integration
// =============================================

const { Payment, Booking, Invoice } = require('../models');
const paymentService = require('../services/payment.service');
const { generateInvoicePDF } = require('../services/invoice.service');
const { generateInvoiceNumber } = require('../utils/helpers');
const { notifyPaymentReceived } = require('../services/notification.service');
const logger = require('../utils/logger');

/**
 * Create a payment order
 * POST /api/payments/create-order
 */
exports.createOrder = async (req, res, next) => {
  try {
    const { booking_id } = req.body;

    const booking = await Booking.findByPk(booking_id);
    if (!booking) return res.status(404).json({ error: 'Booking not found.' });

    if (booking.payment_status === 'paid') {
      return res.status(400).json({ error: 'This booking is already paid.' });
    }

    // Create Razorpay order
    const order = await paymentService.createOrder(
      parseFloat(booking.total_amount),
      booking.booking_id,
      { customer_name: booking.customer_name, phone: booking.customer_phone }
    );

    // Create payment record
    await Payment.create({
      booking_id: booking.id,
      razorpay_order_id: order.id,
      amount: parseFloat(booking.total_amount),
      status: 'created'
    });

    res.json({
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
      key_id: process.env.RAZORPAY_KEY_ID,
      booking_id: booking.booking_id,
      prefill: {
        name: booking.customer_name,
        email: booking.customer_email,
        contact: booking.customer_phone
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Verify payment after completion
 * POST /api/payments/verify
 */
exports.verifyPayment = async (req, res, next) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    // Verify signature
    const isValid = paymentService.verifyPayment(razorpay_order_id, razorpay_payment_id, razorpay_signature);

    if (!isValid) {
      return res.status(400).json({ error: 'Payment verification failed. Invalid signature.' });
    }

    // Update payment record
    const payment = await Payment.findOne({ where: { razorpay_order_id } });
    if (!payment) return res.status(404).json({ error: 'Payment record not found.' });

    payment.razorpay_payment_id = razorpay_payment_id;
    payment.razorpay_signature = razorpay_signature;
    payment.status = 'captured';

    // Get payment method details from Razorpay
    try {
      const paymentDetails = await paymentService.fetchPayment(razorpay_payment_id);
      payment.method = paymentDetails.method;
      if (paymentDetails.vpa) payment.upi_id = paymentDetails.vpa;
    } catch (e) {
      logger.warn('Could not fetch payment details:', e.message);
    }

    await payment.save();

    // Update booking status
    const booking = await Booking.findByPk(payment.booking_id);
    booking.payment_status = 'paid';
    booking.status = 'confirmed';
    await booking.save();

    // Generate invoice
    const invoiceNumber = generateInvoiceNumber();
    const pdfPath = await generateInvoicePDF(booking, invoiceNumber);

    await Invoice.create({
      booking_id: booking.id,
      invoice_number: invoiceNumber,
      pdf_url: pdfPath,
      amount: payment.amount
    });

    // Send notifications
    notifyPaymentReceived(booking, payment).catch(err =>
      logger.error('Payment notification error:', err)
    );

    logger.info(`✅ Payment verified for booking ${booking.booking_id}`);

    res.json({
      message: 'Payment successful! Booking confirmed.',
      booking_id: booking.booking_id,
      payment_id: razorpay_payment_id,
      invoice_number: invoiceNumber,
      status: 'confirmed'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Razorpay webhook handler
 * POST /api/payments/webhook
 */
exports.webhook = async (req, res, next) => {
  try {
    const { event, payload } = req.body;

    logger.info(`🔔 Razorpay webhook: ${event}`);

    if (event === 'payment.captured') {
      const paymentEntity = payload.payment.entity;
      const payment = await Payment.findOne({
        where: { razorpay_order_id: paymentEntity.order_id }
      });

      if (payment && payment.status !== 'captured') {
        payment.razorpay_payment_id = paymentEntity.id;
        payment.status = 'captured';
        payment.method = paymentEntity.method;
        await payment.save();

        const booking = await Booking.findByPk(payment.booking_id);
        if (booking) {
          booking.payment_status = 'paid';
          booking.status = 'confirmed';
          await booking.save();
        }
      }
    }

    res.json({ status: 'ok' });
  } catch (error) {
    logger.error('Webhook error:', error);
    res.status(200).json({ status: 'ok' }); // Always return 200 to Razorpay
  }
};
