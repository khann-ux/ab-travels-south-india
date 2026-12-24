// =============================================
// Database Configuration — Sequelize + MySQL
// =============================================

const { Sequelize } = require('sequelize');
const logger = require('../utils/logger');

const useSsl = process.env.DB_SSL === 'true';

const commonOptions = {
  dialect: 'mysql',
  logging: (msg) => logger.debug(msg),
  pool: {
    max: 10,
    min: 0,
    acquire: 30000,
    idle: 10000
  },
  define: {
    timestamps: true,
    underscored: true, // Use snake_case for column names
    freezeTableName: true
  },
  ...(useSsl && {
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false
      }
    }
  })
};

const sequelize = process.env.DATABASE_URL
  ? new Sequelize(process.env.DATABASE_URL, commonOptions)
  : new Sequelize(
      process.env.DB_NAME || 'ab_tours',
      process.env.DB_USER || 'root',
      process.env.DB_PASSWORD || '',
      {
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT) || 3306,
        ...commonOptions
      }
    );

module.exports = { sequelize, Sequelize };
