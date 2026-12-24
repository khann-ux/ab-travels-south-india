// =============================================
// File Upload Routes
// =============================================

const express = require('express');
const router = express.Router();
const { uploadImage, uploadDocument } = require('../middleware/upload');
const auth = require('../middleware/auth');
const logger = require('../utils/logger');

/**
 * Handle vehicle image uploads (Admin)
 */
router.post('/vehicle', auth, uploadImage.single('vehicle_image'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded.' });

  logger.info(`📸 Vehicle image uploaded: ${req.file.filename}`);
  const relativePath = `/uploads/vehicles/${req.file.filename}`;
  res.json({ url: relativePath, filename: req.file.filename });
});

/**
 * Handle gallery image uploads (Admin)
 */
router.post('/gallery', auth, uploadImage.single('gallery_image'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded.' });

  logger.info(`📸 Gallery image uploaded: ${req.file.filename}`);
  const relativePath = `/uploads/gallery/${req.file.filename}`;
  res.json({ url: relativePath, filename: req.file.filename });
});

/**
 * Handle user ID proof uploads (Customer / Guest)
 */
router.post('/id-proof', uploadDocument.single('id_proof'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded.' });

  logger.info(`📄 Document uploaded: ${req.file.filename}`);
  const relativePath = `/uploads/documents/${req.file.filename}`;
  res.json({ url: relativePath, filename: req.file.filename });
});

module.exports = router;
