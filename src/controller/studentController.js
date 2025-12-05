// controllers/studentController.js
import asyncHandler from 'express-async-handler';
import StudentProfile from '../models/student.model.js';
import Application from '../models/application.model.js';
import Internship from '../models/internship.model.js';

// GET /api/student/profile
export const getStudentProfile = asyncHandler(async (req, res) => {
  const profile = await StudentProfile.findOne({ user: req.user._id });
  if (!profile) {
    res.status(404);
    throw new Error('Student profile not found');
  }
  res.json(profile);
});

// PUT /api/student/profile
export const updateStudentProfile = asyncHandler(async (req, res) => {
  const profile = await StudentProfile.findOneAndUpdate(
    { user: req.user._id },
    { $set: req.body },
    { new: true, upsert: true }
  );
  res.json(profile);
});

// GET /api/student/applications
export const getStudentApplications = asyncHandler(async (req, res) => {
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
export const getStudentCertifications = asyncHandler(async (req, res) => {
  const profile = await StudentProfile.findOne({ user: req.user._id });
  if (!profile) {
    res.status(404);
    throw new Error('Student profile not found');
  }
  res.json(profile.certifications || []);
});
