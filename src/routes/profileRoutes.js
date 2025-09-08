// src/routes/profileRoutes.js
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/profileController');
const { requireAdmin } = require('../middleware/auth');

// profile CRUD
router.post('/profile/create', requireAdmin, ctrl.createProfile);
router.get('/profile/get', ctrl.getProfile);
router.put('/profile/update', requireAdmin, ctrl.updateProfile);

// queries
router.get('/projects', ctrl.getProjects);
router.get('/skills/top', ctrl.getTopSkills);
router.get('/search', ctrl.search);

module.exports = router;



