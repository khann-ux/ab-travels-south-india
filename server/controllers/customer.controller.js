// =============================================
// Customer Portal Controller
// =============================================

const { Booking, Vehicle, Driver, Payment, User, Review } = require('../models');
const bcrypt = require('bcryptjs');

/**
 * Update profile details
 * PUT /api/customer/profile
 */
exports.updateProfile = async (req, res, next) => {
  try {
    const { name, phone, email, currentPassword, newPassword } = req.body;
    const user = await User.findByPk(req.user.id);

    if (name) user.name = name;
    if (phone) user.phone = phone;

    if (email && email !== user.email) {
      const emailExists = await User.findOne({ where: { email } });
      if (emailExists) return res.status(400).json({ error: 'Email already in use.' });
      user.email = email;
    }

    if (newPassword) {
      if (!currentPassword) return res.status(400).json({ error: 'Current password is required to set a new password.' });
      const isMatch = await bcrypt.compare(currentPassword, user.password_hash);
      if (!isMatch) return res.status(400).json({ error: 'Incorrect current password.' });

      const salt = await bcrypt.genSalt(12);
      user.password_hash = await bcrypt.hash(newPassword, salt);
    }

    await user.save();

    res.json({
      message: 'Profile updated successfully!',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Submit a customer review for a trip
 * POST /api/customer/reviews
 */
exports.submitReview = async (req, res, next) => {
  try {
    const { rating, comment, booking_id } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5.' });
    }

    let booking = null;
    if (booking_id) {
      booking = await Booking.findByPk(booking_id);
      if (!booking || booking.user_id !== req.user.id) {
        return res.status(403).json({ error: 'Invalid booking ID.' });
      }
    }

    const review = await Review.create({
      user_id: req.user.id,
      booking_id: booking ? booking.id : null,
      name: req.user.name,
      rating,
      comment,
      is_approved: false // Admin must approve
    });

    res.status(201).json({
      message: 'Thank you for your feedback! Your review will be visible after approval.',
      review
    });
  } catch (error) {
    next(error);
  }
};
