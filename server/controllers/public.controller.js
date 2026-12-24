// =============================================
// Public Page Data Controller
// =============================================

const { Review, Package, Gallery, BlogPost, FAQ, ContactMessage, Vehicle } = require('../models');
const logger = require('../utils/logger');

/**
 * Get approved customer reviews
 * GET /api/public/reviews
 */
exports.getApprovedReviews = async (req, res, next) => {
  try {
    const reviews = await Review.findAll({
      where: { is_approved: true },
      order: [['created_at', 'DESC']],
      limit: 10
    });
    res.json(reviews);
  } catch (error) {
    next(error);
  }
};

/**
 * Get active holiday packages
 * GET /api/public/packages
 */
exports.getPackages = async (req, res, next) => {
  try {
    const packages = await Package.findAll({
      where: { is_active: true },
      order: [['featured', 'DESC'], ['created_at', 'DESC']]
    });
    res.json(packages);
  } catch (error) {
    next(error);
  }
};

/**
 * Get active gallery images
 * GET /api/public/gallery
 */
exports.getGallery = async (req, res, next) => {
  try {
    const images = await Gallery.findAll({
      where: { is_active: true },
      order: [['sort_order', 'ASC'], ['created_at', 'DESC']]
    });
    res.json(images);
  } catch (error) {
    next(error);
  }
};

/**
 * Get active FAQ items
 * GET /api/public/faqs
 */
exports.getFAQs = async (req, res, next) => {
  try {
    const faqs = await FAQ.findAll({
      where: { is_active: true },
      order: [['sort_order', 'ASC']]
    });
    res.json(faqs);
  } catch (error) {
    next(error);
  }
};

/**
 * Submit contact message
 * POST /api/public/contact
 */
exports.submitContactMessage = async (req, res, next) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required.' });
    }

    const newMessage = await ContactMessage.create({
      name,
      email,
      phone,
      subject,
      message,
      is_read: false
    });

    logger.info(`✉️ Contact message received from: ${email}`);

    res.status(201).json({
      message: 'Your message has been received. We will get back to you shortly!',
      contact: newMessage
    });
  } catch (error) {
    next(error);
  }
};
