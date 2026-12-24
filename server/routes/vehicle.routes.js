// =============================================
// Vehicle Routes
// =============================================

const express = require('express');
const router = express.Router();
const vehicleController = require('../controllers/vehicle.controller');
const auth = require('../middleware/auth');
const { adminAuth } = require('../middleware/adminAuth');

router.get('/', vehicleController.getAllVehicles);
router.get('/:id', vehicleController.getVehicleById);

// Admin only CRUD
router.post('/', auth, adminAuth, vehicleController.createVehicle);
router.put('/:id', auth, adminAuth, vehicleController.updateVehicle);
router.delete('/:id', auth, adminAuth, vehicleController.deleteVehicle);

module.exports = router;
