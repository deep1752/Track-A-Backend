// src/server.js
require('dotenv').config();
require('express-async-errors'); // auto-catch async errors
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const mongoSanitize = require('express-mongo-sanitize');

const config = require('./config');
const logger = require('./utils/logger');
const profileRoutes = require('./routes/profileRoutes');
const { notFound, errorHandler } = require('./middleware/error');

const app = express();

// Basic middleware
app.use(helmet());
app.use(express.json({ limit: '10kb' }));
app.use(mongoSanitize());
app.use(morgan('dev'));

// CORS
const allowed = config.ALLOWED_ORIGINS;
app.use(cors({ origin: allowed }));

// Rate limiter (basic)
const limiter = rateLimit({
  windowMs: config.RATE_LIMIT_WINDOW_MS,
  max: config.RATE_LIMIT_MAX,
  message: { message: 'Too many requests, please try later.' }
});
app.use('/api', limiter);

// Health
app.get('/health', (req, res) => res.status(200).json({ status: 'ok' }));

// API routes
app.use('/api', profileRoutes);

// 404 + error handler
app.use(notFound);
app.use(errorHandler);

// Connect to DB & start
mongoose.connect(config.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    logger.info('Connected to MongoDB');
    const port = config.PORT;
    app.listen(port, () => logger.info(`Server listening on ${port}`));
  })
  .catch(err => {
    logger.error('MongoDB connection failed', err);
    process.exit(1);
  });
