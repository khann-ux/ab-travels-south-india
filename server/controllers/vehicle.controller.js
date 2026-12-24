// =============================================
// Vehicle Controller — CRUD operations
// =============================================

const { Vehicle } = require('../models');
const { getPagination, getPagingData } = require('../utils/helpers');
const logger = require('../utils/logger');

/**
 * Get all vehicles (Public)
 * GET /api/vehicles
 */
exports.getAllVehicles = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, type, available } = req.query;
    const { limit: lim, offset } = getPagination(page, limit);

    const where = {};
    if (type) where.type = type;
    if (available !== undefined) where.is_available = available === 'true';

    const data = await Vehicle.findAndCountAll({
      where,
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
 * Get single vehicle (Public)
 * GET /api/vehicles/:id
 */
exports.getVehicleById = async (req, res, next) => {
  try {
    const vehicle = await Vehicle.findByPk(req.params.id);
    if (!vehicle) return res.status(404).json({ error: 'Vehicle not found.' });
    res.json(vehicle);
  } catch (error) {
    next(error);
  }
};

/**
 * Create a vehicle (Admin)
 * POST /api/vehicles
 */
exports.createVehicle = async (req, res, next) => {
  try {
    const vehicle = await Vehicle.create(req.body);
    logger.info(`🚗 Vehicle created: ${vehicle.name}`);
    res.status(201).json({ message: 'Vehicle added successfully!', vehicle });
  } catch (error) {
    next(error);
  }
};

/**
 * Update vehicle (Admin)
 * PUT /api/vehicles/:id
 */
exports.updateVehicle = async (req, res, next) => {
  try {
    const vehicle = await Vehicle.findByPk(req.params.id);
    if (!vehicle) return res.status(404).json({ error: 'Vehicle not found.' });

    await vehicle.update(req.body);
    logger.info(`🚗 Vehicle updated: ${vehicle.name}`);
    res.json({ message: 'Vehicle updated successfully!', vehicle });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete vehicle (Admin)
 * DELETE /api/vehicles/:id
 */
exports.deleteVehicle = async (req, res, next) => {
  try {
    const vehicle = await Vehicle.findByPk(req.params.id);
    if (!vehicle) return res.status(404).json({ error: 'Vehicle not found.' });

    await vehicle.destroy();
    logger.info(`🚗 Vehicle deleted: ${vehicle.name}`);
    res.json({ message: 'Vehicle deleted successfully.' });
  } catch (error) {
    next(error);
  }
};
