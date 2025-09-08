// src/middleware/auth.js
const basicAuth = require('basic-auth');
const config = require('../config');

exports.requireAdmin = (req, res, next) => {
  const cred = basicAuth(req);
  if (!cred) return res.status(401).set('WWW-Authenticate', 'Basic').json({ message: 'Missing credentials' });
  if (cred.name === config.ADMIN_USER && cred.pass === config.ADMIN_PASS) return next();
  return res.status(403).json({ message: 'Forbidden' });
};
