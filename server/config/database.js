// =============================================
// Database Configuration — Sequelize (MySQL / PostgreSQL)
// =============================================

const { Sequelize } = require('sequelize');
const logger = require('../utils/logger');

const databaseUrl = process.env.DATABASE_URL || '';
const isPostgres =
  databaseUrl.startsWith('postgres://') ||
  databaseUrl.startsWith('postgresql://') ||
  process.env.DB_DIALECT === 'postgres';

const useSsl =
  process.env.DB_SSL === 'true' ||
  (isPostgres && process.env.NODE_ENV === 'production');

const commonOptions = {
  dialect: isPostgres ? 'postgres' : 'mysql',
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

const sequelize = databaseUrl
  ? new Sequelize(databaseUrl, commonOptions)
  : new Sequelize(
      process.env.DB_NAME || 'ab_tours',
      process.env.DB_USER || 'root',
      process.env.DB_PASSWORD || '',
      {
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT) || (isPostgres ? 5432 : 3306),
        ...commonOptions
      }
    );

module.exports = { sequelize, Sequelize };
