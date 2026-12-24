// =============================================
// Notification Service — Unified Dispatcher
// =============================================

const logger = require('../utils/logger');
const { sendEmail, sendBookingConfirmation, sendPaymentReceipt } = require('./email.service');
const { AGENCY } = require('../config/constants');

/**
 * Send SMS notification (MSG91 / Twilio)
 * Currently logs; replace with actual SMS API call
 */
async function sendSMS(phone, message) {
  try {
    // TODO: Integrate with MSG91 or Twilio
    // Example MSG91:
    // const response = await fetch(`https://api.msg91.com/api/v5/flow/`, { ... });
    logger.info(`📱 SMS to ${phone}: ${message}`);
    return true;
  } catch (error) {
    logger.error(`SMS failed to ${phone}:`, error.message);
    return false;
  }
}

/**
 * Generate WhatsApp deep link for a message
 */
function getWhatsAppLink(phone, message) {
  const cleanPhone = phone.replace(/\D/g, '');
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
}

/**
 * Send WhatsApp notification (via Business API or deep link)
 * Currently logs; replace with WhatsApp Business API call
 */
async function sendWhatsApp(phone, message) {
  try {
    // TODO: Integrate with WhatsApp Business API
    const link = getWhatsAppLink(phone, message);
    logger.info(`💬 WhatsApp to ${phone}: ${message}`);
    logger.info(`   Link: ${link}`);
    return { success: true, link };
  } catch (error) {
    logger.error(`WhatsApp failed to ${phone}:`, error.message);
    return { success: false };
  }
}

/**
 * Send all notifications for a booking confirmation
 */
async function notifyBookingConfirmation(booking) {
  const message = `New booking request\n\nBooking ID: ${booking.booking_id}\nCustomer: ${booking.customer_name}\nPhone: ${booking.customer_phone}\nVehicle ID: ${booking.vehicle_id || 'Not selected'}\nService: ${booking.service_type}\nDate: ${booking.journey_date}\nTime: ${booking.journey_time}\nPickup: ${booking.pickup_address}\nDrop: ${booking.drop_address || 'Not provided'}\nPassengers: ${booking.passengers}\nNotes: ${booking.special_instructions || 'None'}`;

  // Fire all notifications in parallel (don't await — non-blocking)
  const bookingRecipient = process.env.BOOKING_NOTIFICATION_EMAIL || process.env.SMTP_USER;
  const promises = [
    bookingRecipient ? sendEmail(bookingRecipient, `New booking request – ${booking.booking_id}`, `<pre style="font: 16px/1.5 Arial, sans-serif; white-space: pre-wrap">${message}</pre>`) : Promise.resolve(),
    booking.customer_email ? sendBookingConfirmation(booking) : Promise.resolve()
  ];

  await Promise.allSettled(promises);
  logger.info(`📣 All booking notifications sent for ${booking.booking_id}`);
}

/**
 * Send all notifications for payment receipt
 */
async function notifyPaymentReceived(booking, payment) {
  const message = `✅ Payment Received!\n\nBooking: ${booking.booking_id}\nAmount: ₹${payment.amount}\nPayment ID: ${payment.razorpay_payment_id}\n\n${AGENCY.NAME}`;

  await Promise.allSettled([
    sendPaymentReceipt(booking, payment),
    sendSMS(booking.customer_phone, message),
    sendWhatsApp(booking.customer_phone, message)
  ]);
}

/**
 * Send booking reminder
 */
async function notifyBookingReminder(booking) {
  const message = `⏰ Trip Reminder!\n\nYour trip (${booking.booking_id}) is tomorrow.\nDate: ${booking.journey_date}\nTime: ${booking.journey_time}\nPickup: ${booking.pickup_address}\n\nHave a safe journey!\n${AGENCY.NAME}`;

  await Promise.allSettled([
    sendSMS(booking.customer_phone, message),
    sendWhatsApp(booking.customer_phone, message)
  ]);
}

module.exports = {
  sendSMS,
  sendWhatsApp,
  getWhatsAppLink,
  notifyBookingConfirmation,
  notifyPaymentReceived,
  notifyBookingReminder
};
