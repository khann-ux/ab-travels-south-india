// =============================================
// Invoice PDF Service — PDFKit
// =============================================

const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');
const logger = require('../utils/logger');
const { AGENCY } = require('../config/constants');

/**
 * Generate an invoice PDF for a booking
 * @param {object} booking - Booking data with vehicle info
 * @param {string} invoiceNumber - Invoice number
 * @returns {string} Path to the generated PDF
 */
async function generateInvoicePDF(booking, invoiceNumber) {
  return new Promise((resolve, reject) => {
    try {
      const invoiceDir = path.join(__dirname, '../uploads/invoices');
      fs.mkdirSync(invoiceDir, { recursive: true });

      const filePath = path.join(invoiceDir, `${invoiceNumber}.pdf`);
      const doc = new PDFDocument({ margin: 50 });
      const stream = fs.createWriteStream(filePath);

      doc.pipe(stream);

      // ---- Header ----
      doc.fontSize(24).fillColor('#0F2B6E').text(AGENCY.NAME, { align: 'center' });
      doc.fontSize(10).fillColor('#6b7280').text('Premium Travel Services', { align: 'center' });
      doc.moveDown(0.5);

      // Gold line
      doc.strokeColor('#D4A824').lineWidth(2)
        .moveTo(50, doc.y).lineTo(550, doc.y).stroke();
      doc.moveDown();

      // ---- Invoice Details ----
      doc.fontSize(16).fillColor('#1A3A8F').text('TAX INVOICE', { align: 'center' });
      doc.moveDown(0.5);

      const startY = doc.y;
      doc.fontSize(10).fillColor('#374151');
      doc.text(`Invoice No: ${invoiceNumber}`, 50, startY);
      doc.text(`Date: ${new Date().toLocaleDateString('en-IN')}`, 50);
      doc.text(`Booking ID: ${booking.booking_id}`, 350, startY);
      doc.text(`GST: ${AGENCY.GST_NUMBER}`, 350);
      doc.moveDown(1.5);

      // ---- Customer Details ----
      doc.fontSize(12).fillColor('#0F2B6E').text('Bill To:');
      doc.fontSize(10).fillColor('#374151');
      doc.text(`Name: ${booking.customer_name}`);
      doc.text(`Phone: ${booking.customer_phone}`);
      if (booking.customer_email) doc.text(`Email: ${booking.customer_email}`);
      doc.moveDown();

      // ---- Trip Details ----
      doc.fontSize(12).fillColor('#0F2B6E').text('Trip Details:');
      doc.fontSize(10).fillColor('#374151');
      doc.text(`Service: ${booking.service_type.replace(/_/g, ' ').toUpperCase()}`);
      doc.text(`Pickup: ${booking.pickup_address}`);
      if (booking.drop_address) doc.text(`Drop: ${booking.drop_address}`);
      doc.text(`Date: ${booking.journey_date}  |  Time: ${booking.journey_time}`);
      doc.text(`Passengers: ${booking.passengers}`);
      if (booking.distance_km) doc.text(`Distance: ${booking.distance_km} km`);
      doc.moveDown();

      // ---- Price Breakdown Table ----
      doc.fontSize(12).fillColor('#0F2B6E').text('Price Breakdown:');
      doc.moveDown(0.3);

      const tableTop = doc.y;
      const col1 = 50, col2 = 400;

      // Table rows
      const rows = [
        ['Base Fare', `₹ ${booking.base_fare}`],
        ['Driver Charges', `₹ ${booking.driver_charges}`],
        ['GST (5%)', `₹ ${booking.gst_amount}`]
      ];

      if (parseFloat(booking.discount_amount) > 0) {
        rows.push(['Discount', `- ₹ ${booking.discount_amount}`]);
      }

      doc.fontSize(10).fillColor('#374151');
      rows.forEach((row, i) => {
        const y = tableTop + (i * 22);
        doc.text(row[0], col1, y);
        doc.text(row[1], col2, y, { align: 'right', width: 150 });
      });

      // Total line
      const totalY = tableTop + (rows.length * 22) + 10;
      doc.strokeColor('#D4A824').lineWidth(1)
        .moveTo(50, totalY).lineTo(550, totalY).stroke();

      doc.fontSize(14).fillColor('#0F2B6E').font('Helvetica-Bold');
      doc.text('Total Amount:', col1, totalY + 8);
      doc.text(`₹ ${booking.total_amount}`, col2, totalY + 8, { align: 'right', width: 150 });
      doc.font('Helvetica');

      // ---- Footer ----
      doc.moveDown(3);
      doc.fontSize(9).fillColor('#9ca3af');
      doc.text('Thank you for choosing AB Travels South India!', { align: 'center' });
      doc.text(`${AGENCY.ADDRESS} | ${AGENCY.PHONE} | ${AGENCY.EMAIL}`, { align: 'center' });
      doc.text('This is a computer-generated invoice and does not require a signature.', { align: 'center' });

      doc.end();

      stream.on('finish', () => {
        logger.info(`📄 Invoice PDF generated: ${invoiceNumber}`);
        resolve(filePath);
      });

      stream.on('error', reject);
    } catch (error) {
      logger.error('Failed to generate invoice PDF:', error);
      reject(error);
    }
  });
}

module.exports = { generateInvoicePDF };
