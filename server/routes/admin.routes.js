// =============================================
// Admin Dashboard Routes
// =============================================

const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');
const auth = require('../middleware/auth');
const { adminAuth } = require('../middleware/adminAuth');

router.use(auth);
router.use(adminAuth);

router.get('/dashboard/stats', adminController.getDashboardStats);
router.get('/reports/export/excel', adminController.exportBookingsExcel);

module.exports = router;
