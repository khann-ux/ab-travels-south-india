// =============================================
// Email Service — Nodemailer
// =============================================

const nodemailer = require('nodemailer');
const logger = require('../utils/logger');

// Create transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
};

/**
 * Send an email
 * @param {string} to - Recipient email
 * @param {string} subject - Email subject
 * @param {string} html - HTML content
 * @param {Array} attachments - Optional attachments
 */
async function sendEmail(to, subject, html, attachments = []) {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: process.env.SMTP_FROM || '"AB Travels South India" <info@abtravelssouthindia.com>',
      to,
      subject,
      html,
      attachments
    };

    const result = await transporter.sendMail(mailOptions);
    logger.info(`📧 Email sent to ${to}: ${result.messageId}`);
    return result;
  } catch (error) {
    logger.error(`Failed to send email to ${to}:`, error.message);
    // Don't throw — email failure shouldn't block booking
    return null;
  }
}

/**
 * Send booking confirmation email
 */
async function sendBookingConfirmation(booking) {
  const subject = `Booking request received - ${booking.booking_id} | AB Travels South India`;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: 'Segoe UI', Arial, sans-serif; margin: 0; padding: 0; background: #f4f7fa; }
        .container { max-width: 600px; margin: 0 auto; background: #ffffff; }
        .header { background: linear-gradient(135deg, #0F2B6E, #1A3A8F); padding: 30px; text-align: center; }
        .header h1 { color: #D4A824; margin: 0; font-size: 24px; }
        .header p { color: #ffffff; margin: 5px 0 0; }
        .body { padding: 30px; }
        .booking-id { background: #EBF0FF; border: 2px solid #1A3A8F; border-radius: 8px; padding: 15px; text-align: center; margin: 20px 0; }
        .booking-id span { font-size: 24px; font-weight: bold; color: #1A3A8F; }
        .details { width: 100%; border-collapse: collapse; margin: 20px 0; }
        .details td { padding: 10px; border-bottom: 1px solid #e5e7eb; }
        .details td:first-child { color: #6b7280; font-weight: 500; width: 40%; }
        .details td:last-child { color: #1f2937; font-weight: 600; }
        .amount { background: #f0fdf4; border-radius: 8px; padding: 20px; text-align: center; margin: 20px 0; }
        .amount .total { font-size: 28px; color: #059669; font-weight: bold; }
        .footer { background: #0F2B6E; padding: 20px; text-align: center; color: #9ca3af; font-size: 12px; }
        .footer a { color: #D4A824; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>✈️ AB Travels South India</h1>
          <p>Your Journey, Our Responsibility</p>
        </div>
        <div class="body">
          <h2 style="color: #1A3A8F;">Booking request received</h2>
          <p>Dear <strong>${booking.customer_name}</strong>,</p>
          <p>Thank you for choosing AB Travels South India. We have received your request and will contact you shortly to confirm the trip and fare.</p>

          <div class="booking-id">
            <small>Booking ID</small><br>
            <span>${booking.booking_id}</span>
          </div>

          <table class="details">
            <tr><td>Service</td><td>${booking.service_type.replace(/_/g, ' ').toUpperCase()}</td></tr>
            <tr><td>Pickup</td><td>${booking.pickup_address}</td></tr>
            ${booking.drop_address ? `<tr><td>Drop</td><td>${booking.drop_address}</td></tr>` : ''}
            <tr><td>Date</td><td>${booking.journey_date}</td></tr>
            <tr><td>Time</td><td>${booking.journey_time}</td></tr>
            <tr><td>Passengers</td><td>${booking.passengers}</td></tr>
          </table>

          <div class="amount">
            <small>Payment</small><br>
            <span class="total">Pay after confirmation</span>
          </div>

          <p style="color: #6b7280; font-size: 14px;">
            For any queries, contact us at <a href="tel:+919008882828" style="color: #1A3A8F;">+91 90088 82828</a>
            or WhatsApp us.
          </p>
        </div>
        <div class="footer">
          <p>AB Travels South India | Premium Travel Services</p>
          <p><a href="#">Website</a> | <a href="#">Cancellation Policy</a></p>
        </div>
      </div>
    </body>
    </html>
  `;

  return sendEmail(booking.customer_email, subject, html);
}

/**
 * Send payment receipt email
 */
async function sendPaymentReceipt(booking, payment) {
  const subject = `Payment Receipt - ${booking.booking_id} | AB Travels South India`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <h2 style="color: #1A3A8F;">Payment Received ✅</h2>
      <p>Dear ${booking.customer_name},</p>
      <p>We have received your payment of <strong>₹${payment.amount}</strong> for booking <strong>${booking.booking_id}</strong>.</p>
      <p>Payment ID: ${payment.razorpay_payment_id}</p>
      <p>Thank you for choosing AB Travels South India!</p>
    </div>
  `;

  return sendEmail(booking.customer_email, subject, html);
}

module.exports = { sendEmail, sendBookingConfirmation, sendPaymentReceipt };
