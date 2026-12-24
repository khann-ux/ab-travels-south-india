// =============================================
// Booking Controller — CRUD + Price Calculation
// =============================================

const { Booking, Vehicle, Driver, Payment, User } = require('../models');
const { generateBookingId, calculatePrice, getPagination, getPagingData } = require('../utils/helpers');
const { notifyBookingConfirmation } = require('../services/notification.service');
const logger = require('../utils/logger');

/**
 * Create a new booking
 * POST /api/bookings
 */
exports.createBooking = async (req, res, next) => {
  try {
    const {
      service_type, vehicle_id, pickup_address, drop_address,
      journey_date, journey_time, return_date, passengers,
      distance_km, promo_code, special_instructions,
      customer_name, customer_phone, customer_email
    } = req.body;

    // Validate required fields
    if (!service_type || !pickup_address || !journey_date || !journey_time || !customer_name || !customer_phone) {
      return res.status(400).json({ error: 'Please fill all required fields.' });
    }

    // Get vehicle pricing if vehicle selected
    let priceBreakdown = { base_fare: 0, driver_charges: 0, gst_amount: 0, discount_amount: 0, total_amount: 0 };

    if (vehicle_id && distance_km) {
      const vehicle = await Vehicle.findByPk(vehicle_id);
      if (!vehicle) return res.status(404).json({ error: 'Vehicle not found.' });

      const days = return_date
        ? Math.max(1, Math.ceil((new Date(return_date) - new Date(journey_date)) / (1000 * 60 * 60 * 24)))
        : 1;

      priceBreakdown = calculatePrice(
        parseFloat(distance_km),
        parseFloat(vehicle.price_per_km),
        parseFloat(vehicle.driver_allowance),
        days,
        0 // TODO: Apply promo code discount
      );

      // Ensure minimum charge
      if (priceBreakdown.total_amount < parseFloat(vehicle.min_charge)) {
        priceBreakdown.total_amount = parseFloat(vehicle.min_charge);
      }
    }

    // Generate booking ID
    const booking_id = generateBookingId();

    const booking = await Booking.create({
      booking_id,
      user_id: req.user ? req.user.id : null,
      vehicle_id: vehicle_id || null,
      service_type,
      customer_name,
      customer_phone,
      customer_email: customer_email || (req.user ? req.user.email : null),
      pickup_address,
      drop_address: drop_address || null,
      journey_date,
      journey_time,
      return_date: return_date || null,
      passengers: passengers || 1,
      distance_km: distance_km || null,
      base_fare: priceBreakdown.base_fare,
      driver_charges: priceBreakdown.driver_charges,
      gst_amount: priceBreakdown.gst_amount,
      discount_amount: priceBreakdown.discount_amount,
      total_amount: priceBreakdown.total_amount,
      promo_code: promo_code || null,
      special_instructions: special_instructions || null,
      status: 'pending',
      payment_status: 'unpaid'
    });

    // Send notifications (non-blocking)
    notifyBookingConfirmation(booking).catch(err => logger.error('Notification error:', err));

    logger.info(`📋 New booking created: ${booking_id}`);

    res.status(201).json({
      message: 'Booking created successfully!',
      booking: {
        id: booking.id,
        booking_id: booking.booking_id,
        status: booking.status,
        total_amount: booking.total_amount,
        price_breakdown: priceBreakdown
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Calculate trip price (no booking created)
 * POST /api/bookings/calculate
 */
exports.calculateTripPrice = async (req, res, next) => {
  try {
    const { vehicle_id, distance_km, return_date, journey_date } = req.body;

    if (!vehicle_id || !distance_km) {
      return res.status(400).json({ error: 'Vehicle and distance are required.' });
    }

    const vehicle = await Vehicle.findByPk(vehicle_id);
    if (!vehicle) return res.status(404).json({ error: 'Vehicle not found.' });

    const days = (return_date && journey_date)
      ? Math.max(1, Math.ceil((new Date(return_date) - new Date(journey_date)) / (1000 * 60 * 60 * 24)))
      : 1;

    const priceBreakdown = calculatePrice(
      parseFloat(distance_km),
      parseFloat(vehicle.price_per_km),
      parseFloat(vehicle.driver_allowance),
      days,
      0
    );

    // Apply minimum charge
    if (priceBreakdown.total_amount < parseFloat(vehicle.min_charge)) {
      priceBreakdown.total_amount = parseFloat(vehicle.min_charge);
      priceBreakdown.min_charge_applied = true;
    }

    res.json({
      vehicle: { name: vehicle.name, type: vehicle.type, price_per_km: vehicle.price_per_km },
      distance_km: parseFloat(distance_km),
      days,
      ...priceBreakdown
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all bookings (Admin)
 * GET /api/bookings
 */
exports.getAllBookings = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, status, payment_status, date_from, date_to } = req.query;
    const { limit: lim, offset } = getPagination(page, limit);

    const where = {};
    if (status) where.status = status;
    if (payment_status) where.payment_status = payment_status;
    if (date_from && date_to) {
      const { Op } = require('sequelize');
      where.journey_date = { [Op.between]: [date_from, date_to] };
    }

    const data = await Booking.findAndCountAll({
      where,
      include: [
        { model: Vehicle, as: 'vehicle', attributes: ['name', 'type', 'image_url'] },
        { model: Driver, as: 'driver', attributes: ['name', 'phone'] },
        { model: User, as: 'user', attributes: ['name', 'email'] }
      ],
      order: [['created_at', 'DESC']],
      limit: lim,
      offset
    });

    res.json(getPagingData(data, page, lim));
  } catch (error) {
    next(error);
  }
};

/**
 * Get booking by ID
 * GET /api/bookings/:id
 */
exports.getBookingById = async (req, res, next) => {
  try {
    const booking = await Booking.findByPk(req.params.id, {
      include: [
        { model: Vehicle, as: 'vehicle' },
        { model: Driver, as: 'driver' },
        { model: Payment, as: 'payments' },
        { model: User, as: 'user', attributes: ['name', 'email', 'phone'] }
      ]
    });

    if (!booking) return res.status(404).json({ error: 'Booking not found.' });

    res.json(booking);
  } catch (error) {
    next(error);
  }
};

/**
 * Update booking status (Admin)
 * PUT /api/bookings/:id/status
 */
exports.updateBookingStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findByPk(req.params.id);
    if (!booking) return res.status(404).json({ error: 'Booking not found.' });

    booking.status = status;
    await booking.save();

    logger.info(`📋 Booking ${booking.booking_id} status updated to ${status}`);
    res.json({ message: 'Booking status updated.', booking });
  } catch (error) {
    next(error);
  }
};

/**
 * Assign driver to booking (Admin)
 * PUT /api/bookings/:id/assign-driver
 */
exports.assignDriver = async (req, res, next) => {
  try {
    const { driver_id } = req.body;
    const booking = await Booking.findByPk(req.params.id);
    if (!booking) return res.status(404).json({ error: 'Booking not found.' });

    const driver = await Driver.findByPk(driver_id);
    if (!driver) return res.status(404).json({ error: 'Driver not found.' });

    booking.driver_id = driver_id;
    booking.status = 'assigned';
    await booking.save();

    driver.status = 'on_trip';
    driver.is_available = false;
    await driver.save();

    logger.info(`🚗 Driver ${driver.name} assigned to booking ${booking.booking_id}`);
    res.json({ message: `Driver ${driver.name} assigned successfully.`, booking });
  } catch (error) {
    next(error);
  }
};

/**
 * Cancel booking
 * PUT /api/bookings/:id/cancel
 */
exports.cancelBooking = async (req, res, next) => {
  try {
    const { reason } = req.body;
    const booking = await Booking.findByPk(req.params.id);
    if (!booking) return res.status(404).json({ error: 'Booking not found.' });

    if (['completed', 'cancelled'].includes(booking.status)) {
      return res.status(400).json({ error: `Cannot cancel a ${booking.status} booking.` });
    }

    booking.status = 'cancelled';
    booking.cancellation_reason = reason || 'Customer requested cancellation';
    await booking.save();

    // Free the driver if assigned
    if (booking.driver_id) {
      await Driver.update(
        { status: 'active', is_available: true },
        { where: { id: booking.driver_id } }
      );
    }

    logger.info(`❌ Booking ${booking.booking_id} cancelled`);
    res.json({ message: 'Booking cancelled successfully.', booking });
  } catch (error) {
    next(error);
  }
};

/**
 * Get customer's bookings
 * GET /api/bookings/my
 */
exports.getMyBookings = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const { limit: lim, offset } = getPagination(page, limit);

    const data = await Booking.findAndCountAll({
      where: { user_id: req.user.id },
      include: [
        { model: Vehicle, as: 'vehicle', attributes: ['name', 'type', 'image_url'] },
        { model: Driver, as: 'driver', attributes: ['name', 'phone'] }
      ],
      order: [['created_at', 'DESC']],
      limit: lim,
      offset
    });

    res.json(getPagingData(data, page, lim));
  } catch (error) {
    next(error);
  }
};
