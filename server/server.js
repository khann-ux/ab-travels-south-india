// =============================================
// AB Tours And Travels — Express Server Entry
// =============================================

const bcrypt = require('bcryptjs');
const app = require('./app');
const { sequelize, User, Vehicle, FAQ, Review } = require('./models');
const logger = require('./utils/logger');

const PORT = process.env.PORT || 5000;

async function ensureInitialSeed() {
  const vehicleCount = await Vehicle.count();
  if (vehicleCount > 0) return;

  logger.info('🌱 Empty database detected. Seeding initial data...');
  const salt = await bcrypt.genSalt(12);

  if ((await User.count()) === 0) {
    await User.bulkCreate([
      {
        name: 'Super Admin',
        email: 'admin@abtravelssouthindia.com',
        phone: '9008882828',
        password_hash: await bcrypt.hash('admin123', salt),
        role: 'super_admin',
        is_active: true
      },
      {
        name: 'Demo Customer',
        email: 'customer@gmail.com',
        phone: '9845986768',
        password_hash: await bcrypt.hash('user123', salt),
        role: 'customer',
        is_active: true
      }
    ]);
  }

  await Vehicle.bulkCreate([
    {
      name: 'Maruti Suzuki Swift Dzire',
      type: 'sedan',
      seats: 4,
      luggage_capacity: '2 Bags',
      price_per_km: 12.00,
      min_charge: 1500.00,
      driver_allowance: 300.00,
      night_charges: 250.00,
      waiting_charges: 100.00,
      features: ['AC', 'Music System', 'GPS Tracker'],
      is_available: true,
      image_url: '/vehicles/maruti-dzire.jpg',
      description: 'Sleek and economical, perfect for business travel and daily city tours.'
    },
    {
      name: 'Toyota Etios',
      type: 'sedan',
      seats: 4,
      luggage_capacity: '2 Bags',
      price_per_km: 13.00,
      min_charge: 1600.00,
      driver_allowance: 300.00,
      night_charges: 250.00,
      waiting_charges: 100.00,
      features: ['AC', 'Bluetooth Audio', 'Airbags'],
      is_available: true,
      image_url: '/vehicles/toyota-etios.jpg',
      description: 'Reliable and spacious sedan option offering a comfortable smooth ride.'
    },
    {
      name: 'Toyota Innova Crysta',
      type: 'suv',
      seats: 7,
      luggage_capacity: '4 Bags',
      price_per_km: 18.00,
      min_charge: 2500.00,
      driver_allowance: 400.00,
      night_charges: 300.00,
      waiting_charges: 150.00,
      features: ['Dual AC', 'Captain Seats', 'Charging Ports', 'GPS'],
      is_available: true,
      image_url: '/vehicles/toyota-innova-crysta.jpg',
      description: 'The benchmark for luxury outstation journeys with unmatched legroom and comfort.'
    },
    {
      name: 'Maruti Suzuki Ertiga',
      type: 'muv',
      seats: 6,
      luggage_capacity: '3 Bags',
      price_per_km: 15.00,
      min_charge: 2000.00,
      driver_allowance: 350.00,
      night_charges: 250.00,
      waiting_charges: 120.00,
      features: ['AC', 'Spacious Cabin', 'Bluetooth'],
      is_available: true,
      image_url: '/vehicles/maruti-ertiga.jpg',
      description: 'Ideal family MUV combining affordability and comfortable multi-seat configuration.'
    },
    {
      name: 'Force Tempo Traveller (12 Seater)',
      type: 'tempo',
      seats: 12,
      luggage_capacity: '10 Bags',
      price_per_km: 24.00,
      min_charge: 4000.00,
      driver_allowance: 500.00,
      night_charges: 400.00,
      waiting_charges: 200.00,
      features: ['Pushback Seats', 'AC', 'LED TV', 'Music System', 'Large Boot'],
      is_available: true,
      image_url: '/vehicles/force-traveller-luxury.jpg',
      description: 'Premium AC Force Urbania / Tempo Traveller for family tours and corporate outings.'
    },
    {
      name: 'Force Tempo Traveller (17 Seater)',
      type: 'tempo',
      seats: 17,
      luggage_capacity: '15 Bags',
      price_per_km: 26.00,
      min_charge: 4500.00,
      driver_allowance: 550.00,
      night_charges: 450.00,
      waiting_charges: 200.00,
      features: ['Pushback Seats', 'High Roof', 'AC', 'Entertainment System'],
      is_available: true,
      image_url: '/vehicles/force-traveller.jpg',
      description: 'Spacious 17-seater group travel coach suitable for large family tours and events.'
    }
  ]);

  if ((await FAQ.count()) === 0) {
    await FAQ.bulkCreate([
      {
        question: 'How do I book a vehicle on AB Travels South India?',
        answer: 'Select your trip type, choose your vehicle, fill out the booking form, and confirm your request—details are also sent straight to our WhatsApp dispatch desk.',
        category: 'Booking'
      },
      {
        question: 'Are there any hidden charges like toll tax or driver night fees?',
        answer: 'No! All estimated fares show a full breakdown of base rates, driver allowance, and GST.',
        category: 'Billing'
      }
    ]);
  }

  if ((await Review.count()) === 0) {
    await Review.bulkCreate([
      {
        name: 'Rohan Sharma',
        rating: 5,
        comment: 'Outstanding service! The Innova Crysta was extremely clean, driver was polite and punctual.',
        is_approved: true
      },
      {
        name: 'Priya Patel',
        rating: 5,
        comment: 'Booked a Tempo Traveller for my family wedding transport. Very spacious and comfortable!',
        is_approved: true
      }
    ]);
  }

  logger.info('✅ Initial seed data created.');
}

// Test database connection and sync models
async function startServer() {
  try {
    await sequelize.authenticate();
    logger.info('✅ Database connection established successfully.');

    if (process.env.NODE_ENV === 'development') {
      await sequelize.sync({ alter: true });
      logger.info('✅ Database models synchronized.');
    } else {
      await sequelize.sync();
      logger.info('✅ Database tables verified.');
      await ensureInitialSeed();
    }

    app.listen(PORT, () => {
      logger.info(`🚀 AB Tours API Server running on port ${PORT}`);
      logger.info(`📍 Environment: ${process.env.NODE_ENV || 'development'}`);
    });
  } catch (error) {
    logger.error('❌ Unable to start server:', error);
    process.exit(1);
  }
}

startServer();
