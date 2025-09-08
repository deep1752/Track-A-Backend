// src/middleware/error.js
const config = require('../config');

exports.notFound = (req, res, next) => {
  res.status(404).json({ message: `Route ${req.originalUrl} not found` });
};

exports.errorHandler = (err, req, res, next) => {
  // err may be thrown as { status, message } in service code
  const status = err.status || 500;
  const payload = { message: err.message || 'Internal Server Error' };
  if (err.details) payload.details = err.details;
  if (config.NODE_ENV !== 'production' && err.stack) payload.stack = err.stack;
  console.error(err);
  res.status(status).json(payload);
};
