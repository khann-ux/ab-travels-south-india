// =============================================
// Admin Dashboard Controller — Analytics & Settings
// =============================================

const { Booking, Vehicle, Driver, Payment, User, ContactMessage, Review } = require('../models');
const { sequelize } = require('../models');
const { Op } = require('sequelize');
const logger = require('../utils/logger');
const xlsx = require('xlsx');
const path = require('path');
const fs = require('fs');

/**
 * Get Admin Dashboard Summary Stats
 * GET /api/admin/dashboard/stats
 */
exports.getDashboardStats = async (req, res, next) => {
  try {
    // Current date calculations
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    // Run parallel counts/sums
    const [
      totalBookings,
      pendingBookings,
      confirmedBookings,
      completedBookings,
      cancelledBookings,
      totalRevenue,
      todayBookings,
      newMessages,
      pendingReviews,
      activeDrivers,
      availableVehicles
    ] = await Promise.all([
      Booking.count(),
      Booking.count({ where: { status: 'pending' } }),
      Booking.count({ where: { status: 'confirmed' } }),
      Booking.count({ where: { status: 'completed' } }),
      Booking.count({ where: { status: 'cancelled' } }),
      Payment.sum('amount', { where: { status: 'captured' } }),
      Booking.count({ where: { journey_date: today } }),
      ContactMessage.count({ where: { is_read: false } }),
      Review.count({ where: { is_approved: false } }),
      Driver.count({ where: { status: 'active', is_available: true } }),
      Vehicle.count({ where: { is_available: true } })
    ]);

    // Monthly earnings for line chart
    const earnings = await Payment.findAll({
      attributes: [
        [sequelize.fn('date_format', sequelize.col('created_at'), '%Y-%m'), 'month'],
        [sequelize.fn('sum', sequelize.col('amount')), 'total']
      ],
      where: {
        status: 'captured',
        created_at: { [Op.gte]: startOfMonth }
      },
      group: ['month'],
      order: [['month', 'ASC']]
    });

    // Recent Bookings
    const recentBookings = await Booking.findAll({
      limit: 5,
      order: [['created_at', 'DESC']],
      include: [
        { model: Vehicle, as: 'vehicle', attributes: ['name'] },
        { model: User, as: 'user', attributes: ['name', 'phone'] }
      ]
    });

    res.json({
      stats: {
        bookings: {
          total: totalBookings,
          pending: pendingBookings,
          confirmed: confirmedBookings,
          completed: completedBookings,
          cancelled: cancelledBookings,
          today: todayBookings
        },
        revenue: {
          total: totalRevenue || 0
        },
        items: {
          messages: newMessages,
          reviews: pendingReviews,
          drivers: activeDrivers,
          vehicles: availableVehicles
        }
      },
      earnings,
      recentBookings
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Export Bookings Report to Excel
 * GET /api/admin/reports/export/excel
 */
exports.exportBookingsExcel = async (req, res, next) => {
  try {
    const bookings = await Booking.findAll({
      include: [
        { model: Vehicle, as: 'vehicle', attributes: ['name'] },
        { model: Driver, as: 'driver', attributes: ['name'] }
      ],
      order: [['created_at', 'DESC']]
    });

    const data = bookings.map(b => ({
      'Booking ID': b.booking_id,
      'Customer Name': b.customer_name,
      'Phone': b.customer_phone,
      'Email': b.customer_email || 'N/A',
      'Service Type': b.service_type.replace(/_/g, ' ').toUpperCase(),
      'Vehicle': b.vehicle ? b.vehicle.name : 'Not Assigned',
      'Driver': b.driver ? b.driver.name : 'Not Assigned',
      'Journey Date': b.journey_date,
      'Journey Time': b.journey_time,
      'Pickup': b.pickup_address,
      'Drop': b.drop_address || 'N/A',
      'Distance (KM)': b.distance_km || 0,
      'Total Amount': `INR ${b.total_amount}`,
      'Status': b.status.toUpperCase(),
      'Payment Status': b.payment_status.toUpperCase(),
      'Created At': b.created_at.toLocaleDateString('en-IN')
    }));

    const workbook = xlsx.utils.book_new();
    const worksheet = xlsx.utils.json_to_sheet(data);
    xlsx.utils.book_append_sheet(workbook, worksheet, 'Bookings Report');

    const tempDir = path.join(__dirname, '../uploads/reports');
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir, { recursive: true });
    }

    const filePath = path.join(tempDir, `bookings_report_${Date.now()}.xlsx`);
    xlsx.writeFile(workbook, filePath);

    res.download(filePath, 'Bookings_Report.xlsx', (err) => {
      if (err) logger.error('Excel download failed:', err);
      // Clean up file
      try { fs.unlinkSync(filePath); } catch (e) {}
    });
  } catch (error) {
    next(error);
  }
};
