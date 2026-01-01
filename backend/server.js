const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { sequelize, testConnection } = require('./config/database');
const userRoutes = require('./routes/userRoutes');
const taskRoutes = require('./routes/taskRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const { scheduleDailyReminders } = require('./services/scheduler');

// Import models to initialize associations
require('./models');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// Routes
app.use('/api/users', userRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/notifications', notificationRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    message: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Database connection and server start
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    console.log('🚀 Starting Task Tracker Backend Server...\n');
    
    // Test database connection
    const connected = await testConnection();
    
    if (!connected) {
      console.error('\n❌ Failed to connect to database.');
      console.error('Please check your database configuration and try again.\n');
      process.exit(1);
    }

    // Sync database models (create tables if they don't exist)
    // In production, use migrations instead
    if (process.env.SYNC_DB === 'true') {
      console.log('📊 Syncing database tables...');
      await sequelize.sync({ alter: false });
      console.log('✅ Database tables synced\n');
    }

    // Start scheduled reminders
    scheduleDailyReminders();
    console.log('⏰ Daily reminder scheduler started\n');

    // Start server
    app.listen(PORT, () => {
      console.log('═══════════════════════════════════════════════');
      console.log('✅ Server is running successfully!');
      console.log(`📍 Backend API: http://localhost:${PORT}`);
      console.log(`📍 Health Check: http://localhost:${PORT}/api/health`);
      console.log('═══════════════════════════════════════════════\n');
      console.log('💡 Keep this terminal open to keep the server running!\n');
    });
  } catch (error) {
    console.error('\n❌ Failed to start server:', error.message);
    console.error('\n💡 Check the error above and verify:');
    console.error('   - MySQL/MariaDB is running');
    console.error('   - Database "tasktracker" exists');
    console.error('   - .env file is configured correctly\n');
    process.exit(1);
  }
};

startServer();

module.exports = app;
