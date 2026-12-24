// =============================================
// Driver Controller — CRUD Operations
// =============================================

const { Driver, Vehicle } = require('../models');
const { getPagination, getPagingData } = require('../utils/helpers');
const logger = require('../utils/logger');

/**
 * Get all drivers (Admin)
 * GET /api/drivers
 */
exports.getAllDrivers = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, status, availability } = req.query;
    const { limit: lim, offset } = getPagination(page, limit);

    const where = {};
    if (status) where.status = status;
    if (availability !== undefined) where.is_available = availability === 'true';

    const data = await Driver.findAndCountAll({
      where,
      include: [{ model: Vehicle, as: 'assigned_vehicle', attributes: ['name', 'type'] }],
      order: [['name', 'ASC']],
      limit: lim,
      offset
    });

    res.json(getPagingData(data, page, lim));
  } catch (error) {
    next(error);
  }
};

/**
 * Get single driver (Admin)
 * GET /api/drivers/:id
 */
exports.getDriverById = async (req, res, next) => {
  try {
    const driver = await Driver.findByPk(req.params.id, {
      include: [{ model: Vehicle, as: 'assigned_vehicle' }]
    });

    if (!driver) return res.status(404).json({ error: 'Driver not found.' });
    res.json(driver);
  } catch (error) {
    next(error);
  }
};

/**
 * Create a driver (Admin)
 * POST /api/drivers
 */
exports.createDriver = async (req, res, next) => {
  try {
    const driver = await Driver.create(req.body);
    logger.info(`🚗 Driver created: ${driver.name}`);
    res.status(201).json({ message: 'Driver added successfully!', driver });
  } catch (error) {
    next(error);
  }
};

/**
 * Update driver details (Admin)
 * PUT /api/drivers/:id
 */
exports.updateDriver = async (req, res, next) => {
  try {
    const driver = await Driver.findByPk(req.params.id);
    if (!driver) return res.status(404).json({ error: 'Driver not found.' });

    await driver.update(req.body);
    logger.info(`🚗 Driver updated: ${driver.name}`);
    res.json({ message: 'Driver updated successfully!', driver });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete driver (Admin)
 * DELETE /api/drivers/:id
 */
exports.deleteDriver = async (req, res, next) => {
  try {
    const driver = await Driver.findByPk(req.params.id);
    if (!driver) return res.status(404).json({ error: 'Driver not found.' });

    await driver.destroy();
    logger.info(`🚗 Driver deleted: ${driver.name}`);
    res.json({ message: 'Driver deleted successfully.' });
  } catch (error) {
    next(error);
  }
};
