// =============================================
// Database Seeder Script
// =============================================

require('dotenv').config({ path: '../.env' });

const { sequelize, User, Vehicle, Package, Review, FAQ, Gallery } = require('../models');
const bcrypt = require('bcryptjs');
const logger = require('../utils/logger');

async function seed() {
  try {
    // Authenticate and sync schema
    await sequelize.authenticate();
    await sequelize.sync({ force: true }); // Wipe and rebuild database tables
    logger.info('✅ Database tables synchronized.');

    // 1. Create Admins
    const salt = await bcrypt.genSalt(12);
    const adminPasswordHash = await bcrypt.hash('admin123', salt);

    await User.create({
      name: 'Super Admin',
      email: 'admin@abtravelssouthindia.com',
      phone: '9008882828',
      password_hash: adminPasswordHash,
      role: 'super_admin',
      is_active: true
    });

    const userPasswordHash = await bcrypt.hash('user123', salt);
    await User.create({
      name: 'Demo Customer',
      email: 'customer@gmail.com',
      phone: '9845986768',
      password_hash: userPasswordHash,
      role: 'customer',
      is_active: true
    });

    logger.info('👤 Seeded users.');

    // 2. Create Vehicles
    const vehiclesData = [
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
        image_url: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80',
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
        image_url: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80',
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
        features: ['Premium AC', 'Leather Seats', 'USB Charger', 'Spacious Cargo'],
        is_available: true,
        image_url: 'https://images.unsplash.com/photo-1606897597199-c4676443c5b8?auto=format&fit=crop&w=600&q=80',
        description: 'The absolute standard in Indian premium group travel. Extremely reliable and spacious.'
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
        features: ['AC', 'Dual Airbags', 'Foldable Seats'],
        is_available: true,
        image_url: 'https://images.unsplash.com/photo-1606897597199-c4676443c5b8?auto=format&fit=crop&w=600&q=80',
        description: 'Comfortable family multi-utility vehicle designed for budget-friendly trips.'
      },
      {
        name: 'Force Urbania (12 Seater)',
        type: 'tempo',
        seats: 12,
        luggage_capacity: '8 Bags',
        price_per_km: 24.00,
        min_charge: 4000.00,
        driver_allowance: 500.00,
        night_charges: 350.00,
        waiting_charges: 200.00,
        features: ['Air Conditioner', 'Pushback Luxury Seats', 'LED TV', 'Premium Stereo System'],
        is_available: true,
        image_url: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=600&q=80',
        description: 'A spacious, comfortable choice for mid-sized family and group journeys.'
      },
      {
        name: 'Force Tempo Traveller (17 Seater)',
        type: 'tempo',
        seats: 17,
        luggage_capacity: '12 Bags',
        price_per_km: 26.00,
        min_charge: 5000.00,
        driver_allowance: 500.00,
        night_charges: 350.00,
        waiting_charges: 200.00,
        features: ['Air Conditioner', 'Reclining Seats', 'LCD screen', 'Reading Lights'],
        is_available: true,
        image_url: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=600&q=80',
        description: 'Ideal for larger family tour groups. Comfortable seating layouts for outstation journeys.'
      }
    ];

    await Vehicle.bulkCreate(vehiclesData);
    logger.info('🚗 Seeded vehicles.');

    // 3. Seed Holiday Packages
    const packagesData = [
      {
        title: 'Golden Triangle Tour',
        slug: 'golden-triangle-tour',
        destination: 'Delhi - Agra - Jaipur',
        description: 'Experience India\'s rich history, starting from monuments of New Delhi, moving to the beautiful Taj Mahal, and concluding in the pink city of Jaipur.',
        duration: '5 Nights / 6 Days',
        price: 18999.00,
        original_price: 24999.00,
        inclusions: ['Luxury Hotel Stay', 'AC Innova Booking', 'Agra Fort Guided tour', 'Breakfast Buffet Daily'],
        exclusions: ['Flight fares', 'Personal expenditures', 'Monument entry fees'],
        itinerary: [
          { day: 1, title: 'Arrival in Delhi', detail: 'Meet & greet at Delhi airport and transfer to hotel. Evening tour of Chandni Chowk.' },
          { day: 2, title: 'Delhi sightseeing', detail: 'Tour India Gate, Qutub Minar, Lotus Temple and Humayun\'s Tomb.' },
          { day: 3, title: 'Delhi to Agra', detail: 'Drive to Agra. Afternoon visit to the Agra Fort and Sunset view of Taj Mahal.' },
          { day: 4, title: 'Agra to Jaipur', detail: 'Drive to Jaipur via Fatehpur Sikri. Evening traditional Rajasthani dinner.' }
        ],
        image_url: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80',
        featured: true
      },
      {
        title: 'Mystical Himachal Adventure',
        slug: 'mystical-himachal-adventure',
        destination: 'Shimla - Manali - Solang Valley',
        description: 'Escape the heat of planes and travel down to the snow peaks of Shimla and Manali, featuring scenic viewpoints and exciting adventure activities.',
        duration: '6 Nights / 7 Days',
        price: 22999.00,
        original_price: 29999.00,
        inclusions: ['Scenic Resort Stays', 'Sightseeing Transfers', 'Solang Valley Activities', 'Paragliding Passes'],
        exclusions: ['Food outside package plan', 'Activity fees', 'Equipment rentals'],
        itinerary: [
          { day: 1, title: 'Shimla Arrival', detail: 'Drive from Chandigarh airport to Shimla and check in. Rest in evening.' },
          { day: 2, title: 'Shimla Viewpoint sightseeing', detail: 'Visit Kufri, Jakhoo hills, Mall road and historical Christ Church.' }
        ],
        image_url: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
        featured: true
      }
    ];

    await Package.bulkCreate(packagesData);
    logger.info('✈️ Seeded packages.');

    // 4. Seed FAQs
    const faqsData = [
      {
        question: 'How do I book a vehicle on AB Travels South India?',
        answer: 'You can select your trip type (Airport, One Way, Round Trip, or Outstation), choose your preferred vehicle, fill out the booking form, and complete the instant payment via UPI or Cards to confirm your ride instantly.',
        category: 'Booking'
      },
      {
        question: 'Are there any hidden charges like toll tax or driver night fees?',
        answer: 'No! All estimated fares show a full breakdown of base rates, driver allowance, and GST. Tolls, state taxes, and parking fees are either clearly bundled or shown separately based on your route choice.',
        category: 'Billing'
      },
      {
        question: 'What is your cancellation and refund policy?',
        answer: 'Cancellation is free up to 24 hours before the journey start time. Refunds are processed automatically back to your original payment method within 3-5 business days.',
        category: 'Cancellation'
      }
    ];

    await FAQ.bulkCreate(faqsData);
    logger.info('❓ Seeded FAQs.');

    // 5. Seed Reviews
    const reviewsData = [
      {
        name: 'Rohan Sharma',
        rating: 5,
        comment: 'Outstanding service! The Innova Crysta was extremely clean, driver was polite and punctual. Booking was very smooth.',
        is_approved: true
      },
      {
        name: 'Priya Patel',
        rating: 5,
        comment: 'Booked a 17 Seater Tempo Traveller for my family wedding transport. Very spacious and high-end pushback seats. Highly recommended!',
        is_approved: true
      }
    ];

    await Review.bulkCreate(reviewsData);
    logger.info('⭐ Seeded Reviews.');

    logger.info('🎉 Database seeding complete!');
    process.exit(0);
  } catch (error) {
    logger.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

seed();
