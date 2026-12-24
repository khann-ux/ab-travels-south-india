// =============================================
// Sequelize Models — Index (Associations)
// =============================================

const { sequelize, Sequelize } = require('../config/database');
const { DataTypes } = Sequelize;

// ========================
// USER MODEL
// ========================
const User = sequelize.define('users', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(100), allowNull: false },
  email: {
    type: DataTypes.STRING(150),
    allowNull: false,
    unique: true,
    validate: { isEmail: true }
  },
  phone: { type: DataTypes.STRING(15), allowNull: false },
  password_hash: { type: DataTypes.STRING(255), allowNull: false },
  role: {
    type: DataTypes.ENUM('customer', 'admin', 'super_admin'),
    defaultValue: 'customer'
  },
  avatar: { type: DataTypes.STRING(500), allowNull: true },
  is_active: { type: DataTypes.BOOLEAN, defaultValue: true }
});

// ========================
// VEHICLE MODEL
// ========================
const Vehicle = sequelize.define('vehicles', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(100), allowNull: false },
  type: {
    type: DataTypes.ENUM('sedan', 'suv', 'muv', 'tempo', 'bus', 'luxury'),
    allowNull: false
  },
  seats: { type: DataTypes.INTEGER, allowNull: false },
  luggage_capacity: { type: DataTypes.STRING(100), allowNull: true },
  price_per_km: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  min_charge: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
  driver_allowance: { type: DataTypes.DECIMAL(10, 2), defaultValue: 300 },
  night_charges: { type: DataTypes.DECIMAL(10, 2), defaultValue: 250 },
  waiting_charges: { type: DataTypes.DECIMAL(10, 2), defaultValue: 100 },
  extra_charges_info: { type: DataTypes.TEXT, allowNull: true },
  image_url: { type: DataTypes.STRING(500), allowNull: true },
  gallery_images: { type: DataTypes.JSON, allowNull: true },
  is_available: { type: DataTypes.BOOLEAN, defaultValue: true },
  features: { type: DataTypes.JSON, allowNull: true },
  description: { type: DataTypes.TEXT, allowNull: true }
});

// ========================
// BOOKING MODEL
// ========================
const Booking = sequelize.define('bookings', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  booking_id: {
    type: DataTypes.STRING(20),
    unique: true,
    allowNull: false
  },
  user_id: { type: DataTypes.INTEGER, allowNull: true },
  vehicle_id: { type: DataTypes.INTEGER, allowNull: true },
  driver_id: { type: DataTypes.INTEGER, allowNull: true },
  service_type: {
    type: DataTypes.ENUM(
      'airport_pickup', 'airport_drop', 'one_way', 'round_trip',
      'local_tour', 'outstation', 'holiday_package', 'corporate',
      'wedding', 'tempo', 'bus', 'luxury_car', 'suv', 'mini_bus'
    ),
    allowNull: false
  },
  customer_name: { type: DataTypes.STRING(100), allowNull: false },
  customer_phone: { type: DataTypes.STRING(15), allowNull: false },
  customer_email: { type: DataTypes.STRING(150), allowNull: true },
  pickup_address: { type: DataTypes.TEXT, allowNull: false },
  drop_address: { type: DataTypes.TEXT, allowNull: true },
  journey_date: { type: DataTypes.DATEONLY, allowNull: false },
  journey_time: { type: DataTypes.TIME, allowNull: false },
  return_date: { type: DataTypes.DATEONLY, allowNull: true },
  passengers: { type: DataTypes.INTEGER, defaultValue: 1 },
  distance_km: { type: DataTypes.DECIMAL(10, 2), allowNull: true },
  base_fare: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
  driver_charges: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
  gst_amount: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
  discount_amount: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
  total_amount: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
  promo_code: { type: DataTypes.STRING(50), allowNull: true },
  special_instructions: { type: DataTypes.TEXT, allowNull: true },
  id_proof_url: { type: DataTypes.STRING(500), allowNull: true },
  status: {
    type: DataTypes.ENUM('pending', 'confirmed', 'assigned', 'in_progress', 'completed', 'cancelled'),
    defaultValue: 'pending'
  },
  payment_status: {
    type: DataTypes.ENUM('unpaid', 'partial', 'paid', 'refunded'),
    defaultValue: 'unpaid'
  },
  cancellation_reason: { type: DataTypes.TEXT, allowNull: true }
});

// ========================
// PAYMENT MODEL
// ========================
const Payment = sequelize.define('payments', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  booking_id: { type: DataTypes.INTEGER, allowNull: false },
  razorpay_order_id: { type: DataTypes.STRING(100), allowNull: true },
  razorpay_payment_id: { type: DataTypes.STRING(100), allowNull: true },
  razorpay_signature: { type: DataTypes.STRING(255), allowNull: true },
  amount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  currency: { type: DataTypes.STRING(10), defaultValue: 'INR' },
  method: { type: DataTypes.STRING(50), allowNull: true },
  upi_id: { type: DataTypes.STRING(100), allowNull: true },
  status: {
    type: DataTypes.ENUM('created', 'captured', 'failed', 'refunded'),
    defaultValue: 'created'
  },
  receipt_url: { type: DataTypes.STRING(500), allowNull: true }
});

// ========================
// DRIVER MODEL
// ========================
const Driver = sequelize.define('drivers', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(100), allowNull: false },
  phone: { type: DataTypes.STRING(15), allowNull: false },
  license_number: { type: DataTypes.STRING(50), allowNull: false },
  license_expiry: { type: DataTypes.DATEONLY, allowNull: true },
  assigned_vehicle_id: { type: DataTypes.INTEGER, allowNull: true },
  avatar: { type: DataTypes.STRING(500), allowNull: true },
  is_available: { type: DataTypes.BOOLEAN, defaultValue: true },
  status: {
    type: DataTypes.ENUM('active', 'inactive', 'on_trip'),
    defaultValue: 'active'
  },
  salary: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
  address: { type: DataTypes.TEXT, allowNull: true }
});

// ========================
// PACKAGE MODEL (Holiday Packages)
// ========================
const Package = sequelize.define('packages', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING(200), allowNull: false },
  slug: { type: DataTypes.STRING(250), unique: true, allowNull: false },
  destination: { type: DataTypes.STRING(200), allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: true },
  duration: { type: DataTypes.STRING(50), allowNull: true },
  price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  original_price: { type: DataTypes.DECIMAL(10, 2), allowNull: true },
  inclusions: { type: DataTypes.JSON, allowNull: true },
  exclusions: { type: DataTypes.JSON, allowNull: true },
  itinerary: { type: DataTypes.JSON, allowNull: true },
  image_url: { type: DataTypes.STRING(500), allowNull: true },
  gallery_images: { type: DataTypes.JSON, allowNull: true },
  is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
  featured: { type: DataTypes.BOOLEAN, defaultValue: false }
});

// ========================
// REVIEW MODEL
// ========================
const Review = sequelize.define('reviews', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: true },
  booking_id: { type: DataTypes.INTEGER, allowNull: true },
  name: { type: DataTypes.STRING(100), allowNull: false },
  rating: {
    type: DataTypes.TINYINT,
    allowNull: false,
    validate: { min: 1, max: 5 }
  },
  comment: { type: DataTypes.TEXT, allowNull: true },
  is_approved: { type: DataTypes.BOOLEAN, defaultValue: false }
});

// ========================
// GALLERY MODEL
// ========================
const Gallery = sequelize.define('gallery', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING(200), allowNull: true },
  image_url: { type: DataTypes.STRING(500), allowNull: false },
  category: { type: DataTypes.STRING(100), allowNull: true },
  is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
  sort_order: { type: DataTypes.INTEGER, defaultValue: 0 }
});

// ========================
// PROMO CODE MODEL
// ========================
const PromoCode = sequelize.define('promo_codes', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  code: { type: DataTypes.STRING(50), unique: true, allowNull: false },
  discount_type: {
    type: DataTypes.ENUM('percent', 'flat'),
    defaultValue: 'percent'
  },
  discount_value: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  min_order: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
  max_discount: { type: DataTypes.DECIMAL(10, 2), allowNull: true },
  valid_from: { type: DataTypes.DATEONLY, allowNull: true },
  valid_to: { type: DataTypes.DATEONLY, allowNull: true },
  usage_limit: { type: DataTypes.INTEGER, defaultValue: 100 },
  used_count: { type: DataTypes.INTEGER, defaultValue: 0 },
  is_active: { type: DataTypes.BOOLEAN, defaultValue: true }
});

// ========================
// INVOICE MODEL
// ========================
const Invoice = sequelize.define('invoices', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  booking_id: { type: DataTypes.INTEGER, allowNull: false },
  invoice_number: { type: DataTypes.STRING(50), unique: true, allowNull: false },
  pdf_url: { type: DataTypes.STRING(500), allowNull: true },
  amount: { type: DataTypes.DECIMAL(10, 2), allowNull: false }
});

// ========================
// CONTACT MESSAGE MODEL
// ========================
const ContactMessage = sequelize.define('contact_messages', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(100), allowNull: false },
  email: { type: DataTypes.STRING(150), allowNull: false },
  phone: { type: DataTypes.STRING(15), allowNull: true },
  subject: { type: DataTypes.STRING(200), allowNull: true },
  message: { type: DataTypes.TEXT, allowNull: false },
  is_read: { type: DataTypes.BOOLEAN, defaultValue: false }
});

// ========================
// BLOG POST MODEL
// ========================
const BlogPost = sequelize.define('blog_posts', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING(300), allowNull: false },
  slug: { type: DataTypes.STRING(350), unique: true, allowNull: false },
  content: { type: DataTypes.TEXT('long'), allowNull: false },
  excerpt: { type: DataTypes.TEXT, allowNull: true },
  image_url: { type: DataTypes.STRING(500), allowNull: true },
  author_id: { type: DataTypes.INTEGER, allowNull: true },
  is_published: { type: DataTypes.BOOLEAN, defaultValue: false },
  published_at: { type: DataTypes.DATE, allowNull: true }
});

// ========================
// FAQ MODEL
// ========================
const FAQ = sequelize.define('faqs', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  question: { type: DataTypes.TEXT, allowNull: false },
  answer: { type: DataTypes.TEXT, allowNull: false },
  category: { type: DataTypes.STRING(100), defaultValue: 'General' },
  sort_order: { type: DataTypes.INTEGER, defaultValue: 0 },
  is_active: { type: DataTypes.BOOLEAN, defaultValue: true }
});

// ========================
// SITE SETTING MODEL
// ========================
const SiteSetting = sequelize.define('site_settings', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  key: { type: DataTypes.STRING(100), unique: true, allowNull: false },
  value: { type: DataTypes.TEXT('long'), allowNull: true },
  type: {
    type: DataTypes.ENUM('text', 'image', 'json', 'number', 'boolean'),
    defaultValue: 'text'
  }
});

// ========================
// NOTIFICATION MODEL
// ========================
const Notification = sequelize.define('notifications', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: true },
  type: { type: DataTypes.STRING(50), allowNull: false },
  title: { type: DataTypes.STRING(200), allowNull: false },
  message: { type: DataTypes.TEXT, allowNull: true },
  is_read: { type: DataTypes.BOOLEAN, defaultValue: false }
});

// ================================
// ASSOCIATIONS (Relationships)
// ================================

// User → Bookings
User.hasMany(Booking, { foreignKey: 'user_id', as: 'bookings' });
Booking.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// Vehicle → Bookings
Vehicle.hasMany(Booking, { foreignKey: 'vehicle_id', as: 'bookings' });
Booking.belongsTo(Vehicle, { foreignKey: 'vehicle_id', as: 'vehicle' });

// Driver → Bookings
Driver.hasMany(Booking, { foreignKey: 'driver_id', as: 'bookings' });
Booking.belongsTo(Driver, { foreignKey: 'driver_id', as: 'driver' });

// Booking → Payments
Booking.hasMany(Payment, { foreignKey: 'booking_id', as: 'payments' });
Payment.belongsTo(Booking, { foreignKey: 'booking_id', as: 'booking' });

// Booking → Invoice
Booking.hasOne(Invoice, { foreignKey: 'booking_id', as: 'invoice' });
Invoice.belongsTo(Booking, { foreignKey: 'booking_id', as: 'booking' });

// User → Reviews
User.hasMany(Review, { foreignKey: 'user_id', as: 'reviews' });
Review.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// Booking → Review
Booking.hasOne(Review, { foreignKey: 'booking_id', as: 'review' });
Review.belongsTo(Booking, { foreignKey: 'booking_id', as: 'booking' });

// Driver → Assigned Vehicle
Driver.belongsTo(Vehicle, { foreignKey: 'assigned_vehicle_id', as: 'assigned_vehicle' });

// User → Notifications
User.hasMany(Notification, { foreignKey: 'user_id', as: 'notifications' });
Notification.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// Blog → Author
BlogPost.belongsTo(User, { foreignKey: 'author_id', as: 'author' });

module.exports = {
  sequelize,
  User,
  Vehicle,
  Booking,
  Payment,
  Driver,
  Package,
  Review,
  Gallery,
  PromoCode,
  Invoice,
  ContactMessage,
  BlogPost,
  FAQ,
  SiteSetting,
  Notification
};
