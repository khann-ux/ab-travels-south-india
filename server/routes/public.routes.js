// =============================================
// Public Page Data Routes
// =============================================

const express = require('express');
const router = express.Router();
const publicController = require('../controllers/public.controller');

router.get('/reviews', publicController.getApprovedReviews);
router.get('/packages', publicController.getPackages);
router.get('/gallery', publicController.getGallery);
router.get('/faqs', publicController.getFAQs);
router.post('/contact', publicController.submitContactMessage);

module.exports = router;
