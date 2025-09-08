// src/services/profileService.js
const Profile = require('../models/Profile');

async function getProfile() {
  return await Profile.findOne().lean();
}

async function createProfile(data) {
  const exists = await Profile.findOne();
  if (exists) throw { status: 409, message: 'Profile already exists' };
  return await Profile.create(data);
}

async function updateProfile(data) {
  // upsert: create if not exists
  const profile = await Profile.findOneAndUpdate({}, { $set: data }, { new: true, upsert: true, runValidators: true });
  return profile;
}

async function getProjects({ skill, page=1, limit=10 }) {
  const profile = await Profile.findOne().lean();
  if (!profile) return { total: 0, data: [] };

  let projects = profile.projects || [];
  if (skill) {
    const s = skill.toLowerCase();
    projects = projects.filter(p => (p.skills || []).map(x => x.toLowerCase()).includes(s));
  }

  const total = projects.length;
  const start = (page - 1) * limit;
  const data = projects.slice(start, start + Number(limit));
  return { total, page: Number(page), limit: Number(limit), data };
}

async function getTopSkills(limit=20) {
  // Aggregation to count skill occurrences from profile.skills and projects.skills
  const pipeline = [
    { $project: { skills: 1, projects: 1 } },
    { $project: {
        allSkills: {
          $concatArrays: [
            { $ifNull: ['$skills', []] },
            { $reduce: {
                input: { $ifNull: ['$projects', []] },
                initialValue: [],
                in: { $concatArrays: ['$$value', { $ifNull: ['$$this.skills', []] }] }
              }
            }
          ]
        }
      }
    },
    { $unwind: '$allSkills' },
    { $group: { _id: { $toLower: '$allSkills' }, count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: limit }
  ];

  const res = await Profile.aggregate(pipeline);
  return res.map(r => ({ skill: r._id, count: r.count }));
}

async function search(q, limit = 50) {
  if (!q) return [];

  const regex = new RegExp(q, 'i'); // case-insensitive

  const res = await Profile.find({
    $or: [
      { name: regex },
      { skills: regex },
      { 'projects.title': regex },
      { 'projects.description': regex }
    ]
  })
    .limit(limit)
    .lean();

  return res;
}

module.exports = {
  getProfile,
  createProfile,
  updateProfile,
  getProjects,
  getTopSkills,
  search
};
