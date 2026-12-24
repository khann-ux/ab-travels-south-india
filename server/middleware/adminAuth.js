// =============================================
// Admin Authorization Middleware
// =============================================

const { USER_ROLES } = require('../config/constants');

/**
 * Check if the authenticated user has admin privileges.
 * Must be used AFTER the auth middleware.
 */
const adminAuth = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Authentication required.' });
  }

  if (req.user.role !== USER_ROLES.ADMIN && req.user.role !== USER_ROLES.SUPER_ADMIN) {
    return res.status(403).json({ error: 'Access denied. Admin privileges required.' });
  }

  next();
};

/**
 * Check if the authenticated user is a super admin.
 */
const superAdminAuth = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Authentication required.' });
  }

  if (req.user.role !== USER_ROLES.SUPER_ADMIN) {
    return res.status(403).json({ error: 'Access denied. Super admin privileges required.' });
  }

  next();
};

module.exports = { adminAuth, superAdminAuth };
