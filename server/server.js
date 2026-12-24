// =============================================
// AB Tours And Travels — Express Server Entry
// =============================================

const app = require('./app');
const { sequelize } = require('./config/database');
const logger = require('./utils/logger');

const PORT = process.env.PORT || 5000;

// Test database connection and sync models
async function startServer() {
  try {
    await sequelize.authenticate();
    logger.info('✅ Database connection established successfully.');

    // Sync all models
    if (process.env.NODE_ENV === 'development') {
      await sequelize.sync({ alter: true });
      logger.info('✅ Database models synchronized.');
    } else {
      await sequelize.sync();
      logger.info('✅ Database tables verified.');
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
