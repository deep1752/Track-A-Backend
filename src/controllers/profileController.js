// src/controllers/profileController.js
const Joi = require('joi');
const service = require('../services/profileService');

// Basic Joi schema (not exhaustive - adjust to your real data)
const projectSchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().allow(''),
  links: Joi.object({
    github: Joi.string().uri().allow(''),
    live: Joi.string().uri().allow(''),
    other: Joi.string().allow('')
  }).default({}),
  skills: Joi.array().items(Joi.string()).default([])
});

const profileSchema = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  education: Joi.array().items(Joi.object({
    school: Joi.string(), degree: Joi.string(), from: Joi.string(), to: Joi.string()
  })).default([]),
  skills: Joi.array().items(Joi.string()).default([]),
  projects: Joi.array().items(projectSchema).default([]),
  work: Joi.array().items(Joi.object({
    company: Joi.string(), role: Joi.string(), from: Joi.string(), to: Joi.string(), description: Joi.string().allow('')
  })).default([]),
  links: Joi.object({
    github: Joi.string().uri().allow(''),
    linkedin: Joi.string().uri().allow(''),
    portfolio: Joi.string().uri().allow('')
  }).default({})
});

exports.createProfile = async (req, res) => {
  const { error, value } = profileSchema.validate(req.body, { abortEarly: false });
  if (error) return res.status(422).json({ message: 'Validation failed', details: error.details });

  const result = await service.createProfile(value);
  res.status(201).json(result);
};

exports.getProfile = async (req, res) => {
  const profile = await service.getProfile();
  if (!profile) return res.status(404).json({ message: 'Profile not found. Seed DB.' });
  res.json(profile);
};

exports.updateProfile = async (req, res) => {
  const { error, value } = profileSchema.validate(req.body, { abortEarly: false });
  if (error) return res.status(422).json({ message: 'Validation failed', details: error.details });

  const updated = await service.updateProfile(value);
  res.json(updated);
};

exports.getProjects = async (req, res) => {
  const { skill, page = 1, limit = 10 } = req.query;
  const data = await service.getProjects({ skill, page, limit });
  res.json(data);
};

exports.getTopSkills = async (req, res) => {
  const limit = Number(req.query.limit || 20);
  const data = await service.getTopSkills(limit);
  res.json(data);
};

exports.search = async (req, res) => {
  const q = req.query.q;
  if (!q) return res.status(400).json({ message: 'q (query) parameter is required' });
  const data = await service.search(q);
  res.json(data);
};

