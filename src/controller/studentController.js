// controllers/studentController.js
const asyncHandler = require('express-async-handler');
const StudentProfile = require('../models/student.model');
const Application = require('../models/application.model');
const Internship = require('../models/internship.model');

// GET /api/student/profile
const getStudentProfile = asyncHandler(async (req, res) => {
  const profile = await StudentProfile.findOne({ user: req.user._id });
  if (!profile) {
    res.status(404);
    throw new Error('Student profile not found');
  }
  res.json(profile);
});

// PUT /api/student/profile
const updateStudentProfile = asyncHandler(async (req, res) => {
  const profile = await StudentProfile.findOneAndUpdate(
    { user: req.user._id },
    { $set: req.body },
    { new: true, upsert: true }
  );
  res.json(profile);
});

// GET /api/student/applications
const getStudentApplications = asyncHandler(async (req, res) => {
  const studentProfile = await StudentProfile.findOne({ user: req.user._id });
  if (!studentProfile) {
    res.status(404);
    throw new Error('Student profile not found');
  }

  const applications = await Application.find({ student: studentProfile._id })
    .populate('internship');
  res.json(applications);
});

// GET /api/student/certifications
const getStudentCertifications = asyncHandler(async (req, res) => {
  const profile = await StudentProfile.findOne({ user: req.user._id });
  if (!profile) {
    res.status(404);
    throw new Error('Student profile not found');
  }
  res.json(profile.certifications || []);
});

module.exports = {
  getStudentProfile,
  updateStudentProfile,
  getStudentApplications,
  getStudentCertifications,
};
