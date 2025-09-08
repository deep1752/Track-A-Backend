// src/seed/seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');
const Profile = require('../models/Profile');

async function seed() {
  if (!process.env.MONGO_URI) {
    console.error('Please set MONGO_URI in .env');
    process.exit(1);
  }
  await mongoose.connect(process.env.MONGO_URI);
  const data = JSON.parse(fs.readFileSync(__dirname + '/seed.json', 'utf8'));
  await Profile.deleteMany({});
  await Profile.create(data);
  console.log('DB seeded.');
  process.exit(0);
}

seed().catch(e => {
  console.error(e);
  process.exit(1);
});
