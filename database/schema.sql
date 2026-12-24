-- ==========================================================
-- AB Tours And Travels Database Schema (MySQL 8+)
-- ==========================================================

CREATE DATABASE IF NOT EXISTS `ab_tours` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `ab_tours`;

-- ----------------------------------------------------------
-- Table: users
-- ----------------------------------------------------------
CREATE TABLE IF NOT EXISTS `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(150) NOT NULL UNIQUE,
  `phone` VARCHAR(15) NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `role` ENUM('customer', 'admin', 'super_admin') DEFAULT 'customer',
  `avatar` VARCHAR(500) DEFAULT NULL,
  `is_active` TINYINT(1) DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ----------------------------------------------------------
-- Table: vehicles
-- ----------------------------------------------------------
CREATE TABLE IF NOT EXISTS `vehicles` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `type` ENUM('sedan', 'suv', 'muv', 'tempo', 'bus', 'luxury') NOT NULL,
  `seats` INT NOT NULL,
  `luggage_capacity` VARCHAR(100) DEFAULT NULL,
  `price_per_km` DECIMAL(10,2) NOT NULL,
  `min_charge` DECIMAL(10,2) DEFAULT 0.00,
  `driver_allowance` DECIMAL(10,2) DEFAULT 300.00,
  `night_charges` DECIMAL(10,2) DEFAULT 250.00,
  `waiting_charges` DECIMAL(10,2) DEFAULT 100.00,
  `extra_charges_info` TEXT DEFAULT NULL,
  `image_url` VARCHAR(500) DEFAULT NULL,
  `gallery_images` JSON DEFAULT NULL,
  `is_available` TINYINT(1) DEFAULT 1,
  `features` JSON DEFAULT NULL,
  `description` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ----------------------------------------------------------
-- Table: drivers
-- ----------------------------------------------------------
CREATE TABLE IF NOT EXISTS `drivers` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `phone` VARCHAR(15) NOT NULL,
  `license_number` VARCHAR(50) NOT NULL,
  `license_expiry` DATE DEFAULT NULL,
  `assigned_vehicle_id` INT DEFAULT NULL,
  `avatar` VARCHAR(500) DEFAULT NULL,
  `is_available` TINYINT(1) DEFAULT 1,
  `status` ENUM('active', 'inactive', 'on_trip') DEFAULT 'active',
  `salary` DECIMAL(10,2) DEFAULT 0.00,
  `address` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`assigned_vehicle_id`) REFERENCES `vehicles`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ----------------------------------------------------------
-- Table: bookings
-- ----------------------------------------------------------
CREATE TABLE IF NOT EXISTS `bookings` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `booking_id` VARCHAR(20) NOT NULL UNIQUE,
  `user_id` INT DEFAULT NULL,
  `vehicle_id` INT DEFAULT NULL,
  `driver_id` INT DEFAULT NULL,
  `service_type` ENUM(
    'airport_pickup', 'airport_drop', 'one_way', 'round_trip',
    'local_tour', 'outstation', 'holiday_package', 'corporate',
    'wedding', 'tempo', 'bus', 'luxury_car', 'suv', 'mini_bus'
  ) NOT NULL,
  `customer_name` VARCHAR(100) NOT NULL,
  `customer_phone` VARCHAR(15) NOT NULL,
  `customer_email` VARCHAR(150) DEFAULT NULL,
  `pickup_address` TEXT NOT NULL,
  `drop_address` TEXT DEFAULT NULL,
  `journey_date` DATE NOT NULL,
  `journey_time` TIME NOT NULL,
  `return_date` DATE DEFAULT NULL,
  `passengers` INT DEFAULT 1,
  `distance_km` DECIMAL(10,2) DEFAULT NULL,
  `base_fare` DECIMAL(10,2) DEFAULT 0.00,
  `driver_charges` DECIMAL(10,2) DEFAULT 0.00,
  `gst_amount` DECIMAL(10,2) DEFAULT 0.00,
  `discount_amount` DECIMAL(10,2) DEFAULT 0.00,
  `total_amount` DECIMAL(10,2) DEFAULT 0.00,
  `promo_code` VARCHAR(50) DEFAULT NULL,
  `special_instructions` TEXT DEFAULT NULL,
  `id_proof_url` VARCHAR(500) DEFAULT NULL,
  `status` ENUM('pending', 'confirmed', 'assigned', 'in_progress', 'completed', 'cancelled') DEFAULT 'pending',
  `payment_status` ENUM('unpaid', 'partial', 'paid', 'refunded') DEFAULT 'unpaid',
  `cancellation_reason` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE SET NULL,
  FOREIGN KEY (`vehicle_id`) REFERENCES `vehicles`(`id`) ON DELETE SET NULL,
  FOREIGN KEY (`driver_id`) REFERENCES `drivers`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ----------------------------------------------------------
-- Table: payments
-- ----------------------------------------------------------
CREATE TABLE IF NOT EXISTS `payments` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `booking_id` INT NOT NULL,
  `razorpay_order_id` VARCHAR(100) DEFAULT NULL,
  `razorpay_payment_id` VARCHAR(100) DEFAULT NULL,
  `razorpay_signature` VARCHAR(255) DEFAULT NULL,
  `amount` DECIMAL(10,2) NOT NULL,
  `currency` VARCHAR(10) DEFAULT 'INR',
  `method` VARCHAR(50) DEFAULT NULL,
  `upi_id` VARCHAR(100) DEFAULT NULL,
  `status` ENUM('created', 'captured', 'failed', 'refunded') DEFAULT 'created',
  `receipt_url` VARCHAR(500) DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`booking_id`) REFERENCES `bookings`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB;
