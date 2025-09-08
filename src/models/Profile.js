// src/models/Profile.js
const mongoose = require('mongoose');
const { Schema } = mongoose;

const ProjectSchema = new Schema({
  title: { type: String, required: true },
  description: String,
  links: {
    github: String,
    live: String,
    other: String
  },
  skills: [{ type: String }]
}, { _id: true });

const EducationSchema = new Schema({
  school: String,
  degree: String,
  from: String,
  to: String
}, { _id: false });

const WorkSchema = new Schema({
  company: String,
  role: String,
  from: String,
  to: String,
  description: String
}, { _id: false });

const ProfileSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  education: [EducationSchema],
  skills: [{ type: String }],
  projects: [ProjectSchema],
  work: [WorkSchema],
  links: {
    github: String,
    linkedin: String,
    portfolio: String
  }
}, { timestamps: true });

// Indexes for text search and querying
ProfileSchema.index({ name: 'text', 'projects.title': 'text', 'projects.description': 'text' });
ProfileSchema.index({ skills: 1 });

module.exports = mongoose.model('Profile', ProfileSchema);
