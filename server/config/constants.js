// =============================================
// Application Constants
// =============================================

module.exports = {
  // Booking statuses
  BOOKING_STATUS: {
    PENDING: 'pending',
    CONFIRMED: 'confirmed',
    ASSIGNED: 'assigned',
    IN_PROGRESS: 'in_progress',
    COMPLETED: 'completed',
    CANCELLED: 'cancelled'
  },

  // Payment statuses
  PAYMENT_STATUS: {
    UNPAID: 'unpaid',
    PARTIAL: 'partial',
    PAID: 'paid',
    REFUNDED: 'refunded'
  },

  // User roles
  USER_ROLES: {
    CUSTOMER: 'customer',
    ADMIN: 'admin',
    SUPER_ADMIN: 'super_admin'
  },

  // Vehicle types
  VEHICLE_TYPES: {
    SEDAN: 'sedan',
    SUV: 'suv',
    MUV: 'muv',
    TEMPO: 'tempo',
    BUS: 'bus',
    LUXURY: 'luxury'
  },

  // Service types
  SERVICE_TYPES: [
    'airport_pickup',
    'airport_drop',
    'one_way',
    'round_trip',
    'local_tour',
    'outstation',
    'holiday_package',
    'corporate',
    'wedding',
    'tempo',
    'bus',
    'luxury_car',
    'suv',
    'mini_bus'
  ],

  // Driver statuses
  DRIVER_STATUS: {
    ACTIVE: 'active',
    INACTIVE: 'inactive',
    ON_TRIP: 'on_trip'
  },

  // GST Rate (percentage)
  GST_RATE: 5,

  // Pagination defaults
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,

  // File upload limits
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
  ALLOWED_DOC_TYPES: ['image/jpeg', 'image/png', 'application/pdf'],

  // Agency info
  AGENCY: {
    NAME: 'AB Travels South India',
    PROPRIETOR: 'Imtiyaz Khan',
    PHONE: '+91 90088 82828',
    EMAIL: 'info@abtravelssouthindia.com',
    WHATSAPP: '919008882828',
    ADDRESS: '11, 1st Main Road, Opp. SBI Bank, Anand Nagar, Bangalore 560024',
    GST_NUMBER: 'GSTIN1234567890',
    BOOKING_PREFIX: 'ABT'
  }
};
