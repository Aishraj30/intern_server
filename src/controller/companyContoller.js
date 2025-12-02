// controllers/companyController.js
const asyncHandler = require('express-async-handler');
const CompanyProfile = require('../models/company.model');
const Internship = require('../models/internship.model');
const Application = require('../models/application.model');

// GET /api/company/profile
const getCompanyProfile = asyncHandler(async (req, res) => {
  const profile = await CompanyProfile.findOne({ user: req.user._id });
  if (!profile) {
    res.status(404);
    throw new Error('Company profile not found');
  }
  res.json(profile);
});

// PUT /api/company/profile
const updateCompanyProfile = asyncHandler(async (req, res) => {
  const profile = await CompanyProfile.findOneAndUpdate(
    { user: req.user._id },
    { $set: req.body },
    { new: true, upsert: true }
  );
  res.json(profile);
});

// GET /api/company/internships
const getCompanyInternships = asyncHandler(async (req, res) => {
  const companyProfile = await CompanyProfile.findOne({ user: req.user._id });
  if (!companyProfile) {
    res.status(404);
    throw new Error('Company profile not found');
  }

  const internships = await Internship.find({ company: companyProfile._id });
  res.json(internships);
});

// GET /api/company/internships/:id/applications
const getInternshipApplications = asyncHandler(async (req, res) => {
  const internshipId = req.params.id;

  const applications = await Application.find({ internship: internshipId })
    .populate('student');
  res.json(applications);
});

// PATCH /api/company/applications/:id/status
const updateApplicationStatus = asyncHandler(async (req, res) => {
  const { status } = req.body; // accepted or rejected

  const application = await Application.findById(req.params.id);

  if (!application) {
    res.status(404);
    throw new Error('Application not found');
  }

  application.status = status;
  await application.save();

  res.json({ message: 'Application status updated', application });
});

module.exports = {
  getCompanyProfile,
  updateCompanyProfile,
  getCompanyInternships,
  getInternshipApplications,
  updateApplicationStatus,
};
