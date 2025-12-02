// controllers/applicationController.js
const asyncHandler = require('express-async-handler');
const Application = require('../models//application.model');
const StudentProfile = require('../models/student.model');
const Internship = require('../models/internship.model');

// STUDENT: POST /api/applications
const applyForInternship = asyncHandler(async (req, res) => {
  const { internshipId, message, resumeUrl } = req.body;

  const studentProfile = await StudentProfile.findOne({ user: req.user._id });
  if (!studentProfile) {
    res.status(404);
    throw new Error('Student profile not found');
  }

  const internship = await Internship.findById(internshipId);
  if (!internship) {
    res.status(404);
    throw new Error('Internship not found');
  }

  const application = await Application.create({
    internship: internshipId,
    student: studentProfile._id,
    message,
    resumeUrl: resumeUrl || studentProfile.resumeUrl,
  });

  res.status(201).json(application);
});

module.exports = {
  applyForInternship,
};
