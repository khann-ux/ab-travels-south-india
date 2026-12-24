// =============================================
// Utility Helpers
// =============================================

const { AGENCY, GST_RATE } = require('../config/constants');

/**
 * Generate a unique booking ID
 * Format: ABT-2026-00001
 */
function generateBookingId() {
  const year = new Date().getFullYear();
  const random = Math.floor(10000 + Math.random() * 90000);
  return `${AGENCY.BOOKING_PREFIX}-${year}-${random}`;
}

/**
 * Generate a unique invoice number
 * Format: INV-2026-00001
 */
function generateInvoiceNumber() {
  const year = new Date().getFullYear();
  const random = Math.floor(10000 + Math.random() * 90000);
  return `INV-${year}-${random}`;
}

/**
 * Calculate trip price
 * @param {number} distanceKm - Distance in kilometers
 * @param {number} pricePerKm - Vehicle price per km
 * @param {number} driverAllowance - Driver daily allowance
 * @param {number} days - Number of trip days
 * @param {number} discountPercent - Discount percentage
 * @returns {object} Price breakdown
 */
function calculatePrice(distanceKm, pricePerKm, driverAllowance = 300, days = 1, discountPercent = 0) {
  const baseFare = Math.round(distanceKm * pricePerKm * 100) / 100;
  const driverCharges = driverAllowance * days;
  const subtotal = baseFare + driverCharges;
  const discountAmount = Math.round(subtotal * (discountPercent / 100) * 100) / 100;
  const afterDiscount = subtotal - discountAmount;
  const gstAmount = Math.round(afterDiscount * (GST_RATE / 100) * 100) / 100;
  const totalAmount = Math.round((afterDiscount + gstAmount) * 100) / 100;

  return {
    base_fare: baseFare,
    driver_charges: driverCharges,
    subtotal,
    discount_amount: discountAmount,
    gst_rate: GST_RATE,
    gst_amount: gstAmount,
    total_amount: totalAmount
  };
}

/**
 * Create a slug from a string
 */
function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
}

/**
 * Format currency (INR)
 */
function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(amount);
}

/**
 * Paginate query results
 */
function getPagination(page = 1, limit = 20) {
  const offset = (page - 1) * limit;
  return { limit: parseInt(limit), offset };
}

function getPagingData(data, page, limit) {
  const { count: totalItems, rows: items } = data;
  const currentPage = page ? +page : 1;
  const totalPages = Math.ceil(totalItems / limit);

  return { totalItems, items, totalPages, currentPage };
}

module.exports = {
  generateBookingId,
  generateInvoiceNumber,
  calculatePrice,
  slugify,
  formatCurrency,
  getPagination,
  getPagingData
};
